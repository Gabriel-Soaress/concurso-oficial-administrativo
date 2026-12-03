import type {
  SimuladoMateriaData,
  SimuladoPayload,
  SimuladoQuestion,
  SimuladoState,
} from "@/types";

export interface SimuladoQuestionIds {
  canonicalId: string;
  legacyId: string;
  globalNum: number;
}

/**
 * Normaliza `materias` garantindo retorno sempre em formato de array,
 * mesmo que o payload original use um objeto indexado por chave de matéria.
 */
export function normalizeSimuladoMaterias(materias: unknown): SimuladoMateriaData[] {
  if (!materias) return [];
  if (Array.isArray(materias)) {
    return materias as SimuladoMateriaData[];
  }
  if (typeof materias === "object") {
    return Object.entries(materias as Record<string, Partial<SimuladoMateriaData> | null>)
      .filter(([, m]) => !!m && typeof m === "object")
      .map(([key, m]) => ({
        key: m?.key || key,
        titulo: m?.titulo || key,
        icone: m?.icone,
        subtitulo: m?.subtitulo,
        textos: m?.textos,
        questoes: Array.isArray(m?.questoes) ? m.questoes : [],
      }));
  }
  return [];
}

/**
 * Normaliza um `SimuladoPayload`, garantindo `materias` em array.
 */
export function normalizeSimuladoPayload(data: SimuladoPayload | null): SimuladoPayload | null {
  if (!data) return null;
  const normalized = normalizeSimuladoMaterias((data as { materias?: unknown }).materias);
  if (data.materias === normalized) return data;
  return {
    ...data,
    materias: normalized,
  };
}

/**
 * Retorna o ID canônico usado pelo app React para uma questão de simulado.
 */
export function getQuestionCanonicalId(q: SimuladoQuestion, matKey: string, idx: number): string {
  return q.id || q.qid || `${matKey}_q${idx + 1}`;
}

/**
 * Retorna o ID legado gerado por `simulados-app.js` (`q.qid || "q" + globalNum`),
 * preservando compatibilidade com respostas salvas na versão anterior (ex.: `q1`..`q74`).
 */
export function getQuestionLegacyId(q: SimuladoQuestion, globalNum: number): string {
  return q.qid || `q${globalNum}`;
}

/**
 * Mapeia todas as questões do simulado (`"${mat.key}:${idx}"` -> `{ canonicalId, legacyId, globalNum }`).
 * Percorre sempre todas as matérias em ordem para manter `globalNum` consistente mesmo com filtros ativos.
 */
export function buildSimuladoQuestionIdMap(
  data: SimuladoPayload | null
): Map<string, SimuladoQuestionIds> {
  const map = new Map<string, SimuladoQuestionIds>();
  const materias = normalizeSimuladoMaterias((data as { materias?: unknown } | null)?.materias);
  if (!materias.length) return map;

  let globalNum = 0;
  for (const mat of materias) {
    const questoes = mat.questoes || [];
    questoes.forEach((q, idx) => {
      globalNum++;
      const canonicalId = getQuestionCanonicalId(q, mat.key, idx);
      const legacyId = getQuestionLegacyId(q, globalNum);
      map.set(`${mat.key}:${idx}`, { canonicalId, legacyId, globalNum });
    });
  }
  return map;
}

/**
 * Lê a alternativa marcada priorizando `canonicalId` e fazendo fallback para `legacyId`.
 */
export function getSimuladoAnswer(
  state: SimuladoState,
  canonicalId: string,
  legacyId?: string
): string | undefined {
  const primary = state.answers?.[canonicalId];
  if (typeof primary === "string" && primary.trim() !== "") {
    return primary;
  }
  if (legacyId && legacyId !== canonicalId) {
    const legacy = state.answers?.[legacyId];
    if (typeof legacy === "string" && legacy.trim() !== "") {
      return legacy;
    }
  }
  return undefined;
}

/**
 * Verifica se uma alternativa foi riscada/eliminada sob `canonicalId` ou `legacyId`.
 */
export function isSimuladoOptionEliminated(
  state: SimuladoState,
  canonicalId: string,
  legacyId: string | undefined,
  letter: string
): boolean {
  if (state.eliminated?.[`${canonicalId}_${letter}`]) {
    return true;
  }
  if (legacyId && legacyId !== canonicalId && state.eliminated?.[`${legacyId}_${letter}`]) {
    return true;
  }
  return false;
}

/**
 * Remove chaves com `undefined` ou string vazia do mapa de respostas.
 */
export function sanitizeSimuladoAnswers(
  answers?: Record<string, string | undefined>
): Record<string, string> {
  const clean: Record<string, string> = {};
  if (!answers) return clean;
  for (const [k, v] of Object.entries(answers)) {
    if (typeof v === "string" && v.trim() !== "") {
      clean[k] = v;
    }
  }
  return clean;
}

/**
 * Mantém apenas alternativas com valor `true` no mapa de eliminações.
 */
export function sanitizeSimuladoEliminated(
  eliminated?: Record<string, boolean>
): Record<string, boolean> {
  const clean: Record<string, boolean> = {};
  if (!eliminated) return clean;
  for (const [k, v] of Object.entries(eliminated)) {
    if (v === true) {
      clean[k] = true;
    }
  }
  return clean;
}

/**
 * Conta apenas respostas válidas (ignora chaves com `undefined` ou vazio).
 */
export function countRealSimuladoAnswers(answers?: Record<string, string | undefined>): number {
  if (!answers) return 0;
  let count = 0;
  for (const val of Object.values(answers)) {
    if (typeof val === "string" && val.trim() !== "") {
      count++;
    }
  }
  return count;
}

/**
 * Conta quantas questões distintas do caderno têm resposta registrada (canônica ou legada),
 * evitando contagem dupla quando ambos os formatos existem para a mesma questão.
 */
export function countAnsweredForPayload(state: SimuladoState, data: SimuladoPayload | null): number {
  const materias = normalizeSimuladoMaterias((data as { materias?: unknown } | null)?.materias);
  if (!materias.length) {
    return countRealSimuladoAnswers(state.answers);
  }
  const idMap = buildSimuladoQuestionIdMap(data);
  let count = 0;
  for (const ids of idMap.values()) {
    if (getSimuladoAnswer(state, ids.canonicalId, ids.legacyId)) {
      count++;
    }
  }
  return count;
}

/**
 * Retorna lista deduplicada com todos os IDs (canônicos e legados) pertencentes a uma matéria.
 */
export function getMateriaAllQuestionIds(data: SimuladoPayload, matKey: string): string[] {
  const idMap = buildSimuladoQuestionIdMap(data);
  const mat = normalizeSimuladoMaterias((data as { materias?: unknown })?.materias).find(
    (m) => m.key === matKey
  );
  if (!mat) return [];

  const qids = new Set<string>();
  mat.questoes.forEach((q, idx) => {
    const mapped = idMap.get(`${matKey}:${idx}`);
    if (mapped) {
      qids.add(mapped.canonicalId);
      qids.add(mapped.legacyId);
    } else {
      qids.add(getQuestionCanonicalId(q, matKey, idx));
    }
  });
  return Array.from(qids);
}
