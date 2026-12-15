# Lab Interativo: Classificação em Blocos — Padrões da Lógica Proposicional (RLM Semana 07)

> **Como funciona este treino:** Lógica na Semana 07 é muito mais **reconhecer padrões visuais** do que fazer contas longas. Em cada desafio abaixo, arraste a etiqueta certa do **Banco de Classificações** (ou toque no bloco colorido e clique na etiqueta) para identificar **qual regra, padrão lógico, negação, equivalência ou falácia** aparece naquele trecho.  
> **O que este laboratório fixa:** Todos os **6 Eixos** da **Semana 07 de RLM**: **Proposições e Sentenças Abertas** (`Eixo 1`), **Disfarces dos 5 Conectivos e Condição Suficiente/Necessária** (`Eixo 2`), **Contagem `2ⁿ`, Tautologia/Contradição e Engenharia Reversa** (`Eixo 3`), **De Morgan, `MANÉ`, Quantificadores, Contrapositiva e `NEYMAR`** (`Eixo 4`), **Regras Válidas e Falácias Formais** (`Eixo 5`) e **Diagramas de Venn e Quebra-Cabeças da ACCESS** (`Eixo 6`).

---

```classifier-item
{
  "id": "s7_rlm_f1",
  "title": "Filtro do Juiz: Proposição Fechada vs. Sentença Aberta vs. Imperativa vs. Paradoxo",
  "eixo": "Eixo 1 · Porta de Entrada da Lógica",
  "prompt": "Arraste o diagnóstico lógico correto para cada frase abaixo, separando quem aceita V/F de quem fica barrado.",
  "parts": [
    { "text": "1) " },
    {
      "text": "Protocolou-se o ofício hoje",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "Proposição Fechada Válida (Aceita V ou F)",
      "explanation": "É frase declarativa, possui verbo e tem sentido completo e fechado — passa no Teste do Juiz."
    },
    { "text": "  |  2) " },
    {
      "text": "x + 8 = 15",
      "slotId": "b2",
      "badge": "2",
      "color": "amber",
      "answer": "Sentença Aberta (Tem Variável Indefinida)",
      "explanation": "Falta definir o valor de x (e não há quantificador 'Para todo' ou 'Existe'): sem saber x, não dá para carimbar V nem F."
    },
    { "text": "  |  3) " },
    {
      "text": "Carimbe esta guia!",
      "slotId": "b3",
      "badge": "3",
      "color": "rose",
      "answer": "Frase Imperativa (Ordem — Não é Proposição)",
      "explanation": "Ordens ou pedidos apenas mandam agir e nunca podem ser julgados como verdadeiros ou falsos."
    },
    { "text": "  |  4) " },
    {
      "text": "Esta frase é falsa",
      "slotId": "b4",
      "badge": "4",
      "color": "purple",
      "answer": "Paradoxo (Loop Infinito — Não é Proposição)",
      "explanation": "Se você marcar V ela diz ser F; se marcar F ela se torna V. Trava os dois carimbos do juiz."
    }
  ],
  "options": [
    "Proposição Fechada Válida (Aceita V ou F)",
    "Sentença Aberta (Tem Variável Indefinida)",
    "Frase Imperativa (Ordem — Não é Proposição)",
    "Paradoxo (Loop Infinito — Não é Proposição)",
    "Proposição Falsa Inválida (Não é Proposição)",
    "Proposição Composta com Disjunção Exclusiva",
    "Tautologia Semântica Incondicional",
    "Condição Necessária Disfarçada"
  ],
  "tip": "Proposição falsa ('2 + 2 = 9') É proposição! Só ficam barradas: pergunta, ordem, exclamação, sem verbo, sentença aberta e paradoxo."
}
```

```classifier-item
{
  "id": "s7_rlm_f2",
  "title": "Caçando Conectivos Disfarçados na Frase ('mas', 'nem', 'ou... ou', 'somente se')",
  "eixo": "Eixo 2 · Padrões dos 5 Conectivos",
  "prompt": "Identifique qual conectivo lógico exato cada expressão sublinhada representa na Lógica Proposicional.",
  "parts": [
    { "text": "Pedro leu o edital, " },
    {
      "text": "mas",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Conjunção 'E' (∧): Exige Ambas Verdadeiras",
      "explanation": "Na Lógica Matemática, 'mas', 'porém', 'todavia' e 'entretanto' funcionam exatamente como conjunção (∧)."
    },
    { "text": " não saiu; então " },
    {
      "text": "ou estuda, ou descansa",
      "slotId": "b2",
      "badge": "2",
      "color": "amber",
      "answer": "Disjunção Exclusiva (⊻): Só V se Opostas",
      "explanation": "'Ou... ou...' permite exatamente uma opção; se ambas ocorrerem juntas (VV) ou nenhuma (FF), fica Falso."
    },
    { "text": ", pois ganha bônus " },
    {
      "text": "somente se bater a meta",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "Condicional (→): Aponta para 'Bater a Meta'",
      "explanation": "'Ganha somente se bate a meta' significa que bater a meta é pré-requisito obrigatório na ponta da seta (G → M)."
    },
    { "text": " e " },
    {
      "text": "não falta nem atrasa",
      "slotId": "b4",
      "badge": "4",
      "color": "sky",
      "answer": "Conjunção Negada (~A ∧ ~B): 'Nem' Vale 'E'",
      "explanation": "'Não falta nem atrasa' traduz-se exatamente como 'não falta E não atrasa' (~F ∧ ~A)."
    },
    { "text": "." }
  ],
  "options": [
    "Conjunção 'E' (∧): Exige Ambas Verdadeiras",
    "Disjunção Exclusiva (⊻): Só V se Opostas",
    "Condicional (→): Aponta para 'Bater a Meta'",
    "Conjunção Negada (~A ∧ ~B): 'Nem' Vale 'E'",
    "Disjunção Inclusiva (∨): Aceita V com V",
    "Bicondicional (↔): Exige Valores Iguais",
    "Condicional Invertido (Bater Meta → Ganha Bônus)",
    "Negação da Condicional (MANÉ)"
  ],
  "tip": "Bateu o olho em 'mas' ou 'nem'? É E (∧)! Bateu em 'somente se'? O que vem depois vai para a ponta direita da seta!"
}
```

```classifier-item
{
  "id": "s7_rlm_f3",
  "title": "Direção da Seta (p → q): Suficiente vs. Necessária e 'Se' no Meio da Frase",
  "eixo": "Eixo 2 · Direção da Condicional",
  "prompt": "Classifique corretamente quem é antecedente (suficiente), quem é consequente (necessária) e como traduzir a frase invertida.",
  "parts": [
    {
      "text": "Chover",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Condição Suficiente (Lado Esquerdo de p → q)",
      "explanation": "Em 'Se chover, então molha', basta chover para garantir que o chão molhe — portanto fica antes da seta."
    },
    { "text": " garante que " },
    {
      "text": "o pátio molha",
      "slotId": "b2",
      "badge": "2",
      "color": "emerald",
      "answer": "Condição Necessária (Ponta Direita de p → q)",
      "explanation": "Se choveu, o pátio molhar é obrigatório (sempre ocorre quando p ocorre); logo fica na ponta direita da seta."
    },
    { "text": "; logo, dizer 'Saio cedo " },
    {
      "text": "se concluir tudo'",
      "slotId": "b3",
      "badge": "3",
      "color": "amber",
      "answer": "Ordem Invertida: 'Concluir Tudo' Vem Antes da Seta",
      "explanation": "Mesmo no meio da frase, a palavra 'se' gruda sempre no antecedente: Concluir → Sair cedo (C → S)."
    },
    { "text": " e 'Entra " },
    {
      "text": "se e somente se tiver crachá'",
      "slotId": "b4",
      "badge": "4",
      "color": "sky",
      "answer": "Bicondicional (↔): Mão Dupla (V apenas em Iguais)",
      "explanation": "Une ida e volta: ter crachá garante entrada e entrada exige crachá — só é V em VV ou FF."
    },
    { "text": "." }
  ],
  "options": [
    "Condição Suficiente (Lado Esquerdo de p → q)",
    "Condição Necessária (Ponta Direita de p → q)",
    "Ordem Invertida: 'Concluir Tudo' Vem Antes da Seta",
    "Bicondicional (↔): Mão Dupla (V apenas em Iguais)",
    "Ordem Direta: 'Sair Cedo' Vem Antes da Seta",
    "Condicional Simples Falsa apenas em F → V",
    "Disjunção Inclusiva Equivalente (NEYMAR)",
    "Falácia da Afirmação do Consequente"
  ],
  "tip": "A palavra 'SE' é um grude de antecedente: onde o 'se' estiver, o termo ligado a ele vai para o lado esquerdo da seta!"
}
```

```classifier-item
{
  "id": "s7_rlm_f4",
  "title": "Raio-X da Tabela-Verdade: Contagem 2ⁿ, Precedência e Veredicto Final",
  "eixo": "Eixo 3 · Tabela-Verdade Sem Sofrer",
  "prompt": "Analise a fórmula e seus resultados parciais ligando cada bloco à classificação correta na Tabela-Verdade.",
  "parts": [
    { "text": "Na expressão " },
    {
      "text": "~(p ∧ q) → (~p ∨ p)",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Tabela de 4 Linhas (Apenas 2 Letras Distintas: 2²)",
      "explanation": "Repetir 'p' três vezes ou aplicar negação não cria coluna independente; contamos somente p e q (n = 2 → 4 linhas)."
    },
    { "text": ", o trecho " },
    {
      "text": "(~p ∨ p)",
      "slotId": "b2",
      "badge": "2",
      "color": "emerald",
      "answer": "Tautologia (Coluna Final Sempre Verdadeira — V)",
      "explanation": "Como ~p e p têm valores opostos em toda linha, no OU uma delas sempre vale V — fecha V em todas as linhas."
    },
    { "text": " contrasta com " },
    {
      "text": "(p ∧ ~p)",
      "slotId": "b3",
      "badge": "3",
      "color": "rose",
      "answer": "Contradição (Coluna Final Sempre Falsa — F)",
      "explanation": "Pelo Princípio da Não Contradição, é impossível p e ~p serem V ao mesmo tempo; no E fecha F em toda linha."
    },
    { "text": " e com " },
    {
      "text": "(p → q)",
      "slotId": "b4",
      "badge": "4",
      "color": "amber",
      "answer": "Contingência (Coluna Mista com V e F)",
      "explanation": "Resulta em V em três linhas e F na linha V → F; como mistura V e F, é uma contingência."
    },
    { "text": "." }
  ],
  "options": [
    "Tabela de 4 Linhas (Apenas 2 Letras Distintas: 2²)",
    "Tautologia (Coluna Final Sempre Verdadeira — V)",
    "Contradição (Coluna Final Sempre Falsa — F)",
    "Contingência (Coluna Mista com V e F)",
    "Tabela de 16 Linhas (Contando Negações e Repetições)",
    "Falácia da Negação do Antecedente",
    "Equivalência Contrapositiva (~q → ~p)",
    "Bicondicional Falso por Valores Opostos"
  ],
  "tip": "Para contar linhas: conte apenas letras diferentes (2ⁿ). Para classificar a coluna: Tudo V = Tautologia; Tudo F = Contradição; Misturou = Contingência."
}
```

```classifier-item
{
  "id": "s7_rlm_f5",
  "title": "Árvore de Engenharia Reversa: Desmontando (p ∧ ~q) → (r ∨ s) = F",
  "eixo": "Eixo 3 · Engenharia Reversa",
  "prompt": "Sabendo que a proposição composta inteira deu FALSO, arraste exatamente o que fica forçado em cada bloco.",
  "parts": [
    { "text": "Para " },
    {
      "text": "A → B ser FALSO",
      "slotId": "b1",
      "badge": "1",
      "color": "rose",
      "answer": "Exige Caso Único: Esquerda = V e Direita = F",
      "explanation": "Na seta condicional, o único jeito de dar Falso é 'Vera Fischer' (V → F = F)."
    },
    { "text": ", então " },
    {
      "text": "(p ∧ ~q) = V",
      "slotId": "b2",
      "badge": "2",
      "color": "emerald",
      "answer": "Força no 'E': p = V e q = F (~q = V)",
      "explanation": "Um 'E' verdadeiro obriga ambos os lados a serem V: logo p = V e ~q = V (portanto q = F)."
    },
    { "text": " e " },
    {
      "text": "(r ∨ s) = F",
      "slotId": "b3",
      "badge": "3",
      "color": "amber",
      "answer": "Força no 'OU': r = F e s = F",
      "explanation": "Um 'OU' falso obriga todos os termos a serem falsos ao mesmo tempo: r = F e s = F."
    },
    { "text": "." }
  ],
  "options": [
    "Exige Caso Único: Esquerda = V e Direita = F",
    "Força no 'E': p = V e q = F (~q = V)",
    "Força no 'OU': r = F e s = F",
    "Exige Ambos os Lados Falsos (F → F = F)",
    "Deixa r e s Indeterminados entre V e F",
    "Força q = V por Dupla Negação",
    "Tautologia Sem Solução Possível",
    "Equivalência por Regra do NEYMAR"
  ],
  "tip": "Três travas douradas da reversão: '→' Falso = V→F; '∧' Verdadeiro = V∧V; '∨' Falso = F∨F!"
}
```

```classifier-item
{
  "id": "s7_rlm_f6",
  "title": "Leis de De Morgan na Prática: Negar 'E' e Negar 'OU'",
  "eixo": "Eixo 4 · Leis de De Morgan",
  "prompt": "Compare cada transformação feita abaixo e classifique entre 1ª Lei, 2ª Lei de De Morgan ou Armadilha Clássica.",
  "parts": [
    { "text": "1) Negar 'Passou E assumiu' → " },
    {
      "text": "Não passou OU não assumiu",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "1ª Lei de De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q",
      "explanation": "Negou ambas as proposições simples e trocou corretamente o conectivo E (∧) por OU (∨)."
    },
    { "text": "  |  2) Negar 'Abre hoje OU adia' → " },
    {
      "text": "Não abre hoje E não adia",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "2ª Lei de De Morgan: ~(p ∨ q) ≡ ~p ∧ ~q",
      "explanation": "Negou ambas as proposições simples e trocou corretamente o conectivo OU (∨) por E (∧)."
    },
    { "text": "  |  3) Negar 'É alto E não é careca' → " },
    {
      "text": "Não é alto E é careca",
      "slotId": "b3",
      "badge": "3",
      "color": "rose",
      "answer": "Armadilha: Negou Tudo mas Esqueceu de Trocar o E",
      "explanation": "Negou as duas ideias, mas manteve o 'E' em vez de trocar para 'OU' — erro clássico de De Morgan!"
    }
  ],
  "options": [
    "1ª Lei de De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q",
    "2ª Lei de De Morgan: ~(p ∨ q) ≡ ~p ∧ ~q",
    "Armadilha: Negou Tudo mas Esqueceu de Trocar o E",
    "Negação da Condicional (Regra do MANÉ)",
    "Equivalência Contrapositiva (~q → ~p)",
    "Equivalência Disjuntiva (Regra do NEYMAR)",
    "Armadilha: Trocou E por OU mas Não Negou as Partes",
    "Dupla Negação Simples (~(~p) ≡ p)"
  ],
  "tip": "Em De Morgan, sempre acontecem 3 ações juntas: nega a 1ª + TROCA o conectivo (E ↔ OU) + nega a 2ª!"
}
```

```classifier-item
{
  "id": "s7_rlm_f7",
  "title": "Duelo de Reescrita sobre 'Se chover, então não saio' (MANÉ × Contrapositiva × NEYMAR)",
  "eixo": "Eixo 4 · Negação vs. Equivalência",
  "prompt": "Bata o olho nas quatro frases derivadas de 'Se chover (p), então não saio (~q)' e arraste qual transformação cada uma executou.",
  "parts": [
    { "text": "1) " },
    {
      "text": "Choveu e saí",
      "slotId": "b1",
      "badge": "1",
      "color": "rose",
      "answer": "NEGAÇÃO (MANÉ): Mantém 1ª + E + Nega 2ª",
      "explanation": "Manteve 'choveu' (p), trocou para 'e', e negou 'não saio' virando 'saí' (q): ~(p → ~q) ≡ p ∧ q."
    },
    { "text": "  |  2) " },
    {
      "text": "Se saí, então não choveu",
      "slotId": "b2",
      "badge": "2",
      "color": "emerald",
      "answer": "EQUIVALÊNCIA (Contrapositiva): Inverte e Nega Ambas",
      "explanation": "Trouxe a 2ª para a frente negando ('saí') e mandou a 1ª para trás negando ('não choveu'): q → ~p."
    },
    { "text": "  |  3) " },
    {
      "text": "Não chove ou não saio",
      "slotId": "b3",
      "badge": "3",
      "color": "indigo",
      "answer": "EQUIVALÊNCIA (NEYMAR): Nega 1ª + OU + Mantém 2ª",
      "explanation": "Negou a 1ª ('não chove'), trocou 'Se... então' por 'ou', e manteve a 2ª ('não saio'): ~p ∨ ~q."
    },
    { "text": "  |  4) " },
    {
      "text": "Se não saio, então choveu",
      "slotId": "b4",
      "badge": "4",
      "color": "amber",
      "answer": "FALSA EQUIVALÊNCIA (Recíproca: Só Inverteu sem Negar)",
      "explanation": "Erro grave: inverteu as posições (~q → p) sem negar os dois termos — não equivale à original!"
    }
  ],
  "options": [
    "NEGAÇÃO (MANÉ): Mantém 1ª + E + Nega 2ª",
    "EQUIVALÊNCIA (Contrapositiva): Inverte e Nega Ambas",
    "EQUIVALÊNCIA (NEYMAR): Nega 1ª + OU + Mantém 2ª",
    "FALSA EQUIVALÊNCIA (Recíproca: Só Inverteu sem Negar)",
    "FALSA EQUIVALÊNCIA (Inversa: Só Negou sem Inverter)",
    "2ª Lei de De Morgan (~p ∧ ~q)",
    "Negação de Quantificador Universal",
    "Bicondicional Equivalente (p ↔ q)"
  ],
  "tip": "Negar 'Se... então' usa MANÉ (vira 'E' sem 'Se'!). Reescrever equivalente mantém a verdade com Contrapositiva ('volta negando') ou NEYMAR ('nega a 1ª + OU')!"
}
```

```classifier-item
{
  "id": "s7_rlm_f8",
  "title": "Negação de Quantificadores: TODO, NENHUM, ALGUM e a Armadilha Fatal",
  "eixo": "Eixo 4 · Quantificadores",
  "prompt": "Identifique a negação correta de cada quantificador universal ou existencial e desmascare o distrator clássico.",
  "parts": [
    { "text": "1) Negar 'Todo edital tem anexo' → " },
    {
      "text": "Algum edital não tem anexo",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "Negação Correta de TODO (Pelo Menos Um NÃO)",
      "explanation": "Basta exibir um único contraexemplo: 'Pelo menos um / Algum / Existe um' + negação no verbo."
    },
    { "text": "  |  2) Negar 'Nenhum fiscal faltou' → " },
    {
      "text": "Pelo menos um fiscal faltou",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Negação Correta de NENHUM (Algum / Existe É)",
      "explanation": "Para desmentir o zero absoluto ('Nenhum'), basta encontrar pelo menos um caso em que ocorreu."
    },
    { "text": "  |  3) Negar 'Algum processo atrasou' → " },
    {
      "text": "Nenhum processo atrasou",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Negação Correta de ALGUM É (NENHUM)",
      "explanation": "Se é falso que exista ao menos um processo atrasado, então exatamente zero (Nenhum) processo atrasou."
    },
    { "text": "  |  4) Negar 'Todo aluno passou' com " },
    {
      "text": "Nenhum aluno passou",
      "slotId": "b4",
      "badge": "4",
      "color": "rose",
      "answer": "ARMADILHA CLÁSSICA: Trocou TODO por NENHUM",
      "explanation": "Erro grave! Se metade da turma passar e metade reprovar, ambas as frases ficam falsas ao mesmo tempo."
    }
  ],
  "options": [
    "Negação Correta de TODO (Pelo Menos Um NÃO)",
    "Negação Correta de NENHUM (Algum / Existe É)",
    "Negação Correta de ALGUM É (NENHUM)",
    "ARMADILHA CLÁSSICA: Trocou TODO por NENHUM",
    "Equivalência Contrapositiva de Quantificador",
    "Negação Correta de ALGUM NÃO (NENHUM)",
    "Regra do MANÉ Aplicada a Conjuntos",
    "Tautologia Universal (Sempre V)"
  ],
  "tip": "Universal ('Todo'/'Nenhum') SEMPRE se nega com Existencial ('Algum'/'Pelo menos um'), e vice-versa!"
}
```

```classifier-item
{
  "id": "s7_rlm_f9",
  "title": "As 4 Regras Válidas de Inferência (Modus Ponens, Tollens e Silogismos)",
  "eixo": "Eixo 5 · Argumentos Válidos",
  "prompt": "Reconheça qual regra dedutiva válida garante obrigatoriamente a conclusão de cada mini-argumento.",
  "parts": [
    { "text": "1) " },
    {
      "text": "p → q e p ⊢ q",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "Modus Ponens (Afirmou o Antecedente → Garante q)",
      "explanation": "Confirmou a condição suficiente (p); como V → F é proibido, q é obrigatório."
    },
    { "text": "  |  2) " },
    {
      "text": "p → q e ~q ⊢ ~p",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Modus Tollens (Negou o Consequente → Garante ~p)",
      "explanation": "Aplica a contrapositiva (~q → ~p): se o resultado obrigatório q não ocorreu, p também não ocorreu."
    },
    { "text": "  |  3) " },
    {
      "text": "p ∨ q e ~p ⊢ q",
      "slotId": "b3",
      "badge": "3",
      "color": "amber",
      "answer": "Silogismo Disjuntivo (Eliminou um Lado do OU)",
      "explanation": "No OU verdadeiro, pelo menos um lado é V; ao eliminar p (~p), sobra obrigatoriamente q."
    },
    { "text": "  |  4) " },
    {
      "text": "p → q e q → r ⊢ p → r",
      "slotId": "b4",
      "badge": "4",
      "color": "sky",
      "answer": "Silogismo Hipotético (Cadeia Transitiva / Dominó)",
      "explanation": "Encadeia duas condicionais em sequência ligando o primeiro antecedente direto ao último consequente."
    }
  ],
  "options": [
    "Modus Ponens (Afirmou o Antecedente → Garante q)",
    "Modus Tollens (Negou o Consequente → Garante ~p)",
    "Silogismo Disjuntivo (Eliminou um Lado do OU)",
    "Silogismo Hipotético (Cadeia Transitiva / Dominó)",
    "Falácia da Afirmação do Consequente (Inválida)",
    "Falácia da Negação do Antecedente (Inválida)",
    "Regra do MANÉ (Negação da Condicional)",
    "Dupla Negação da Disjunção"
  ],
  "tip": "Na seta p → q: só é válido ir PARA FRENTE afirmando p (Ponens), ou voltar PARA TRÁS negando q (Tollens)!"
}
```

```classifier-item
{
  "id": "s7_rlm_f10",
  "title": "Caça às Falácias sobre 'Se o servidor digitar rápido (D), o processo anda (A)'",
  "eixo": "Eixo 5 · Falácias Formais",
  "prompt": "Separe o único argumento válido (Modus Tollens) das duas falácias clássicas e da conclusão indeterminada.",
  "parts": [
    { "text": "Regra: D → A. 1) " },
    {
      "text": "O processo andou, logo digitou rápido",
      "slotId": "b1",
      "badge": "1",
      "color": "rose",
      "answer": "Falácia 1: Afirmação do Consequente (Inválida)",
      "explanation": "Confirmar A (processo andou) não garante D — o processo pode ter andado por mutirão ou prioridade legal!"
    },
    { "text": "  |  2) " },
    {
      "text": "Não digitou rápido, logo não andou",
      "slotId": "b2",
      "badge": "2",
      "color": "rose",
      "answer": "Falácia 2: Negação do Antecedente (Inválida)",
      "explanation": "Negar D não impede A de ocorrer por outro caminho (F → V é perfeitamente verdadeiro!)."
    },
    { "text": "  |  3) " },
    {
      "text": "Não andou, logo não digitou rápido",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "VÁLIDO: Modus Tollens (Negou Consequente → ~D)",
      "explanation": "Se tivesse digitado rápido (D = V), teria andado (A = V). Como não andou (~A), garante que não digitou rápido (~D)!"
    }
  ],
  "options": [
    "Falácia 1: Afirmação do Consequente (Inválida)",
    "Falácia 2: Negação do Antecedente (Inválida)",
    "VÁLIDO: Modus Tollens (Negou Consequente → ~D)",
    "VÁLIDO: Modus Ponens (Afirmou Antecedente → A)",
    "VÁLIDO: Silogismo Disjuntivo sobre OU",
    "Contradição Lógica Absoluta (Sempre F)",
    "Equivalência pelo Método NEYMAR",
    "Tautologia Semântica Incondicional"
  ],
  "tip": "Falácias da seta: ir para trás afirmando (q ⊢ p) OU ir para frente negando (~p ⊢ ~q). Ambas falham porque existem outros motivos para q acontecer!"
}
```

```classifier-item
{
  "id": "s7_rlm_f11",
  "title": "Traduzindo Premissas com TODO / NENHUM / ALGUM para Diagramas de Venn",
  "eixo": "Eixo 6 · Diagramas de Conjuntos",
  "prompt": "Identifique o desenho exato em Venn de cada frase e descubra qual conclusão abaixo é armadilha inválida.",
  "parts": [
    { "text": "1) " },
    {
      "text": "Todo servidor (S) é concursado (C)",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Inclusão (S ⊂ C): Círculo S Inteiro Dentro de C",
      "explanation": "Todos os elementos de S moram dentro de C; mas podem existir elementos de C (como concursados de outro cargo) fora de S."
    },
    { "text": "  |  2) " },
    {
      "text": "Nenhum concursado (C) é terceirizado (T)",
      "slotId": "b2",
      "badge": "2",
      "color": "rose",
      "answer": "Conjuntos Disjuntos (C ∩ T = ∅): Totalmente Separados",
      "explanation": "Os círculos não se tocam em ponto algum — garantindo simetricamente que nenhum S é T também."
    },
    { "text": "  |  3) " },
    {
      "text": "Algum concursado (C) trabalha em Birigui (B)",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "Interseção (C ∩ B ≠ ∅): Ponto • Garantido em Comum",
      "explanation": "Indica que há pelo menos um elemento na interseção, sem permitir concluir se outros também trabalham ou não."
    },
    { "text": "  |  4) " },
    {
      "text": "Logo, todo concursado é servidor",
      "slotId": "b4",
      "badge": "4",
      "color": "amber",
      "answer": "Conclusão INVÁLIDA: Todo B é A Não Decorre de Todo A é B",
      "explanation": "O círculo maior (C) pode ser maior que o menor (S): estar em C não obriga estar dentro de S!"
    }
  ],
  "options": [
    "Inclusão (S ⊂ C): Círculo S Inteiro Dentro de C",
    "Conjuntos Disjuntos (C ∩ T = ∅): Totalmente Separados",
    "Interseção (C ∩ B ≠ ∅): Ponto • Garantido em Comum",
    "Conclusão INVÁLIDA: Todo B é A Não Decorre de Todo A é B",
    "Inclusão Invertida (C ⊂ S): Círculo C Dentro de S",
    "Conclusão VÁLIDA: Algum S Não é B Obrigatório",
    "Equivalência Contrapositiva de Diagramas",
    "Dupla Contraditória de Conjuntos"
  ],
  "tip": "Em 'Todo A é B', o primeiro conjunto (A) fica SEMPRE por dentro, e o segundo (B) fica por fora!"
}
```

```classifier-item
{
  "id": "s7_rlm_f12",
  "title": "Quebra-Cabeças da ACCESS: Ordem Aberta, Grade [V]/[X] e Dupla Contraditória",
  "eixo": "Eixo 6 · Dedução na Prática",
  "prompt": "Ligue cada técnica dedutiva ao procedimento que resolve o quebra-cabeça sem erro na prova.",
  "parts": [
    { "text": "1) " },
    {
      "text": "Elaine > Aline > Diana e Beatriz > Carla > Aline",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Ordem com Empate Aberto: Só Diana é Garantida Última",
      "explanation": "Como Elaine, Beatriz e Carla vieram antes de Aline sem comparação direta entre Elaine e Beatriz, só podemos cravar Diana por último."
    },
    { "text": "  |  2) " },
    {
      "text": "Ana=Protocolo na Matriz de Setores",
      "slotId": "b2",
      "badge": "2",
      "color": "amber",
      "answer": "Grade [V]/[X]: Risca Linha e Coluna Inteiras com [X]",
      "explanation": "Ao confirmar Ana no Protocolo, nenhuma outra colega pode ocupar Protocolo nem Ana pode ocupar outro setor."
    },
    { "text": "  |  3) " },
    {
      "text": "'Foi Marcos' vs. 'Não fui eu' (1 único sincero)",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "Dupla Contraditória: O Sincero Está Aqui; Restante Mente",
      "explanation": "Como as duas declarações se chocam frontalmente, uma é V e a outra F; se só existe 1 sincero, todos de fora mentem!"
    }
  ],
  "options": [
    "Ordem com Empate Aberto: Só Diana é Garantida Última",
    "Grade [V]/[X]: Risca Linha e Coluna Inteiras com [X]",
    "Dupla Contraditória: O Sincero Está Aqui; Restante Mente",
    "Ordem Fechada: Elaine é Obrigatoriamente a Primeira",
    "Falácia da Negação do Antecedente em Cascata",
    "Engenharia Reversa de Condicional Falsa",
    "Sentença Aberta sem Valor Lógico Definido",
    "Tabela-Verdade de 8 Linhas (2³)"
  ],
  "tip": "Em Ordem, nunca invente vencedor em empates abertos. Em Verdades/Mentiras, busque falas que se contradizem primeiro!"
}
```
