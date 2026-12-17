import { useState, type DragEvent } from "react";
import { CheckCircle2, GripVertical, Lightbulb, RotateCcw, Sparkles, X, XCircle } from "lucide-react";
import type { ClassifierColor, ClassifierItem, ClassifierSlot, ParsedClassifierData } from "@/types";
import { useProgress } from "@/contexts/ProgressContext";
import {
  computeClassifierScore,
  getClassifiableSlots,
  isClassifierSlotCorrect,
  makeClassifierSlotKey,
} from "@/lib/classifierParser";

interface SentenceClassifierLabProps {
  docId: string;
  data: ParsedClassifierData;
  title?: string;
  subtitle?: string;
  badgeLabel?: string;
  compact?: boolean;
  allowHintToggle?: boolean;
}

interface ColorToken {
  pill: string;
  cardBorder: string;
  badge: string;
  ring: string;
  softText: string;
}

const COLOR_STYLES: Record<ClassifierColor, ColorToken> = {
  indigo: {
    pill: "bg-indigo-500/12 border-indigo-500/45 text-indigo-900 dark:bg-indigo-500/20 dark:border-indigo-400/50 dark:text-indigo-100",
    cardBorder: "border-indigo-500/40 bg-indigo-500/[0.04]",
    badge: "bg-indigo-600 text-white",
    ring: "ring-2 ring-indigo-500 ring-offset-2 ring-offset-white dark:ring-offset-slate-900",
    softText: "text-indigo-700 dark:text-indigo-300",
  },
  emerald: {
    pill: "bg-emerald-500/12 border-emerald-500/45 text-emerald-900 dark:bg-emerald-500/20 dark:border-emerald-400/50 dark:text-emerald-100",
    cardBorder: "border-emerald-500/40 bg-emerald-500/[0.04]",
    badge: "bg-emerald-600 text-white",
    ring: "ring-2 ring-emerald-500 ring-offset-2 ring-offset-white dark:ring-offset-slate-900",
    softText: "text-emerald-700 dark:text-emerald-300",
  },
  sky: {
    pill: "bg-sky-500/12 border-sky-500/45 text-sky-900 dark:bg-sky-500/20 dark:border-sky-400/50 dark:text-sky-100",
    cardBorder: "border-sky-500/40 bg-sky-500/[0.04]",
    badge: "bg-sky-600 text-white",
    ring: "ring-2 ring-sky-500 ring-offset-2 ring-offset-white dark:ring-offset-slate-900",
    softText: "text-sky-700 dark:text-sky-300",
  },
  amber: {
    pill: "bg-amber-500/15 border-amber-500/50 text-amber-950 dark:bg-amber-500/20 dark:border-amber-400/55 dark:text-amber-100",
    cardBorder: "border-amber-500/45 bg-amber-500/[0.05]",
    badge: "bg-amber-600 text-white",
    ring: "ring-2 ring-amber-500 ring-offset-2 ring-offset-white dark:ring-offset-slate-900",
    softText: "text-amber-700 dark:text-amber-300",
  },
  rose: {
    pill: "bg-rose-500/12 border-rose-500/45 text-rose-900 dark:bg-rose-500/20 dark:border-rose-400/50 dark:text-rose-100",
    cardBorder: "border-rose-500/40 bg-rose-500/[0.04]",
    badge: "bg-rose-600 text-white",
    ring: "ring-2 ring-rose-500 ring-offset-2 ring-offset-white dark:ring-offset-slate-900",
    softText: "text-rose-700 dark:text-rose-300",
  },
  purple: {
    pill: "bg-purple-500/12 border-purple-500/45 text-purple-900 dark:bg-purple-500/20 dark:border-purple-400/50 dark:text-purple-100",
    cardBorder: "border-purple-500/40 bg-purple-500/[0.04]",
    badge: "bg-purple-600 text-white",
    ring: "ring-2 ring-purple-500 ring-offset-2 ring-offset-white dark:ring-offset-slate-900",
    softText: "text-purple-700 dark:text-purple-300",
  },
};

function resolveActiveSlotId(
  item: ClassifierItem,
  slots: ClassifierSlot[],
  explicitId: string | undefined,
  answers: Record<string, string>
): string {
  if (explicitId && slots.some((s) => s.slotId === explicitId)) {
    return explicitId;
  }
  const firstEmpty = slots.find((s) => !answers[makeClassifierSlotKey(item.id, s.slotId)]);
  return firstEmpty ? firstEmpty.slotId : slots[0]?.slotId || "";
}

export function SentenceClassifierLab({
  docId,
  data,
  title,
  subtitle,
  badgeLabel = "Treino Ativo de Sintaxe",
  compact = false,
  allowHintToggle = false,
}: SentenceClassifierLabProps) {
  const { getQuizDoc, updateQuizDoc } = useProgress();
  const docState = getQuizDoc(docId);

  const answers = docState.clsAnswers || {};
  const checked = docState.clsChecked || {};

  const [activeSlotByItem, setActiveSlotByItem] = useState<Record<string, string>>({});
  const [dragOverKey, setDragOverKey] = useState<string | null>(null);
  const [revealedTips, setRevealedTips] = useState<Record<string, boolean>>({});

  const score = computeClassifierScore(data.items, answers, checked);

  const assignOptionToSlot = (item: ClassifierItem, slots: ClassifierSlot[], slotId: string, option: string) => {
    if (checked[item.id]) return;
    const key = makeClassifierSlotKey(item.id, slotId);

    updateQuizDoc(docId, (prev) => ({
      ...prev,
      clsAnswers: {
        ...(prev.clsAnswers || {}),
        [key]: option,
      },
    }));

    // Auto-avança o foco para o próximo bloco ainda vazio na frase (ciclando a partir do atual)
    const simulatedAnswers: Record<string, string> = { ...answers, [key]: option };
    const curIdx = slots.findIndex((s) => s.slotId === slotId);
    const rotated = curIdx >= 0 ? [...slots.slice(curIdx + 1), ...slots.slice(0, curIdx)] : slots;
    const nextEmpty = rotated.find((s) => !simulatedAnswers[makeClassifierSlotKey(item.id, s.slotId)]);
    if (nextEmpty) {
      setActiveSlotByItem((prev) => ({ ...prev, [item.id]: nextEmpty.slotId }));
    }
  };

  const clearSingleSlot = (itemId: string, slotId: string) => {
    if (checked[itemId]) return;
    const key = makeClassifierSlotKey(itemId, slotId);
    updateQuizDoc(docId, (prev) => {
      const nextAns = { ...(prev.clsAnswers || {}) };
      delete nextAns[key];
      return { ...prev, clsAnswers: nextAns };
    });
    setActiveSlotByItem((prev) => ({ ...prev, [itemId]: slotId }));
  };

  const clearItem = (item: ClassifierItem, slots: ClassifierSlot[]) => {
    updateQuizDoc(docId, (prev) => {
      const nextAns = { ...(prev.clsAnswers || {}) };
      const nextChk = { ...(prev.clsChecked || {}) };
      for (const s of slots) {
        delete nextAns[makeClassifierSlotKey(item.id, s.slotId)];
      }
      delete nextChk[item.id];
      return { ...prev, clsAnswers: nextAns, clsChecked: nextChk };
    });
    if (slots[0]) {
      setActiveSlotByItem((prev) => ({ ...prev, [item.id]: slots[0].slotId }));
    }
  };

  const checkItem = (itemId: string) => {
    updateQuizDoc(docId, (prev) => ({
      ...prev,
      clsChecked: { ...(prev.clsChecked || {}), [itemId]: true },
    }));
  };

  const resetItem = (item: ClassifierItem, slots: ClassifierSlot[]) => {
    clearItem(item, slots);
  };

  const checkAll = () => {
    updateQuizDoc(docId, (prev) => {
      const nextChk = { ...(prev.clsChecked || {}) };
      for (const item of data.items) {
        nextChk[item.id] = true;
      }
      return { ...prev, clsChecked: nextChk };
    });
  };

  const resetAll = () => {
    updateQuizDoc(docId, (prev) => {
      const nextAns = { ...(prev.clsAnswers || {}) };
      const nextChk = { ...(prev.clsChecked || {}) };
      for (const item of data.items) {
        delete nextChk[item.id];
        for (const s of getClassifiableSlots(item)) {
          delete nextAns[makeClassifierSlotKey(item.id, s.slotId)];
        }
      }
      return { ...prev, clsAnswers: nextAns, clsChecked: nextChk };
    });
    setActiveSlotByItem({});
  };

  const handleDragOverSlot = (e: DragEvent<HTMLElement>, dropKey: string, isItemChecked: boolean) => {
    if (isItemChecked) return;
    e.preventDefault();
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = "copy";
    }
    if (dragOverKey !== dropKey) {
      setDragOverKey(dropKey);
    }
  };

  const handleDropOnSlot = (
    e: DragEvent<HTMLElement>,
    item: ClassifierItem,
    slots: ClassifierSlot[],
    slotId: string
  ) => {
    e.preventDefault();
    setDragOverKey(null);
    if (checked[item.id]) return;
    const droppedOpt = e.dataTransfer?.getData("text/plain")?.trim();
    if (!droppedOpt || !item.options.includes(droppedOpt)) return;
    assignOptionToSlot(item, slots, slotId, droppedOpt);
  };

  return (
    <div className={compact ? "space-y-4" : "space-y-6"}>
      {/* Barra Superior do Laboratório */}
      <div className="surface rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border border-tech">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[11px] font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{badgeLabel}</span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-pri">
            {title || `Laboratório de Classificação em Blocos (${data.items.length} frases)`}
          </h3>
          <p className="text-xs sm:text-sm text-sec">
            {subtitle ||
              "Toque em um bloco colorido da frase (ou card numerado) e clique na função sintática correspondente — ou arraste a etiqueta direto para o bloco."}
          </p>
        </div>

        <div className="flex items-center flex-wrap gap-2 shrink-0">
          <span className="px-3 py-1.5 rounded-xl surface-muted font-mono text-xs font-bold text-sec">
            {score.answeredSlots}/{score.totalSlots} blocos preenchidos
          </span>
          {score.checkedSlots > 0 && (
            <span
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold ${
                score.pct >= 70
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                  : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
              }`}
            >
              {score.correctSlots}/{score.checkedSlots} acertos ({score.pct}%)
            </span>
          )}
          <button type="button" onClick={checkAll} className="btn-primary !py-2 !px-3.5 !text-xs">
            Corrigir Tudo
          </button>
          {(score.answeredSlots > 0 || score.checkedItems > 0) && (
            <button type="button" onClick={resetAll} className="btn-secondary !py-2 !px-3 !text-xs">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Refazer Tudo</span>
            </button>
          )}
        </div>
      </div>

      {/* Lista de Frases Interativas */}
      <div className="space-y-6">
        {data.items.map((item, idx) => {
          const slots = getClassifiableSlots(item);
          const isItemChecked = !!checked[item.id];
          const activeSlotId = resolveActiveSlotId(item, slots, activeSlotByItem[item.id], answers);
          const activeSlot = slots.find((s) => s.slotId === activeSlotId) || slots[0];

          const slotMap = new Map<string, ClassifierSlot>();
          for (const s of slots) slotMap.set(s.slotId, s);

          const filledCount = slots.filter((s) => !!answers[makeClassifierSlotKey(item.id, s.slotId)]).length;
          const remainingCount = slots.length - filledCount;
          const rightCount = isItemChecked
            ? slots.filter((s) =>
                isClassifierSlotCorrect(answers[makeClassifierSlotKey(item.id, s.slotId)], s.answer)
              ).length
            : 0;
          const allRight = isItemChecked && rightCount === slots.length;

          return (
            <article
              key={item.id}
              className={`surface rounded-2xl p-5 sm:p-6 space-y-5 border transition-colors ${
                isItemChecked
                  ? allRight
                    ? "border-emerald-500/45"
                    : "border-rose-500/45"
                  : "border-tech"
              }`}
            >
              {/* Cabeçalho do Card da Frase */}
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-lg bg-indigo-500/12 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-extrabold">
                      Frase {String(idx + 1).padStart(2, "0")}
                    </span>
                    {item.eixo && (
                      <span className="px-2.5 py-0.5 rounded-lg surface-muted font-mono text-[11px] font-semibold text-sec">
                        {item.eixo}
                      </span>
                    )}
                    {isItemChecked && (
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-xs font-bold ${
                          allRight
                            ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                            : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                        }`}
                      >
                        {allRight ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> {rightCount}/{slots.length} acertos!
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" /> {rightCount}/{slots.length} acertos
                          </>
                        )}
                      </span>
                    )}
                  </div>
                  <h4 className="text-base sm:text-lg font-extrabold text-pri">{item.title}</h4>
                  {item.prompt && <p className="text-xs sm:text-sm text-sec">{item.prompt}</p>}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {allowHintToggle && !isItemChecked && item.tip && (
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedTips((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      aria-expanded={Boolean(revealedTips[item.id])}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        revealedTips[item.id]
                          ? "border-amber-500/50 bg-amber-500/15 text-amber-800 dark:text-amber-300"
                          : "surface border-tech text-sec hover:text-amber-700 dark:hover:text-amber-300 hover:border-amber-500/45"
                      }`}
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      <span>{revealedTips[item.id] ? "Ocultar dica" : "Ver dica"}</span>
                    </button>
                  )}
                  {isItemChecked && (
                    <button
                      type="button"
                      onClick={() => resetItem(item, slots)}
                      className="btn-secondary !py-1.5 !px-3 !text-xs shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Refazer</span>
                    </button>
                  )}
                </div>
              </div>

              {allowHintToggle && !isItemChecked && item.tip && revealedTips[item.id] && (
                <div className="rounded-xl p-3.5 border border-amber-500/35 bg-amber-500/[0.07] flex items-start gap-2.5 text-xs sm:text-sm text-pri">
                  <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-amber-800 dark:text-amber-300">Dica: </span>
                    <span className="text-sec">{item.tip}</span>
                  </div>
                </div>
              )}

              {/* Frase Segmentada com Destaque Sublinhado + Fundo Colorido */}
              <div className="rounded-xl p-4 sm:p-5 surface-muted border border-tech">
                <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-mut mb-2.5">
                  Frase para Análise
                </div>
                <p className="text-base sm:text-[17px] leading-[2.05] font-medium text-pri">
                  {item.parts.map((seg, sIdx) => {
                    if (!seg.slotId) {
                      return (
                        <span key={`${item.id}_txt_${sIdx}`} className="text-pri whitespace-pre-wrap">
                          {seg.text}
                        </span>
                      );
                    }

                    const slot = slotMap.get(seg.slotId);
                    if (!slot) {
                      return <span key={`${item.id}_txt_${sIdx}`}>{seg.text}</span>;
                    }

                    const slotKey = makeClassifierSlotKey(item.id, slot.slotId);
                    const userVal = answers[slotKey];
                    const isDragTarget = dragOverKey === `${slotKey}_pill`;
                    const isSlotRight = isItemChecked && isClassifierSlotCorrect(userVal, slot.answer);
                    const style = COLOR_STYLES[slot.color];

                    let highlightClasses = `hl-${slot.color}`;
                    if (isItemChecked) {
                      highlightClasses = isSlotRight
                        ? "bg-emerald-500/15 text-emerald-900 dark:bg-emerald-500/20 dark:text-emerald-100 underline decoration-2 underline-offset-[3px] decoration-emerald-500 font-bold px-1.5 py-0.5 rounded-[5px]"
                        : "bg-rose-500/15 text-rose-900 dark:bg-rose-500/20 dark:text-rose-100 underline decoration-2 underline-offset-[3px] decoration-rose-500 font-bold px-1.5 py-0.5 rounded-[5px]";
                    } else if (isDragTarget) {
                      highlightClasses = `hl-${slot.color} ${style.ring}`;
                    }

                    return (
                      <button
                        key={`${item.id}_pill_${slot.slotId}`}
                        type="button"
                        onClick={() => {
                          if (!isItemChecked) {
                            setActiveSlotByItem((prev) => ({ ...prev, [item.id]: slot.slotId }));
                          }
                        }}
                        onDragOver={(e) => handleDragOverSlot(e, `${slotKey}_pill`, isItemChecked)}
                        onDragLeave={() => {
                          if (dragOverKey === `${slotKey}_pill`) setDragOverKey(null);
                        }}
                        onDrop={(e) => handleDropOnSlot(e, item, slots, slot.slotId)}
                        className={`inline box-decoration-clone text-left transition-all ${
                          isItemChecked ? "cursor-default" : "cursor-pointer"
                        } ${highlightClasses}`}
                        title={
                          userVal
                            ? `Bloco ${slot.badge}: ${userVal}`
                            : `Selecionar Bloco ${slot.badge} para classificar`
                        }
                      >
                        <span>{slot.text}</span>
                        {isItemChecked &&
                          (isSlotRight ? (
                            <CheckCircle2 className="inline w-3.5 h-3.5 ml-1 align-middle -translate-y-px text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <XCircle className="inline w-3.5 h-3.5 ml-1 align-middle -translate-y-px text-rose-600 dark:text-rose-400" />
                          ))}
                      </button>
                    );
                  })}
                </p>
              </div>

              {/* Grade de Blocos a Classificar + Correção Bloco a Bloco */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {slots.map((slot) => {
                  const slotKey = makeClassifierSlotKey(item.id, slot.slotId);
                  const userVal = answers[slotKey] || "";
                  const isActive = !isItemChecked && activeSlotId === slot.slotId;
                  const isDragTarget = dragOverKey === `${slotKey}_card`;
                  const isSlotRight = isItemChecked && isClassifierSlotCorrect(userVal, slot.answer);
                  const style = COLOR_STYLES[slot.color];

                  let cardCls = style.cardBorder;
                  if (isItemChecked) {
                    cardCls = isSlotRight
                      ? "border-emerald-500/60 bg-emerald-500/[0.07]"
                      : "border-rose-500/60 bg-rose-500/[0.07]";
                  } else if (isDragTarget || isActive) {
                    cardCls = `${style.cardBorder} ${style.ring}`;
                  }

                  return (
                    <div
                      key={`${item.id}_card_${slot.slotId}`}
                      role={!isItemChecked ? "button" : undefined}
                      tabIndex={!isItemChecked ? 0 : undefined}
                      onClick={() => {
                        if (!isItemChecked) {
                          setActiveSlotByItem((prev) => ({ ...prev, [item.id]: slot.slotId }));
                        }
                      }}
                      onKeyDown={(e) => {
                        if (!isItemChecked && (e.key === "Enter" || e.key === " ")) {
                          e.preventDefault();
                          setActiveSlotByItem((prev) => ({ ...prev, [item.id]: slot.slotId }));
                        }
                      }}
                      onDragOver={(e) => handleDragOverSlot(e, `${slotKey}_card`, isItemChecked)}
                      onDragLeave={() => {
                        if (dragOverKey === `${slotKey}_card`) setDragOverKey(null);
                      }}
                      onDrop={(e) => handleDropOnSlot(e, item, slots, slot.slotId)}
                      className={`rounded-xl p-3.5 border transition-all space-y-2 ${
                        !isItemChecked ? "cursor-pointer" : ""
                      } ${cardCls}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2 min-w-0">
                          <span
                            className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-mono font-extrabold shrink-0 mt-0.5 ${
                              isItemChecked
                                ? isSlotRight
                                  ? "bg-emerald-600 text-white"
                                  : "bg-rose-600 text-white"
                                : style.badge
                            }`}
                          >
                            {slot.badge}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-bold text-pri break-words">
                              “{slot.text}”
                            </div>
                          </div>
                        </div>

                        {!isItemChecked && userVal && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              clearSingleSlot(item.id, slot.slotId);
                            }}
                            title="Remover classificação deste bloco"
                            className="p-1 rounded-lg text-mut hover:text-rose-600 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      {!isItemChecked ? (
                        <div
                          className={`rounded-lg px-3 py-2 text-xs font-semibold border border-dashed ${
                            userVal
                              ? "border-solid border-tech surface text-pri"
                              : isActive
                                ? "border-indigo-500/60 bg-indigo-500/[0.06] text-indigo-700 dark:text-indigo-300"
                                : "border-tech/80 text-mut"
                          }`}
                        >
                          {userVal ||
                            (isActive
                              ? "Bloco ativo: clique numa etiqueta abaixo ou arraste aqui"
                              : "Clique para selecionar ou arraste uma etiqueta")}
                        </div>
                      ) : (
                        <div className="space-y-1.5 pt-1 text-xs">
                          {isSlotRight ? (
                            <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              <span>Correto: {slot.answer}</span>
                            </div>
                          ) : (
                            <div className="space-y-1">
                              <div className="flex items-center gap-1.5 font-bold text-rose-700 dark:text-rose-300">
                                <XCircle className="w-4 h-4 shrink-0" />
                                <span>Sua resposta: {userVal || "Em branco"}</span>
                              </div>
                              <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                                <span>Gabarito: {slot.answer}</span>
                              </div>
                            </div>
                          )}

                          {slot.explanation && (
                            <p className="text-sec leading-relaxed pt-1 border-t border-tech/60">
                              {slot.explanation}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Banco de Classificações (exibido enquanto a frase não foi corrigida) */}
              {!isItemChecked && (
                <div className="rounded-xl p-4 surface-muted border border-tech space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="text-xs font-bold text-pri flex items-center gap-2 flex-wrap">
                      <span>Banco de Classificações ·</span>
                      {activeSlot && (
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md font-mono text-[11px] font-extrabold ${COLOR_STYLES[activeSlot.color].pill} border`}
                        >
                          <span>Bloco {activeSlot.badge}</span>
                          <span className="font-sans font-semibold max-w-[180px] truncate">
                            (“{activeSlot.text}”)
                          </span>
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-mut">Clique para ligar ou arraste</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {item.options.map((option) => {
                      const usedInSlots = slots.filter(
                        (s) => answers[makeClassifierSlotKey(item.id, s.slotId)] === option
                      );
                      const isUsed = usedInSlots.length > 0;
                      const isAssignedToActive =
                        activeSlot && answers[makeClassifierSlotKey(item.id, activeSlot.slotId)] === option;

                      return (
                        <button
                          key={`${item.id}_opt_${option}`}
                          type="button"
                          draggable
                          onDragStart={(e) => {
                            if (e.dataTransfer) {
                              e.dataTransfer.setData("text/plain", option);
                              e.dataTransfer.effectAllowed = "copy";
                            }
                          }}
                          onClick={() => {
                            if (activeSlot) {
                              assignOptionToSlot(item, slots, activeSlot.slotId, option);
                            }
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs sm:text-[13px] font-semibold transition-all cursor-grab active:cursor-grabbing ${
                            isAssignedToActive
                              ? "border-indigo-500 bg-indigo-500/15 text-indigo-800 dark:text-indigo-200 ring-1 ring-indigo-500/40"
                              : isUsed
                                ? "surface border-tech text-sec opacity-85 hover:opacity-100 hover:border-indigo-500/45"
                                : "surface border-tech text-pri hover:border-indigo-500/60 hover:bg-indigo-500/[0.04]"
                          }`}
                        >
                          <GripVertical className="w-3.5 h-3.5 text-mut shrink-0" />
                          <span>{option}</span>
                          {usedInSlots.map((u) => (
                            <span
                              key={`${option}_u_${u.slotId}`}
                              className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-[10px] font-mono font-extrabold ${COLOR_STYLES[u.color].badge}`}
                              title={`Usado no Bloco ${u.badge}`}
                            >
                              {u.badge}
                            </span>
                          ))}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Dica após correção */}
              {isItemChecked && item.tip && (
                <div className="rounded-xl p-3.5 border border-amber-500/35 bg-amber-500/[0.07] flex items-start gap-2.5 text-xs sm:text-sm text-pri">
                  <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-amber-800 dark:text-amber-300">Regra-Chave: </span>
                    <span className="text-sec">{item.tip}</span>
                  </div>
                </div>
              )}

              {/* Rodapé da Frase */}
              <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
                {!isItemChecked ? (
                  <>
                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => checkItem(item.id)}
                        disabled={filledCount === 0}
                        className="btn-primary !py-2 !px-4 !text-xs"
                      >
                        Corrigir Frase
                      </button>
                      {filledCount > 0 && (
                        <button
                          type="button"
                          onClick={() => clearItem(item, slots)}
                          className="btn-secondary !py-2 !px-3 !text-xs"
                        >
                          Limpar
                        </button>
                      )}
                    </div>
                    {remainingCount > 0 && (
                      <span className="text-xs text-mut font-mono">
                        Faltam {remainingCount} {remainingCount === 1 ? "bloco" : "blocos"}
                      </span>
                    )}
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => resetItem(item, slots)}
                    className="btn-secondary !py-2 !px-3.5 !text-xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Refazer Frase</span>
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
