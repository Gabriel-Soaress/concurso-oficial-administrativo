# Lab Interativo: Classificação em Blocos — Sintaxe do Período Composto (LP Semana 05)

> **Como funciona este treino:** Cada frase abaixo já vem fatiada em **blocos coloridos e numerados**. Sua tarefa é ligar cada bloco colorido à função sintática correta no **Banco de Classificações** logo abaixo da frase — tocando no bloco e clicando na etiqueta desejada, ou arrastando a etiqueta direto para o bloco.  
> **O que o laboratório treina:** A ponte entre a **Oração Simples (Semana 04)** e os 4 eixos do **Período Composto (Semana 05)**: **Coordenação**, **Subordinadas Substantivas**, **Subordinadas Adjetivas** e **Subordinadas Adverbiais**.  
> **Ao corrigir:** O sistema marca em **verde** os acertos e em **vermelho** os erros ou espaços em branco, exibindo o **gabarito exato** e o **teste passo a passo** de cada trecho.

---

```classifier-item
{
  "id": "f1",
  "title": "Contraste entre ações na rotina da repartição",
  "eixo": "Eixo 1 · Coordenação",
  "prompt": "Classifique os termos da primeira oração e a relação trazida pela conjunção 'porém' na segunda.",
  "parts": [
    {
      "text": "Os técnicos",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Responde à pergunta 'quem concluiu?': 'Os técnicos' (apenas 1 núcleo: 'técnicos')."
    },
    { "text": " " },
    {
      "text": "concluíram",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Quem conclui, conclui ALGO — exige complemento direto sem preposição obrigatória."
    },
    { "text": " " },
    {
      "text": "o relatório",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "Objeto Direto",
      "explanation": "Completa diretamente o verbo 'concluíram' sem auxílio de preposição."
    },
    { "text": ", " },
    {
      "text": "porém o sistema apresentou falhas",
      "slotId": "b4",
      "badge": "4",
      "color": "rose",
      "answer": "Oração Coordenada Sindética Adversativa",
      "explanation": "Tem estrutura completa sozinha e inicia com a conjunção adversativa 'porém' (= mas), marcando contraste."
    },
    { "text": "." }
  ],
  "options": [
    "Oração Coordenada Sindética Adversativa",
    "Objeto Indireto",
    "Sujeito Simples",
    "Oração Subordinada Adverbial Concessiva",
    "Objeto Direto",
    "Oração Coordenada Sindética Conclusiva",
    "Verbo Transitivo Direto"
  ],
  "tip": "Não confunda 'porém' (Coordenada Adversativa) com 'embora' (Subordinada Adverbial Concessiva). As duas indicam oposição, mas pertencem a blocos diferentes!"
}
```

```classifier-item
{
  "id": "f2",
  "title": "Sequência de etapas com vírgula, soma e conclusão",
  "eixo": "Eixo 1 · Coordenação",
  "prompt": "Observe o papel de cada oração independente conforme existe ou não conjunção abrindo o bloco.",
  "parts": [
    {
      "text": "A secretaria abriu o atendimento",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Oração Coordenada Assindética",
      "explanation": "Oração completa sozinha e sem nenhuma conjunção ligando-a à anterior (a- = sem síndeto/ligação)."
    },
    { "text": ", " },
    {
      "text": "conferiu todas as senhas",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Oração Coordenada Assindética",
      "explanation": "Também vem separada apenas por vírgula, sem conjunção explícita — por isso a etiqueta Assindética se repete!"
    },
    { "text": " " },
    {
      "text": "e distribuiu os protocolos",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "Oração Coordenada Sindética Aditiva",
      "explanation": "Abre com a conjunção 'e', somando mais um fato na sequência lógica."
    },
    { "text": "; " },
    {
      "text": "logo, o cidadão foi atendido rápido",
      "slotId": "b4",
      "badge": "4",
      "color": "amber",
      "answer": "Oração Coordenada Sindética Conclusiva",
      "explanation": "Aqui 'logo' equivale a 'portanto' (desfecho/consequência lógica das ações anteriores)."
    },
    { "text": "." }
  ],
  "options": [
    "Oração Coordenada Sindética Aditiva",
    "Oração Coordenada Sindética Explicativa",
    "Oração Coordenada Assindética",
    "Oração Subordinada Adverbial Consecutiva",
    "Oração Coordenada Sindética Conclusiva",
    "Oração Coordenada Sindética Alternativa"
  ],
  "tip": "Em uma sequência longa, mais de uma oração pode ser Assindética (basta faltar conjunção). Sempre que houver ponto e vírgula + 'logo,' troque mentalmente por 'portanto' para confirmar o sentido conclusivo."
}
```

```classifier-item
{
  "id": "f3",
  "title": "Aplicando o Teste do 'ISSO' em comunicado oficial",
  "eixo": "Eixo 2 · Subordinada Substantiva",
  "prompt": "Note como a segunda oração ocupa exatamente o vazio deixado pelo verbo da primeira.",
  "parts": [
    {
      "text": "Durante a reunião",
      "slotId": "b1",
      "badge": "1",
      "color": "amber",
      "answer": "Adjunto Adverbial de Tempo",
      "explanation": "Indica a circunstância temporal de 'quando' o fato ocorreu; como veio deslocado no início, exige vírgula."
    },
    { "text": ", " },
    {
      "text": "o diretor",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Ser que pratica a ação de informar na oração principal ('quem informou?')."
    },
    { "text": " " },
    {
      "text": "informou",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Quem informa, informa ALGO. Pede complemento sem preposição obrigatória."
    },
    { "text": " " },
    {
      "text": "que o edital sairá amanhã",
      "slotId": "b4",
      "badge": "4",
      "color": "emerald",
      "answer": "Oração Subordinada Substantiva Objetiva Direta",
      "explanation": "Teste do ISSO: 'o diretor informou ISSO'. O 'que' é Conjunção Integrante e a oração inteira funciona como Objeto Direto de 'informou'."
    },
    { "text": "." }
  ],
  "options": [
    "Oração Subordinada Substantiva Subjetiva",
    "Verbo Transitivo Direto",
    "Oração Subordinada Adjetiva Restritiva",
    "Adjunto Adverbial de Tempo",
    "Oração Subordinada Substantiva Objetiva Direta",
    "Objeto Indireto",
    "Sujeito Simples"
  ],
  "tip": "Se deu para substituir a oração iniciada por 'que' pela palavra 'ISSO', ela é Subordinada Substantiva! Em seguida, veja qual cargo 'ISSO' ocupa na oração principal."
}
```

```classifier-item
{
  "id": "f4",
  "title": "Quando uma oração inteira vira o Sujeito do verbo 'ser'",
  "eixo": "Eixo 2 · Subordinada Substantiva",
  "prompt": "Atenção à pergunta clássica de concurso: quem é o sujeito do verbo 'é' antes da oração subordinada?",
  "parts": [
    {
      "text": "Hoje",
      "slotId": "b1",
      "badge": "1",
      "color": "amber",
      "answer": "Adjunto Adverbial de Tempo",
      "explanation": "Advérbio temporal que situa o momento em que a necessidade se aplica."
    },
    { "text": ", " },
    {
      "text": "é",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Verbo de Ligação",
      "explanation": "Não expressa ação; apenas liga a característica ('indispensável') ao sujeito oracional que vem a seguir."
    },
    { "text": " " },
    {
      "text": "indispensável",
      "slotId": "b3",
      "badge": "3",
      "color": "purple",
      "answer": "Predicativo do Sujeito",
      "explanation": "Qualidade atribuída ao sujeito ('ISSO é o quê? Indispensável!')."
    },
    { "text": " " },
    {
      "text": "que todos os servidores assinem o termo",
      "slotId": "b4",
      "badge": "4",
      "color": "indigo",
      "answer": "Oração Subordinada Substantiva Subjetiva",
      "explanation": "Antes do 'que' não existe nenhum sujeito em 'é indispensável'! Ao trocar por ISSO: 'ISSO é indispensável' — a oração inteira é o Sujeito."
    },
    { "text": "." }
  ],
  "options": [
    "Oração Subordinada Substantiva Objetiva Direta",
    "Predicativo do Sujeito",
    "Verbo Transitivo Direto",
    "Adjunto Adverbial de Tempo",
    "Oração Subordinada Substantiva Subjetiva",
    "Oração Subordinada Substantiva Predicativa",
    "Verbo de Ligação"
  ],
  "tip": "Estrutura campeã de prova: Verbo de Ligação + Adjetivo + QUE... ('é necessário que', 'é bom que', 'convém que'). Como ninguém antes do 'que' faz o papel de sujeito, a oração seguinte é Subjetiva — e jamais pode ser separada por vírgula!"
}
```

```classifier-item
{
  "id": "f5",
  "title": "Duelo com Pronome Relativo sem vírgula (Restrição)",
  "eixo": "Eixo 3 · Subordinada Adjetiva",
  "prompt": "Teste se o 'que' vale por 'ISSO' ou se retoma o substantivo anterior ('os quais').",
  "parts": [
    {
      "text": "A Prefeitura",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Praticante da ação de premiar ('quem premiou?')."
    },
    { "text": " " },
    {
      "text": "premiou",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Quem premia, premia alguém diretamente (sem preposição)."
    },
    { "text": " " },
    {
      "text": "os servidores",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "Termo Antecedente (Objeto Direto)",
      "explanation": "Alvo de 'premiou' (Objeto Direto) e também o substantivo retomado pelo pronome relativo 'que' logo depois."
    },
    { "text": " " },
    {
      "text": "que cumpriram todas as metas",
      "slotId": "b4",
      "badge": "4",
      "color": "amber",
      "answer": "Oração Subordinada Adjetiva Restritiva",
      "explanation": "O 'que' equivale a 'OS QUAIS' (Pronome Relativo!). Como NÃO tem vírgula antes, restringe o prêmio somente a parte dos servidores."
    },
    { "text": "." }
  ],
  "options": [
    "Oração Subordinada Substantiva Objetiva Direta",
    "Sujeito Simples",
    "Oração Subordinada Adjetiva Explicativa",
    "Verbo Transitivo Direto",
    "Complemento Nominal",
    "Oração Subordinada Adjetiva Restritiva",
    "Termo Antecedente (Objeto Direto)"
  ],
  "tip": "Se trocou 'que' por 'o qual / os quais', é Pronome Relativo e abre uma Oração Subordinada Adjetiva! Sem vírgula = Restritiva (nem todos); com vírgula = Explicativa (todos)."
}
```

```classifier-item
{
  "id": "f6",
  "title": "O poder da vírgula na Adjetiva intercalada no meio da frase",
  "eixo": "Eixo 3 · Subordinada Adjetiva",
  "prompt": "Repare que uma oração adjetiva explicativa pode entrar bem no meio da oração principal, entre vírgulas.",
  "parts": [
    {
      "text": "O protocolo municipal",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Núcleo 'protocolo' pratica a ação principal lá adiante ('registrou duzentos pedidos')."
    },
    { "text": ", " },
    {
      "text": "que funciona em horário integral",
      "slotId": "b2",
      "badge": "2",
      "color": "purple",
      "answer": "Oração Subordinada Adjetiva Explicativa",
      "explanation": "Tem verbo ('funciona'), inicia com Pronome Relativo ('o qual') retomando 'protocolo municipal' e vem isolada entre vírgulas apenas para explicar um traço geral."
    },
    { "text": ", " },
    {
      "text": "registrou",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Verbo principal que retoma o fio da meada depois da pausa explicativa."
    },
    { "text": " " },
    {
      "text": "duzentos pedidos",
      "slotId": "b4",
      "badge": "4",
      "color": "emerald",
      "answer": "Objeto Direto",
      "explanation": "Completa diretamente o verbo 'registrou' (sem preposição)."
    },
    { "text": "." }
  ],
  "options": [
    "Objeto Direto",
    "Oração Coordenada Sindética Explicativa",
    "Oração Subordinada Adjetiva Explicativa",
    "Sujeito Simples",
    "Aposto Explicativo",
    "Oração Subordinada Adjetiva Restritiva",
    "Verbo Transitivo Direto"
  ],
  "tip": "Diferença vital para a prova ACCESS: o Aposto Explicativo NÃO tem verbo ('O protocolo, setor essencial, registrou...'); já a Oração Subordinada Adjetiva Explicativa TEM verbo próprio ('...que funciona em horário integral')."
}
```

```classifier-item
{
  "id": "f7",
  "title": "Obstáculo superado (Concessão anteposta e vírgula obrigatória)",
  "eixo": "Eixo 4 · Subordinada Adverbial",
  "prompt": "Analise o bloco que abre a frase expressando um obstáculo que não impediu a realização do fato principal.",
  "parts": [
    {
      "text": "Embora o prazo estivesse curto",
      "slotId": "b1",
      "badge": "1",
      "color": "rose",
      "answer": "Oração Subordinada Adverbial Concessiva",
      "explanation": "Iniciada por 'Embora' (obstáculo que não impediu a conclusão). Por vir antes da principal, a vírgula é obrigatória."
    },
    { "text": ", " },
    {
      "text": "a equipe",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Sujeito da oração principal ('quem concluiu toda a licitação?')."
    },
    { "text": " " },
    {
      "text": "concluiu",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Verbo da oração principal pedindo objeto direto sem preposição."
    },
    { "text": " " },
    {
      "text": "toda a licitação",
      "slotId": "b4",
      "badge": "4",
      "color": "emerald",
      "answer": "Objeto Direto",
      "explanation": "Alvo direto da ação de concluir."
    },
    { "text": "." }
  ],
  "options": [
    "Oração Coordenada Sindética Adversativa",
    "Objeto Direto",
    "Oração Subordinada Adverbial Causal",
    "Verbo Transitivo Direto",
    "Oração Subordinada Adverbial Concessiva",
    "Sujeito Simples",
    "Oração Subordinada Adverbial Condicional"
  ],
  "tip": "Na Ordem Inversa (Adverbial primeiro + Principal depois), a vírgula depois da adverbial é OBRIGATÓRIA! Além disso, 'Embora' pede verbo no subjuntivo ('estivesse') e classifica-se como Concessiva."
}
```

```classifier-item
{
  "id": "f8",
  "title": "Período composto misto com condição e finalidade",
  "eixo": "Eixo 4 · Subordinada Adverbial",
  "prompt": "Esta frase combina dois cenários adverbiais ligados à mesma oração principal. Identifique os 5 blocos com precisão.",
  "parts": [
    {
      "text": "Se o sistema atualizar hoje",
      "slotId": "b1",
      "badge": "1",
      "color": "amber",
      "answer": "Oração Subordinada Adverbial Condicional",
      "explanation": "A conjunção 'Se' impõe uma hipótese/requisito indispensável para que o envio aconteça."
    },
    { "text": ", " },
    {
      "text": "o servidor",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Agente da ação principal de enviar ('quem enviará os ofícios?')."
    },
    { "text": " " },
    {
      "text": "enviará",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Verbo da oração principal cujo complemento direto vem logo em seguida sem preposição."
    },
    { "text": " " },
    {
      "text": "os ofícios",
      "slotId": "b4",
      "badge": "4",
      "color": "emerald",
      "answer": "Objeto Direto",
      "explanation": "Elemento enviado pelo servidor."
    },
    { "text": " " },
    {
      "text": "para que o setor cumpra a meta",
      "slotId": "b5",
      "badge": "5",
      "color": "purple",
      "answer": "Oração Subordinada Adverbial Final",
      "explanation": "A locução conjuntiva 'para que' (= a fim de que) indica o objetivo/finalidade do envio; na ordem direta ao final, dispensa vírgula."
    },
    { "text": "." }
  ],
  "options": [
    "Oração Subordinada Adverbial Final",
    "Oração Subordinada Adverbial Temporal",
    "Sujeito Simples",
    "Oração Coordenada Sindética Explicativa",
    "Oração Subordinada Adverbial Condicional",
    "Objeto Direto",
    "Oração Subordinada Adverbial Causal",
    "Verbo Transitivo Direto"
  ],
  "tip": "Observe a pontuação didática da ordem direta vs. inversa na mesma frase: 'Se o sistema atualizar hoje,' (no início → vírgula obrigatória) vs. '...os ofícios para que o setor cumpra a meta.' (no fim, curta → sem vírgula)."
}
```

---

## Tabela-Resumo de Consulta Rápida (Para Conferir Depois de Praticar)

| Teste Prático no Trecho | Família Identificada | Armadilha Clássica Evitada |
| :--- | :--- | :--- |
| Orações independentes ligadas **sem conjunção** (só `,` ou `;`) | **Coordenada Assindética** | Não confundir ausência de conector com erro de pontuação. |
| Orações independentes com **`e`, `mas/porém`, `ou`, `portanto/logo`, `porque/pois`** | **Coordenada Sindética** (Aditiva, Adversativa, Alternativa, Conclusiva, Explicativa) | Não confundir `mas/porém` (Adversativa) com `embora` (Concessiva). |
| O trecho inteiro troca por **"ISSO"** (`que` = conjunção integrante) | **Subordinada Substantiva** (Subjetiva, OD, OI, CN, Predicativa, Apositiva) | Jamais separar Sujeito Oracional (*"É bom que..."*) ou Objeto Direto Oracional por vírgula! |
| O **`que`** troca por **"o qual / a qual / os quais"** retomando um substantivo | **Subordinada Adjetiva** (sem vírgula = **Restritiva**; com vírgula = **Explicativa**) | Tirar ou colocar vírgulas muda o sentido da frase inteira (parte do grupo × todo o grupo). |
| Traz circunstância (**causa, condição, concessão, fim, tempo, proporção...**) | **Subordinada Adverbial** (9 circunstâncias) | Adverbial longa ou deslocada no início **exige vírgula**. |
