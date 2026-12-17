import { describe, expect, it } from "vitest";
import {
  convertLegacyQuizToDocState,
  hydrateChecklistWithLegacyQuizzes,
  mergeChecklistForPush,
  mergeCloudAndLocalChecklist,
  mergeSimuladoState,
} from "../legacyQuizBridge";
import type { ChecklistState } from "@/types";

describe("legacyQuizBridge", () => {
  it("converte _quizzes legado para _quizStore nos escopos final e rich_final", () => {
    const converted = convertLegacyQuizToDocState({
      total: 10,
      answers: { "1": "A", "5": "C" },
      checkedMap: { "1": true, "5": true },
      eliminated: { "5_A": true, "5_B": false },
      hideCommMap: { "1": false },
      submitted: true,
    });

    expect(converted.mcAnswers).toEqual({
      final_q1: "A",
      rich_final_q1: "A",
      final_q5: "C",
      rich_final_q5: "C",
    });
    expect(converted.mcChecked).toEqual({
      final_q1: true,
      rich_final_q1: true,
      final_q5: true,
      rich_final_q5: true,
    });
    expect(converted.mcEliminated).toEqual({
      final_q5_A: true,
      rich_final_q5_A: true,
    });
    expect(converted.mcOpenCommentary).toEqual({
      final_q1: true,
      rich_final_q1: true,
    });
    expect(converted.mcSubmittedAll).toBe(true);
  });

  it("não sobrescreve respostas existentes em _quizStore e preserva checkpoints por eixo", () => {
    const converted = convertLegacyQuizToDocState(
      {
        answers: { "1": "A", "2": "D" },
        checkedMap: { "1": true, "2": true },
        submitted: true,
      },
      {
        mcAnswers: { final_q1: "B", rich_axis_1_q1: "C" },
        mcChecked: { final_q1: true, rich_axis_1_q1: true },
        mcSubmittedAll: false,
      }
    );

    expect(converted.mcAnswers?.final_q1).toBe("B");
    expect(converted.mcAnswers?.rich_final_q1).toBe("A");
    expect(converted.mcAnswers?.final_q2).toBe("D");
    expect(converted.mcAnswers?.rich_axis_1_q1).toBe("C");
    expect(converted.mcSubmittedAll).toBe(false);
  });

  it("hidrata _quizStore sem apagar _quizzes original", () => {
    const input: ChecklistState = {
      w3_port: true,
      _quizzes: {
        w3_port_doc0: {
          answers: { "2": "C", "10": "C" },
          checkedMap: { "2": true, "10": true },
          eliminated: { "10_A": true },
          submitted: true,
        },
      },
    };

    const hydrated = hydrateChecklistWithLegacyQuizzes(input);

    expect(hydrated._quizzes?.w3_port_doc0?.answers).toEqual({ "2": "C", "10": "C" });
    expect(hydrated._quizStore?.w3_port_doc0?.mcAnswers?.final_q2).toBe("C");
    expect(hydrated._quizStore?.w3_port_doc0?.mcAnswers?.rich_final_q10).toBe("C");
    expect(hydrated._quizStore?.w3_port_doc0?.mcEliminated?.rich_final_q10_A).toBe(true);
  });

  it("mergeCloudAndLocalChecklist prioriza nuvem e mescla _axesProgress e _quizzes", () => {
    const local: ChecklistState = {
      _theme: "dark",
      _activeMonth: 1,
      _axesProgress: {
        w4_port_doc0: { completedAxes: ["eixo-1"], lastStep: "eixo-1" },
      },
      _quizStore: {
        w4_port_doc0: { mcAnswers: { rich_axis_1_q1: "B" }, mcChecked: { rich_axis_1_q1: true } },
      },
    };

    const cloud: ChecklistState = {
      w3_port: true,
      _theme: "light",
      _activeMonth: 2,
      _axesProgress: {
        w4_port_doc0: { completedAxes: ["eixo-2"], lastStep: "eixo-2" },
      },
      _quizzes: {
        w4_esp_doc0: {
          answers: { "1": "A" },
          checkedMap: { "1": true },
          submitted: true,
        },
      },
    };

    const merged = mergeCloudAndLocalChecklist(local, cloud);

    expect(merged.w3_port).toBe(true);
    expect(merged._theme).toBe("light");
    expect(merged._activeMonth).toBe(2);
    expect(merged._axesProgress?.w4_port_doc0?.completedAxes).toEqual(["eixo-1", "eixo-2"]);
    expect(merged._quizStore?.w4_port_doc0?.mcAnswers?.rich_axis_1_q1).toBe("B");
    expect(merged._quizStore?.w4_esp_doc0?.mcAnswers?.final_q1).toBe("A");
    expect(merged._quizStore?.w4_esp_doc0?.mcAnswers?.rich_final_q1).toBe("A");
  });

  it("preserva simulados respondidos localmente ao mesclar com a nuvem", () => {
    const local: ChecklistState = {
      _simulados: {
        "simulado-sem-01-04": {
          answers: { pt3_q1: "A", pt3_q2: "C" },
          eliminated: { pt3_q1_B: true },
          corrected: false,
          correctedMaterias: { portugues: true },
          elapsedSeconds: 320,
        },
        "simulado-sem-01-03": {
          answers: { pt2_q1: "B" },
          eliminated: {},
          corrected: false,
          correctedMaterias: {},
          elapsedSeconds: 10,
        },
      },
    };

    const cloud: ChecklistState = {
      _simulados: {
        "simulado-sem-01-03": {
          answers: { pt2_q1: "A", pt2_q2: "D" },
          eliminated: {},
          corrected: true,
          correctedMaterias: { portugues: true },
          elapsedSeconds: 500,
        },
      },
    };

    const merged = mergeCloudAndLocalChecklist(local, cloud);

    expect(merged._simulados?.["simulado-sem-01-04"]?.answers).toEqual({ pt3_q1: "A", pt3_q2: "C" });
    expect(merged._simulados?.["simulado-sem-01-04"]?.correctedMaterias).toEqual({ portugues: true });
    expect(merged._simulados?.["simulado-sem-01-03"]?.answers).toEqual({ pt2_q1: "A", pt2_q2: "D" });
    expect(merged._simulados?.["simulado-sem-01-03"]?.corrected).toBe(true);
  });

  it("mergeAxesProgress faz união dos eixos e escolhe lastStep/completedAt do timestamp mais recente", () => {
    const localNewer = mergeCloudAndLocalChecklist(
      {
        _axesProgress: {
          w5_rlm_doc0: {
            completedAxes: ["eixo-1", "eixo-2", "eixo-3"],
            lastStep: "eixo-4",
            completedAt: "2026-11-26T23:35:00.000Z",
          },
        },
      },
      {
        _axesProgress: {
          w5_rlm_doc0: {
            completedAxes: ["eixo-1", "eixo-4"],
            lastStep: "eixo-2",
            completedAt: "2026-11-26T23:27:00.000Z",
          },
        },
      }
    );

    expect(localNewer._axesProgress?.w5_rlm_doc0?.completedAxes).toEqual([
      "eixo-1",
      "eixo-2",
      "eixo-3",
      "eixo-4",
    ]);
    expect(localNewer._axesProgress?.w5_rlm_doc0?.lastStep).toBe("eixo-4");
    expect(localNewer._axesProgress?.w5_rlm_doc0?.completedAt).toBe("2026-11-26T23:35:00.000Z");

    const cloudNewer = mergeCloudAndLocalChecklist(
      {
        _axesProgress: {
          w5_rlm_doc0: {
            completedAxes: ["eixo-1"],
            lastStep: "eixo-2",
            completedAt: "2026-11-26T23:20:00.000Z",
          },
        },
      },
      {
        _axesProgress: {
          w5_rlm_doc0: {
            completedAxes: ["eixo-1", "eixo-2"],
            lastStep: "eixo-3",
            completedAt: "2026-11-26T23:30:00.000Z",
          },
        },
      }
    );

    expect(cloudNewer._axesProgress?.w5_rlm_doc0?.completedAxes).toEqual(["eixo-1", "eixo-2"]);
    expect(cloudNewer._axesProgress?.w5_rlm_doc0?.lastStep).toBe("eixo-3");
    expect(cloudNewer._axesProgress?.w5_rlm_doc0?.completedAt).toBe("2026-11-26T23:30:00.000Z");
  });

  it("compacta mapas vazios em _quizStore durante a mescla", () => {
    const merged = mergeCloudAndLocalChecklist(
      {
        _quizStore: {
          w5_rlm_doc0: {
            mcAnswers: { axis_1_q1: "A" },
            mcChecked: {},
            mcEliminated: {},
            wsInputs: {},
          },
        },
      },
      {
        _quizStore: {
          w5_rlm_doc0: {
            mcChecked: { axis_1_q1: true },
            innerChecks: {},
          },
        },
      }
    );

    expect(merged._quizStore?.w5_rlm_doc0).toEqual({
      mcAnswers: { axis_1_q1: "A" },
      mcChecked: { axis_1_q1: true },
    });
  });

  it("preserva e mescla clsAnswers e clsChecked de laboratórios classifier na nuvem", () => {
    const merged = mergeCloudAndLocalChecklist(
      {
        _quizStore: {
          w5_port_doc1: {
            clsAnswers: { f1__b1: "Sujeito Simples", f1__b2: "Verbo Transitivo Direto" },
            clsChecked: { f1: true },
          },
        },
      },
      {
        _quizStore: {
          w5_port_doc1: {
            clsAnswers: { f2__b1: "Oração Coordenada Assindética" },
            clsChecked: { f2: true },
          },
        },
      }
    );

    expect(merged._quizStore?.w5_port_doc1).toEqual({
      clsAnswers: {
        f1__b1: "Sujeito Simples",
        f1__b2: "Verbo Transitivo Direto",
        f2__b1: "Oração Coordenada Assindética",
      },
      clsChecked: {
        f1: true,
        f2: true,
      },
    });
  });

  it("mergeSimuladoState preserva correctedMaterias true e resolve conflitos de resposta por updatedAt", () => {
    const staleDevice = {
      answers: { pt_q01: "A", matematica_q1: "B" },
      eliminated: {},
      corrected: false,
      correctedMaterias: {},
      elapsedSeconds: 300,
      updatedAt: 1000,
    };
    const newerDevice = {
      answers: { pt_q01: "C", matematica_q1: "D" },
      eliminated: {},
      corrected: false,
      correctedMaterias: { portugues: true },
      subjectCorrectedAt: { portugues: 2000 },
      elapsedSeconds: 450,
      updatedAt: 2000,
    };

    const merged = mergeSimuladoState(staleDevice, newerDevice);
    expect(merged?.answers).toEqual({ pt_q01: "C", matematica_q1: "D" });
    expect(merged?.correctedMaterias).toEqual({ portugues: true });
    expect(merged?.elapsedSeconds).toBe(450);

    // Mesmo quando quem tem correctedMaterias está com menos respostas, true jamais é apagado por false
    const withFalseFlag = {
      answers: { pt_q01: "A", matematica_q1: "B", matematica_q2: "C", matematica_q3: "D" },
      eliminated: {},
      corrected: false,
      correctedMaterias: { portugues: false },
      elapsedSeconds: 100,
      updatedAt: 2500,
    };
    const mergedPreservingTrue = mergeSimuladoState(withFalseFlag, newerDevice);
    expect(mergedPreservingTrue?.correctedMaterias).toEqual({ portugues: true });
  });

  it("mergeSimuladoState respeita resetAt contra abas antigas mas preserva edições mais novas", () => {
    const preResetStale = {
      answers: { pt_q01: "A", pt_q02: "B", pt_q03: "C" },
      eliminated: { pt_q01_D: true },
      corrected: true,
      correctedMaterias: { portugues: true },
      elapsedSeconds: 900,
      updatedAt: 1000,
    };
    const resetDone = {
      answers: {},
      eliminated: {},
      corrected: false,
      correctedMaterias: {},
      elapsedSeconds: 0,
      updatedAt: 2000,
      resetAt: 2000,
    };

    const afterReset = mergeSimuladoState(preResetStale, resetDone);
    expect(afterReset?.answers).toEqual({});
    expect(afterReset?.corrected).toBe(false);
    expect(afterReset?.elapsedSeconds).toBe(0);

    // Após o reset, usuário responde uma nova questão em T=3000; aba pré-reset (T=1000) não restaura dados antigos
    const postResetWork = {
      answers: { pt_q01: "D" },
      eliminated: {},
      corrected: false,
      correctedMaterias: {},
      elapsedSeconds: 20,
      updatedAt: 3000,
      resetAt: 2000,
    };
    const mergedPost = mergeSimuladoState(preResetStale, postResetWork);
    expect(mergedPost?.answers).toEqual({ pt_q01: "D" });
    expect(mergedPost?.elapsedSeconds).toBe(20);
  });

  it("mergeSimuladoState respeita subjectResets e permite re-correção posterior", () => {
    const staleBeforeSubjectReset = {
      answers: { pt_q01: "A", matematica_q1: "B" },
      eliminated: { pt_q01_C: true },
      corrected: true,
      correctedMaterias: { portugues: true, matematica: true },
      elapsedSeconds: 600,
      updatedAt: 1000,
    };
    const subjectReset = {
      answers: { matematica_q1: "B" },
      eliminated: {},
      corrected: false,
      correctedMaterias: { matematica: true },
      subjectResets: { portugues: { at: 2000, qids: ["pt_q01", "q1"] } },
      elapsedSeconds: 610,
      updatedAt: 2000,
    };

    const mergedAfterSubjReset = mergeSimuladoState(staleBeforeSubjectReset, subjectReset);
    expect(mergedAfterSubjReset?.answers).toEqual({ matematica_q1: "B" });
    expect(mergedAfterSubjReset?.eliminated).toEqual({});
    expect(mergedAfterSubjReset?.correctedMaterias).toEqual({ matematica: true });
    expect(mergedAfterSubjReset?.corrected).toBe(false);

    // Depois usuário refaz português e corrige novamente em T=3000
    const reCorrected = {
      answers: { pt_q01: "E", matematica_q1: "B" },
      eliminated: {},
      corrected: true,
      correctedMaterias: { portugues: true, matematica: true },
      subjectResets: { portugues: { at: 2000, qids: ["pt_q01", "q1"] } },
      subjectCorrectedAt: { portugues: 3000 },
      elapsedSeconds: 700,
      updatedAt: 3000,
    };
    const mergedAfterReCorr = mergeSimuladoState(staleBeforeSubjectReset, reCorrected);
    expect(mergedAfterReCorr?.answers).toEqual({ pt_q01: "E", matematica_q1: "B" });
    expect(mergedAfterReCorr?.correctedMaterias).toEqual({ portugues: true, matematica: true });
    expect(mergedAfterReCorr?.corrected).toBe(true);
  });

  it("reconcilia simulado-sem-01-02 com revisao_simulado_v1 e protege blocos remotos em mergeChecklistForPush", () => {
    const localTab: ChecklistState = {
      w5_port: false,
      _simulados: {
        "simulado-sem-01-02": {
          answers: { pt_q01: "A" },
          eliminated: {},
          corrected: false,
          correctedMaterias: { portugues: true },
          elapsedSeconds: 200,
          updatedAt: 3000,
        },
      },
    };
    const cloudRow: ChecklistState = {
      w5_port: true,
      _simulados: {
        revisao_simulado_v1: {
          answers: { q19: "C" },
          eliminated: {},
          corrected: false,
          correctedMaterias: { matematica: true },
          elapsedSeconds: 350,
          updatedAt: 2000,
        },
      },
    };

    const merged = mergeChecklistForPush(localTab, cloudRow, {
      preferLocalTopLevel: false,
      preferLocalQuizStore: false,
    });

    expect(merged.w5_port).toBe(true);
    expect(merged._simulados?.["simulado-sem-01-02"]?.answers).toEqual({ pt_q01: "A", q19: "C" });
    expect(merged._simulados?.["simulado-sem-01-02"]?.correctedMaterias).toEqual({
      portugues: true,
      matematica: true,
    });
    expect(merged._simulados?.revisao_simulado_v1?.answers).toEqual({ pt_q01: "A", q19: "C" });
  });

  it("preserva e mescla pairVerdicts, pairReasons e pairChecked em _quizStore na sincronização", () => {
    const localTab: ChecklistState = {
      _quizStore: {
        w8_port_doc1: {
          pairVerdicts: { pd_e1_01: "Proibida" },
          pairReasons: { pd_e1_01: "VTD sem preposição" },
          pairChecked: { pd_e1_01: true },
        },
      },
    };
    const cloudRow: ChecklistState = {
      _quizStore: {
        w8_port_doc1: {
          pairVerdicts: { pd_e1_02: "Obrigatória" },
          pairReasons: { pd_e1_02: "Regência nominal" },
          pairChecked: { pd_e1_02: true },
        },
      },
    };

    const merged = mergeChecklistForPush(localTab, cloudRow, {
      preferLocalQuizStore: true,
    });

    expect(merged._quizStore?.w8_port_doc1?.pairVerdicts).toEqual({
      pd_e1_01: "Proibida",
      pd_e1_02: "Obrigatória",
    });
    expect(merged._quizStore?.w8_port_doc1?.pairReasons).toEqual({
      pd_e1_01: "VTD sem preposição",
      pd_e1_02: "Regência nominal",
    });
    expect(merged._quizStore?.w8_port_doc1?.pairChecked).toEqual({
      pd_e1_01: true,
      pd_e1_02: true,
    });
  });
});
