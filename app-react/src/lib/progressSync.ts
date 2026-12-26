import type { ChecklistState, ExamsDoneState, SimuladoState, StudyTimeStats } from "@/types";

export const UPSERT_PROGRESS_SQL = `INSERT INTO concurso_progresso (usuario_id, checklist, provas_feitas, notas_dificuldade, semana_atual, updated_at)
         VALUES ($1, $2::jsonb, $3::jsonb, $4, $5, NOW())
         ON CONFLICT (usuario_id) DO UPDATE SET
           checklist = EXCLUDED.checklist,
           provas_feitas = EXCLUDED.provas_feitas,
           notas_dificuldade = EXCLUDED.notas_dificuldade,
           semana_atual = EXCLUDED.semana_atual,
           updated_at = NOW();`;

/**
 * Atualização parcial segura para o envio com `keepalive: true` ao fechar a aba:
 * mescla no topo da coluna JSONB (`||`) apenas chaves leves/críticas sem tocar
 * nem sobrescrever `_quizStore` / `_quizzes` no banco caso o payload completo
 * ultrapasse o teto de 64 KiB do navegador.
 */
export const PATCH_PROGRESS_SQL = `INSERT INTO concurso_progresso (usuario_id, checklist, provas_feitas, notas_dificuldade, semana_atual, updated_at)
         VALUES ($1, $2::jsonb, $3::jsonb, $4, $5, NOW())
         ON CONFLICT (usuario_id) DO UPDATE SET
           checklist = COALESCE(concurso_progresso.checklist, '{}'::jsonb) || EXCLUDED.checklist,
           provas_feitas = EXCLUDED.provas_feitas,
           notas_dificuldade = EXCLUDED.notas_dificuldade,
           semana_atual = EXCLUDED.semana_atual,
           updated_at = NOW();`;

/**
 * Atualiza exclusivamente `checklist._studyTime` sem tocar em `_simulados`,
 * `_quizStore`, `_axesProgress` ou blocos da trilha. Evita que uma aba obsoleta
 * em outro aparelho sobrescreva progresso de simulado ao ser fechada.
 */
export const PATCH_STUDY_TIME_ONLY_SQL = `INSERT INTO concurso_progresso (usuario_id, checklist, provas_feitas, notas_dificuldade, semana_atual, updated_at)
         VALUES ($1, jsonb_build_object('_studyTime', $2::jsonb), '{}'::jsonb, '', 1, NOW())
         ON CONFLICT (usuario_id) DO UPDATE SET
           checklist = jsonb_set(COALESCE(concurso_progresso.checklist, '{}'::jsonb), '{_studyTime}', $2::jsonb, true),
           updated_at = NOW();`;

/**
 * Mescla exclusivamente as chaves alteradas dentro de `checklist._simulados`
 * sem tocar em outros simulados, `_studyTime`, `_quizStore`, `_axesProgress`
 * ou blocos da trilha.
 */
export const PATCH_SIMULADOS_MERGE_SQL = `INSERT INTO concurso_progresso (usuario_id, checklist, provas_feitas, notas_dificuldade, semana_atual, updated_at)
         VALUES ($1, jsonb_build_object('_simulados', $2::jsonb), '{}'::jsonb, '', 1, NOW())
         ON CONFLICT (usuario_id) DO UPDATE SET
           checklist = jsonb_set(
             COALESCE(concurso_progresso.checklist, '{}'::jsonb),
             '{_simulados}',
             COALESCE(concurso_progresso.checklist->'_simulados', '{}'::jsonb) || $2::jsonb,
             true
           ),
           updated_at = NOW();`;

/**
 * Limite seguro abaixo dos 65.536 bytes impostos pelo Chromium/Fetch API
 * para requisições com `keepalive: true`.
 */
export const MAX_KEEPALIVE_BODY_BYTES = 56_000;

export interface ProgressSnapshot {
  checklist: ChecklistState;
  examsDone: ExamsDoneState;
  difficultyNotes: string;
  currentWeek: number;
}

export interface KeepaliveExitPayload {
  body: string;
  isCompactPatch: boolean;
}

export interface CompactPatchOptions {
  omitSimulados?: boolean;
}

/**
 * Extrai uma cópia rasa de `checklist` omitindo `_quizStore` e `_quizzes`
 * (e opcionalmente `_simulados`), mantendo `_axesProgress`, `_studyTime`,
 * `_theme`, `_collapsedWeeks` e todos os blocos da trilha. Não muta o objeto original.
 */
export function extractCompactPatchChecklist(
  checklist: ChecklistState,
  options?: CompactPatchOptions
): ChecklistState {
  const omitSimulados = Boolean(options?.omitSimulados);
  const compact: ChecklistState = {};
  for (const [key, value] of Object.entries(checklist || {})) {
    if (key === "_quizStore" || key === "_quizzes") continue;
    if (omitSimulados && key === "_simulados") continue;
    compact[key] = value;
  }
  return compact;
}

export function buildFullProgressRequestBody(userId: number, snap: ProgressSnapshot): string {
  return JSON.stringify({
    query: UPSERT_PROGRESS_SQL,
    params: [
      userId,
      JSON.stringify(snap.checklist),
      JSON.stringify(snap.examsDone),
      snap.difficultyNotes.trim(),
      snap.currentWeek,
    ],
  });
}

function utf8ByteLength(text: string): number {
  if (typeof TextEncoder !== "undefined") {
    return new TextEncoder().encode(text).length;
  }
  return text.length;
}

/**
 * Monta o corpo POST para flush de saída com `keepalive: true`.
 * Quando `options?.omitSimulados` for `true`, usa sempre `PATCH_PROGRESS_SQL`
 * sem `_simulados` para impedir que uma aba que não tocou em simulados
 * sobrescreva progresso recente de outro aparelho/aba.
 * Caso o payload completo ultrapasse `MAX_KEEPALIVE_BODY_BYTES`, alterna para
 * `PATCH_PROGRESS_SQL` com `extractCompactPatchChecklist`.
 */
export function buildKeepaliveExitRequestBody(
  userId: number,
  snap: ProgressSnapshot,
  options?: CompactPatchOptions
): KeepaliveExitPayload {
  const omitSimulados = Boolean(options?.omitSimulados);
  if (!omitSimulados) {
    const fullBody = buildFullProgressRequestBody(userId, snap);
    if (utf8ByteLength(fullBody) <= MAX_KEEPALIVE_BODY_BYTES) {
      return { body: fullBody, isCompactPatch: false };
    }
  }

  const compactChecklist = extractCompactPatchChecklist(snap.checklist, { omitSimulados });
  const compactBody = JSON.stringify({
    query: PATCH_PROGRESS_SQL,
    params: [
      userId,
      JSON.stringify(compactChecklist),
      JSON.stringify(snap.examsDone),
      snap.difficultyNotes.trim(),
      snap.currentWeek,
    ],
  });

  return { body: compactBody, isCompactPatch: true };
}

/**
 * Monta corpo POST com `keepalive: true` para gravar apenas `_studyTime` sem tocar em
 * `_simulados`, `_quizStore`, `_axesProgress` ou blocos da trilha.
 */
export function buildStudyTimeOnlyKeepaliveBody(userId: number, studyTime: StudyTimeStats): string {
  return JSON.stringify({
    query: PATCH_STUDY_TIME_ONLY_SQL,
    params: [userId, JSON.stringify(studyTime)],
  });
}

/**
 * Monta corpo POST com `keepalive: true` para mesclar exclusivamente os simulados
 * alterados dentro de `checklist._simulados` sem afetar outros simulados ou `_quizStore`.
 */
export function buildSimuladosPatchKeepaliveBody(
  userId: number,
  dirtySimulados: Record<string, SimuladoState>
): string {
  return JSON.stringify({
    query: PATCH_SIMULADOS_MERGE_SQL,
    params: [userId, JSON.stringify(dirtySimulados)],
  });
}

export function isPlainRecordEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== typeof b || a === null || b === null || typeof a !== "object") return false;
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    return a.every((item, idx) => isPlainRecordEqual(item, b[idx]));
  }
  const objA = a as Record<string, unknown>;
  const objB = b as Record<string, unknown>;
  const keysA = Object.keys(objA).filter((k) => objA[k] !== undefined);
  const keysB = Object.keys(objB).filter((k) => objB[k] !== undefined);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k) => Object.prototype.hasOwnProperty.call(objB, k) && isPlainRecordEqual(objA[k], objB[k]));
}
