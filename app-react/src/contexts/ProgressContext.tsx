import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type {
  ChecklistState,
  DocAxisProgress,
  ExamsDoneState,
  QuizDocState,
  SimuladoState,
  StudyActivityKind,
  StudyTimeStats,
} from "@/types";
import { storage } from "@/services/storage";
import { dbQuery } from "@/services/db";
import { API_ENDPOINT } from "@/config/constants";
import {
  hydrateChecklistWithLegacyQuizzes,
  mergeChecklistForPush,
  mergeCloudAndLocalChecklist,
  mergeSimuladoState,
  sanitizeSimuladoState,
} from "@/lib/legacyQuizBridge";
import {
  PATCH_STUDY_TIME_ONLY_SQL,
  UPSERT_PROGRESS_SQL,
  buildKeepaliveExitRequestBody,
  buildSimuladosPatchKeepaliveBody,
  buildStudyTimeOnlyKeepaliveBody,
  isPlainRecordEqual,
  type ProgressSnapshot,
} from "@/lib/progressSync";
import { addStudyDelta } from "@/lib/studyTime";
import { useAuth } from "./AuthContext";
import { useTheme } from "./ThemeContext";
import { WEEKS_DATA } from "@/data/weeks";

interface RecordStudyTimeOptions {
  flushKeepalive?: boolean;
}

export interface SaveSimuladoOptions {
  syncNow?: boolean;
}

export interface SaveSimuladoResult {
  savedLocal: boolean;
  syncedCloud: boolean;
  reason?: "ok" | "unauthenticated" | "error";
}

interface ProgressContextValue {
  checklist: ChecklistState;
  examsDone: ExamsDoneState;
  collapsedWeeks: Record<number, boolean>;
  activeMonth: 1 | 2 | 3;
  difficultyNotes: string;
  currentWeek: number;
  syncError: string | null;
  isSyncing: boolean;
  studyTime: StudyTimeStats | undefined;
  completedBlocksCount: number;
  totalBlocksCount: number;
  completedExamsCount: number;
  clearSyncError: () => void;
  retrySync: () => Promise<void>;
  refreshFromCloud: () => Promise<boolean>;
  toggleBlock: (blockId: string) => void;
  setBlockDone: (blockId: string, done: boolean) => void;
  toggleWeekCollapse: (weekNum: number) => void;
  setMonthWeeksCollapsed: (month: 1 | 2 | 3, collapsed: boolean) => void;
  setActiveMonth: (month: 1 | 2 | 3) => void;
  toggleExamDone: (examKey: string) => void;
  setDifficultyNotes: (notes: string) => void;
  setCurrentWeek: (weekNum: number) => void;
  getQuizDoc: (docId: string) => QuizDocState;
  updateQuizDoc: (docId: string, updater: (prev: QuizDocState) => QuizDocState) => void;
  getDocAxesProgress: (docId: string) => DocAxisProgress;
  markAxisCompleted: (docId: string, axisId: string, nextStep?: string) => void;
  setLastAxisStep: (docId: string, step: string) => void;
  getSimuladoState: (simId: string) => SimuladoState;
  saveSimuladoState: (
    simId: string,
    next: SimuladoState,
    options?: SaveSimuladoOptions
  ) => Promise<SaveSimuladoResult>;
  recordStudyTime: (
    deltaSeconds: number,
    kind: StudyActivityKind,
    target: string,
    countSession: boolean,
    options?: RecordStudyTimeOptions
  ) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

interface CloudProgressRow {
  checklist: string | ChecklistState | null;
  provas_feitas: string | ExamsDoneState | null;
  notas_dificuldade: string | null;
  semana_atual: number | null;
}

const VISIBILITY_PULL_STALE_MS = 5_000;
const STALE_PUSH_MERGE_MS = 15_000;

function normalizeActiveMonth(value: unknown): 1 | 2 | 3 | null {
  const n = Number(value);
  return n === 2 ? 2 : n === 3 ? 3 : n === 1 ? 1 : null;
}

function hydrateInitialChecklist(): ChecklistState {
  const base = hydrateChecklistWithLegacyQuizzes(storage.getChecklist());
  const localSims = storage.getAllSimuladoStates();
  if (Object.keys(localSims).length === 0) return base;
  const mergedSims = mergeCloudAndLocalChecklist(
    { _simulados: localSims },
    { _simulados: base._simulados }
  )._simulados;
  return {
    ...base,
    ...(mergedSims ? { _simulados: mergedSims } : {}),
  };
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const setThemeRef = useRef(setTheme);
  setThemeRef.current = setTheme;

  const [checklist, setChecklist] = useState<ChecklistState>(() => hydrateInitialChecklist());
  const [examsDone, setExamsDone] = useState<ExamsDoneState>(() => storage.getExamsDone());
  const [collapsedWeeks, setCollapsedWeeks] = useState<Record<number, boolean>>(() =>
    storage.getCollapsedWeeks()
  );
  const [activeMonth, setActiveMonthState] = useState<1 | 2 | 3>(
    () => normalizeActiveMonth(checklist._activeMonth) ?? storage.getActiveMonth()
  );
  const [difficultyNotes, setDifficultyNotesState] = useState<string>("");
  const [currentWeek, setCurrentWeekState] = useState<number>(1);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const syncErrorRef = useRef<string | null>(null);
  syncErrorRef.current = syncError;

  const activeUserIdRef = useRef<number | null>(user?.id ?? null);
  activeUserIdRef.current = user?.id ?? null;
  const prevUserIdRef = useRef<number | null>(user?.id ?? null);

  const hydratedUserIdRef = useRef<number | null>(null);
  const pullInFlightUserRef = useRef<number | null>(null);
  const pullInFlightPromiseRef = useRef<Promise<boolean> | null>(null);
  const lastPullAtRef = useRef<number>(0);
  const pushInFlightRef = useRef(false);
  const pushInFlightPromiseRef = useRef<Promise<boolean> | null>(null);
  const pendingForceRemoteMergeRef = useRef(false);
  const mutationVersionRef = useRef(0);
  const exitFlushedVersionRef = useRef(-1);

  const hasNonStudyTimePendingRef = useRef(false);
  const hasTopLevelPendingRef = useRef(false);
  const hasQuizStorePendingRef = useRef(false);
  const hasAxesPendingRef = useRef(false);
  const hasExamsPendingRef = useRef(false);
  const hasDifficultyNotesPendingRef = useRef(false);
  const hasCurrentWeekPendingRef = useRef(false);
  const dirtySimuladoIdsRef = useRef<Set<string>>(new Set());

  const latestRef = useRef<ProgressSnapshot>({
    checklist,
    examsDone,
    difficultyNotes,
    currentWeek,
  });

  const pushTimerRef = useRef<number | null>(null);
  const hasPendingPushRef = useRef(false);
  const pullSeqRef = useRef(0);

  const clearPendingDirtyFlags = useCallback(() => {
    hasPendingPushRef.current = false;
    hasNonStudyTimePendingRef.current = false;
    hasTopLevelPendingRef.current = false;
    hasQuizStorePendingRef.current = false;
    hasAxesPendingRef.current = false;
    hasExamsPendingRef.current = false;
    hasDifficultyNotesPendingRef.current = false;
    hasCurrentWeekPendingRef.current = false;
    dirtySimuladoIdsRef.current.clear();
  }, []);

  const resetInMemoryProgressState = useCallback(() => {
    if (pushTimerRef.current) {
      window.clearTimeout(pushTimerRef.current);
      pushTimerRef.current = null;
    }
    const emptySnapshot: ProgressSnapshot = {
      checklist: {},
      examsDone: {},
      difficultyNotes: "",
      currentWeek: 1,
    };
    mutationVersionRef.current++;
    exitFlushedVersionRef.current = -1;
    latestRef.current = emptySnapshot;
    setChecklist({});
    setExamsDone({});
    setCollapsedWeeks({});
    setActiveMonthState(1);
    setDifficultyNotesState("");
    setCurrentWeekState(1);
    setSyncError(null);
    pendingForceRemoteMergeRef.current = false;
    lastPullAtRef.current = 0;
    clearPendingDirtyFlags();
  }, [clearPendingDirtyFlags]);

  const pushProgressNow = useCallback(
    async (options?: { forceRemoteMerge?: boolean }): Promise<boolean> => {
      if (!user) return false;
      const targetUserId = user.id;

      if (!options?.forceRemoteMerge && hydratedUserIdRef.current !== targetUserId) {
        return false;
      }

      if (pushTimerRef.current) {
        window.clearTimeout(pushTimerRef.current);
        pushTimerRef.current = null;
      }

      if (pushInFlightPromiseRef.current) {
        hasPendingPushRef.current = true;
        if (options?.forceRemoteMerge) {
          pendingForceRemoteMergeRef.current = true;
        }
        const prevOk = await pushInFlightPromiseRef.current;
        if (activeUserIdRef.current !== targetUserId) return false;
        if (!hasPendingPushRef.current && !pendingForceRemoteMergeRef.current) {
          return prevOk;
        }
        if (pushInFlightPromiseRef.current) {
          return pushInFlightPromiseRef.current;
        }
      }

      const run = (async (): Promise<boolean> => {
        pushInFlightRef.current = true;
        setIsSyncing(true);
        try {
          while (activeUserIdRef.current === targetUserId) {
            const targetVersion = mutationVersionRef.current;

            // Caminho rápido seguro para ticks puros de _studyTime:
            // grava apenas checklist._studyTime sem fazer UPSERT completo de 143 KB nem tocar em _simulados.
            if (
              !hasNonStudyTimePendingRef.current &&
              !options?.forceRemoteMerge &&
              !pendingForceRemoteMergeRef.current &&
              hydratedUserIdRef.current === targetUserId &&
              latestRef.current.checklist._studyTime
            ) {
              await dbQuery(PATCH_STUDY_TIME_ONLY_SQL, [
                targetUserId,
                JSON.stringify(latestRef.current.checklist._studyTime),
              ]);
              if (activeUserIdRef.current !== targetUserId) return false;
              setSyncError(null);
              if (
                mutationVersionRef.current === targetVersion &&
                !hasNonStudyTimePendingRef.current &&
                !pendingForceRemoteMergeRef.current
              ) {
                clearPendingDirtyFlags();
                return true;
              }
              continue;
            }

            const shouldMergeRemote = Boolean(
              options?.forceRemoteMerge ||
                pendingForceRemoteMergeRef.current ||
                hydratedUserIdRef.current !== targetUserId ||
                dirtySimuladoIdsRef.current.size > 0 ||
                Date.now() - lastPullAtRef.current > STALE_PUSH_MERGE_MS
            );

            if (shouldMergeRemote) {
              pendingForceRemoteMergeRef.current = false;
              const res = await dbQuery<CloudProgressRow>(
                "SELECT checklist, provas_feitas, notas_dificuldade, semana_atual FROM concurso_progresso WHERE usuario_id = $1;",
                [targetUserId]
              );
              if (activeUserIdRef.current !== targetUserId) return false;

              const localIndividualSims = storage.getAllSimuladoStates();
              const localChecklistBase =
                Object.keys(localIndividualSims).length > 0
                  ? mergeChecklistForPush(
                      { _simulados: localIndividualSims },
                      latestRef.current.checklist,
                      { preferLocalTopLevel: true, preferLocalQuizStore: true }
                    )
                  : latestRef.current.checklist;

              if (res.rows && res.rows.length > 0) {
                const row = res.rows[0];
                const dbChecklist: ChecklistState =
                  typeof row.checklist === "string"
                    ? JSON.parse(row.checklist)
                    : row.checklist || {};
                const dbProvas: ExamsDoneState =
                  typeof row.provas_feitas === "string"
                    ? JSON.parse(row.provas_feitas)
                    : row.provas_feitas || {};

                const mergedChecklist = mergeChecklistForPush(localChecklistBase, dbChecklist, {
                  preferLocalTopLevel: hasTopLevelPendingRef.current,
                  preferLocalQuizStore: hasQuizStorePendingRef.current,
                });
                const mergedExams: ExamsDoneState = hasExamsPendingRef.current
                  ? { ...dbProvas, ...latestRef.current.examsDone }
                  : { ...latestRef.current.examsDone, ...dbProvas };

                const nextNotes = hasDifficultyNotesPendingRef.current
                  ? latestRef.current.difficultyNotes
                  : (row.notas_dificuldade ?? latestRef.current.difficultyNotes ?? "");
                const nextWeek = hasCurrentWeekPendingRef.current
                  ? latestRef.current.currentWeek
                  : typeof row.semana_atual === "number" &&
                      row.semana_atual >= 1 &&
                      row.semana_atual <= 12
                    ? row.semana_atual
                    : latestRef.current.currentWeek;

                latestRef.current.checklist = mergedChecklist;
                latestRef.current.examsDone = mergedExams;
                latestRef.current.difficultyNotes = nextNotes;
                latestRef.current.currentWeek = nextWeek;

                setChecklist(mergedChecklist);
                setExamsDone(mergedExams);
                setDifficultyNotesState(nextNotes);
                setCurrentWeekState(nextWeek);
                storage.setChecklist(mergedChecklist);
                storage.setExamsDone(mergedExams);

                if (mergedChecklist._simulados && typeof mergedChecklist._simulados === "object") {
                  for (const [simKey, simState] of Object.entries(mergedChecklist._simulados)) {
                    if (simState) storage.setSimuladoState(simKey, simState);
                  }
                }
              } else if (localChecklistBase !== latestRef.current.checklist) {
                latestRef.current.checklist = localChecklistBase;
                setChecklist(localChecklistBase);
                storage.setChecklist(localChecklistBase);
              }

              hydratedUserIdRef.current = targetUserId;
              lastPullAtRef.current = Date.now();
            }

            const snap = { ...latestRef.current };
            await dbQuery(UPSERT_PROGRESS_SQL, [
              targetUserId,
              JSON.stringify(snap.checklist),
              JSON.stringify(snap.examsDone),
              snap.difficultyNotes.trim(),
              snap.currentWeek,
            ]);
            if (activeUserIdRef.current !== targetUserId) return false;

            lastPullAtRef.current = Date.now();
            setSyncError(null);
            if (
              mutationVersionRef.current === targetVersion &&
              !pendingForceRemoteMergeRef.current
            ) {
              clearPendingDirtyFlags();
              return true;
            }
          }
          return false;
        } catch {
          if (activeUserIdRef.current === targetUserId) {
            hasPendingPushRef.current = true;
            setSyncError("Sem conexão com o servidor. Suas alterações foram salvas localmente.");
          }
          return false;
        } finally {
          pushInFlightPromiseRef.current = null;
          pushInFlightRef.current = false;
          setIsSyncing(false);
        }
      })();

      pushInFlightPromiseRef.current = run;
      return run;
    },
    [user, clearPendingDirtyFlags]
  );

  const flushExitKeepalive = useCallback(() => {
    if (!user || hydratedUserIdRef.current !== user.id) return;
    if (!hasPendingPushRef.current && !pushTimerRef.current) return;
    if (exitFlushedVersionRef.current === mutationVersionRef.current) return;

    exitFlushedVersionRef.current = mutationVersionRef.current;
    if (pushTimerRef.current) {
      window.clearTimeout(pushTimerRef.current);
      pushTimerRef.current = null;
    }

    let body: string | null = null;
    if (!hasNonStudyTimePendingRef.current) {
      const studyTime = latestRef.current.checklist._studyTime;
      if (!studyTime) return;
      body = buildStudyTimeOnlyKeepaliveBody(user.id, studyTime);
    } else if (
      dirtySimuladoIdsRef.current.size > 0 &&
      !hasTopLevelPendingRef.current &&
      !hasQuizStorePendingRef.current &&
      !hasAxesPendingRef.current &&
      !hasExamsPendingRef.current &&
      !hasDifficultyNotesPendingRef.current &&
      !hasCurrentWeekPendingRef.current
    ) {
      const dirtyMap: Record<string, SimuladoState> = {};
      for (const simKey of dirtySimuladoIdsRef.current) {
        const st = latestRef.current.checklist._simulados?.[simKey];
        if (st) dirtyMap[simKey] = st;
      }
      if (Object.keys(dirtyMap).length > 0) {
        body = buildSimuladosPatchKeepaliveBody(user.id, dirtyMap);
      } else {
        body = buildKeepaliveExitRequestBody(user.id, latestRef.current, {
          omitSimulados: true,
        }).body;
      }
    } else {
      body = buildKeepaliveExitRequestBody(user.id, latestRef.current, {
        omitSimulados: dirtySimuladoIdsRef.current.size === 0,
      }).body;
    }

    void fetch(API_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body,
    }).catch(() => {
      // Já garantido no localStorage
    });
  }, [user]);

  const pullAndSync = useCallback(async (): Promise<boolean> => {
    if (!user) return false;
    const targetUserId = user.id;

    if (pullInFlightUserRef.current === targetUserId && pullInFlightPromiseRef.current) {
      return pullInFlightPromiseRef.current;
    }

    const reqId = ++pullSeqRef.current;
    pullInFlightUserRef.current = targetUserId;

    const run = (async (): Promise<boolean> => {
      if (pushInFlightPromiseRef.current) {
        await pushInFlightPromiseRef.current.catch(() => false);
      }
      if (pullSeqRef.current !== reqId || activeUserIdRef.current !== targetUserId) {
        return false;
      }

      setIsSyncing(true);
      try {
        const res = await dbQuery<CloudProgressRow>(
          "SELECT checklist, provas_feitas, notas_dificuldade, semana_atual FROM concurso_progresso WHERE usuario_id = $1;",
          [targetUserId]
        );
        if (pullSeqRef.current !== reqId || activeUserIdRef.current !== targetUserId) {
          return false;
        }
        setSyncError(null);

        const localBase = latestRef.current.checklist;
        const localIndividualSims = storage.getAllSimuladoStates();
        const hydratedLocal =
          Object.keys(localIndividualSims).length > 0
            ? mergeCloudAndLocalChecklist({ _simulados: localIndividualSims }, localBase)
            : localBase;

        let hasLocalDiff = false;

        if (res.rows && res.rows.length > 0) {
          const row = res.rows[0];
          const dbChecklist: ChecklistState =
            typeof row.checklist === "string" ? JSON.parse(row.checklist) : row.checklist || {};
          const dbProvas: ExamsDoneState =
            typeof row.provas_feitas === "string"
              ? JSON.parse(row.provas_feitas)
              : row.provas_feitas || {};

          const mergedChecklist = mergeChecklistForPush(hydratedLocal, dbChecklist, {
            preferLocalTopLevel: hasTopLevelPendingRef.current,
            preferLocalQuizStore: hasQuizStorePendingRef.current,
          });
          const mergedExams: ExamsDoneState = hasExamsPendingRef.current
            ? { ...dbProvas, ...latestRef.current.examsDone }
            : { ...latestRef.current.examsDone, ...dbProvas };

          hasLocalDiff =
            !isPlainRecordEqual(mergedChecklist, dbChecklist) ||
            !isPlainRecordEqual(mergedExams, dbProvas);

          latestRef.current.checklist = mergedChecklist;
          latestRef.current.examsDone = mergedExams;
          setChecklist(mergedChecklist);
          setExamsDone(mergedExams);
          storage.setChecklist(mergedChecklist);
          storage.setExamsDone(mergedExams);

          if (mergedChecklist._collapsedWeeks && typeof mergedChecklist._collapsedWeeks === "object") {
            setCollapsedWeeks(mergedChecklist._collapsedWeeks);
            storage.setCollapsedWeeks(mergedChecklist._collapsedWeeks);
          }

          const cloudMonth = normalizeActiveMonth(mergedChecklist._activeMonth);
          if (cloudMonth) {
            setActiveMonthState(cloudMonth);
            storage.setActiveMonth(cloudMonth);
          }

          if (mergedChecklist._theme === "dark" || mergedChecklist._theme === "light") {
            setThemeRef.current(mergedChecklist._theme);
          }

          if (mergedChecklist._simulados && typeof mergedChecklist._simulados === "object") {
            for (const [simKey, simState] of Object.entries(mergedChecklist._simulados)) {
              if (simState) storage.setSimuladoState(simKey, simState);
            }
          }

          if (row.notas_dificuldade != null && !hasDifficultyNotesPendingRef.current) {
            const nextNotes = row.notas_dificuldade || "";
            latestRef.current.difficultyNotes = nextNotes;
            setDifficultyNotesState(nextNotes);
          }
          if (
            typeof row.semana_atual === "number" &&
            row.semana_atual >= 1 &&
            row.semana_atual <= 12 &&
            !hasCurrentWeekPendingRef.current
          ) {
            latestRef.current.currentWeek = row.semana_atual;
            setCurrentWeekState(row.semana_atual);
          }
        } else {
          latestRef.current.checklist = hydratedLocal;
          setChecklist(hydratedLocal);
          storage.setChecklist(hydratedLocal);
          hasLocalDiff = true;
        }

        hydratedUserIdRef.current = targetUserId;
        lastPullAtRef.current = Date.now();
        if (hasLocalDiff || hasPendingPushRef.current) {
          return await pushProgressNow();
        }
        return true;
      } catch {
        if (pullSeqRef.current === reqId && activeUserIdRef.current === targetUserId) {
          setSyncError("Não foi possível carregar dados da nuvem. Usando progresso local.");
        }
        return false;
      } finally {
        if (pullSeqRef.current === reqId) {
          pullInFlightUserRef.current = null;
          pullInFlightPromiseRef.current = null;
          setIsSyncing(false);
        }
      }
    })();

    pullInFlightPromiseRef.current = run;
    return run;
  }, [user, pushProgressNow]);

  const retrySync = useCallback(async () => {
    if (!user) return;
    if (hydratedUserIdRef.current !== user.id) {
      await pullAndSync();
    } else {
      await pushProgressNow({ forceRemoteMerge: true });
    }
  }, [user, pullAndSync, pushProgressNow]);

  const refreshFromCloud = useCallback(async (): Promise<boolean> => {
    if (!user) return false;
    return pullAndSync();
  }, [user, pullAndSync]);

  const scheduleCloudPush = useCallback(
    (immediate = false) => {
      if (!user) return;
      hasPendingPushRef.current = true;
      if (hydratedUserIdRef.current !== user.id) {
        if (pullInFlightUserRef.current !== user.id) {
          void pullAndSync();
        }
        return;
      }
      if (pushTimerRef.current) {
        window.clearTimeout(pushTimerRef.current);
        pushTimerRef.current = null;
      }
      if (immediate) {
        void pushProgressNow();
        return;
      }
      pushTimerRef.current = window.setTimeout(() => {
        pushTimerRef.current = null;
        void pushProgressNow();
      }, 450);
    },
    [user, pushProgressNow, pullAndSync]
  );

  // Puxar progresso da nuvem ao logar e limpar estado em memória no logout / troca de usuário
  useEffect(() => {
    const prevUserId = prevUserIdRef.current;

    if (!user) {
      if (prevUserId !== null) {
        resetInMemoryProgressState();
      }
      prevUserIdRef.current = null;
      hydratedUserIdRef.current = null;
      pullInFlightUserRef.current = null;
      pullInFlightPromiseRef.current = null;
      return;
    }

    if (prevUserId !== null && prevUserId !== user.id) {
      resetInMemoryProgressState();
    }
    prevUserIdRef.current = user.id;
    hydratedUserIdRef.current = null;
    pullInFlightUserRef.current = null;
    pullInFlightPromiseRef.current = null;
    void pullAndSync();
    return () => {
      pullSeqRef.current++;
      pullInFlightUserRef.current = null;
      pullInFlightPromiseRef.current = null;
    };
  }, [user, pullAndSync, resetInMemoryProgressState]);

  // Descarrega alterações pendentes e puxa novidades da nuvem ao trocar aba, focar janela ou voltar online
  useEffect(() => {
    const maybePullOnResume = () => {
      if (!user) return;
      exitFlushedVersionRef.current = -1;
      if (
        hydratedUserIdRef.current === user.id &&
        !pushInFlightRef.current &&
        Date.now() - lastPullAtRef.current > VISIBILITY_PULL_STALE_MS
      ) {
        void pullAndSync();
      }
    };

    const handleVisibilityChange = () => {
      if (!user) return;
      if (document.hidden) {
        if (
          hydratedUserIdRef.current === user.id &&
          (hasPendingPushRef.current || pushTimerRef.current)
        ) {
          void pushProgressNow();
        }
      } else {
        maybePullOnResume();
      }
    };

    const handleFocus = () => {
      if (typeof document !== "undefined" && document.hidden) return;
      maybePullOnResume();
    };

    const handlePageShow = () => {
      exitFlushedVersionRef.current = -1;
    };

    const handleOnline = () => {
      if (hasPendingPushRef.current || syncErrorRef.current) {
        void retrySync();
      }
    };

    window.addEventListener("pagehide", flushExitKeepalive);
    window.addEventListener("pageshow", handlePageShow);
    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("pagehide", flushExitKeepalive);
      window.removeEventListener("pageshow", handlePageShow);
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("online", handleOnline);
    };
  }, [user, flushExitKeepalive, pushProgressNow, pullAndSync, retrySync]);

  const mutateChecklist = useCallback(
    (
      updater: (prev: ChecklistState) => ChecklistState,
      options?: { immediate?: boolean; scope?: "top" | "quiz" | "simulado" | "axis" }
    ) => {
      const prev = latestRef.current.checklist;
      const next = updater(prev);
      if (next === prev) return;
      mutationVersionRef.current++;
      latestRef.current.checklist = next;
      storage.setChecklist(next);
      setChecklist(next);
      if (user) {
        const scope = options?.scope ?? "top";
        hasNonStudyTimePendingRef.current = true;
        if (scope === "top") {
          hasTopLevelPendingRef.current = true;
        } else if (scope === "quiz") {
          hasQuizStorePendingRef.current = true;
        } else if (scope === "axis") {
          hasAxesPendingRef.current = true;
        }
      }
      scheduleCloudPush(Boolean(options?.immediate));
    },
    [user, scheduleCloudPush]
  );

  // Sincronizar tema quando o usuário trocar (somente após hidratação na conta)
  useEffect(() => {
    if (!user || hydratedUserIdRef.current !== user.id) return;
    if (latestRef.current.checklist._theme === theme) return;
    mutateChecklist((prev) => (prev._theme === theme ? prev : { ...prev, _theme: theme }), {
      scope: "top",
    });
  }, [user, theme, mutateChecklist]);

  const toggleBlock = useCallback(
    (blockId: string) => {
      mutateChecklist((prev) => ({ ...prev, [blockId]: !prev[blockId] }), {
        immediate: true,
        scope: "top",
      });
    },
    [mutateChecklist]
  );

  const setBlockDone = useCallback(
    (blockId: string, done: boolean) => {
      mutateChecklist((prev) => ({ ...prev, [blockId]: done }), {
        immediate: true,
        scope: "top",
      });
    },
    [mutateChecklist]
  );

  const toggleWeekCollapse = useCallback(
    (weekNum: number) => {
      const base = latestRef.current.checklist._collapsedWeeks || storage.getCollapsedWeeks();
      const next = { ...base, [weekNum]: !base[weekNum] };
      storage.setCollapsedWeeks(next);
      setCollapsedWeeks(next);
      mutateChecklist((c) => ({ ...c, _collapsedWeeks: next }), { scope: "top" });
    },
    [mutateChecklist]
  );

  const setMonthWeeksCollapsed = useCallback(
    (month: 1 | 2 | 3, collapsed: boolean) => {
      const base = latestRef.current.checklist._collapsedWeeks || storage.getCollapsedWeeks();
      const next = { ...base };
      WEEKS_DATA.filter((w) => w.monthNum === month).forEach((w) => {
        next[w.num] = collapsed;
      });
      storage.setCollapsedWeeks(next);
      setCollapsedWeeks(next);
      mutateChecklist((c) => ({ ...c, _collapsedWeeks: next }), { scope: "top" });
    },
    [mutateChecklist]
  );

  const setActiveMonth = useCallback(
    (month: 1 | 2 | 3) => {
      storage.setActiveMonth(month);
      setActiveMonthState(month);
      mutateChecklist((c) => (c._activeMonth === month ? c : { ...c, _activeMonth: month }), {
        scope: "top",
      });
    },
    [mutateChecklist]
  );

  const toggleExamDone = useCallback(
    (examKey: string) => {
      const prev = latestRef.current.examsDone;
      const next = { ...prev, [examKey]: !prev[examKey] };
      mutationVersionRef.current++;
      latestRef.current.examsDone = next;
      storage.setExamsDone(next);
      setExamsDone(next);
      if (user) {
        hasNonStudyTimePendingRef.current = true;
        hasExamsPendingRef.current = true;
      }
      scheduleCloudPush(true);
    },
    [user, scheduleCloudPush]
  );

  const setDifficultyNotes = useCallback(
    (notes: string) => {
      mutationVersionRef.current++;
      latestRef.current.difficultyNotes = notes;
      setDifficultyNotesState(notes);
      if (user) {
        hasNonStudyTimePendingRef.current = true;
        hasDifficultyNotesPendingRef.current = true;
      }
      scheduleCloudPush();
    },
    [user, scheduleCloudPush]
  );

  const setCurrentWeek = useCallback(
    (weekNum: number) => {
      mutationVersionRef.current++;
      latestRef.current.currentWeek = weekNum;
      setCurrentWeekState(weekNum);
      if (user) {
        hasNonStudyTimePendingRef.current = true;
        hasCurrentWeekPendingRef.current = true;
      }
      scheduleCloudPush();
    },
    [user, scheduleCloudPush]
  );

  const getQuizDoc = useCallback(
    (docId: string): QuizDocState => {
      return checklist._quizStore?.[docId] || {};
    },
    [checklist._quizStore]
  );

  const updateQuizDoc = useCallback(
    (docId: string, updater: (prev: QuizDocState) => QuizDocState) => {
      mutateChecklist(
        (prev) => {
          const currentStore = prev._quizStore || {};
          const prevDoc = currentStore[docId] || {};
          return {
            ...prev,
            _quizStore: {
              ...currentStore,
              [docId]: updater(prevDoc),
            },
          };
        },
        { immediate: true, scope: "quiz" }
      );
    },
    [mutateChecklist]
  );

  const getDocAxesProgress = useCallback(
    (docId: string): DocAxisProgress => {
      return checklist._axesProgress?.[docId] || { completedAxes: [] };
    },
    [checklist._axesProgress]
  );

  const markAxisCompleted = useCallback(
    (docId: string, axisId: string, nextStep?: string) => {
      mutateChecklist(
        (prev) => {
          const map = prev._axesProgress || {};
          const current = map[docId] || { completedAxes: [] };
          const set = new Set(current.completedAxes);
          set.add(axisId);
          return {
            ...prev,
            _axesProgress: {
              ...map,
              [docId]: {
                ...current,
                completedAxes: Array.from(set),
                lastStep: nextStep ?? current.lastStep,
                completedAt: new Date().toISOString(),
              },
            },
          };
        },
        { immediate: true, scope: "axis" }
      );
    },
    [mutateChecklist]
  );

  const setLastAxisStep = useCallback(
    (docId: string, step: string) => {
      mutateChecklist(
        (prev) => {
          const map = prev._axesProgress || {};
          const current = map[docId] || { completedAxes: [] };
          if (current.lastStep === step) return prev;
          return {
            ...prev,
            _axesProgress: {
              ...map,
              [docId]: {
                ...current,
                lastStep: step,
              },
            },
          };
        },
        { scope: "axis" }
      );
    },
    [mutateChecklist]
  );

  const getSimuladoState = useCallback(
    (simId: string): SimuladoState => {
      const primaryCloud = checklist._simulados?.[simId];
      const legacyCloud =
        simId === "simulado-sem-01-02" ? checklist._simulados?.["revisao_simulado_v1"] : undefined;
      const fromCloud =
        primaryCloud && legacyCloud
          ? mergeSimuladoState(legacyCloud, primaryCloud)
          : primaryCloud || legacyCloud;
      const fromLocal = storage.getSimuladoState(simId);
      return (
        mergeSimuladoState(fromLocal, fromCloud) ?? {
          answers: {},
          eliminated: {},
          corrected: false,
          correctedMaterias: {},
          elapsedSeconds: 0,
        }
      );
    },
    [checklist._simulados]
  );

  const saveSimuladoState = useCallback(
    async (
      simId: string,
      next: SimuladoState,
      options?: SaveSimuladoOptions
    ): Promise<SaveSimuladoResult> => {
      const stamped = sanitizeSimuladoState({
        ...next,
        updatedAt: next.updatedAt ?? Date.now(),
      });
      storage.setSimuladoState(simId, stamped);

      const prev = latestRef.current.checklist;
      const nextSimulados: Record<string, SimuladoState> = {
        ...(prev._simulados || {}),
        [simId]: stamped,
      };
      if (simId === "simulado-sem-01-02") {
        nextSimulados["revisao_simulado_v1"] = stamped;
      }
      const nextChecklist: ChecklistState = {
        ...prev,
        _simulados: nextSimulados,
      };

      mutationVersionRef.current++;
      latestRef.current.checklist = nextChecklist;
      storage.setChecklist(nextChecklist);
      setChecklist(nextChecklist);

      if (!user) {
        return { savedLocal: true, syncedCloud: false, reason: "unauthenticated" };
      }

      hasPendingPushRef.current = true;
      hasNonStudyTimePendingRef.current = true;
      dirtySimuladoIdsRef.current.add(simId);
      if (simId === "simulado-sem-01-02") {
        dirtySimuladoIdsRef.current.add("revisao_simulado_v1");
      }

      if (options?.syncNow) {
        const ok = await pushProgressNow({ forceRemoteMerge: true });
        return { savedLocal: true, syncedCloud: ok, reason: ok ? "ok" : "error" };
      }

      scheduleCloudPush(false);
      return { savedLocal: true, syncedCloud: true, reason: "ok" };
    },
    [user, pushProgressNow, scheduleCloudPush]
  );

  const recordStudyTime = useCallback(
    (
      deltaSeconds: number,
      kind: StudyActivityKind,
      target: string,
      countSession: boolean,
      options?: RecordStudyTimeOptions
    ) => {
      if (deltaSeconds <= 0 && !countSession) return;

      const prevChecklist = latestRef.current.checklist;
      const nextStudyTime = addStudyDelta(
        prevChecklist._studyTime,
        deltaSeconds,
        kind,
        target,
        countSession
      );
      const nextChecklist: ChecklistState = {
        ...prevChecklist,
        _studyTime: nextStudyTime,
      };
      mutationVersionRef.current++;
      latestRef.current.checklist = nextChecklist;
      storage.setChecklist(nextChecklist);
      setChecklist(nextChecklist);
      hasPendingPushRef.current = true;

      if (options?.flushKeepalive) {
        flushExitKeepalive();
        return;
      }

      scheduleCloudPush();
    },
    [flushExitKeepalive, scheduleCloudPush]
  );

  const { completedBlocksCount, totalBlocksCount, completedExamsCount } = useMemo(() => {
    const totalBlocks = WEEKS_DATA.length * 5; // 60 blocos
    let doneBlocks = 0;
    for (const w of WEEKS_DATA) {
      (["port", "rlm", "esp", "ger", "sim"] as const).forEach((s) => {
        if (checklist[`w${w.num}_${s}`]) doneBlocks++;
      });
    }
    let doneExams = 0;
    for (let i = 1; i <= 93; i++) {
      if (examsDone[String(i)]) doneExams++;
    }
    return {
      completedBlocksCount: doneBlocks,
      totalBlocksCount: totalBlocks,
      completedExamsCount: doneExams,
    };
  }, [checklist, examsDone]);

  const clearSyncError = useCallback(() => setSyncError(null), []);

  return (
    <ProgressContext.Provider
      value={{
        checklist,
        examsDone,
        collapsedWeeks,
        activeMonth,
        difficultyNotes,
        currentWeek,
        syncError,
        isSyncing,
        studyTime: checklist._studyTime,
        completedBlocksCount,
        totalBlocksCount,
        completedExamsCount,
        clearSyncError,
        retrySync,
        refreshFromCloud,
        toggleBlock,
        setBlockDone,
        toggleWeekCollapse,
        setMonthWeeksCollapsed,
        setActiveMonth,
        toggleExamDone,
        setDifficultyNotes,
        setCurrentWeek,
        getQuizDoc,
        updateQuizDoc,
        getDocAxesProgress,
        markAxisCompleted,
        setLastAxisStep,
        getSimuladoState,
        saveSimuladoState,
        recordStudyTime,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress deve ser usado dentro de ProgressProvider");
  return ctx;
}
