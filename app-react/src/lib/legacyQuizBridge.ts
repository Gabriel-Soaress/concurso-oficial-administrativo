import type {
  ChecklistState,
  DocAxisProgress,
  LegacyQuizEntry,
  QuizDocState,
  SimuladoState,
  SimuladoSubjectResetInfo,
} from "@/types";
import { mergeStudyTimeStats } from "./studyTime";
import {
  countRealSimuladoAnswers,
  sanitizeSimuladoAnswers,
  sanitizeSimuladoEliminated,
} from "./simuladoIds";

/**
 * Converte uma entrada legada de `_quizzes[docId]` (usada pelo index.html)
 * para o formato `QuizDocState` usado pelo app React (`_quizStore[docId]`),
 * populando os escopos `final_q*` (LessonPage) e `rich_final_q*` (RichLessonView)
 * sem jamais sobrescrever respostas mais recentes já registradas no React.
 */
export function convertLegacyQuizToDocState(
  legacy: LegacyQuizEntry | undefined,
  existing?: QuizDocState
): QuizDocState {
  const base: QuizDocState = existing ? { ...existing } : {};
  const mcAnswers: Record<string, string> = { ...(base.mcAnswers || {}) };
  const mcChecked: Record<string, boolean> = { ...(base.mcChecked || {}) };
  const mcEliminated: Record<string, boolean> = { ...(base.mcEliminated || {}) };
  const mcOpenCommentary: Record<string, boolean> = { ...(base.mcOpenCommentary || {}) };

  if (legacy) {
    if (legacy.answers) {
      for (const [qNum, ans] of Object.entries(legacy.answers)) {
        if (!ans) continue;
        const cleanNum = String(qNum).trim();
        for (const scope of ["final", "rich_final"] as const) {
          const k = `${scope}_q${cleanNum}`;
          if (!(k in mcAnswers)) {
            mcAnswers[k] = String(ans);
          }
        }
      }
    }

    if (legacy.checkedMap) {
      for (const [qNum, checked] of Object.entries(legacy.checkedMap)) {
        if (!checked) continue;
        const cleanNum = String(qNum).trim();
        for (const scope of ["final", "rich_final"] as const) {
          const k = `${scope}_q${cleanNum}`;
          if (!(k in mcChecked)) {
            mcChecked[k] = true;
          }
          if (!(k in mcOpenCommentary) && legacy.hideCommMap?.[cleanNum] === false) {
            mcOpenCommentary[k] = true;
          }
        }
      }
    }

    if (legacy.eliminated) {
      for (const [rawKey, isElim] of Object.entries(legacy.eliminated)) {
        if (!isElim) continue;
        const m = String(rawKey).trim().match(/^(\d+)_([A-Ea-e])$/);
        if (!m) continue;
        const qNum = m[1];
        const letter = m[2].toUpperCase();
        for (const scope of ["final", "rich_final"] as const) {
          const k = `${scope}_q${qNum}_${letter}`;
          if (!(k in mcEliminated)) {
            mcEliminated[k] = true;
          }
        }
      }
    }
  }

  return {
    ...base,
    mcAnswers,
    mcChecked,
    mcEliminated,
    ...(Object.keys(mcOpenCommentary).length > 0 ? { mcOpenCommentary } : {}),
    mcSubmittedAll: base.mcSubmittedAll ?? Boolean(legacy?.submitted),
  };
}

/**
 * Hidrata `checklist._quizStore` a partir de `checklist._quizzes`, preservando
 * integralmente `checklist._quizzes` para retrocompatibilidade com o site legado.
 */
export function hydrateChecklistWithLegacyQuizzes(checklist: ChecklistState): ChecklistState {
  const legacyQuizzes = checklist._quizzes;
  if (!legacyQuizzes || typeof legacyQuizzes !== "object") {
    return checklist;
  }

  const nextQuizStore: Record<string, QuizDocState> = { ...(checklist._quizStore || {}) };
  let changed = false;

  for (const [docId, legacyEntry] of Object.entries(legacyQuizzes)) {
    if (!legacyEntry || typeof legacyEntry !== "object") continue;
    const prevDoc = nextQuizStore[docId];
    const converted = convertLegacyQuizToDocState(legacyEntry, prevDoc);
    nextQuizStore[docId] = converted;
    changed = true;
  }

  if (!changed) return checklist;

  return {
    ...checklist,
    _quizStore: nextQuizStore,
  };
}

function compactQuizDocState(doc: QuizDocState): QuizDocState {
  const compact: QuizDocState = {};
  const mapKeys = [
    "mcAnswers",
    "mcChecked",
    "mcEliminated",
    "mcOpenCommentary",
    "wsInputs",
    "wsChecked",
    "clsAnswers",
    "clsChecked",
    "pairVerdicts",
    "pairReasons",
    "pairChecked",
    "innerChecks",
  ] as const;

  for (const key of mapKeys) {
    const val = doc[key];
    if (val && Object.keys(val).length > 0) {
      (compact as Record<string, unknown>)[key] = val;
    }
  }

  if (typeof doc.mcSubmittedAll === "boolean") compact.mcSubmittedAll = doc.mcSubmittedAll;
  if (typeof doc.wsSubmittedAll === "boolean") compact.wsSubmittedAll = doc.wsSubmittedAll;
  if (typeof doc.wsRevealedAll === "boolean") compact.wsRevealedAll = doc.wsRevealedAll;

  return compact;
}

function mergeQuizDocState(localDoc: QuizDocState = {}, cloudDoc: QuizDocState = {}): QuizDocState {
  return compactQuizDocState({
    ...localDoc,
    ...cloudDoc,
    mcAnswers: { ...(localDoc.mcAnswers || {}), ...(cloudDoc.mcAnswers || {}) },
    mcChecked: { ...(localDoc.mcChecked || {}), ...(cloudDoc.mcChecked || {}) },
    mcEliminated: { ...(localDoc.mcEliminated || {}), ...(cloudDoc.mcEliminated || {}) },
    mcOpenCommentary: { ...(localDoc.mcOpenCommentary || {}), ...(cloudDoc.mcOpenCommentary || {}) },
    wsInputs: { ...(localDoc.wsInputs || {}), ...(cloudDoc.wsInputs || {}) },
    wsChecked: { ...(localDoc.wsChecked || {}), ...(cloudDoc.wsChecked || {}) },
    clsAnswers: { ...(localDoc.clsAnswers || {}), ...(cloudDoc.clsAnswers || {}) },
    clsChecked: { ...(localDoc.clsChecked || {}), ...(cloudDoc.clsChecked || {}) },
    pairVerdicts: { ...(localDoc.pairVerdicts || {}), ...(cloudDoc.pairVerdicts || {}) },
    pairReasons: { ...(localDoc.pairReasons || {}), ...(cloudDoc.pairReasons || {}) },
    pairChecked: { ...(localDoc.pairChecked || {}), ...(cloudDoc.pairChecked || {}) },
    innerChecks: { ...(localDoc.innerChecks || {}), ...(cloudDoc.innerChecks || {}) },
  });
}

function parseIsoTimeMs(iso?: string): number {
  if (!iso) return NaN;
  const ms = Date.parse(iso);
  return Number.isFinite(ms) ? ms : NaN;
}

function mergeAxesProgress(
  localAxes: Record<string, DocAxisProgress> = {},
  cloudAxes: Record<string, DocAxisProgress> = {}
): Record<string, DocAxisProgress> {
  const allDocIds = new Set([...Object.keys(localAxes), ...Object.keys(cloudAxes)]);
  const merged: Record<string, DocAxisProgress> = {};
  for (const docId of allDocIds) {
    const l = localAxes[docId];
    const c = cloudAxes[docId];
    const completed = Array.from(new Set([...(l?.completedAxes || []), ...(c?.completedAxes || [])]));

    const lMs = parseIsoTimeMs(l?.completedAt);
    const cMs = parseIsoTimeMs(c?.completedAt);

    let preferLocal = false;
    if (!Number.isNaN(lMs) && !Number.isNaN(cMs)) {
      preferLocal = lMs !== cMs ? lMs > cMs : (l?.completedAxes?.length || 0) > (c?.completedAxes?.length || 0);
    } else if (!Number.isNaN(lMs)) {
      preferLocal = true;
    } else if (!Number.isNaN(cMs)) {
      preferLocal = false;
    } else {
      preferLocal = (l?.completedAxes?.length || 0) > (c?.completedAxes?.length || 0);
    }

    const base = preferLocal ? { ...(c || {}), ...(l || {}) } : { ...(l || {}), ...(c || {}) };
    merged[docId] = {
      ...base,
      completedAxes: completed,
    };
  }
  return merged;
}

function sanitizeCorrectedMaterias(map?: Record<string, boolean>): Record<string, boolean> {
  const clean: Record<string, boolean> = {};
  if (!map) return clean;
  for (const [k, v] of Object.entries(map)) {
    if (v === true) clean[k] = true;
  }
  return clean;
}

function sanitizeSubjectResets(
  resets?: Record<string, SimuladoSubjectResetInfo>
): Record<string, SimuladoSubjectResetInfo> | undefined {
  if (!resets || typeof resets !== "object") return undefined;
  const clean: Record<string, SimuladoSubjectResetInfo> = {};
  for (const [k, v] of Object.entries(resets)) {
    if (
      v &&
      typeof v.at === "number" &&
      Number.isFinite(v.at) &&
      v.at > 0 &&
      Array.isArray(v.qids)
    ) {
      clean[k] = {
        at: v.at,
        qids: v.qids.filter((id) => typeof id === "string" && id.length > 0),
      };
    }
  }
  return Object.keys(clean).length > 0 ? clean : undefined;
}

function sanitizeSubjectCorrectedAt(
  correctedAt?: Record<string, number>
): Record<string, number> | undefined {
  if (!correctedAt || typeof correctedAt !== "object") return undefined;
  const clean: Record<string, number> = {};
  for (const [k, v] of Object.entries(correctedAt)) {
    if (typeof v === "number" && Number.isFinite(v) && v > 0) {
      clean[k] = v;
    }
  }
  return Object.keys(clean).length > 0 ? clean : undefined;
}

/**
 * Normaliza um `SimuladoState`, removendo respostas `undefined`/vazias e campos inválidos.
 */
export function sanitizeSimuladoState(sim: SimuladoState): SimuladoState {
  const base: SimuladoState = {
    answers: sanitizeSimuladoAnswers(sim.answers),
    eliminated: sanitizeSimuladoEliminated(sim.eliminated),
    corrected: Boolean(sim.corrected),
    correctedMaterias: sanitizeCorrectedMaterias(sim.correctedMaterias),
    elapsedSeconds:
      typeof sim.elapsedSeconds === "number" && Number.isFinite(sim.elapsedSeconds)
        ? Math.max(0, sim.elapsedSeconds)
        : 0,
  };
  if (typeof sim.updatedAt === "number" && Number.isFinite(sim.updatedAt) && sim.updatedAt > 0) {
    base.updatedAt = sim.updatedAt;
  }
  if (typeof sim.resetAt === "number" && Number.isFinite(sim.resetAt) && sim.resetAt > 0) {
    base.resetAt = sim.resetAt;
  }
  const cleanResets = sanitizeSubjectResets(sim.subjectResets);
  if (cleanResets) base.subjectResets = cleanResets;
  const cleanCorrAt = sanitizeSubjectCorrectedAt(sim.subjectCorrectedAt);
  if (cleanCorrAt) base.subjectCorrectedAt = cleanCorrAt;
  return base;
}

function filterSideBySubjectResets(
  side: SimuladoState,
  mergedSubjectResets: Record<string, SimuladoSubjectResetInfo>
): { answers: Record<string, string>; eliminated: Record<string, boolean> } {
  const answers = { ...sanitizeSimuladoAnswers(side.answers) };
  const eliminated = { ...sanitizeSimuladoEliminated(side.eliminated) };
  const sideUpd = typeof side.updatedAt === "number" ? side.updatedAt : 0;

  for (const [matKey, info] of Object.entries(mergedSubjectResets)) {
    const sideKnownResetAt = side.subjectResets?.[matKey]?.at ?? 0;
    if (sideKnownResetAt < info.at && info.at > sideUpd) {
      for (const qid of info.qids) {
        delete answers[qid];
        const prefix = `${qid}_`;
        for (const eKey of Object.keys(eliminated)) {
          if (eKey.startsWith(prefix)) {
            delete eliminated[eKey];
          }
        }
      }
    }
  }

  return { answers, eliminated };
}

/**
 * Mescla dois estados de simulado (`local` e `cloud`) preservando `correctedMaterias`
 * verdadeiras, resolvendo conflitos por `updatedAt` e respeitando `resetAt` / `subjectResets`.
 */
export function mergeSimuladoState(
  localSim?: SimuladoState,
  cloudSim?: SimuladoState
): SimuladoState | undefined {
  if (!localSim) return cloudSim ? sanitizeSimuladoState(cloudSim) : undefined;
  if (!cloudSim) return sanitizeSimuladoState(localSim);

  const localClean = sanitizeSimuladoState(localSim);
  const cloudClean = sanitizeSimuladoState(cloudSim);

  const localReset = localClean.resetAt ?? 0;
  const cloudReset = cloudClean.resetAt ?? 0;
  const localUpd = localClean.updatedAt ?? 0;
  const cloudUpd = cloudClean.updatedAt ?? 0;

  if (localReset > 0 && localReset >= cloudUpd && localReset > cloudReset) {
    return localClean;
  }
  if (cloudReset > 0 && cloudReset >= localUpd && cloudReset > localReset) {
    return cloudClean;
  }

  const mergedSubjectResets: Record<string, SimuladoSubjectResetInfo> = {};
  const allResetMats = new Set([
    ...Object.keys(localClean.subjectResets || {}),
    ...Object.keys(cloudClean.subjectResets || {}),
  ]);
  for (const matKey of allResetMats) {
    const lReset = localClean.subjectResets?.[matKey];
    const cReset = cloudClean.subjectResets?.[matKey];
    if (lReset && (!cReset || lReset.at >= cReset.at)) {
      mergedSubjectResets[matKey] = lReset;
    } else if (cReset) {
      mergedSubjectResets[matKey] = cReset;
    }
  }

  const localFiltered = filterSideBySubjectResets(localClean, mergedSubjectResets);
  const cloudFiltered = filterSideBySubjectResets(cloudClean, mergedSubjectResets);

  let preferLocal = false;
  if (localUpd !== cloudUpd) {
    preferLocal = localUpd > cloudUpd;
  } else {
    const localCount = countRealSimuladoAnswers(localFiltered.answers);
    const cloudCount = countRealSimuladoAnswers(cloudFiltered.answers);
    if (localCount !== cloudCount) {
      preferLocal = localCount > cloudCount;
    } else {
      preferLocal =
        Object.keys(localClean.correctedMaterias).length >
        Object.keys(cloudClean.correctedMaterias).length;
    }
  }

  const answers = preferLocal
    ? { ...cloudFiltered.answers, ...localFiltered.answers }
    : { ...localFiltered.answers, ...cloudFiltered.answers };
  const eliminated = preferLocal
    ? { ...cloudFiltered.eliminated, ...localFiltered.eliminated }
    : { ...localFiltered.eliminated, ...cloudFiltered.eliminated };

  const mergedSubjectCorrAt: Record<string, number> = {};
  const allCorrAtKeys = new Set([
    ...Object.keys(localClean.subjectCorrectedAt || {}),
    ...Object.keys(cloudClean.subjectCorrectedAt || {}),
  ]);
  for (const matKey of allCorrAtKeys) {
    const maxTs = Math.max(
      localClean.subjectCorrectedAt?.[matKey] ?? 0,
      cloudClean.subjectCorrectedAt?.[matKey] ?? 0
    );
    if (maxTs > 0) mergedSubjectCorrAt[matKey] = maxTs;
  }

  const allCorrKeys = new Set([
    ...Object.keys(localClean.correctedMaterias),
    ...Object.keys(cloudClean.correctedMaterias),
  ]);
  const mergedCorrectedMaterias: Record<string, boolean> = {};
  let anyMatInvalidated = false;

  const isSideCorrValid = (hasTrue: boolean, side: SimuladoState, sideUpd: number, matKey: string) => {
    if (!hasTrue) return false;
    const resetInfo = mergedSubjectResets[matKey];
    if (!resetInfo) return true;
    const sideKnownResetAt = side.subjectResets?.[matKey]?.at ?? 0;
    if (sideKnownResetAt >= resetInfo.at) return true;
    const sideCorrTs = side.subjectCorrectedAt?.[matKey] ?? sideUpd;
    return sideCorrTs > resetInfo.at;
  };

  for (const matKey of allCorrKeys) {
    const lTrue = localClean.correctedMaterias[matKey] === true;
    const cTrue = cloudClean.correctedMaterias[matKey] === true;
    if (
      isSideCorrValid(lTrue, localClean, localUpd, matKey) ||
      isSideCorrValid(cTrue, cloudClean, cloudUpd, matKey)
    ) {
      mergedCorrectedMaterias[matKey] = true;
    } else if (lTrue || cTrue) {
      anyMatInvalidated = true;
    }
  }

  const unrecoveredSubjectReset = Object.keys(mergedSubjectResets).some(
    (matKey) => !mergedCorrectedMaterias[matKey]
  );
  const mergedCorrected =
    anyMatInvalidated || unrecoveredSubjectReset
      ? !unrecoveredSubjectReset && Boolean(preferLocal ? localClean.corrected : cloudClean.corrected)
      : Boolean(localClean.corrected || cloudClean.corrected);

  const mergedUpdatedAt = Math.max(localUpd, cloudUpd);
  const mergedResetAt = Math.max(localReset, cloudReset);

  const result: SimuladoState = {
    answers,
    eliminated,
    corrected: mergedCorrected,
    correctedMaterias: mergedCorrectedMaterias,
    elapsedSeconds: Math.max(localClean.elapsedSeconds, cloudClean.elapsedSeconds),
  };
  if (mergedUpdatedAt > 0) result.updatedAt = mergedUpdatedAt;
  if (mergedResetAt > 0) result.resetAt = mergedResetAt;
  if (Object.keys(mergedSubjectResets).length > 0) result.subjectResets = mergedSubjectResets;
  if (Object.keys(mergedSubjectCorrAt).length > 0) result.subjectCorrectedAt = mergedSubjectCorrAt;
  return result;
}

function mergeSimuladosMap(
  localSims?: Record<string, SimuladoState>,
  cloudSims?: Record<string, SimuladoState>
): Record<string, SimuladoState> | undefined {
  if (!localSims && !cloudSims) return undefined;
  const allIds = new Set([...Object.keys(localSims || {}), ...Object.keys(cloudSims || {})]);
  const merged: Record<string, SimuladoState> = {};
  for (const simId of allIds) {
    const m = mergeSimuladoState(localSims?.[simId], cloudSims?.[simId]);
    if (m) merged[simId] = m;
  }
  if (merged["simulado-sem-01-02"] || merged["revisao_simulado_v1"]) {
    const unified = mergeSimuladoState(merged["simulado-sem-01-02"], merged["revisao_simulado_v1"]);
    if (unified) {
      merged["simulado-sem-01-02"] = unified;
      if ("revisao_simulado_v1" in merged) {
        merged["revisao_simulado_v1"] = unified;
      }
    }
  }
  return Object.keys(merged).length > 0 ? merged : undefined;
}

export interface MergeChecklistForPushOptions {
  preferLocalTopLevel?: boolean;
  preferLocalQuizStore?: boolean;
}

function mergeChecklistCore(
  local: ChecklistState,
  cloud: ChecklistState,
  options?: MergeChecklistForPushOptions
): ChecklistState {
  const preferLocalQuizStore = Boolean(options?.preferLocalQuizStore);
  const preferLocalTopLevel = Boolean(options?.preferLocalTopLevel);

  const mergedQuizzes =
    local._quizzes || cloud._quizzes
      ? preferLocalQuizStore
        ? { ...(cloud._quizzes || {}), ...(local._quizzes || {}) }
        : { ...(local._quizzes || {}), ...(cloud._quizzes || {}) }
      : undefined;

  const allDocIds = new Set([
    ...Object.keys(local._quizStore || {}),
    ...Object.keys(cloud._quizStore || {}),
  ]);
  const mergedQuizStore: Record<string, QuizDocState> = {};
  for (const docId of allDocIds) {
    mergedQuizStore[docId] = preferLocalQuizStore
      ? mergeQuizDocState(cloud._quizStore?.[docId], local._quizStore?.[docId])
      : mergeQuizDocState(local._quizStore?.[docId], cloud._quizStore?.[docId]);
  }

  const mergedAxes =
    local._axesProgress || cloud._axesProgress
      ? mergeAxesProgress(local._axesProgress, cloud._axesProgress)
      : undefined;

  const mergedStudyTime = mergeStudyTimeStats(local._studyTime, cloud._studyTime);
  const mergedSimulados = mergeSimuladosMap(local._simulados, cloud._simulados);

  const combined: ChecklistState = {
    ...(preferLocalTopLevel ? cloud : local),
    ...(preferLocalTopLevel ? local : cloud),
    ...(mergedQuizzes ? { _quizzes: mergedQuizzes } : {}),
    ...(Object.keys(mergedQuizStore).length > 0 ? { _quizStore: mergedQuizStore } : {}),
    ...(mergedAxes ? { _axesProgress: mergedAxes } : {}),
    ...(mergedStudyTime ? { _studyTime: mergedStudyTime } : {}),
    ...(mergedSimulados ? { _simulados: mergedSimulados } : {}),
  };

  return hydrateChecklistWithLegacyQuizzes(combined);
}

/**
 * Mescla o checklist local com o da nuvem dando precedência à nuvem no pull inicial, mantendo
 * intactos `_quizzes`, `_simulados`, `_quizStore`, `_axesProgress` e hidratando
 * entradas legadas de `_quizzes` dentro de `_quizStore`.
 */
export function mergeCloudAndLocalChecklist(
  local: ChecklistState,
  cloud: ChecklistState
): ChecklistState {
  return mergeChecklistCore(local, cloud);
}

/**
 * Mescla estado local com a linha mais recente da nuvem antes de executar um `UPSERT`,
 * impedindo que uma aba desatualizada em outro aparelho sobrescreva progresso recente.
 */
export function mergeChecklistForPush(
  local: ChecklistState,
  cloud: ChecklistState,
  options?: MergeChecklistForPushOptions
): ChecklistState {
  return mergeChecklistCore(local, cloud, options);
}
