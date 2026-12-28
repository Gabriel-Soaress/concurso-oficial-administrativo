import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  GitCompareArrows,
  Lightbulb,
  RotateCcw,
  XCircle,
} from "lucide-react";
import type { PairDrillItem } from "@/types";
import { useProgress } from "@/contexts/ProgressContext";
import { renderInlineMarkdown } from "@/lib/markdown";
import {
  computePairDrillScore,
  isPairDrillReasonCorrect,
  isPairDrillVerdictCorrect,
} from "@/lib/pairDrillParser";

interface PairDrillLabProps {
  docId: string;
  items: PairDrillItem[];
  title?: string;
  subtitle?: string;
  badgeLabel?: string;
  compact?: boolean;
}

function getVerdictAccent(verdict: string): {
  idle: string;
  selected: string;
  dot: string;
} {
  const norm = verdict.trim().toLowerCase();
  if (norm.startsWith("obrig") || norm.startsWith("corret") || norm.startsWith("adequad")) {
    return {
      idle: "border-emerald-500/30 hover:border-emerald-500/70 hover:bg-emerald-500/[0.06] text-pri",
      selected:
        "border-emerald-600 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100 ring-2 ring-emerald-500/40",
      dot: "bg-emerald-500",
    };
  }
  if (norm.startsWith("facult") || norm.startsWith("muda") || norm.includes("altera")) {
    return {
      idle: "border-amber-500/35 hover:border-amber-500/75 hover:bg-amber-500/[0.07] text-pri",
      selected:
        "border-amber-500 bg-amber-500/18 text-amber-950 dark:text-amber-100 ring-2 ring-amber-500/45",
      dot: "bg-amber-500",
    };
  }
  if (norm.startsWith("proib") || norm.startsWith("incorret") || norm.startsWith("inadequad")) {
    return {
      idle: "border-rose-500/30 hover:border-rose-500/70 hover:bg-rose-500/[0.06] text-pri",
      selected:
        "border-rose-600 bg-rose-500/15 text-rose-900 dark:text-rose-100 ring-2 ring-rose-500/40",
      dot: "bg-rose-500",
    };
  }
  return {
    idle: "border-indigo-500/30 hover:border-indigo-500/70 hover:bg-indigo-500/[0.06] text-pri",
    selected:
      "border-indigo-600 bg-indigo-500/15 text-indigo-900 dark:text-indigo-100 ring-2 ring-indigo-500/40",
    dot: "bg-indigo-500",
  };
}

export function PairDrillLab({
  docId,
  items,
  title = "Desafios Rápidos em Par",
  subtitle = "Marque o veredicto principal e a justificativa gramatical correspondente.",
  badgeLabel = "Treino Rápido em Par",
  compact = false,
}: PairDrillLabProps) {
  const { getQuizDoc, updateQuizDoc } = useProgress();
  const docState = getQuizDoc(docId);

  const verdicts = docState.pairVerdicts || {};
  const reasons = docState.pairReasons || {};
  const checked = docState.pairChecked || {};

  const [revealedTips, setRevealedTips] = useState<Record<string, boolean>>({});

  if (items.length === 0) return null;

  const score = computePairDrillScore(items, verdicts, reasons, checked);

  const selectVerdict = (itemId: string, verdict: string) => {
    if (checked[itemId]) return;
    updateQuizDoc(docId, (prev) => ({
      ...prev,
      pairVerdicts: {
        ...(prev.pairVerdicts || {}),
        [itemId]: verdict,
      },
    }));
  };

  const selectReason = (itemId: string, reason: string) => {
    if (checked[itemId]) return;
    updateQuizDoc(docId, (prev) => ({
      ...prev,
      pairReasons: {
        ...(prev.pairReasons || {}),
        [itemId]: reason,
      },
    }));
  };

  const checkItem = (itemId: string) => {
    updateQuizDoc(docId, (prev) => ({
      ...prev,
      pairChecked: {
        ...(prev.pairChecked || {}),
        [itemId]: true,
      },
    }));
  };

  const clearItem = (itemId: string) => {
    updateQuizDoc(docId, (prev) => {
      const nextV = { ...(prev.pairVerdicts || {}) };
      const nextR = { ...(prev.pairReasons || {}) };
      const nextC = { ...(prev.pairChecked || {}) };
      delete nextV[itemId];
      delete nextR[itemId];
      delete nextC[itemId];
      return {
        ...prev,
        pairVerdicts: nextV,
        pairReasons: nextR,
        pairChecked: nextC,
      };
    });
    setRevealedTips((prev) => {
      if (!prev[itemId]) return prev;
      const copy = { ...prev };
      delete copy[itemId];
      return copy;
    });
  };

  const checkAll = () => {
    updateQuizDoc(docId, (prev) => {
      const nextC = { ...(prev.pairChecked || {}) };
      for (const item of items) {
        nextC[item.id] = true;
      }
      return { ...prev, pairChecked: nextC };
    });
  };

  const resetBlock = () => {
    updateQuizDoc(docId, (prev) => {
      const nextV = { ...(prev.pairVerdicts || {}) };
      const nextR = { ...(prev.pairReasons || {}) };
      const nextC = { ...(prev.pairChecked || {}) };
      for (const item of items) {
        delete nextV[item.id];
        delete nextR[item.id];
        delete nextC[item.id];
      }
      return {
        ...prev,
        pairVerdicts: nextV,
        pairReasons: nextR,
        pairChecked: nextC,
      };
    });
    setRevealedTips({});
  };

  const toggleTip = (itemId: string) => {
    setRevealedTips((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const hasAnyInteraction =
    items.some((it) => Boolean(verdicts[it.id] || reasons[it.id] || checked[it.id]));

  return (
    <section className={compact ? "space-y-4" : "space-y-6"}>
      {/* Barra Superior do Bloco */}
      <div className="surface rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border border-tech">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 text-[11px] font-mono font-bold uppercase tracking-wider">
            <GitCompareArrows className="w-3.5 h-3.5" />
            <span>{badgeLabel}</span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-pri">
            {title} ({items.length} {items.length === 1 ? "par" : "pares"})
          </h3>
          <p className="text-xs sm:text-sm text-sec">{subtitle}</p>
        </div>

        <div className="flex items-center flex-wrap gap-2 shrink-0">
          <span className="px-3 py-1.5 rounded-xl surface-muted font-mono text-xs font-bold text-sec">
            {score.answeredPairs}/{score.totalItems} pares marcados
          </span>
          {score.checkedItems > 0 && (
            <span
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold ${
                score.pct >= 70
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                  : "bg-amber-500/15 text-amber-700 dark:text-amber-400"
              }`}
            >
              {score.fullCorrect}/{score.checkedItems} perfeitos ({score.pct}%)
            </span>
          )}
          <button type="button" onClick={checkAll} className="btn-primary !py-2 !px-3.5 !text-xs">
            Corrigir Bloco
          </button>
          {hasAnyInteraction && (
            <button type="button" onClick={resetBlock} className="btn-secondary !py-2 !px-3 !text-xs">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Refazer Bloco</span>
            </button>
          )}
        </div>
      </div>

      {/* Cards de Desafios em Par */}
      <div className="space-y-4">
        {items.map((item, idx) => {
          const userV = verdicts[item.id] || "";
          const userR = reasons[item.id] || "";
          const isChecked = Boolean(checked[item.id]);
          const verdictOk = isChecked && isPairDrillVerdictCorrect(userV, item.answerVerdict);
          const reasonOk = isChecked && isPairDrillReasonCorrect(userR, item.answerReason);
          const bothOk = verdictOk && reasonOk;
          const partialOk = isChecked && !bothOk && (verdictOk || reasonOk);
          const canCheck = Boolean(userV && userR);
          const isTipOpen = Boolean(revealedTips[item.id]);

          let cardBorder = "border-tech";
          if (isChecked) {
            cardBorder = bothOk
              ? "border-emerald-500/50"
              : partialOk
                ? "border-amber-500/55"
                : "border-rose-500/50";
          }

          return (
            <article
              key={item.id}
              className={`surface rounded-2xl p-4 sm:p-6 space-y-4 border transition-colors ${cardBorder}`}
            >
              {/* Cabeçalho do Card */}
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-extrabold">
                      Par {String(idx + 1).padStart(2, "0")}
                    </span>
                    {item.eixo && (
                      <span className="px-2.5 py-0.5 rounded-lg surface-muted font-mono text-[11px] font-semibold text-sec">
                        {item.eixo}
                      </span>
                    )}
                    {isChecked && (
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-bold ${
                          bothOk
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                            : partialOk
                              ? "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                              : "bg-rose-500/15 text-rose-700 dark:text-rose-400"
                        }`}
                      >
                        {bothOk ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Par Perfeito!
                          </>
                        ) : partialOk ? (
                          <>
                            <AlertTriangle className="w-3.5 h-3.5" /> Acerto Parcial (1/2)
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" /> Par Incorreto
                          </>
                        )}
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm sm:text-base font-extrabold text-pri">{item.title}</h4>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {!isChecked && item.tip && (
                    <button
                      type="button"
                      onClick={() => toggleTip(item.id)}
                      aria-expanded={isTipOpen}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        isTipOpen
                          ? "border-amber-500/50 bg-amber-500/15 text-amber-800 dark:text-amber-300"
                          : "surface border-tech text-sec hover:text-amber-700 dark:hover:text-amber-300 hover:border-amber-500/45"
                      }`}
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>{isTipOpen ? "Ocultar dica" : "Ver dica"}</span>
                    </button>
                  )}
                  {isChecked && (
                    <button
                      type="button"
                      onClick={() => clearItem(item.id)}
                      className="btn-secondary !py-1.5 !px-3 !text-xs"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Refazer</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Frase em Destaque */}
              <div className="rounded-xl p-4 sm:p-5 surface-muted border border-tech space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-mut">
                  {item.prompt || "Analise o trecho destacado na frase abaixo"}
                </div>
                <p
                  className="text-base sm:text-[17px] leading-relaxed font-medium text-pri"
                  dangerouslySetInnerHTML={{
                    __html: renderInlineMarkdown(item.sentence, `${docId}_pair_s_${item.id}`),
                  }}
                />
                {!isChecked && item.tip && isTipOpen && (
                  <div className="rounded-lg p-3 border border-amber-500/35 bg-amber-500/[0.08] flex items-start gap-2 text-xs sm:text-sm text-pri">
                    <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <span
                      className="text-sec"
                      dangerouslySetInnerHTML={{
                        __html: renderInlineMarkdown(item.tip, `${docId}_pair_tip_${item.id}`),
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Passo 1: Veredicto */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-sec">
                    1º Passo · Veredicto Principal
                  </span>
                  {isChecked && (
                    <span
                      className={`text-xs font-bold ${
                        verdictOk
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-rose-600 dark:text-rose-400"
                      }`}
                    >
                      {verdictOk ? "Veredicto certo" : `Correto: ${item.answerVerdict}`}
                    </span>
                  )}
                </div>

                <div className={`grid grid-cols-1 ${item.verdicts.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"} gap-2.5`}>
                  {item.verdicts.map((verdict) => {
                    const isSelected = userV === verdict;
                    const isExpected = isPairDrillVerdictCorrect(verdict, item.answerVerdict);
                    const accent = getVerdictAccent(verdict);

                    let btnCls = `surface ${accent.idle}`;
                    if (isChecked) {
                      if (isExpected) {
                        btnCls =
                          "border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100 ring-1 ring-emerald-500/40";
                      } else if (isSelected) {
                        btnCls =
                          "border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-100 ring-1 ring-rose-500/40";
                      } else {
                        btnCls = "surface border-tech text-mut opacity-60";
                      }
                    } else if (isSelected) {
                      btnCls = accent.selected;
                    }

                    return (
                      <button
                        key={`${item.id}_v_${verdict}`}
                        type="button"
                        disabled={isChecked}
                        onClick={() => selectVerdict(item.id, verdict)}
                        className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                          isChecked ? "cursor-default" : "cursor-pointer"
                        } ${btnCls}`}
                      >
                        <span className={`w-2 h-2 rounded-full shrink-0 ${accent.dot}`} />
                        <span>{verdict}</span>
                        {isChecked && isExpected && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        )}
                        {isChecked && isSelected && !isExpected && (
                          <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Passo 2: Justificativa */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-sec">
                    2º Passo · Justificativa Gramatical
                  </span>
                  {isChecked && (
                    <span
                      className={`text-xs font-bold ${
                        reasonOk
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-rose-600 dark:text-rose-400"
                      }`}
                    >
                      {reasonOk ? "Justificativa certa" : "Confira a regra destacada em verde"}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {item.reasons.map((reason, rIdx) => {
                    const isSelected = userR === reason;
                    const isExpected = isPairDrillReasonCorrect(reason, item.answerReason);

                    let btnCls =
                      "surface border-tech text-pri hover:border-indigo-500/60 hover:bg-indigo-500/[0.04]";
                    if (isChecked) {
                      if (isExpected) {
                        btnCls =
                          "border-emerald-500 bg-emerald-500/15 text-emerald-950 dark:text-emerald-100 ring-1 ring-emerald-500/40";
                      } else if (isSelected) {
                        btnCls =
                          "border-rose-500 bg-rose-500/15 text-rose-950 dark:text-rose-100 ring-1 ring-rose-500/40";
                      } else {
                        btnCls = "surface border-tech text-mut opacity-60";
                      }
                    } else if (isSelected) {
                      btnCls =
                        "border-indigo-600 bg-indigo-500/15 text-indigo-950 dark:text-indigo-100 ring-2 ring-indigo-500/40";
                    }

                    return (
                      <button
                        key={`${item.id}_r_${rIdx}`}
                        type="button"
                        disabled={isChecked}
                        onClick={() => selectReason(item.id, reason)}
                        className={`p-3 rounded-xl border text-left text-xs sm:text-[13px] font-semibold transition-all flex items-start gap-2.5 ${
                          isChecked ? "cursor-default" : "cursor-pointer"
                        } ${btnCls}`}
                      >
                        <span
                          className={`inline-flex items-center justify-center w-5 h-5 rounded-md font-mono text-[11px] font-extrabold shrink-0 mt-0.5 ${
                            isChecked && isExpected
                              ? "bg-emerald-600 text-white"
                              : isChecked && isSelected && !isExpected
                                ? "bg-rose-600 text-white"
                                : isSelected
                                  ? "bg-indigo-600 text-white"
                                  : "surface-muted text-sec"
                          }`}
                        >
                          {rIdx + 1}
                        </span>
                        <span className="flex-1 leading-snug">{reason}</span>
                        {isChecked && isExpected && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        {isChecked && isSelected && !isExpected && (
                          <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Feedback Pós-Verificação */}
              {isChecked && (
                <div
                  className={`rounded-xl p-3.5 sm:p-4 border text-xs sm:text-sm space-y-1.5 ${
                    bothOk
                      ? "border-emerald-500/40 bg-emerald-500/[0.07]"
                      : partialOk
                        ? "border-amber-500/45 bg-amber-500/[0.08]"
                        : "border-rose-500/40 bg-rose-500/[0.07]"
                  }`}
                >
                  <div className="font-extrabold text-pri">
                    {bothOk
                      ? "Par Perfeito! Você acertou o veredicto e a justificativa."
                      : verdictOk && !reasonOk
                        ? "Acerto parcial: você acertou o veredicto, mas trocou a justificativa."
                        : !verdictOk && reasonOk
                          ? "Acerto parcial: você reconheceu a regra na justificativa, mas marcou o veredicto errado."
                          : `Par correto: ${item.answerVerdict} — ${item.answerReason}`}
                  </div>
                  {item.explanation && (
                    <p
                      className="text-sec leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: renderInlineMarkdown(item.explanation, `${docId}_pair_exp_${item.id}`),
                      }}
                    />
                  )}
                </div>
              )}

              {/* Rodapé de Ação do Card */}
              <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
                {!isChecked ? (
                  <>
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => checkItem(item.id)}
                        disabled={!canCheck}
                        className="btn-primary !py-2 !px-4 !text-xs disabled:opacity-45 disabled:cursor-not-allowed"
                      >
                        Verificar Par
                      </button>
                      {(userV || userR) && (
                        <button
                          type="button"
                          onClick={() => clearItem(item.id)}
                          className="btn-secondary !py-2 !px-3 !text-xs"
                        >
                          Limpar
                        </button>
                      )}
                    </div>
                    <span className="text-xs text-mut font-mono">
                      {!userV && !userR
                        ? "Escolha o veredicto + a justificativa"
                        : !userV
                          ? "Falta escolher o veredicto (1º passo)"
                          : !userR
                            ? "Falta escolher a justificativa (2º passo)"
                            : "Par completo · pronto para verificar"}
                    </span>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => clearItem(item.id)}
                    className="btn-secondary !py-2 !px-3.5 !text-xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Refazer Desafio</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
