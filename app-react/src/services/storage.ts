import { STORAGE_KEYS } from "@/config/constants";
import { mergeSimuladoState, sanitizeSimuladoState } from "@/lib/legacyQuizBridge";
import type { ChecklistState, ExamsDoneState, SimuladoState, UserAccount } from "@/types";

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return (parsed ?? fallback) as T;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value));
  } catch {
    // Ignora quota exceeded ou modo privado restrito
  }
}

function safeRemove(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // noop
  }
}

function normalizeStoredSimulado(parsed: Partial<SimuladoState> | null): SimuladoState | null {
  if (!parsed || typeof parsed !== "object") return null;
  return sanitizeSimuladoState({
    answers: parsed.answers || {},
    eliminated: parsed.eliminated || {},
    corrected: Boolean(parsed.corrected),
    correctedMaterias: parsed.correctedMaterias || {},
    elapsedSeconds: typeof parsed.elapsedSeconds === "number" ? parsed.elapsedSeconds : 0,
    updatedAt: parsed.updatedAt,
    resetAt: parsed.resetAt,
    subjectResets: parsed.subjectResets,
    subjectCorrectedAt: parsed.subjectCorrectedAt,
  });
}

function hasMeaningfulSimuladoData(state: SimuladoState): boolean {
  return (
    Object.keys(state.answers).length > 0 ||
    Object.keys(state.eliminated).length > 0 ||
    Object.keys(state.correctedMaterias).length > 0 ||
    state.corrected ||
    state.elapsedSeconds > 0 ||
    Boolean(state.resetAt) ||
    Object.keys(state.subjectResets || {}).length > 0
  );
}

export const storage = {
  getChecklist(): ChecklistState {
    return safeParse<ChecklistState>(localStorage.getItem(STORAGE_KEYS.CHECKLIST), {});
  },
  setChecklist(state: ChecklistState): void {
    safeSet(STORAGE_KEYS.CHECKLIST, state);
  },

  getExamsDone(): ExamsDoneState {
    return safeParse<ExamsDoneState>(localStorage.getItem(STORAGE_KEYS.EXAMS_DONE), {});
  },
  setExamsDone(state: ExamsDoneState): void {
    safeSet(STORAGE_KEYS.EXAMS_DONE, state);
  },

  getUser(): UserAccount | null {
    return safeParse<UserAccount | null>(localStorage.getItem(STORAGE_KEYS.USER), null);
  },
  setUser(user: UserAccount | null): void {
    if (!user) {
      try {
        localStorage.removeItem(STORAGE_KEYS.USER);
      } catch {
        // noop
      }
      return;
    }
    safeSet(STORAGE_KEYS.USER, user);
  },

  getCollapsedWeeks(): Record<number, boolean> {
    return safeParse<Record<number, boolean>>(localStorage.getItem(STORAGE_KEYS.COLLAPSED_WEEKS), {});
  },
  setCollapsedWeeks(state: Record<number, boolean>): void {
    safeSet(STORAGE_KEYS.COLLAPSED_WEEKS, state);
  },

  getActiveMonth(): 1 | 2 | 3 {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ACTIVE_MONTH);
      if (raw === "2") return 2;
      if (raw === "3") return 3;
      return 1;
    } catch {
      return 1;
    }
  },
  setActiveMonth(month: 1 | 2 | 3): void {
    safeSet(STORAGE_KEYS.ACTIVE_MONTH, String(month));
  },

  getTheme(): "light" | "dark" {
    try {
      return localStorage.getItem(STORAGE_KEYS.THEME) === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  },
  setTheme(theme: "light" | "dark"): void {
    safeSet(STORAGE_KEYS.THEME, theme);
  },

  getSidebarCollapsed(): boolean | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SIDEBAR_COLLAPSED);
      if (raw === "true") return true;
      if (raw === "false") return false;
      return null;
    } catch {
      return null;
    }
  },
  setSidebarCollapsed(collapsed: boolean): void {
    safeSet(STORAGE_KEYS.SIDEBAR_COLLAPSED, collapsed ? "true" : "false");
  },

  getLastUserId(): number | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.LAST_USER_ID);
      if (!raw) return null;
      const n = Number(raw);
      return Number.isFinite(n) && n > 0 ? n : null;
    } catch {
      return null;
    }
  },
  setLastUserId(userId: number | null): void {
    if (userId === null) {
      safeRemove(STORAGE_KEYS.LAST_USER_ID);
      return;
    }
    safeSet(STORAGE_KEYS.LAST_USER_ID, String(userId));
  },

  clearUserProgress(): void {
    const keysToRemove: string[] = [
      STORAGE_KEYS.CHECKLIST,
      STORAGE_KEYS.EXAMS_DONE,
      STORAGE_KEYS.COLLAPSED_WEEKS,
      STORAGE_KEYS.ACTIVE_MONTH,
      STORAGE_KEYS.LEGACY_SIM_01,
    ];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (
          key &&
          (key.startsWith(STORAGE_KEYS.SIMULADO_PREFIX) ||
            key.startsWith(STORAGE_KEYS.SIMULADO_BACKUP_PREFIX))
        ) {
          keysToRemove.push(key);
        }
      }
    } catch {
      // Ignora erro de acesso ao localStorage
    }
    for (const key of keysToRemove) {
      safeRemove(key);
    }
  },

  getSimuladoState(simId: string): SimuladoState {
    const empty: SimuladoState = {
      answers: {},
      eliminated: {},
      corrected: false,
      correctedMaterias: {},
      elapsedSeconds: 0,
    };

    const primary = normalizeStoredSimulado(
      safeParse<Partial<SimuladoState> | null>(
        localStorage.getItem(STORAGE_KEYS.SIMULADO_PREFIX + simId),
        null
      )
    );

    if (simId === "simulado-sem-01-02") {
      const legacy = normalizeStoredSimulado(
        safeParse<Partial<SimuladoState> | null>(
          localStorage.getItem(STORAGE_KEYS.LEGACY_SIM_01),
          null
        )
      );
      if (primary && legacy) {
        return mergeSimuladoState(legacy, primary) || primary;
      }
      if (primary) return primary;
      if (legacy) return legacy;
      return empty;
    }

    return primary || empty;
  },

  setSimuladoState(simId: string, state: SimuladoState): void {
    const clean = sanitizeSimuladoState(state);
    safeSet(STORAGE_KEYS.SIMULADO_PREFIX + simId, clean);
    if (simId === "simulado-sem-01-02") {
      safeSet(STORAGE_KEYS.LEGACY_SIM_01, clean);
    }
  },

  getAllSimuladoStates(): Record<string, SimuladoState> {
    const result: Record<string, SimuladoState> = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || !key.startsWith(STORAGE_KEYS.SIMULADO_PREFIX)) continue;
        const simId = key.slice(STORAGE_KEYS.SIMULADO_PREFIX.length);
        if (!simId) continue;
        const normalized = normalizeStoredSimulado(
          safeParse<Partial<SimuladoState> | null>(localStorage.getItem(key), null)
        );
        if (!normalized || !hasMeaningfulSimuladoData(normalized)) continue;
        result[simId] = normalized;
      }

      const legacy = normalizeStoredSimulado(
        safeParse<Partial<SimuladoState> | null>(
          localStorage.getItem(STORAGE_KEYS.LEGACY_SIM_01),
          null
        )
      );
      if (legacy && hasMeaningfulSimuladoData(legacy)) {
        result["simulado-sem-01-02"] =
          mergeSimuladoState(legacy, result["simulado-sem-01-02"]) || legacy;
      }
    } catch {
      // Ignora erro de acesso ao localStorage
    }
    return result;
  },

  saveSimuladoBackup(simId: string, state: SimuladoState): void {
    const clean = sanitizeSimuladoState(state);
    if (!hasMeaningfulSimuladoData(clean)) return;
    safeSet(STORAGE_KEYS.SIMULADO_BACKUP_PREFIX + simId, {
      ...clean,
      backedUpAt: Date.now(),
    });
  },

  getSimuladoBackup(simId: string): (SimuladoState & { backedUpAt?: number }) | null {
    const parsed = safeParse<(Partial<SimuladoState> & { backedUpAt?: number }) | null>(
      localStorage.getItem(STORAGE_KEYS.SIMULADO_BACKUP_PREFIX + simId),
      null
    );
    const normalized = normalizeStoredSimulado(parsed);
    if (!normalized || !hasMeaningfulSimuladoData(normalized)) return null;
    return {
      ...normalized,
      ...(typeof parsed?.backedUpAt === "number" ? { backedUpAt: parsed.backedUpAt } : {}),
    };
  },

  clearSimuladoBackup(simId: string): void {
    safeRemove(STORAGE_KEYS.SIMULADO_BACKUP_PREFIX + simId);
  },
};
