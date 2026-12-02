import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  computeClassifierScore,
  getClassifiableSlots,
  isClassifierSlotCorrect,
  makeClassifierSlotKey,
  parseClassifierMarkdown,
} from "../classifierParser";

describe("classifierParser", () => {
  it("retorna null quando o documento não possui blocos classifier-item", () => {
    expect(parseClassifierMarkdown("# Aula comum\n\nTexto qualquer")).toBeNull();
  });

  it("interpreta corretamente o laboratório real de LP Semana 05 com 8 frases válidas", () => {
    const filePath = path.resolve(
      __dirname,
      "../../../../semana-05/laboratorio_classificacao_portugues_semana_05.md"
    );
    const md = fs.readFileSync(filePath, "utf8");
    const parsed = parseClassifierMarkdown(md);

    expect(parsed).not.toBeNull();
    expect(parsed!.introMd).toContain("Lab Interativo");
    expect(parsed!.outroMd).toContain("Tabela-Resumo");
    expect(parsed!.items).toHaveLength(8);

    const validColors = new Set(["indigo", "emerald", "sky", "amber", "rose", "purple"]);

    for (const item of parsed!.items) {
      const slots = getClassifiableSlots(item);
      expect(slots.length).toBeGreaterThanOrEqual(4);
      expect(item.options.length).toBeGreaterThanOrEqual(slots.length);

      for (const slot of slots) {
        expect(validColors.has(slot.color)).toBe(true);
        expect(slot.explanation.length).toBeGreaterThan(10);
        // Garante que toda resposta esperada existe exatamente entre as opções da frase
        expect(item.options).toContain(slot.answer);
      }
    }
  });

  it("calcula corretamente acertos, erros e itens não corrigidos em computeClassifierScore", () => {
    const filePath = path.resolve(
      __dirname,
      "../../../../semana-05/laboratorio_classificacao_portugues_semana_05.md"
    );
    const md = fs.readFileSync(filePath, "utf8");
    const parsed = parseClassifierMarkdown(md)!;

    const f1 = parsed.items[0];
    const f1Slots = getClassifiableSlots(f1);

    const answers: Record<string, string> = {
      [makeClassifierSlotKey(f1.id, f1Slots[0].slotId)]: f1Slots[0].answer,
      [makeClassifierSlotKey(f1.id, f1Slots[1].slotId)]: f1Slots[1].answer.toUpperCase(),
      [makeClassifierSlotKey(f1.id, f1Slots[2].slotId)]: "Objeto Indireto",
      // 4o slot propositalmente em branco
    };
    const checked: Record<string, boolean> = {
      [f1.id]: true,
    };

    expect(isClassifierSlotCorrect(answers[makeClassifierSlotKey(f1.id, f1Slots[1].slotId)], f1Slots[1].answer)).toBe(
      true
    );
    expect(isClassifierSlotCorrect("", f1Slots[3].answer)).toBe(false);

    const score = computeClassifierScore(parsed.items, answers, checked);
    expect(score.totalItems).toBe(8);
    expect(score.answeredSlots).toBe(3);
    expect(score.checkedItems).toBe(1);
    expect(score.checkedSlots).toBe(f1Slots.length);
    expect(score.correctSlots).toBe(2);
    expect(score.pct).toBe(50);
  });

  it("interpreta corretamente o Lab Interativo 2 de LP Semana 05 com 12 frases válidas e IDs únicos", () => {
    const filePath = path.resolve(
      __dirname,
      "../../../../semana-05/laboratorio_classificacao_portugues_semana_05_parte_02.md"
    );
    const md = fs.readFileSync(filePath, "utf8");
    const parsed = parseClassifierMarkdown(md);

    expect(parsed).not.toBeNull();
    expect(parsed!.introMd).toContain("Lab Interativo 2");
    expect(parsed!.outroMd).toContain("Tabela-Resumo dos Duelos Clássicos de Prova");
    expect(parsed!.items).toHaveLength(12);

    const validColors = new Set(["indigo", "emerald", "sky", "amber", "rose", "purple"]);
    const ids = new Set<string>();

    for (const item of parsed!.items) {
      ids.add(item.id);
      const slots = getClassifiableSlots(item);
      expect(slots.length).toBeGreaterThanOrEqual(4);
      expect(item.options.length).toBeGreaterThanOrEqual(slots.length);

      for (const slot of slots) {
        expect(validColors.has(slot.color)).toBe(true);
        expect(slot.explanation.length).toBeGreaterThan(10);
        expect(item.options).toContain(slot.answer);
      }
    }

    expect(Array.from(ids)).toEqual([
      "p2_f1",
      "p2_f2",
      "p2_f3",
      "p2_f4",
      "p2_f5",
      "p2_f6",
      "p2_f7",
      "p2_f8",
      "p2_f9",
      "p2_f10",
      "p2_f11",
      "p2_f12",
    ]);
  });
});
