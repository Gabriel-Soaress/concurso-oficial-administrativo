import { describe, expect, it } from "vitest";
import {
  computePairDrillScore,
  extractPairDrillBlocks,
  isPairDrillCompleteCorrect,
  isPairDrillReasonCorrect,
  isPairDrillVerdictCorrect,
} from "../pairDrillParser";

describe("pairDrillParser", () => {
  const sampleMd = `
## Resumo Rápido
Texto introdutório antes do par.

\`\`\`pair-drill-item
{
  "id": "p1",
  "title": "Teste 1",
  "eixo": "Eixo 1",
  "sentence": "O servidor foi <u>à secretaria</u>.",
  "verdicts": ["Obrigatória", "Facultativa", "Proibida"],
  "reasons": ["Regência + artigo", "Antes de verbo", "Masculino", "Repetidas"],
  "answerVerdict": "Obrigatória",
  "answerReason": "Regência + artigo",
  "explanation": "Ir exige 'a' + artigo 'a'.",
  "tip": "Troque por 'ao setor'."
}
\`\`\`

\`\`\`pair-drill-item
{
  "id": "p2",
  "title": "Teste 2",
  "sentence": "O edital começa <u>a valer</u> amanhã.",
  "verdicts": ["Obrigatória", "Facultativa", "Proibida"],
  "reasons": ["Antes de verbo", "Hora exata", "Nome próprio", "Locução"],
  "answerVerdict": "Proibida",
  "answerReason": "Antes de verbo",
  "explanation": "Verbo não aceita artigo."
}
\`\`\`

Texto final preservado.
`;

  it("extrai blocos pair-drill-item válidos e remove os blocos do Markdown restante", () => {
    const { items, remainingMd } = extractPairDrillBlocks(sampleMd);
    expect(items).toHaveLength(2);
    expect(items[0].id).toBe("p1");
    expect(items[0].tip).toBe("Troque por 'ao setor'.");
    expect(items[1].id).toBe("p2");
    expect(items[1].tip).toBeUndefined();
    expect(remainingMd).toContain("Texto introdutório antes do par.");
    expect(remainingMd).toContain("Texto final preservado.");
    expect(remainingMd).not.toContain("pair-drill-item");
  });

  it("valida acerto completo, parcial e erro no par Veredicto + Justificativa", () => {
    const { items } = extractPairDrillBlocks(sampleMd);
    const [p1, p2] = items;

    expect(isPairDrillVerdictCorrect("obrigatória", p1.answerVerdict)).toBe(true);
    expect(isPairDrillReasonCorrect("Regência + artigo", p1.answerReason)).toBe(true);
    expect(isPairDrillCompleteCorrect("Obrigatória", "Regência + artigo", p1)).toBe(true);
    expect(isPairDrillCompleteCorrect("Obrigatória", "Antes de verbo", p1)).toBe(false);
    expect(isPairDrillCompleteCorrect("Proibida", "Regência + artigo", p1)).toBe(false);

    const score = computePairDrillScore(
      [p1, p2],
      { p1: "Obrigatória", p2: "Proibida" },
      { p1: "Regência + artigo", p2: "Hora exata" },
      { p1: true, p2: true }
    );

    expect(score.totalItems).toBe(2);
    expect(score.answeredPairs).toBe(2);
    expect(score.checkedItems).toBe(2);
    expect(score.fullCorrect).toBe(1);
    expect(score.partialCorrect).toBe(1);
    expect(score.wrongItems).toBe(0);
    expect(score.pct).toBe(50);
  });

  it("ignora blocos com JSON malformado sem quebrar os demais", () => {
    const broken = `
\`\`\`pair-drill-item
{ json invalido
\`\`\`

\`\`\`pair-drill-item
{
  "id": "ok1",
  "title": "Válido",
  "sentence": "Frase <u>a pé</u>.",
  "verdicts": ["Obrigatória", "Proibida"],
  "reasons": ["Masculino", "Verbo"],
  "answerVerdict": "Proibida",
  "answerReason": "Masculino",
  "explanation": "Antes de masculino."
}
\`\`\`
`;
    const { items, remainingMd } = extractPairDrillBlocks(broken);
    expect(items).toHaveLength(1);
    expect(items[0].id).toBe("ok1");
    expect(remainingMd).toBe("");
  });
});
