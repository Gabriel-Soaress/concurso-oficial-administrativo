# Lab Interativo 2: Duelos e Casos de Prova — Período Composto (LP Semana 05)

> **Objetivo deste 2º Caderno:** Avançar além do básico e treinar na prática os **duelos clássicos cobrados pelo Instituto ACCESS**: *Pois* explicativo × conclusivo, **Objetiva Indireta × Completiva Nominal**, **Subjetiva × Predicativa**, Apositiva, `onde`/`cujos`, camaleão **Como** (causal × comparativa × conformativa), `tão... que`, `à medida que` e **Conforme**.  
> **Como usar:** Toque no card numerado abaixo da frase (ou diretamente no trecho destacado) e ligue à função sintática correta no **Banco de Classificações** (ou arraste a etiqueta para o card). Ao corrigir, veja em **verde** os acertos, em **vermelho** os erros e leia o teste rápido de prova para nunca mais cair nas armadilhas da banca!

---

```classifier-item
{
  "id": "p2_f1",
  "title": "Alternância de ações + justificativa com 'pois'",
  "eixo": "Eixo 1 · Alternativa × Explicativa",
  "prompt": "Identifique a transitividade do verbo inicial e observe o papel da conjunção 'pois' antes do verbo da última oração.",
  "parts": [
    {
      "text": "Protocolize",
      "slotId": "b1",
      "badge": "1",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Quem protocoliza, protocoliza ALGO — pede complemento direto sem preposição obrigatória (sujeito desinencial/oculto 'você')."
    },
    { "text": " " },
    {
      "text": "o requerimento",
      "slotId": "b2",
      "badge": "2",
      "color": "emerald",
      "answer": "Objeto Direto",
      "explanation": "Completa o verbo 'protocolize' diretamente, sem preposição."
    },
    { "text": ", " },
    {
      "text": "ou encaminhe o pedido ao arquivo",
      "slotId": "b3",
      "badge": "3",
      "color": "amber",
      "answer": "Oração Coordenada Sindética Alternativa",
      "explanation": "A conjunção 'ou' oferece uma escolha/alternativa entre duas ordens independentes."
    },
    { "text": ", " },
    {
      "text": "pois o prazo encerra hoje",
      "slotId": "b4",
      "badge": "4",
      "color": "rose",
      "answer": "Oração Coordenada Sindética Explicativa",
      "explanation": "'Pois' antes do verbo, justificando um comando/imperativo ('Protocolize..., porque o prazo encerra hoje'), marca Oração Coordenada Explicativa."
    },
    { "text": "." }
  ],
  "options": [
    "Objeto Indireto",
    "Oração Coordenada Sindética Alternativa",
    "Verbo Transitivo Direto",
    "Oração Coordenada Sindética Conclusiva",
    "Oração Coordenada Sindética Explicativa",
    "Objeto Direto",
    "Oração Coordenada Sindética Aditiva"
  ],
  "tip": "Dica de ouro do imperativo: ordem/conselho ('Faça', 'Protocolize') + vírgula + 'pois'/'porque' = Explicativa na certa!"
}
```

```classifier-item
{
  "id": "p2_f2",
  "title": "Duelo Clássico: o 'POIS' deslocado (entre vírgulas)",
  "eixo": "Eixo 1 · Duelo do Pois",
  "prompt": "Repare onde a palavra 'pois' apareceu nesta segunda oração: antes ou depois do verbo?",
  "parts": [
    {
      "text": "Os auditores",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Agente da ação de analisar na primeira oração ('quem analisou todas as notas fiscais?')."
    },
    { "text": " " },
    {
      "text": "analisaram",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Quem analisa, analisa ALGO sem preposição."
    },
    { "text": " " },
    {
      "text": "todas as notas fiscais",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "Objeto Direto",
      "explanation": "Alvo direto do verbo 'analisaram'."
    },
    { "text": "; " },
    {
      "text": "aprovaram, pois, a prestação de contas",
      "slotId": "b4",
      "badge": "4",
      "color": "purple",
      "answer": "Oração Coordenada Sindética Conclusiva",
      "explanation": "'Pois' DEPOIS do verbo ('aprovaram') e isolado entre vírgulas equivale a 'PORTANTO' — deixa de ser explicativo e passa a ser Conclusivo!"
    },
    { "text": "." }
  ],
  "options": [
    "Oração Coordenada Sindética Explicativa",
    "Objeto Direto",
    "Oração Subordinada Adverbial Causal",
    "Sujeito Simples",
    "Oração Coordenada Sindética Conclusiva",
    "Objeto Indireto",
    "Verbo Transitivo Direto"
  ],
  "tip": "Regra infalível da ACCESS: 'pois' ANTES do verbo = Explicativa (= porque); 'pois' DEPOIS do verbo e entre vírgulas = Conclusiva (= portanto)!"
}
```

```classifier-item
{
  "id": "p2_f3",
  "title": "Substantiva Objetiva Indireta (Preposição exigida por verbo)",
  "eixo": "Eixo 2 · Substantiva Objetiva Indireta",
  "prompt": "Observe o 'de que' após o verbo 'precisa' e aplique o teste de perguntar 'de QUÊ?'.",
  "parts": [
    {
      "text": "Todo mês",
      "slotId": "b1",
      "badge": "1",
      "color": "amber",
      "answer": "Adjunto Adverbial de Tempo",
      "explanation": "Expressa a frequência temporal em que a necessidade acontece; deslocado no início, traz vírgula."
    },
    { "text": ", " },
    {
      "text": "o almoxarifado",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Núcleo 'almoxarifado' realiza a necessidade expressa pelo verbo 'precisa'."
    },
    { "text": " " },
    {
      "text": "precisa",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo Transitivo Indireto",
      "explanation": "Quem precisa, precisa DE algo — o próprio verbo exige a preposição 'de' antes do complemento."
    },
    { "text": " " },
    {
      "text": "de que os setores enviem a lista",
      "slotId": "b4",
      "badge": "4",
      "color": "rose",
      "answer": "Oração Subordinada Substantiva Objetiva Indireta",
      "explanation": "Teste do ISSO: 'o almoxarifado precisa DISSO' (de + ISSO). Como completa um Verbo Transitivo Indireto ('precisa'), é Objetiva Indireta."
    },
    { "text": "." }
  ],
  "options": [
    "Oração Subordinada Substantiva Completiva Nominal",
    "Verbo Transitivo Direto",
    "Adjunto Adverbial de Tempo",
    "Oração Subordinada Substantiva Objetiva Indireta",
    "Sujeito Simples",
    "Oração Subordinada Substantiva Objetiva Direta",
    "Verbo Transitivo Indireto"
  ],
  "tip": "Viu 'de que' ou 'em que' trocando por 'DISSO' / 'NISSO'? Olhe para a palavra imediatamente anterior: se ela for VERBO ('precisa de', 'gosta de'), é Objetiva Indireta!"
}
```

```classifier-item
{
  "id": "p2_f4",
  "title": "Duelo: Completiva Nominal (Preposição exigida por NOME)",
  "eixo": "Eixo 2 · Duelo OI × CN",
  "prompt": "Compare com a frase anterior: desta vez, quem exige a preposição 'de' antes do 'que'?",
  "parts": [
    {
      "text": "A comissão técnica",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Núcleo 'comissão' é quem estava em estado de convicção."
    },
    { "text": " " },
    {
      "text": "estava",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Verbo de Ligação",
      "explanation": "Verbo de estado que liga o sujeito 'A comissão técnica' ao seu Predicativo 'convicta'."
    },
    { "text": " " },
    {
      "text": "convicta",
      "slotId": "b3",
      "badge": "3",
      "color": "purple",
      "answer": "Predicativo do Sujeito",
      "explanation": "Adjetivo que qualifica o sujeito — e, por ter sentido incompleto ('convicta DE QUÊ?'), pede complemento nominal."
    },
    { "text": " " },
    {
      "text": "de que o recurso seria indeferido",
      "slotId": "b4",
      "badge": "4",
      "color": "emerald",
      "answer": "Oração Subordinada Substantiva Completiva Nominal",
      "explanation": "Teste do DISSO: 'estava convicta DISSO'. Como o termo completado é um ADJETIVO ('convicta', um nome) e não um verbo, temos Completiva Nominal!"
    },
    { "text": "." }
  ],
  "options": [
    "Oração Subordinada Substantiva Objetiva Indireta",
    "Verbo de Ligação",
    "Oração Subordinada Adjetiva Restritiva",
    "Predicativo do Sujeito",
    "Verbo Transitivo Indireto",
    "Oração Subordinada Substantiva Completiva Nominal",
    "Sujeito Simples"
  ],
  "tip": "Matador do duelo OI × CN: '...precisa DE QUE' (completa VERBO → Objetiva Indireta) × '...estava convicta DE QUE' / '...tinha medo DE QUE' (completa NOME: adjetivo, substantivo abstrato ou advérbio → Completiva Nominal)."
}
```

```classifier-item
{
  "id": "p2_f5",
  "title": "Duelo: Substantiva Predicativa (DEPOIS do verbo 'ser')",
  "eixo": "Eixo 2 · Subjetiva × Predicativa",
  "prompt": "Diferencie da Oração Subjetiva: desta vez já existe um sujeito claro ANTES do verbo de ligação?",
  "parts": [
    {
      "text": "Nosso objetivo",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "O sujeito já está preenchido antes do verbo ('Nosso objetivo' = núcleo 'objetivo')."
    },
    { "text": " " },
    {
      "text": "hoje",
      "slotId": "b2",
      "badge": "2",
      "color": "amber",
      "answer": "Adjunto Adverbial de Tempo",
      "explanation": "Situa o momento temporal da afirmação."
    },
    { "text": " " },
    {
      "text": "é",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo de Ligação",
      "explanation": "Liga o sujeito ('Nosso objetivo') ao seu predicativo oracional logo após o verbo."
    },
    { "text": " " },
    {
      "text": "que o protocolo funcione sem filas",
      "slotId": "b4",
      "badge": "4",
      "color": "purple",
      "answer": "Oração Subordinada Substantiva Predicativa",
      "explanation": "Troca por ISSO: 'Nosso objetivo hoje é ISSO'. Como o sujeito já existia antes ('Nosso objetivo') e a oração vem DEPOIS do Verbo de Ligação 'é', ela funciona como Predicativo!"
    },
    { "text": "." }
  ],
  "options": [
    "Oração Subordinada Substantiva Subjetiva",
    "Verbo Transitivo Direto",
    "Oração Subordinada Substantiva Predicativa",
    "Adjunto Adverbial de Tempo",
    "Oração Subordinada Substantiva Objetiva Direta",
    "Verbo de Ligação",
    "Sujeito Simples"
  ],
  "tip": "Olhe antes do Verbo de Ligação: NÃO tem sujeito ('É bom QUE...') → Subjetiva! JÁ tem sujeito explícito ('Nosso objetivo é QUE...') → Predicativa!"
}
```

```classifier-item
{
  "id": "p2_f6",
  "title": "Substantiva Apositiva (Explicação de um nome COM verbo)",
  "eixo": "Eixo 2 · Substantiva Apositiva",
  "prompt": "Veja como os dois-pontos anunciam o desdobramento exato de 'uma exigência clara', agora em forma de oração com verbo.",
  "parts": [
    {
      "text": "O diretor",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Quem realizou a ação de fazer uma exigência."
    },
    { "text": " " },
    {
      "text": "fez",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Quem faz, faz ALGO — liga-se diretamente a 'uma exigência clara'."
    },
    { "text": " " },
    {
      "text": "uma exigência clara",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "Objeto Direto",
      "explanation": "Completa diretamente 'fez'; ao mesmo tempo, é o substantivo que será explicado depois dos dois-pontos."
    },
    { "text": ": " },
    {
      "text": "que todos os ofícios tragam numeração oficial",
      "slotId": "b4",
      "badge": "4",
      "color": "amber",
      "answer": "Oração Subordinada Substantiva Apositiva",
      "explanation": "Vem após dois-pontos explicando qual é 'uma exigência clara', troca por ISSO ('...uma exigência clara: ISSO') e possui verbo próprio ('tragam')."
    },
    { "text": "." }
  ],
  "options": [
    "Aposto Explicativo (sem verbo)",
    "Oração Subordinada Adjetiva Explicativa",
    "Objeto Direto",
    "Oração Subordinada Substantiva Apositiva",
    "Verbo Transitivo Direto",
    "Oração Subordinada Substantiva Objetiva Direta",
    "Sujeito Simples"
  ],
  "tip": "Dupla verificação da Apositiva: (1) explica um termo anterior após dois-pontos ou vírgula; (2) o 'que' troca por ISSO (Conjunção Integrante, nunca Pronome Relativo) e há verbo dentro do trecho!"
}
```

```classifier-item
{
  "id": "p2_f7",
  "title": "Adjetiva Restritiva aberta pelo Pronome Relativo 'ONDE'",
  "eixo": "Eixo 3 · Relativos Onde e Cujo",
  "prompt": "Verifique se 'onde' retoma um lugar físico anterior (= no qual) e se há restrição sem vírgula.",
  "parts": [
    {
      "text": "A Prefeitura",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Agente da ação principal de reformar."
    },
    { "text": " " },
    {
      "text": "reformou",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Quem reforma, reforma ALGO sem preposição."
    },
    { "text": " " },
    {
      "text": "o prédio",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "Termo Antecedente (Objeto Direto)",
      "explanation": "É o Objeto Direto de 'reformou' e o lugar físico retomado corretamente pelo relativo 'onde'."
    },
    { "text": " " },
    {
      "text": "onde funciona o arquivo público municipal",
      "slotId": "b4",
      "badge": "4",
      "color": "amber",
      "answer": "Oração Subordinada Adjetiva Restritiva",
      "explanation": "Aqui 'onde' equivale a 'NO QUAL' retomando o lugar 'prédio' (emprego corretíssimo!). Sem vírgula, restringe a um prédio específico."
    },
    { "text": "." }
  ],
  "options": [
    "Oração Subordinada Adverbial Temporal",
    "Oração Subordinada Adjetiva Restritiva",
    "Sujeito Simples",
    "Oração Subordinada Adjetiva Explicativa",
    "Termo Antecedente (Objeto Direto)",
    "Oração Subordinada Substantiva Objetiva Direta",
    "Verbo Transitivo Direto"
  ],
  "tip": "Não confunda 'onde' = 'em que lugar' (quando retoma substantivo de lugar físico como prédio, sala, cidade → Adjetiva!) com casos errados sem lugar ('situação onde...')."
}
```

```classifier-item
{
  "id": "p2_f8",
  "title": "Adjetiva Explicativa com 'CUJOS' intercalada entre vírgulas",
  "eixo": "Eixo 3 · Relativo Cujo",
  "prompt": "Note o valor de posse do pronome relativo 'cujos' e o efeito das vírgulas isolando o bloco do meio.",
  "parts": [
    {
      "text": "O sistema de protocolo",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Sujeito da oração principal ('O sistema de protocolo reduziu o consumo de papel')."
    },
    { "text": ", " },
    {
      "text": "cujos relatórios saem em PDF",
      "slotId": "b2",
      "badge": "2",
      "color": "purple",
      "answer": "Oração Subordinada Adjetiva Explicativa",
      "explanation": "'Cujos' estabelece posse ('os relatórios DO sistema de protocolo') sem usar artigo depois ('cujos os' é proibido!). Entre vírgulas, apenas explica."
    },
    { "text": ", " },
    {
      "text": "reduziu",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Verbo da oração principal retomado após a vírgula."
    },
    { "text": " " },
    {
      "text": "o consumo de papel",
      "slotId": "b4",
      "badge": "4",
      "color": "emerald",
      "answer": "Objeto Direto",
      "explanation": "Alvo diretamente reduzido pelo sistema."
    },
    { "text": "." }
  ],
  "options": [
    "Oração Subordinada Adjetiva Restritiva",
    "Objeto Direto",
    "Oração Subordinada Substantiva Apositiva",
    "Sujeito Simples",
    "Oração Subordinada Adjetiva Explicativa",
    "Objeto Indireto",
    "Verbo Transitivo Direto"
  ],
  "tip": "Lembre-se do quadro Certo vs. Errado com CUJO: ele concorda com o substantivo SEGUINTE ('cujos relatórios'), proíbe artigo depois ('cujos os' ✗) e sempre abre Oração Subordinada Adjetiva!"
}
```

```classifier-item
{
  "id": "p2_f9",
  "title": "O Camaleão 'COMO' indicando Causa (no início da frase)",
  "eixo": "Eixo 4 · Camaleão Como",
  "prompt": "Teste qual conector substitui perfeitamente 'Como' nesta frase: 'tal qual', 'conforme' ou 'já que / porque'?",
  "parts": [
    {
      "text": "Como choveu forte na madrugada",
      "slotId": "b1",
      "badge": "1",
      "color": "rose",
      "answer": "Oração Subordinada Adverbial Causal",
      "explanation": "'Como' anteposto à principal equivalendo a 'JÁ QUE / PORQUE choveu forte' indica o MOTIVO do adiamento → Adverbial Causal!"
    },
    { "text": ", " },
    {
      "text": "a equipe",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Sujeito que executou o adiamento na oração principal."
    },
    { "text": " " },
    {
      "text": "adiou",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Quem adia, adia ALGO sem preposição."
    },
    { "text": " " },
    {
      "text": "a vistoria externa",
      "slotId": "b4",
      "badge": "4",
      "color": "emerald",
      "answer": "Objeto Direto",
      "explanation": "Completa diretamente o verbo 'adiou'."
    },
    { "text": "." }
  ],
  "options": [
    "Oração Subordinada Adverbial Comparativa",
    "Objeto Direto",
    "Oração Subordinada Adverbial Consecutiva",
    "Verbo Transitivo Direto",
    "Oração Subordinada Adverbial Causal",
    "Sujeito Simples",
    "Oração Subordinada Adverbial Conformativa"
  ],
  "tip": "Camaleão 'COMO' na prova ACCESS: no início da frase valendo 'JÁ QUE' = Causal; no meio valendo 'CONFORME' ('Como disse o manual') = Conformativa; comparando ('Rápido como o outro era') = Comparativa."
}
```

```classifier-item
{
  "id": "p2_f10",
  "title": "Duelo Causal × Consecutiva (a dupla 'TÃO... QUE')",
  "eixo": "Eixo 4 · Causal × Consecutiva",
  "prompt": "Descubra o papel do trecho final observando o intensificador 'tão' antes do adjetivo 'claro'.",
  "parts": [
    {
      "text": "O edital",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Sujeito da oração principal ('O edital ficou tão claro')."
    },
    { "text": " " },
    {
      "text": "ficou",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Verbo de Ligação",
      "explanation": "Indica mudança de estado ligando 'O edital' à qualidade 'claro'."
    },
    { "text": " " },
    {
      "text": "tão claro",
      "slotId": "b3",
      "badge": "3",
      "color": "purple",
      "answer": "Predicativo do Sujeito",
      "explanation": "Característica do edital modificada pelo intensificador 'tão' (o gatilho clássico da Consecutiva)."
    },
    { "text": " " },
    {
      "text": "que nenhum candidato apresentou impugnação",
      "slotId": "b4",
      "badge": "4",
      "color": "rose",
      "answer": "Oração Subordinada Adverbial Consecutiva",
      "explanation": "Mostra a CONSEQUÊNCIA (efeito) do fato de o edital ter ficado tão claro. Estrutura típica: tão/tanto/tamanho... QUE!"
    },
    { "text": "." }
  ],
  "options": [
    "Oração Subordinada Adverbial Causal",
    "Verbo de Ligação",
    "Oração Subordinada Substantiva Objetiva Direta",
    "Predicativo do Sujeito",
    "Oração Subordinada Adverbial Consecutiva",
    "Sujeito Simples",
    "Oração Subordinada Adjetiva Restritiva"
  ],
  "tip": "Nunca troque Causa por Consequência: primeiro o edital ficou claro (Causa, na Principal); DEPOIS ninguém impugnou (Consequência/efeito, iniciada pelo 'que' após 'tão') → Consecutiva!"
}
```

```classifier-item
{
  "id": "p2_f11",
  "title": "Ações simultâneas: Proporcional + Temporal no mesmo período",
  "eixo": "Eixo 4 · Proporcional × Temporal",
  "prompt": "Classifique os 5 blocos diferenciando progresso simultâneo ('à medida que') de marco no tempo ('assim que').",
  "parts": [
    {
      "text": "À medida que os processos chegam",
      "slotId": "b1",
      "badge": "1",
      "color": "purple",
      "answer": "Oração Subordinada Adverbial Proporcional",
      "explanation": "'À medida que' (sempre COM crase!) indica progressão simultânea em ritmo paralelo (não confunda com 'na medida em que' = causal)."
    },
    { "text": ", " },
    {
      "text": "o oficial",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Sujeito da oração principal ('quem registra os dados?')."
    },
    { "text": " " },
    {
      "text": "registra",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Verbo principal que pede objeto direto sem preposição."
    },
    { "text": " " },
    {
      "text": "os dados",
      "slotId": "b4",
      "badge": "4",
      "color": "emerald",
      "answer": "Objeto Direto",
      "explanation": "Complemento direto de 'registra'."
    },
    { "text": " " },
    {
      "text": "assim que inicia o turno",
      "slotId": "b5",
      "badge": "5",
      "color": "amber",
      "answer": "Oração Subordinada Adverbial Temporal",
      "explanation": "'Assim que' (= logo que / no momento em que) situa a ação no tempo → Adverbial Temporal."
    },
    { "text": "." }
  ],
  "options": [
    "Oração Subordinada Adverbial Causal",
    "Objeto Direto",
    "Oração Subordinada Adverbial Temporal",
    "Sujeito Simples",
    "Oração Subordinada Adverbial Proporcional",
    "Oração Subordinada Adverbial Conformativa",
    "Verbo Transitivo Direto",
    "Oração Subordinada Adverbial Condicional"
  ],
  "tip": "Duelo clássico de redação da ACCESS: 'À medida que' (com crase) = Proporcional; 'Na medida em que' (sem crase) = Causal (= visto que). Jamais misture escrevendo 'à medida em que'!"
}
```

```classifier-item
{
  "id": "p2_f12",
  "title": "Regra seguida (Conformidade) + Comparação explícita",
  "eixo": "Eixo 4 · Conformativa × Comparativa",
  "prompt": "Analise os 5 blocos destacados, observando a ordem e os dois sentidos adverbiais diferentes.",
  "parts": [
    {
      "text": "Conforme determinou a portaria",
      "slotId": "b1",
      "badge": "1",
      "color": "sky",
      "answer": "Oração Subordinada Adverbial Conformativa",
      "explanation": "'Conforme' (= segundo / consoante / de acordo com) mostra que o fato segue uma regra ou modelo → Adverbial Conformativa."
    },
    { "text": ", " },
    {
      "text": "o novo sistema",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Núcleo 'sistema' pratica o verbo 'processa'."
    },
    { "text": " " },
    {
      "text": "processa",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Quem processa, processa ALGO sem preposição obrigatória."
    },
    { "text": " " },
    {
      "text": "os pedidos",
      "slotId": "b4",
      "badge": "4",
      "color": "amber",
      "answer": "Objeto Direto",
      "explanation": "Alvo direto processado pelo novo sistema."
    },
    { "text": " mais rápido " },
    {
      "text": "do que o antigo operava",
      "slotId": "b5",
      "badge": "5",
      "color": "rose",
      "answer": "Oração Subordinada Adverbial Comparativa",
      "explanation": "Introduzida por '(mais...) do que' com verbo próprio ('operava'), estabelece comparação direta de velocidade entre os dois sistemas."
    },
    { "text": "." }
  ],
  "options": [
    "Oração Subordinada Adverbial Causal",
    "Oração Subordinada Adverbial Conformativa",
    "Objeto Direto",
    "Oração Subordinada Adverbial Comparativa",
    "Sujeito Simples",
    "Oração Subordinada Adverbial Consecutiva",
    "Verbo Transitivo Direto",
    "Oração Subordinada Adverbial Proporcional"
  ],
  "tip": "Em provas, muitas Comparativas escondem o segundo verbo ('...mais rápido que o antigo [operava]'). Aqui deixamos 'operava' explícito para você enxergar a 2ª oração com clareza!"
}
```

---

## Tabela-Resumo dos Duelos Clássicos de Prova

| Duelo que a Banca Ama | Como Bater o Olho e Acertar em 5 Segundos |
| :--- | :--- |
| **`Pois` Explicativo × `Pois` Conclusivo** | **Antes do verbo** (`..., pois o prazo...`) = **Explicativa** (`= porque`). **Depois do verbo entre vírgulas** (`...aprovaram, pois, a conta`) = **Conclusiva** (`= portanto`). |
| **Objetiva Indireta × Completiva Nominal** | Ambas têm `de que` / `em que` = `DISSO / NISSO`. Se completa **VERBO** (`precisa de que...`) → **Objetiva Indireta**; se completa **NOME** (`convicta de que...`) → **Completiva Nominal**. |
| **Substantiva Subjetiva × Predicativa** | Tem sujeito **antes** do Verbo de Ligação? **NÃO** (`É bom que...`) → **Subjetiva**. **SIM** (`Nosso objetivo é que...`) → **Predicativa**. |
| **`Como` Causal × Comparativo × Conformativo** | Início valendo **Já que** → **Causal**. Meio valendo **Conforme** → **Conformativa**. Trazendo paralelo **Tal qual** → **Comparativa**. |
| **Causal × Consecutiva (`tão... que`)** | A **Causa** vem antes no tempo; a **Consecutiva** mostra o **efeito/resultado** depois de intensificadores como `tão`, `tanto`, `tamanho... que`. |
