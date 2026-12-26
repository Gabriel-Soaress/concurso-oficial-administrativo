import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Clock, RotateCcw } from "lucide-react";
import { storage } from "@/services/storage";
import { loadSimuladosRegistry } from "@/services/simuladosLoader";
import { useAuth } from "@/contexts/AuthContext";
import { useProgress } from "@/contexts/ProgressContext";
import { useToast } from "@/contexts/ToastContext";
import {
  buildSimuladoQuestionIdMap,
  countAnsweredForPayload,
  getSimuladoAnswer,
} from "@/lib/simuladoIds";
import type { SimuladoRegistryEntry } from "@/types";

export function SimuladosHubPage() {
  const { user } = useAuth();
  const { getSimuladoState, saveSimuladoState, refreshFromCloud } = useProgress();
  const { showToast } = useToast();
  const [registry, setRegistry] = useState<SimuladoRegistryEntry[] | null>(null);

  useEffect(() => {
    let active = true;
    loadSimuladosRegistry()
      .then((list) => {
        if (active) setRegistry(list);
      })
      .catch(() => {
        if (active) setRegistry([]);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (user) {
      void refreshFromCloud();
    }
  }, [user?.id, refreshFromCloud]);

  const handleReset = async (
    sim: SimuladoRegistryEntry,
    answeredCount: number,
    anyCorr: boolean
  ) => {
    const currentState = getSimuladoState(sim.id);
    const corrCount = Object.values(currentState.correctedMaterias || {}).filter(Boolean).length;
    const summary = anyCorr
      ? `${answeredCount} resposta(s) e ${corrCount || (currentState.corrected ? sim.materias.length : 0)} matéria(s) corrigida(s)`
      : `${answeredCount} resposta(s)`;

    if (
      !window.confirm(
        `Zerar o simulado inteiro "${sim.titulo}"?\n\nIsso vai apagar ${summary} de TODAS as matérias e o cronômetro.`
      )
    ) {
      return;
    }
    if (
      (answeredCount > 0 || anyCorr) &&
      !window.confirm(
        `Confirmação final: deseja mesmo apagar permanentemente ${summary} de "${sim.titulo}"?\n(Um backup local automático será guardado antes de zerar.)`
      )
    ) {
      return;
    }
    if (answeredCount > 0 || anyCorr) {
      storage.saveSimuladoBackup(sim.id, currentState);
    }
    const now = Date.now();
    const res = await saveSimuladoState(
      sim.id,
      {
        answers: {},
        eliminated: {},
        corrected: false,
        correctedMaterias: {},
        elapsedSeconds: 0,
        updatedAt: now,
        resetAt: now,
      },
      { syncNow: true }
    );
    if (res.syncedCloud) {
      showToast("Simulado zerado e atualizado na nuvem! (Backup local salvo.)", "success");
    } else if (res.reason === "unauthenticated") {
      showToast("Simulado zerado localmente. (Backup local salvo.)", "info");
    } else {
      showToast("Simulado zerado localmente, mas falhou ao sincronizar na nuvem.", "error");
    }
  };

  if (!registry) {
    return (
      <div className="py-16 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-mut">Carregando catálogo de simulados...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="text-xs font-mono uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-bold">
          Treino Cronometrado · Padrão Instituto ACCESS
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-pri">
          Central de Simulados
        </h1>
        <p className="text-sm text-sec">
          Cada simulado tem URL própria, cronômetro manual, eliminação de alternativas e resumos teóricos integrados.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {registry.map((sim) => {
          const state = getSimuladoState(sim.id);
          const data = sim.getData();
          const answeredCount = countAnsweredForPayload(state, data);
          let totalQ = sim.totalQuestoes;
          let rightCount = 0;

          if (data?.materias) {
            const idMap = buildSimuladoQuestionIdMap(data);
            totalQ = data.materias.reduce((acc, m) => acc + m.questoes.length, 0);
            const corrMap = state.correctedMaterias || {};
            const hasCorrMap = Object.keys(corrMap).length > 0;
            data.materias.forEach((m) => {
              const isCorr = hasCorrMap ? !!corrMap[m.key] : !!state.corrected;
              if (!isCorr) return;
              m.questoes.forEach((q, idx) => {
                const ids = idMap.get(`${m.key}:${idx}`);
                const ans = ids
                  ? getSimuladoAnswer(state, ids.canonicalId, ids.legacyId)
                  : getSimuladoAnswer(state, q.id || q.qid || `${m.key}_q${idx + 1}`);
                if (ans === q.gabarito) rightCount++;
              });
            });
          }

          const anyCorr =
            state.corrected || Object.values(state.correctedMaterias || {}).some(Boolean);
          const progressPct = totalQ > 0 ? Math.round((answeredCount / totalQ) * 100) : 0;

          return (
            <article
              key={sim.id}
              className="surface-card rounded-2xl p-6 border border-tech flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{sim.icone}</span>
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-mono font-bold uppercase">
                        {sim.badge} · {sim.semanas}
                      </span>
                      <h2 className="text-lg font-extrabold text-pri mt-1 leading-snug">
                        {sim.titulo}
                      </h2>
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-sec leading-relaxed">{sim.descricao}</p>

                {/* Chips das matérias */}
                <div className="flex flex-wrap gap-1.5">
                  {sim.materias.map((m) => (
                    <span
                      key={m.key}
                      className="px-2.5 py-1 rounded-lg surface-muted text-[11px] font-semibold text-sec"
                    >
                      {m.icone} {m.titulo} ({m.count})
                    </span>
                  ))}
                </div>

                {/* Progresso */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-mut">
                      {answeredCount}/{totalQ} respondidas ({progressPct}%)
                    </span>
                    <span className="inline-flex items-center gap-1 text-mut">
                      <Clock className="w-3.5 h-3.5" />
                      {Math.floor(sim.tempoSugeridoMinutos / 60)}h
                      {String(sim.tempoSugeridoMinutos % 60).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-600 to-emerald-500 rounded-full transition-all"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  {anyCorr && (
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 pt-1">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{rightCount} acertos registrados até o momento</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-tech">
                <Link to={`/simulados/${sim.id}`} className="btn-primary flex-1 !py-2.5">
                  <span>{answeredCount > 0 || anyCorr ? "Continuar Simulado" : "Iniciar Simulado"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {(answeredCount > 0 || anyCorr || state.elapsedSeconds > 0) && (
                  <button
                    type="button"
                    onClick={() => void handleReset(sim, answeredCount, anyCorr)}
                    className="btn-secondary !py-2.5 !px-3 hover:text-rose-600 dark:hover:text-rose-400"
                    title="Zerar todas as matérias deste simulado"
                    aria-label={`Zerar ${sim.titulo}`}
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
