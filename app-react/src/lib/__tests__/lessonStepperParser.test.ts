import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { parseLessonIntoAxes } from "../lessonStepperParser";
import { renderRichMarkdown } from "../markdown";

describe("parseLessonIntoAxes", () => {
  it("divide uma aula com Eixos + 3 questões diretas por eixo + Bateria Final", () => {
    const sample = `# Aula de Teste

## Sumário da Aula
- Eixo 1
- Eixo 2

## EIXO 1: Fundamentos
Teoria do eixo 1.

### Questão 01
**Banca:** Checkpoint Direto
Qual é 2 + 2?
(A) 3
(B) 4
(C) 5
(D) 6
<details><summary><b>Ver Gabarito</b></summary>
**Gabarito Oficial: B**
Porque 2 + 2 = 4.
</details>

### Questão 02
**Banca:** Checkpoint Direto
Qual é 3 + 3?
(A) 6
(B) 7
(C) 8
(D) 9
<details><summary><b>Ver Gabarito</b></summary>
**Gabarito Oficial: A**
Porque 3 + 3 = 6.
</details>

### Questão 03
**Banca:** Checkpoint Direto
Qual é 5 + 5?
(A) 8
(B) 9
(C) 10
(D) 11
<details><summary><b>Ver Gabarito</b></summary>
**Gabarito Oficial: C**
Porque 5 + 5 = 10.
</details>

## EIXO 2: Aprofundamento
Teoria do eixo 2.

## Bateria de Questões Reais Comentadas

### Questão 01
**Banca:** Instituto ACCESS
Questão real final.
(A) Opção A
(B) Opção B
(C) Opção C
(D) Opção D
<details><summary><b>Ver Gabarito</b></summary>
**Gabarito Oficial: D**
Explicação final.
</details>

## Checklist de Fixação Ativa
- [ ] Item 1
`;

    const parsed = parseLessonIntoAxes(sample);
    expect(parsed.hasAxes).toBe(true);
    expect(parsed.axes).toHaveLength(2);
    expect(parsed.axes[0].cleanTitle).toBe("Fundamentos");
    expect(parsed.axes[0].rawMd).toContain("## EIXO 1: Fundamentos");
    expect(parsed.axes[0].rawMd).toContain("Teoria do eixo 1.");
    expect(parsed.axes[0].rawMd).toContain("### Questão 01");
    expect(parsed.axes[0].rawMd).not.toContain("## EIXO 2");
    expect(parsed.axes[0].checkpointQuestions).toHaveLength(3);
    expect(parsed.axes[0].checkpointQuestions[0].answer).toBe("B");
    expect(parsed.axes[1].checkpointQuestions).toHaveLength(0);
    expect(parsed.finalQuestions).toHaveLength(1);
    expect(parsed.finalQuestions[0].answer).toBe("D");
    expect(parsed.checklistMd).toContain("Checklist de Fixação Ativa");
  });

  it("divide corretamente uma aula real existente (semana-04/matematica_semana_04.md)", () => {
    const filePath = path.resolve(__dirname, "../../../../semana-04/matematica_semana_04.md");
    const md = fs.readFileSync(filePath, "utf8");
    const parsed = parseLessonIntoAxes(md);

    expect(parsed.hasAxes).toBe(true);
    expect(parsed.axes.length).toBe(3);
    expect(parsed.finalQuestions.length).toBeGreaterThanOrEqual(10);
    expect(parsed.checklistMd).toContain("Checklist");
  });

  it("divide corretamente a lista de fixação da Semana 05 em 5 blocos com 50 questões e gráficos SVG zoomáveis", () => {
    const filePath = path.resolve(
      __dirname,
      "../../../../semana-05/exercicios_fixacao_equacoes_inequacoes_semana_05.md"
    );
    const md = fs.readFileSync(filePath, "utf8");
    const parsed = parseLessonIntoAxes(md);

    expect(parsed.hasAxes).toBe(true);
    expect(parsed.axes).toHaveLength(5);
    expect(parsed.finalQuestions).toHaveLength(0);

    for (const axis of parsed.axes) {
      expect(axis.checkpointQuestions).toHaveLength(10);
      for (const q of axis.checkpointQuestions) {
        expect(Object.keys(q.options).sort()).toEqual(["A", "B", "C", "D"]);
      }
    }

    const svgCountBloco3 = parsed.axes[2].checkpointQuestions.filter((q) =>
      q.statement.includes("<svg")
    ).length;
    const svgCountBloco4 = parsed.axes[3].checkpointQuestions.filter((q) =>
      q.statement.includes("<svg")
    ).length;

    expect(svgCountBloco3).toBe(5);
    expect(svgCountBloco4).toBe(6);

    for (const axis of [parsed.axes[2], parsed.axes[3]]) {
      for (const q of axis.checkpointQuestions) {
        if (q.statement.includes("<svg")) {
          const html = renderRichMarkdown(q.statement, `test_q${q.num}`);
          expect(html).toContain("<svg");
          expect(html).toContain('data-zoom-diagram="true"');
        }
      }
    }
  });

  it("divide corretamente a revisão geral da Semana 06 em 4 blocos com 40 questões e resumos de fórmulas", () => {
    const filePath = path.resolve(
      __dirname,
      "../../../../semana-06/revisao_geral_matematica_semana_06.md"
    );
    const md = fs.readFileSync(filePath, "utf8");
    const parsed = parseLessonIntoAxes(md);

    expect(parsed.hasAxes).toBe(true);
    expect(parsed.axes).toHaveLength(4);
    expect(parsed.finalQuestions).toHaveLength(0);

    for (const axis of parsed.axes) {
      expect(axis.theoryMd).toContain("Resumo Rápido");
      const theoryHtml = renderRichMarkdown(axis.theoryMd, `test_${axis.id}_theory`);
      expect(theoryHtml).toContain("katex");

      expect(axis.checkpointQuestions).toHaveLength(10);
      for (const q of axis.checkpointQuestions) {
        expect(Object.keys(q.options).sort()).toEqual(["A", "B", "C", "D"]);
        expect(["A", "B", "C", "D"]).toContain(q.answer);
      }
    }
  });

  it("divide corretamente a revisão geral de LP Semana 06 em 4 blocos com 40 questões e mini-resumos", () => {
    const filePath = path.resolve(
      __dirname,
      "../../../../semana-06/revisao_geral_portugues_semana_06.md"
    );
    const md = fs.readFileSync(filePath, "utf8");
    const parsed = parseLessonIntoAxes(md);

    expect(parsed.hasAxes).toBe(true);
    expect(parsed.axes).toHaveLength(4);
    expect(parsed.finalQuestions).toHaveLength(0);

    for (const axis of parsed.axes) {
      expect(axis.theoryMd).toContain("Mini-Resumo Direto");
      const theoryHtml = renderRichMarkdown(axis.theoryMd, `test_lp6_${axis.id}_theory`);
      expect(theoryHtml.length).toBeGreaterThan(100);

      expect(axis.checkpointQuestions).toHaveLength(10);
      for (const q of axis.checkpointQuestions) {
        expect(Object.keys(q.options).sort()).toEqual(["A", "B", "C", "D"]);
        expect(["A", "B", "C", "D"]).toContain(q.answer);
      }
    }
  });

  it("divide corretamente o Lab Híbrido de Crase da Semana 08 (4 Eixos + Bateria Final com 50 atividades)", () => {
    const filePath = path.resolve(
      __dirname,
      "../../../../semana-08/exercicios_fixacao_portugues_semana_08.md"
    );
    const md = fs.readFileSync(filePath, "utf8");
    const parsed = parseLessonIntoAxes(md);

    expect(parsed.hasAxes).toBe(true);
    expect(parsed.axes).toHaveLength(4);

    for (const axis of parsed.axes) {
      expect(axis.theoryMd).toContain("BLOCO DE RESUMO RÁPIDO");
      expect(axis.theoryMd).not.toContain("pair-drill-item");
      expect(axis.theoryMd).not.toContain("classifier-item");
      expect(axis.pairDrills).toHaveLength(4);
      expect(axis.classifierItems).toHaveLength(2);
      expect(axis.checkpointQuestions).toHaveLength(3);

      // Eixos 1–4: exatamente 2 Pares Rápidos com dica e 2 sem dica; 1º Arrastar com dica e 2º sem dica
      expect(axis.pairDrills.filter((p) => Boolean(p.tip))).toHaveLength(2);
      expect(Boolean(axis.classifierItems[0].tip)).toBe(true);
      expect(axis.classifierItems[1].tip).toBeUndefined();
    }

    // Bateria Final: 100% sem dicas, 4 Pares + 2 Arrastar + 8 Múltipla Escolha
    expect(parsed.finalPairDrills).toHaveLength(4);
    expect(parsed.finalClassifierItems).toHaveLength(2);
    expect(parsed.finalQuestions).toHaveLength(8);
    expect(parsed.finalPairDrills.every((p) => !p.tip)).toBe(true);
    expect(parsed.finalClassifierItems.every((c) => !c.tip)).toBe(true);

    const totalActivities =
      parsed.axes.reduce(
        (acc, a) => acc + a.pairDrills.length + a.classifierItems.length + a.checkpointQuestions.length,
        0
      ) +
      parsed.finalPairDrills.length +
      parsed.finalClassifierItems.length +
      parsed.finalQuestions.length;
    expect(totalActivities).toBe(50);

    // Garante que nenhuma tag inline (<em>, <strong>, <code>, <u>) vaze escapada em nenhum Par Rápido
    const allPairs = [...parsed.axes.flatMap((a) => a.pairDrills), ...parsed.finalPairDrills];
    const reasonPosCounts = [0, 0, 0, 0];
    for (const pair of allPairs) {
      const pos = pair.reasons.indexOf(pair.answerReason);
      expect(pos).toBeGreaterThanOrEqual(0);
      reasonPosCounts[pos]++;
      for (const field of [pair.sentence, pair.explanation, pair.tip || ""]) {
        const html = renderRichMarkdown(field, `test_pair_${pair.id}`);
        expect(html).not.toMatch(/&lt;\/?(?:em|strong|code|u|b|i)\b/i);
      }
    }
    // Posição da justificativa correta equilibrada entre 1..4 (<= 40% em qualquer posição)
    for (const cnt of reasonPosCounts) {
      expect(cnt / allPairs.length).toBeLessThanOrEqual(0.4);
    }
    // Garante que o banco de opções dos ClassifierItems não esteja em ordem trivial [0, 1, 2...]
    const allCls = [...parsed.axes.flatMap((a) => a.classifierItems), ...parsed.finalClassifierItems];
    for (const cls of allCls) {
      const slotAnswers = cls.parts.filter((p) => p.slotId && p.answer).map((p) => p.answer as string);
      const positions = slotAnswers.map((ans) => cls.options.indexOf(ans));
      expect(positions).not.toEqual(slotAnswers.map((_, i) => i));
    }
  });

  it("divide corretamente o Lab Híbrido de Pontuação da Semana 09 (4 Eixos + Bateria Final com 50 atividades)", () => {
    const filePath = path.resolve(
      __dirname,
      "../../../../semana-09/exercicios_fixacao_portugues_semana_09.md"
    );
    const md = fs.readFileSync(filePath, "utf8");
    const parsed = parseLessonIntoAxes(md);

    expect(parsed.hasAxes).toBe(true);
    expect(parsed.axes).toHaveLength(4);

    for (const axis of parsed.axes) {
      expect(axis.theoryMd).toContain("BLOCO DE RESUMO RÁPIDO");
      expect(axis.theoryMd).not.toContain("pair-drill-item");
      expect(axis.theoryMd).not.toContain("classifier-item");
      expect(axis.pairDrills).toHaveLength(4);
      expect(axis.classifierItems).toHaveLength(2);
      expect(axis.checkpointQuestions).toHaveLength(3);

      // Eixos 1–4: exatamente 2 Pares Rápidos com dica e 2 sem dica; 1º Arrastar com dica e 2º sem dica
      expect(axis.pairDrills.filter((p) => Boolean(p.tip))).toHaveLength(2);
      expect(Boolean(axis.classifierItems[0].tip)).toBe(true);
      expect(axis.classifierItems[1].tip).toBeUndefined();
    }

    // Bateria Final: 100% sem dicas, 4 Pares + 2 Arrastar + 8 Múltipla Escolha
    expect(parsed.finalPairDrills).toHaveLength(4);
    expect(parsed.finalClassifierItems).toHaveLength(2);
    expect(parsed.finalQuestions).toHaveLength(8);
    expect(parsed.finalPairDrills.every((p) => !p.tip)).toBe(true);
    expect(parsed.finalClassifierItems.every((c) => !c.tip)).toBe(true);

    const totalActivities =
      parsed.axes.reduce(
        (acc, a) => acc + a.pairDrills.length + a.classifierItems.length + a.checkpointQuestions.length,
        0
      ) +
      parsed.finalPairDrills.length +
      parsed.finalClassifierItems.length +
      parsed.finalQuestions.length;
    expect(totalActivities).toBe(50);

    // Garante distribuição exata 5/5/5/5 de answerReason, prompt preservado e zero tags escapadas
    const allPairs = [...parsed.axes.flatMap((a) => a.pairDrills), ...parsed.finalPairDrills];
    const reasonPosCounts = [0, 0, 0, 0];
    for (const pair of allPairs) {
      expect(pair.prompt?.length).toBeGreaterThan(5);
      const pos = pair.reasons.indexOf(pair.answerReason);
      expect(pos).toBeGreaterThanOrEqual(0);
      reasonPosCounts[pos]++;
      for (const field of [pair.sentence, pair.explanation, pair.tip || ""]) {
        const html = renderRichMarkdown(field, `test_lp9_pair_${pair.id}`);
        expect(html).not.toMatch(/&lt;\/?(?:em|strong|code|u|b|i)\b/i);
      }
    }
    expect(reasonPosCounts).toEqual([5, 5, 5, 5]);

    // Garante que os veredictos de Eixo 4 sejam ["Correta", "Incorreta"]
    for (const pair of parsed.axes[3].pairDrills) {
      expect(pair.verdicts).toEqual(["Correta", "Incorreta"]);
    }

    // Garante que o banco de opções dos ClassifierItems não esteja em ordem trivial [0, 1, 2...]
    const allCls = [...parsed.axes.flatMap((a) => a.classifierItems), ...parsed.finalClassifierItems];
    for (const cls of allCls) {
      const slotAnswers = cls.parts.filter((p) => p.slotId && p.answer).map((p) => p.answer as string);
      const positions = slotAnswers.map((ans) => cls.options.indexOf(ans));
      expect(positions).not.toEqual(slotAnswers.map((_, i) => i));
    }
  });

  it("preserva os Treinos Relâmpago da Matemática Semana 09 sem alterar checkpoints nem Bateria Final", () => {
    const filePath = path.resolve(
      __dirname,
      "../../../../semana-09/matematica_semana_09.md"
    );
    const md = fs.readFileSync(filePath, "utf8");
    const parsed = parseLessonIntoAxes(md);

    expect(parsed.hasAxes).toBe(true);
    expect(parsed.axes).toHaveLength(5);
    expect(parsed.finalQuestions).toHaveLength(10);

    for (const axis of parsed.axes) {
      expect(axis.checkpointQuestions).toHaveLength(3);
      expect(axis.theoryMd).toContain("Treino Relâmpago");
      const html = renderRichMarkdown(axis.theoryMd, `test_rlm9_${axis.id}`);
      expect(html).toContain("data-toggle-details");
      expect(html).toContain("katex");
      expect(html).not.toMatch(/&lt;\/?(?:details|summary)\b/i);
    }
  });

  it("divide corretamente a Lista de Fixação da Semana 09 de Matemática (5 Eixos + Arena Mista = 55 atividades)", () => {
    const filePath = path.resolve(
      __dirname,
      "../../../../semana-09/exercicios_fixacao_matematica_semana_09.md"
    );
    const md = fs.readFileSync(filePath, "utf8");
    const parsed = parseLessonIntoAxes(md);

    expect(parsed.hasAxes).toBe(true);
    expect(parsed.axes).toHaveLength(5);
    expect(parsed.finalQuestions).toHaveLength(10);

    for (const axis of parsed.axes) {
      expect(axis.checkpointQuestions).toHaveLength(4);
      expect(axis.theoryMd).toContain("RESUMO RÁPIDO");
      expect(axis.theoryMd).toContain("Treino Rápido Direto");
      const html = renderRichMarkdown(axis.theoryMd, `test_fix_rlm9_${axis.id}`);
      expect(html).toContain("data-toggle-details");
      expect(html).toContain("katex");
      expect(html).not.toMatch(/&lt;\/?(?:details|summary)\b/i);
    }

    expect(parsed.finalIntroMd).toContain("Sprint Relâmpago Misto");
    const finalIntroHtml = renderRichMarkdown(parsed.finalIntroMd || "", "test_fix_rlm9_final_intro");
    expect(finalIntroHtml).toContain("data-toggle-details");
    expect(finalIntroHtml).not.toMatch(/&lt;\/?(?:details|summary)\b/i);
  });

  it("divide corretamente o Lab Híbrido de Reescrita da Semana 10 (4 Eixos + Bateria Final com 50 atividades)", () => {
    const filePath = path.resolve(
      __dirname,
      "../../../../semana-10/exercicios_fixacao_portugues_semana_10.md"
    );
    const md = fs.readFileSync(filePath, "utf8");
    const parsed = parseLessonIntoAxes(md);

    expect(parsed.hasAxes).toBe(true);
    expect(parsed.axes).toHaveLength(4);

    for (const axis of parsed.axes) {
      expect(axis.theoryMd).toContain("BLOCO DE RESUMO RÁPIDO");
      expect(axis.theoryMd).not.toContain("pair-drill-item");
      expect(axis.theoryMd).not.toContain("classifier-item");
      expect(axis.pairDrills).toHaveLength(4);
      expect(axis.classifierItems).toHaveLength(2);
      expect(axis.checkpointQuestions).toHaveLength(3);

      // Eixos 1–4: 2 Pares com dica e 2 sem dica; 1º Arrastar com dica e 2º sem dica
      expect(axis.pairDrills.filter((p) => Boolean(p.tip))).toHaveLength(2);
      expect(Boolean(axis.classifierItems[0].tip)).toBe(true);
      expect(axis.classifierItems[1].tip).toBeUndefined();
    }

    // Bateria Final: 100% sem dicas, 4 Pares + 2 Arrastar + 8 MC
    expect(parsed.finalPairDrills).toHaveLength(4);
    expect(parsed.finalClassifierItems).toHaveLength(2);
    expect(parsed.finalQuestions).toHaveLength(8);
    expect(parsed.finalPairDrills.every((p) => !p.tip)).toBe(true);
    expect(parsed.finalClassifierItems.every((c) => !c.tip)).toBe(true);

    const totalActivities =
      parsed.axes.reduce(
        (acc, a) => acc + a.pairDrills.length + a.classifierItems.length + a.checkpointQuestions.length,
        0
      ) +
      parsed.finalPairDrills.length +
      parsed.finalClassifierItems.length +
      parsed.finalQuestions.length;
    expect(totalActivities).toBe(50);

    // Distribuição exata 5/5/5/5 de answerReason, veredictos e zero tags inline escapadas
    const allPairs = [...parsed.axes.flatMap((a) => a.pairDrills), ...parsed.finalPairDrills];
    const reasonPosCounts = [0, 0, 0, 0];
    for (const pair of allPairs) {
      expect(pair.verdicts).toEqual(["Correta (Preserva)", "Muda o Sentido", "Incorreta"]);
      expect(pair.prompt?.length).toBeGreaterThan(5);
      const pos = pair.reasons.indexOf(pair.answerReason);
      expect(pos).toBeGreaterThanOrEqual(0);
      reasonPosCounts[pos]++;
      for (const field of [pair.sentence, pair.explanation, pair.tip || ""]) {
        const html = renderRichMarkdown(field, `test_lp10_pair_${pair.id}`);
        expect(html).not.toMatch(/&lt;\/?(?:em|strong|code|u|b|i)\b/i);
      }
    }
    expect(reasonPosCounts).toEqual([5, 5, 5, 5]);

    const allCls = [...parsed.axes.flatMap((a) => a.classifierItems), ...parsed.finalClassifierItems];
    for (const cls of allCls) {
      const slotAnswers = cls.parts.filter((p) => p.slotId && p.answer).map((p) => p.answer as string);
      const positions = slotAnswers.map((ans) => cls.options.indexOf(ans));
      expect(positions).not.toEqual(slotAnswers.map((_, i) => i));
    }
  });
});
