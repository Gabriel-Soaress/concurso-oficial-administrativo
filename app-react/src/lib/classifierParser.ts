import type {
  ClassifierColor,
  ClassifierItem,
  ClassifierSegment,
  ClassifierSlot,
  ParsedClassifierData,
} from "@/types";

const VALID_COLORS = new Set<ClassifierColor>([
  "indigo",
  "emerald",
  "sky",
  "amber",
  "rose",
  "purple",
]);

function normalizeColor(raw?: string): ClassifierColor {
  if (raw && VALID_COLORS.has(raw as ClassifierColor)) {
    return raw as ClassifierColor;
  }
  return "indigo";
}

function normalizeSegment(raw: unknown): ClassifierSegment | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  if (typeof obj.text !== "string") return null;

  const seg: ClassifierSegment = { text: obj.text };
  if (typeof obj.slotId === "string" && obj.slotId.trim()) {
    seg.slotId = obj.slotId.trim();
  }
  if (typeof obj.badge === "string" && obj.badge.trim()) {
    seg.badge = obj.badge.trim();
  }
  if (typeof obj.color === "string") {
    seg.color = normalizeColor(obj.color.trim().toLowerCase());
  }
  if (typeof obj.answer === "string" && obj.answer.trim()) {
    seg.answer = obj.answer.trim();
  }
  if (typeof obj.explanation === "string" && obj.explanation.trim()) {
    seg.explanation = obj.explanation.trim();
  }
  return seg;
}

function normalizeItem(raw: unknown): ClassifierItem | null {
  if (!raw || typeof raw !== "object") return null;
  const obj = raw as Record<string, unknown>;
  if (typeof obj.id !== "string" || !obj.id.trim()) return null;
  if (typeof obj.title !== "string" || !obj.title.trim()) return null;
  if (!Array.isArray(obj.parts) || obj.parts.length === 0) return null;
  if (!Array.isArray(obj.options)) return null;

  const parts: ClassifierSegment[] = [];
  for (const p of obj.parts) {
    const seg = normalizeSegment(p);
    if (seg) parts.push(seg);
  }
  if (parts.length === 0) return null;

  const options = obj.options
    .filter((opt): opt is string => typeof opt === "string" && opt.trim().length > 0)
    .map((opt) => opt.trim());

  const item: ClassifierItem = {
    id: obj.id.trim(),
    title: obj.title.trim(),
    parts,
    options,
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

/**
 * Extrai cadernos interativos de classificação em blocos escritos em Markdown
 * contendo blocos cercados por ```classifier-item ... ``` em JSON.
 */
export function parseClassifierMarkdown(mdText: string): ParsedClassifierData | null {
  const norm = String(mdText || "").replace(/\r\n/g, "\n");
  const blockRe = /^```classifier-item\s*\n([\s\S]*?)^```\s*$/gm;

  const items: ClassifierItem[] = [];
  let firstStart = -1;
  let lastEnd = -1;

  let match: RegExpExecArray | null;
  while ((match = blockRe.exec(norm)) !== null) {
    if (firstStart === -1) firstStart = match.index;
    lastEnd = match.index + match[0].length;

    const jsonBody = match[1].trim();
    if (!jsonBody) continue;
    try {
      const parsed = JSON.parse(jsonBody);
      const item = normalizeItem(parsed);
      if (item) items.push(item);
    } catch {
      // Ignora blocos com JSON inválido sem quebrar os demais exercícios
    }
  }

  if (items.length === 0) {
    return null;
  }

  const introMd = norm
    .slice(0, firstStart)
    .replace(/(?:\n?---+\s*)+$/, "")
    .trim();

  const outroMd = norm
    .slice(lastEnd)
    .replace(/^(?:---+\s*\n?)+/, "")
    .trim();

  return { introMd, items, outroMd };
}

/**
 * Extrai blocos ```classifier-item ... ``` embutidos dentro de uma aula ou eixo híbrido,
 * removendo-os do Markdown restante para renderização independente.
 */
export function extractClassifierBlocks(mdText: string): {
  items: ClassifierItem[];
  remainingMd: string;
} {
  const norm = String(mdText || "").replace(/\r\n/g, "\n");
  const blockRe = /^```classifier-item\s*\n([\s\S]*?)^```\s*$/gm;

  const items: ClassifierItem[] = [];
  const remaining = norm.replace(blockRe, (_full, body: string) => {
    const jsonBody = String(body || "").trim();
    if (!jsonBody) return "";
    try {
      const parsed = JSON.parse(jsonBody);
      const item = normalizeItem(parsed);
      if (item) items.push(item);
    } catch {
      // Ignora blocos com JSON inválido sem quebrar os demais exercícios
    }
    return "";
  });

  const cleanRemaining = remaining
    .replace(/\n{3,}/g, "\n\n")
    .replace(/^(?:\s*---+\s*\n)+/, "")
    .replace(/(?:\n\s*---+\s*)+$/, "")
    .trim();

  return { items, remainingMd: cleanRemaining };
}

/**
 * Retorna apenas os trechos classificáveis (que possuem slotId e gabarito),
 * garantindo badge sequencial e cor padrão caso omitidos no JSON.
 */
export function getClassifiableSlots(item: ClassifierItem): ClassifierSlot[] {
  const slots: ClassifierSlot[] = [];
  for (const seg of item.parts) {
    if (!seg.slotId || !seg.answer) continue;
    slots.push({
      text: seg.text,
      slotId: seg.slotId,
      badge: seg.badge || String(slots.length + 1),
      color: normalizeColor(seg.color),
      answer: seg.answer,
      explanation: seg.explanation || "",
    });
  }
  return slots;
}

export function makeClassifierSlotKey(itemId: string, slotId: string): string {
  return `${itemId}__${slotId}`;
}

export function isClassifierSlotCorrect(
  userAnswer: string | undefined,
  expectedAnswer: string
): boolean {
  const userNorm = String(userAnswer || "").trim().toLowerCase();
  const expNorm = String(expectedAnswer || "").trim().toLowerCase();
  if (!userNorm || !expNorm) return false;
  return userNorm === expNorm;
}

export interface ClassifierScoreSummary {
  totalItems: number;
  totalSlots: number;
  answeredSlots: number;
  checkedItems: number;
  checkedSlots: number;
  correctSlots: number;
  pct: number;
}

export function computeClassifierScore(
  items: ClassifierItem[],
  answers: Record<string, string>,
  checked: Record<string, boolean>
): ClassifierScoreSummary {
  let totalSlots = 0;
  let answeredSlots = 0;
  let checkedItems = 0;
  let checkedSlots = 0;
  let correctSlots = 0;

  for (const item of items) {
    const slots = getClassifiableSlots(item);
    const isItemChecked = Boolean(checked[item.id]);
    if (isItemChecked) checkedItems++;

    for (const slot of slots) {
      totalSlots++;
      const key = makeClassifierSlotKey(item.id, slot.slotId);
      const ans = answers[key];
      if (ans && ans.trim().length > 0) {
        answeredSlots++;
      }
      if (isItemChecked) {
        checkedSlots++;
        if (isClassifierSlotCorrect(ans, slot.answer)) {
          correctSlots++;
        }
      }
    }
  }

  const pct = checkedSlots > 0 ? Math.round((correctSlots / checkedSlots) * 100) : 0;

  return {
    totalItems: items.length,
    totalSlots,
    answeredSlots,
    checkedItems,
    checkedSlots,
    correctSlots,
    pct,
  };
}
