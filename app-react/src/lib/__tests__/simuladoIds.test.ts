import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { describe, expect, it } from "vitest";
import {
  buildSimuladoQuestionIdMap,
  countAnsweredForPayload,
  countRealSimuladoAnswers,
  getMateriaAllQuestionIds,
  getSimuladoAnswer,
  isSimuladoOptionEliminated,
  normalizeSimuladoPayload,
  sanitizeSimuladoAnswers,
} from "../simuladoIds";
import type { SimuladoPayload, SimuladoQuestion, SimuladoRegistryEntry, SimuladoState } from "@/types";

function makeQuestions(
  count: number,
  options: { idPrefix?: string; qidPrefix?: string; gab?: string } = {}
): SimuladoQuestion[] {
  return Array.from({ length: count }, (_, idx) => {
    const numStr = String(idx + 1).padStart(2, "0");
    return {
      ...(options.idPrefix ? { id: `${options.idPrefix}${numStr}` } : {}),
      ...(options.qidPrefix ? { qid: `${options.qidPrefix}${numStr}` } : {}),
      enunciado: `Questão ${idx + 1}`,
      alternativas: { A: "Alt A", B: "Alt B", C: "Alt C", D: "Alt D" },
      gabarito: options.gab || "A",
    };
  });
}

function emptyState(partial: Partial<SimuladoState> = {}): SimuladoState {
  return {
    answers: {},
    eliminated: {},
    corrected: false,
    correctedMaterias: {},
    elapsedSeconds: 0,
    ...partial,
  };
}

const MOCK_SIM_01_PAYLOAD: SimuladoPayload = {
  titulo: "Simulado 01",
  materias: [
    { key: "portugues", titulo: "Língua Portuguesa", questoes: makeQuestions(18, { idPrefix: "pt_q" }) },
    { key: "matematica", titulo: "Matemática", questoes: makeQuestions(18) },
    { key: "gerais", titulo: "Conhecimentos Gerais", questoes: makeQuestions(18) },
    { key: "especificos", titulo: "Conhecimentos Específicos", questoes: makeQuestions(20) },
  ],
};

const MOCK_SIM_02_PAYLOAD: SimuladoPayload = {
  titulo: "Simulado 02",
  materias: [
    { key: "portugues", titulo: "Língua Portuguesa", questoes: makeQuestions(20, { qidPrefix: "pt2_q" }) },
    { key: "gerais", titulo: "Conhecimentos Gerais", questoes: makeQuestions(20, { qidPrefix: "ger_q" }) },
    { key: "matematica", titulo: "Matemática", questoes: makeQuestions(20, { qidPrefix: "mat_q" }) },
    { key: "especificos", titulo: "Conhecimentos Específicos", questoes: makeQuestions(20, { qidPrefix: "esp_q" }) },
  ],
};

const MOCK_SIM_03_PAYLOAD: SimuladoPayload = {
  titulo: "Simulado 03",
  materias: [
    {
      key: "portugues",
      titulo: "Língua Portuguesa",
      questoes: makeQuestions(20, { idPrefix: "pt3_q", qidPrefix: "pt3_q" }),
    },
  ],
};

describe("simuladoIds", () => {
  it("mapeia IDs canônicos e legados globais corretamente no Simulado 01 (74 questões)", () => {
    const idMap = buildSimuladoQuestionIdMap(MOCK_SIM_01_PAYLOAD);

    expect(idMap.get("portugues:0")).toEqual({
      canonicalId: "pt_q01",
      legacyId: "q1",
      globalNum: 1,
    });
    expect(idMap.get("portugues:17")).toEqual({
      canonicalId: "pt_q18",
      legacyId: "q18",
      globalNum: 18,
    });
    expect(idMap.get("matematica:0")).toEqual({
      canonicalId: "matematica_q1",
      legacyId: "q19",
      globalNum: 19,
    });
    expect(idMap.get("gerais:0")).toEqual({
      canonicalId: "gerais_q1",
      legacyId: "q37",
      globalNum: 37,
    });
    expect(idMap.get("especificos:19")).toEqual({
      canonicalId: "especificos_q20",
      legacyId: "q74",
      globalNum: 74,
    });
  });

  it("mantém canonicalId === legacyId nos Simulados 02 e 03 que possuem qid", () => {
    const map2 = buildSimuladoQuestionIdMap(MOCK_SIM_02_PAYLOAD);
    expect(map2.get("gerais:0")).toEqual({
      canonicalId: "ger_q01",
      legacyId: "ger_q01",
      globalNum: 21,
    });

    const map3 = buildSimuladoQuestionIdMap(MOCK_SIM_03_PAYLOAD);
    expect(map3.get("portugues:0")).toEqual({
      canonicalId: "pt3_q01",
      legacyId: "pt3_q01",
      globalNum: 1,
    });
  });

  it("lê corretamente respostas legadas q1..q74 (soares/fernanda), mistas (clara08) e sem contagem dupla", () => {
    // Cenário tipo `fernanda`: q19..q74 respondidas no legado
    const fernandaAnswers: Record<string, string> = {};
    for (let i = 19; i <= 74; i++) fernandaAnswers[`q${i}`] = "A";
    const fernandaState = emptyState({ answers: fernandaAnswers });

    expect(getSimuladoAnswer(fernandaState, "matematica_q1", "q19")).toBe("A");
    expect(getSimuladoAnswer(fernandaState, "especificos_q20", "q74")).toBe("A");
    expect(countAnsweredForPayload(fernandaState, MOCK_SIM_01_PAYLOAD)).toBe(56);

    // Cenário tipo `soares`: q1..q74 respondidas no legado (incluindo q1..q18 em português)
    const soaresAnswers: Record<string, string> = {};
    for (let i = 1; i <= 74; i++) soaresAnswers[`q${i}`] = "B";
    const soaresState = emptyState({ answers: soaresAnswers });

    expect(getSimuladoAnswer(soaresState, "pt_q01", "q1")).toBe("B");
    expect(countAnsweredForPayload(soaresState, MOCK_SIM_01_PAYLOAD)).toBe(74);

    // Cenário tipo `clara08`: pt_q01..pt_q18 + matematica_q1..13
    const claraAnswers: Record<string, string> = {};
    for (let i = 1; i <= 18; i++) claraAnswers[`pt_q${String(i).padStart(2, "0")}`] = "C";
    for (let i = 1; i <= 13; i++) claraAnswers[`matematica_q${i}`] = "D";
    const claraState = emptyState({ answers: claraAnswers });
    expect(countAnsweredForPayload(claraState, MOCK_SIM_01_PAYLOAD)).toBe(31);

    // Cenário misto: ambas as chaves existem para a mesma questão (canônica vence e conta uma vez)
    const mixedState = emptyState({
      answers: {
        q19: "A",
        matematica_q1: "D",
        matematica_q2: undefined,
      },
    });
    expect(getSimuladoAnswer(mixedState, "matematica_q1", "q19")).toBe("D");
    expect(countAnsweredForPayload(mixedState, MOCK_SIM_01_PAYLOAD)).toBe(1);
    expect(countRealSimuladoAnswers(mixedState.answers)).toBe(2);
    expect(sanitizeSimuladoAnswers({ a: "A", b: undefined, c: "" })).toEqual({ a: "A" });
  });

  it("reconhece alternativas riscadas em formato legado ou canônico e lista todos os IDs da matéria", () => {
    const state = emptyState({
      eliminated: {
        q19_B: true,
        gerais_q1_C: true,
      },
    });

    expect(isSimuladoOptionEliminated(state, "matematica_q1", "q19", "B")).toBe(true);
    expect(isSimuladoOptionEliminated(state, "gerais_q1", "q37", "C")).toBe(true);
    expect(isSimuladoOptionEliminated(state, "matematica_q1", "q19", "A")).toBe(false);

    const matIds = getMateriaAllQuestionIds(MOCK_SIM_01_PAYLOAD, "matematica");
    expect(matIds).toContain("matematica_q1");
    expect(matIds).toContain("q19");
    expect(matIds).toContain("matematica_q18");
    expect(matIds).toContain("q36");
    expect(matIds).toHaveLength(36);
  });

  it("normaliza materias em formato objeto (legado Simulado 04) para array sem quebrar mapeamento e contagem", () => {
    const objectPayload = {
      titulo: "Simulado 04",
      materias: {
        portugues: {
          titulo: "Língua Portuguesa",
          questoes: makeQuestions(2, { idPrefix: "pt4_q", qidPrefix: "PT-0" }),
        },
        matematica: {
          titulo: "Matemática",
          questoes: makeQuestions(2, { idPrefix: "mat4_q", qidPrefix: "MAT-0" }),
        },
      },
    } as unknown as SimuladoPayload;

    const normalized = normalizeSimuladoPayload(objectPayload);
    expect(normalized).not.toBeNull();
    expect(Array.isArray(normalized!.materias)).toBe(true);
    expect(normalized!.materias.map((m) => m.key)).toEqual(["portugues", "matematica"]);

    const idMap = buildSimuladoQuestionIdMap(objectPayload);
    expect(idMap.size).toBe(4);
    expect(idMap.get("matematica:1")).toEqual({
      canonicalId: "mat4_q02",
      legacyId: "MAT-002",
      globalNum: 4,
    });

    const state = emptyState({
      answers: {
        pt4_q01: "A",
        "MAT-002": "C",
      },
    });
    expect(countAnsweredForPayload(state, objectPayload)).toBe(2);
  });
});

describe("Simulado 05 (Semanas 01 a 06)", () => {
  it("carrega dados, resumos e registro com integridade completa, 80 questões, 5 A/B/C/D e compatibilidade React/legado", () => {
    const repoRoot = path.resolve(__dirname, "../../../..");
    const dataPath = path.join(repoRoot, "revisao/simulado-05-sem-01-06-data.js");
    const resumosPath = path.join(repoRoot, "revisao/resumos-05-sem-01-06.js");
    const registryPath = path.join(repoRoot, "simulados-registry.js");

    const dataSrc = fs.readFileSync(dataPath, "utf8");
    const resumosSrc = fs.readFileSync(resumosPath, "utf8");
    const registrySrc = fs.readFileSync(registryPath, "utf8");

    const sandbox: { window: Record<string, unknown> } = { window: {} };
    vm.runInNewContext(dataSrc, sandbox);
    vm.runInNewContext(resumosSrc, sandbox);
    vm.runInNewContext(registrySrc, sandbox);

    const registry = sandbox.window.SIMULADOS_REGISTRY as SimuladoRegistryEntry[];
    expect(Array.isArray(registry)).toBe(true);

    const entry = registry.find((s) => s.id === "simulado-05-sem-01-06");
    expect(entry).toBeDefined();
    expect(entry!.totalQuestoes).toBe(80);
    expect(entry!.materias.map((m) => [m.key, m.count])).toEqual([
      ["portugues", 20],
      ["especificos", 20],
      ["gerais", 20],
      ["matematica", 20],
    ]);

    const payload = entry!.getData();
    expect(payload).not.toBeNull();
    expect(Array.isArray(payload!.materias)).toBe(true);
    expect(payload!.materias).toHaveLength(4);

    const normalized = normalizeSimuladoPayload(payload);
    expect(normalized).not.toBeNull();
    expect(normalized!.materias).toHaveLength(4);

    const seenIds = new Set<string>();
    for (const mat of normalized!.materias) {
      expect(mat.questoes).toHaveLength(20);
      const textIds = new Set((mat.textos || []).map((t) => t.id));
      const dist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };

      mat.questoes.forEach((q, idx) => {
        expect(q.id).toBeTruthy();
        expect(q.id).toBe(q.qid);
        expect(seenIds.has(q.id!)).toBe(false);
        seenIds.add(q.id!);
        expect(q.num).toBe(idx + 1);
        expect(q.numero).toBe(idx + 1);

        expect(Object.keys(q.alternativas).sort()).toEqual(["A", "B", "C", "D"]);
        for (const alt of ["A", "B", "C", "D"]) {
          expect(q.alternativas[alt].trim().length).toBeGreaterThan(0);
        }
        expect(["A", "B", "C", "D"]).toContain(q.gabarito);
        dist[q.gabarito] += 1;
        expect((q.comentario || "").trim().length).toBeGreaterThan(20);

        if (q.texto_id) {
          expect(textIds.has(q.texto_id)).toBe(true);
        }
      });

      expect(dist).toEqual({ A: 5, B: 5, C: 5, D: 5 });
    }

    expect(seenIds.size).toBe(80);

    const idMap = buildSimuladoQuestionIdMap(normalized);
    expect(idMap.size).toBe(80);
    expect(idMap.get("portugues:0")).toEqual({
      canonicalId: "pt5_q01",
      legacyId: "pt5_q01",
      globalNum: 1,
    });
    expect(idMap.get("matematica:19")).toEqual({
      canonicalId: "mat5_q20",
      legacyId: "mat5_q20",
      globalNum: 80,
    });

    const resumos = entry!.getResumos();
    expect(resumos).not.toBeNull();
    expect(Object.keys(resumos!).sort()).toEqual(["especificos", "gerais", "matematica", "portugues"]);
    for (const k of ["portugues", "especificos", "gerais", "matematica"]) {
      const section = resumos?.[k];
      expect(section).toBeDefined();
      expect(section?.content?.trim().length ?? 0).toBeGreaterThan(500);
    }

    expect(dataSrc).not.toMatch(/prova-auto\/(?:1[0-2]|[1-9])\.pdf/);
  });

  it("carrega e valida o simulado-06-sem-01-07 (80 questões: 8 Sem 07 + 12 Sem 01–06 por matéria, 5A/5B/5C/5D e resumos)", () => {
    const repoRoot = path.resolve(__dirname, "../../../..");
    const dataSrc = fs.readFileSync(path.join(repoRoot, "revisao/simulado-06-sem-01-07-data.js"), "utf8");
    const resumosSrc = fs.readFileSync(path.join(repoRoot, "revisao/resumos-06-sem-01-07.js"), "utf8");
    const registrySrc = fs.readFileSync(path.join(repoRoot, "simulados-registry.js"), "utf8");

    const sandbox: { window: Record<string, unknown> } = { window: {} };
    vm.runInNewContext(dataSrc, sandbox);
    vm.runInNewContext(resumosSrc, sandbox);
    vm.runInNewContext(registrySrc, sandbox);

    const registry = sandbox.window.SIMULADOS_REGISTRY as SimuladoRegistryEntry[];
    expect(Array.isArray(registry)).toBe(true);

    const entry = registry.find((s) => s.id === "simulado-06-sem-01-07");
    expect(entry).toBeDefined();
    expect(entry!.totalQuestoes).toBe(80);
    expect(entry!.materias.map((m) => [m.key, m.count])).toEqual([
      ["portugues", 20],
      ["especificos", 20],
      ["gerais", 20],
      ["matematica", 20],
    ]);

    const payload = entry!.getData();
    expect(payload).not.toBeNull();
    expect(Array.isArray(payload!.materias)).toBe(true);
    expect(payload!.materias).toHaveLength(4);

    const normalized = normalizeSimuladoPayload(payload);
    expect(normalized).not.toBeNull();
    expect(normalized!.materias).toHaveLength(4);

    const seenIds = new Set<string>();
    let totalSem7 = 0;
    let totalSem16 = 0;

    for (const mat of normalized!.materias) {
      expect(mat.questoes).toHaveLength(20);
      const textIds = new Set((mat.textos || []).map((t) => t.id));
      const dist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
      let matSem7 = 0;
      let matSem16 = 0;

      mat.questoes.forEach((q, idx) => {
        expect(q.id).toBeTruthy();
        expect(q.id).toBe(q.qid);
        expect(seenIds.has(q.id!)).toBe(false);
        seenIds.add(q.id!);
        expect(q.num).toBe(idx + 1);
        expect(q.numero).toBe(idx + 1);

        const sem = (q as { semana?: number }).semana;
        if (sem === 7) matSem7 += 1;
        else if (typeof sem === "number" && sem >= 1 && sem <= 6) matSem16 += 1;

        expect(Object.keys(q.alternativas).sort()).toEqual(["A", "B", "C", "D"]);
        for (const alt of ["A", "B", "C", "D"]) {
          expect(q.alternativas[alt].trim().length).toBeGreaterThan(0);
        }
        expect(["A", "B", "C", "D"]).toContain(q.gabarito);
        dist[q.gabarito] += 1;
        expect((q.comentario || "").trim().length).toBeGreaterThan(20);

        if (q.texto_id) {
          expect(textIds.has(q.texto_id)).toBe(true);
        }
      });

      expect(matSem7).toBe(8);
      expect(matSem16).toBe(12);
      expect(dist).toEqual({ A: 5, B: 5, C: 5, D: 5 });
      totalSem7 += matSem7;
      totalSem16 += matSem16;
    }

    expect(seenIds.size).toBe(80);
    expect(totalSem7).toBe(32);
    expect(totalSem16).toBe(48);

    const idMap = buildSimuladoQuestionIdMap(normalized);
    expect(idMap.size).toBe(80);
    expect(idMap.get("portugues:0")).toEqual({
      canonicalId: "pt6_q01",
      legacyId: "pt6_q01",
      globalNum: 1,
    });
    expect(idMap.get("matematica:19")).toEqual({
      canonicalId: "mat6_q20",
      legacyId: "mat6_q20",
      globalNum: 80,
    });

    const resumos = entry!.getResumos();
    expect(resumos).not.toBeNull();
    expect(Object.keys(resumos!).sort()).toEqual(["especificos", "gerais", "matematica", "portugues"]);
    for (const k of ["portugues", "especificos", "gerais", "matematica"]) {
      const section = resumos?.[k];
      expect(section).toBeDefined();
      expect(section?.content?.trim().length ?? 0).toBeGreaterThan(500);
    }

    expect(dataSrc).not.toMatch(/prova-auto\/(?:1[0-2]|[1-9])\.pdf/);
    expect(dataSrc).not.toContain("(__)");
  });

  it("carrega e valida o simulado-07-sem-01-08 (80 questões: 8 Sem 08 + 12 Sem 01–07 por matéria, 5A/5B/5C/5D e resumos)", () => {
    const repoRoot = path.resolve(__dirname, "../../../..");
    const dataSrc = fs.readFileSync(path.join(repoRoot, "revisao/simulado-07-sem-01-08-data.js"), "utf8");
    const resumosSrc = fs.readFileSync(path.join(repoRoot, "revisao/resumos-07-sem-01-08.js"), "utf8");
    const registrySrc = fs.readFileSync(path.join(repoRoot, "simulados-registry.js"), "utf8");

    const sandbox: { window: Record<string, unknown> } = { window: {} };
    vm.runInNewContext(dataSrc, sandbox);
    vm.runInNewContext(resumosSrc, sandbox);
    vm.runInNewContext(registrySrc, sandbox);

    const registry = sandbox.window.SIMULADOS_REGISTRY as SimuladoRegistryEntry[];
    expect(Array.isArray(registry)).toBe(true);

    const entry = registry.find((s) => s.id === "simulado-07-sem-01-08");
    expect(entry).toBeDefined();
    expect(entry!.totalQuestoes).toBe(80);
    expect(entry!.materias.map((m) => [m.key, m.count])).toEqual([
      ["portugues", 20],
      ["especificos", 20],
      ["gerais", 20],
      ["matematica", 20],
    ]);

    const payload = entry!.getData();
    expect(payload).not.toBeNull();
    expect(Array.isArray(payload!.materias)).toBe(true);
    expect(payload!.materias).toHaveLength(4);

    const normalized = normalizeSimuladoPayload(payload);
    expect(normalized).not.toBeNull();
    expect(normalized!.materias).toHaveLength(4);

    const seenIds = new Set<string>();
    let totalSem8 = 0;
    let totalSem17 = 0;

    for (const mat of normalized!.materias) {
      expect(mat.questoes).toHaveLength(20);
      const textIds = new Set((mat.textos || []).map((t) => t.id));
      const dist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
      const weeksSeen = new Set<number>();
      let matSem8 = 0;
      let matSem17 = 0;

      mat.questoes.forEach((q, idx) => {
        expect(q.id).toBeTruthy();
        expect(q.id).toBe(q.qid);
        expect(seenIds.has(q.id!)).toBe(false);
        seenIds.add(q.id!);
        expect(q.num).toBe(idx + 1);
        expect(q.numero).toBe(idx + 1);

        const sem = (q as { semana?: number }).semana;
        if (sem === 8) {
          matSem8 += 1;
        } else if (typeof sem === "number" && sem >= 1 && sem <= 7) {
          matSem17 += 1;
          weeksSeen.add(sem);
        }

        expect(Object.keys(q.alternativas).sort()).toEqual(["A", "B", "C", "D"]);
        for (const alt of ["A", "B", "C", "D"]) {
          expect(q.alternativas[alt].trim().length).toBeGreaterThan(0);
        }
        expect(["A", "B", "C", "D"]).toContain(q.gabarito);
        dist[q.gabarito] += 1;
        expect((q.comentario || "").trim().length).toBeGreaterThan(20);

        if (q.texto_id) {
          expect(textIds.has(q.texto_id)).toBe(true);
        }
      });

      expect(matSem8).toBe(8);
      expect(matSem17).toBe(12);
      expect(weeksSeen.size).toBe(7);
      expect(dist).toEqual({ A: 5, B: 5, C: 5, D: 5 });
      totalSem8 += matSem8;
      totalSem17 += matSem17;
    }

    expect(seenIds.size).toBe(80);
    expect(totalSem8).toBe(32);
    expect(totalSem17).toBe(48);

    const idMap = buildSimuladoQuestionIdMap(normalized);
    expect(idMap.size).toBe(80);
    expect(idMap.get("portugues:0")).toEqual({
      canonicalId: "pt7_q01",
      legacyId: "pt7_q01",
      globalNum: 1,
    });
    expect(idMap.get("matematica:19")).toEqual({
      canonicalId: "mat7_q20",
      legacyId: "mat7_q20",
      globalNum: 80,
    });

    const resumos = entry!.getResumos();
    expect(resumos).not.toBeNull();
    expect(Object.keys(resumos!).sort()).toEqual(["especificos", "gerais", "matematica", "portugues"]);
    for (const k of ["portugues", "especificos", "gerais", "matematica"]) {
      const section = resumos?.[k];
      expect(section).toBeDefined();
      expect(section?.content?.trim().length ?? 0).toBeGreaterThan(500);
    }

    expect(dataSrc).not.toMatch(/prova-auto\/(?:1[0-2]|[1-9])\.pdf/);
    expect(dataSrc).not.toContain("(__)");
  });

  it("carrega e valida o simulado-08-sem-01-09 (80 questões: 8 Sem 09 + 12 Sem 01–08 por matéria, 5A/5B/5C/5D e resumos)", () => {
    const repoRoot = path.resolve(__dirname, "../../../..");
    const dataSrc = fs.readFileSync(path.join(repoRoot, "revisao/simulado-08-sem-01-09-data.js"), "utf8");
    const resumosSrc = fs.readFileSync(path.join(repoRoot, "revisao/resumos-08-sem-01-09.js"), "utf8");
    const registrySrc = fs.readFileSync(path.join(repoRoot, "simulados-registry.js"), "utf8");

    const sandbox: { window: Record<string, unknown> } = { window: {} };
    vm.runInNewContext(dataSrc, sandbox);
    vm.runInNewContext(resumosSrc, sandbox);
    vm.runInNewContext(registrySrc, sandbox);

    const registry = sandbox.window.SIMULADOS_REGISTRY as SimuladoRegistryEntry[];
    expect(Array.isArray(registry)).toBe(true);

    const entry = registry.find((s) => s.id === "simulado-08-sem-01-09");
    expect(entry).toBeDefined();
    expect(entry!.totalQuestoes).toBe(80);
    expect(entry!.materias.map((m) => [m.key, m.count])).toEqual([
      ["portugues", 20],
      ["especificos", 20],
      ["gerais", 20],
      ["matematica", 20],
    ]);

    const payload = entry!.getData();
    expect(payload).not.toBeNull();
    expect(Array.isArray(payload!.materias)).toBe(true);
    expect(payload!.materias).toHaveLength(4);

    const normalized = normalizeSimuladoPayload(payload);
    expect(normalized).not.toBeNull();
    expect(normalized!.materias).toHaveLength(4);

    const seenIds = new Set<string>();
    let totalSem9 = 0;
    let totalSem18 = 0;

    for (const mat of normalized!.materias) {
      expect(mat.questoes).toHaveLength(20);
      const textIds = new Set((mat.textos || []).map((t) => t.id));
      const dist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
      const weeksSeen = new Set<number>();
      let matSem9 = 0;
      let matSem18 = 0;

      mat.questoes.forEach((q, idx) => {
        expect(q.id).toBeTruthy();
        expect(q.id).toBe(q.qid);
        expect(seenIds.has(q.id!)).toBe(false);
        seenIds.add(q.id!);
        expect(q.num).toBe(idx + 1);
        expect(q.numero).toBe(idx + 1);

        const sem = (q as { semana?: number }).semana;
        if (sem === 9) {
          matSem9 += 1;
        } else if (typeof sem === "number" && sem >= 1 && sem <= 8) {
          matSem18 += 1;
          weeksSeen.add(sem);
        }

        expect(Object.keys(q.alternativas).sort()).toEqual(["A", "B", "C", "D"]);
        for (const alt of ["A", "B", "C", "D"]) {
          expect(q.alternativas[alt].trim().length).toBeGreaterThan(0);
        }
        expect(["A", "B", "C", "D"]).toContain(q.gabarito);
        dist[q.gabarito] += 1;
        expect((q.comentario || "").trim().length).toBeGreaterThan(20);

        if (q.texto_id) {
          expect(textIds.has(q.texto_id)).toBe(true);
        }
      });

      expect(matSem9).toBe(8);
      expect(matSem18).toBe(12);
      expect(weeksSeen.size).toBe(8);
      expect(dist).toEqual({ A: 5, B: 5, C: 5, D: 5 });
      totalSem9 += matSem9;
      totalSem18 += matSem18;
    }

    expect(seenIds.size).toBe(80);
    expect(totalSem9).toBe(32);
    expect(totalSem18).toBe(48);

    const idMap = buildSimuladoQuestionIdMap(normalized);
    expect(idMap.size).toBe(80);
    expect(idMap.get("portugues:0")).toEqual({
      canonicalId: "pt8_q01",
      legacyId: "pt8_q01",
      globalNum: 1,
    });
    expect(idMap.get("matematica:19")).toEqual({
      canonicalId: "mat8_q20",
      legacyId: "mat8_q20",
      globalNum: 80,
    });

    const resumos = entry!.getResumos();
    expect(resumos).not.toBeNull();
    expect(Object.keys(resumos!).sort()).toEqual(["especificos", "gerais", "matematica", "portugues"]);
    for (const k of ["portugues", "especificos", "gerais", "matematica"]) {
      const section = resumos?.[k];
      expect(section).toBeDefined();
      expect(section?.content?.trim().length ?? 0).toBeGreaterThan(500);
    }

    expect(dataSrc).not.toMatch(/prova-auto\/(?:1[0-2]|[1-9])\.pdf/);
    expect(dataSrc).not.toContain("(__)");
  });
});
