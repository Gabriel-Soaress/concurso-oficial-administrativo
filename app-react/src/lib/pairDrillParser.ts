import type { PairDrillItem, ParsedPairDrillData } from "@/types";

function normalizeStringArray(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((v): v is string => typeof v === "string" && v.trim().length > 0)
    .map((v) => v.trim());
}

function normalizePairDrillItem(raw: unknown): PairDrillItem | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;

  if (typeof obj.id !== "string" || !obj.id.trim()) return null;
  if (typeof obj.title !== "string" || !obj.title.trim()) return null;
  if (typeof obj.sentence !== "string" || !obj.sentence.trim()) return null;
  if (typeof obj.answerVerdict !== "string" || !obj.answerVerdict.trim()) return null;
  if (typeof obj.answerReason !== "string" || !obj.answerReason.trim()) return null;

  const verdicts = normalizeStringArray(obj.verdicts);
  const reasons = normalizeStringArray(obj.reasons);
  if (verdicts.length < 2 || reasons.length < 2) return null;

  const item: PairDrillItem = {
    id: obj.id.trim(),
    title: obj.title.trim(),
    sentence: obj.sentence.trim(),
    verdicts,
    reasons,
    answerVerdict: obj.answerVerdict.trim(),
    answerReason: obj.answerReason.trim(),
    explanation: typeof obj.explanation === "string" ? obj.explanation.trim() : "",
  };

  if (typeof obj.eixo === "string" && obj.eixo.trim()) {
    item.eixo = obj.eixo.trim();
  }
  if (typeof obj.prompt === "string" && obj.prompt.trim()) {
    item.prompt = obj.prompt.trim();
  }
  if (typeof obj.tip === "string" && obj.tip.trim()) {
    item.tip = obj.tip.trim();
  }

  return item;
}

function cleanStrippedMarkdown(md: string): string {
  return md
    .replace(/\n{3,}/g, "\n\n")
    .replace(/^(?:\s*---+\s*\n)+/, "")
    .replace(/(?:\n\s*---+\s*)+$/, "")
    .trim();
}

/**
 * Extrai blocos ```pair-drill-item ... ``` em JSON de um trecho Markdown,
 * retornando a lista validada de desafios em par e o Markdown restante limpo.
 */
export function extractPairDrillBlocks(mdText: string): ParsedPairDrillData {
  const norm = String(mdText || "").replace(/\r\n/g, "\n");
  const blockRe = /^```pair-drill-item\s*\n([\s\S]*?)^```\s*$/gm;

  const items: PairDrillItem[] = [];
  const remaining = norm.replace(blockRe, (_full, body: string) => {
    const trimmed = String(body || "").trim();
    if (!trimmed) return "";
    try {
      const parsed = JSON.parse(trimmed);
      const item = normalizePairDrillItem(parsed);
      if (item) items.push(item);
    } catch {
      // Ignora JSON inválido sem interromper os demais exercícios
    }
    return "";
  });

  return {
    items,
    remainingMd: cleanStrippedMarkdown(remaining),
  };
}

function normalizeAnswer(val: string | undefined): string {
  return String(val || "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

export function isPairDrillVerdictCorrect(
  userVerdict: string | undefined,
  expectedVerdict: string
): boolean {
  const u = normalizeAnswer(userVerdict);
  const e = normalizeAnswer(expectedVerdict);
  return Boolean(u && e && u === e);
}

export function isPairDrillReasonCorrect(
  userReason: string | undefined,
  expectedReason: string
): boolean {
  const u = normalizeAnswer(userReason);
  const e = normalizeAnswer(expectedReason);
  return Boolean(u && e && u === e);
}

export function isPairDrillCompleteCorrect(
  userVerdict: string | undefined,
  userReason: string | undefined,
  item: Pick<PairDrillItem, "answerVerdict" | "answerReason">
): boolean {
  return (
    isPairDrillVerdictCorrect(userVerdict, item.answerVerdict) &&
    isPairDrillReasonCorrect(userReason, item.answerReason)
  );
}

export interface PairDrillScoreSummary {
  totalItems: number;
  answeredPairs: number;
  checkedItems: number;
  fullCorrect: number;
  partialCorrect: number;
  wrongItems: number;
  pct: number;
}

export function computePairDrillScore(
  items: PairDrillItem[],
  verdicts: Record<string, string>,
  reasons: Record<string, string>,
  checked: Record<string, boolean>
): PairDrillScoreSummary {
  let answeredPairs = 0;
  let checkedItems = 0;
  let fullCorrect = 0;
  let partialCorrect = 0;
  let wrongItems = 0;

  for (const item of items) {
    const v = verdicts[item.id];
    const r = reasons[item.id];
    if (v && v.trim() && r && r.trim()) {
      answeredPairs++;
    }
    if (checked[item.id]) {
      checkedItems++;
      const vOk = isPairDrillVerdictCorrect(v, item.answerVerdict);
      const rOk = isPairDrillReasonCorrect(r, item.answerReason);
      if (vOk && rOk) {
        fullCorrect++;
      } else if (vOk || rOk) {
        partialCorrect++;
      } else {
        wrongItems++;
      }
    }
  }

  const pct = checkedItems > 0 ? Math.round((fullCorrect / checkedItems) * 100) : 0;

  return {
    totalItems: items.length,
    answeredPairs,
    checkedItems,
    fullCorrect,
    partialCorrect,
    wrongItems,
    pct,
  };
}
