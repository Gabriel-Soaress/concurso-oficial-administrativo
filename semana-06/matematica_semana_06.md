# Semana 06: Matemática e Raciocínio Lógico-Matemático (RLM) — Sequências Lógicas, Regressão e Progressões (PA e PG)

> **Cargo-Alvo:** Oficial Administrativo — Concurso Municipal (Prefeitura de Birigui/SP)  
> **Banca Referência:** Instituto ACCESS  
> **Pré-Requisitos na Trilha:** Requer **Semana 01** (Operações Fundamentais, Frações, Potências), **Semana 03** (Porcentagem Cumulativa), **Semana 04** (Operações Inversas e Equações de 1º Grau) e **Semana 05** (Função de 1º Grau e Crescimento Curvo). Prepara diretamente para **Lógica Proposicional (Semana 07)** e **Contagem/Probabilidade (Semana 09)**.  
> **Material de Treino:** 4 Eixos progressivos desmontando cada cálculo nos bastidores + 5 diagramas visuais SVG + 12 Checkpoints diretos + Bateria Final de 10 Questões (6 autênticas do Instituto ACCESS + 4 adaptadas/inéditas no padrão da banca).

---

## Sumário da Aula
1. [Prólogo: Por que o Instituto ACCESS Ama Padrões Escondidos no Tempo?](#prólogo-por-que-o-instituto-access-ama-padrões-escondidos-no-tempo)
2. [EIXO 1: Sequências Lógicas — Números, Letras, Figuras e Ciclos Periódicos](#eixo-1-sequências-lógicas--números-letras-figuras-e-ciclos-periódicos)
   - O que é uma sequência na prática (posição vs. valor) e como investigar saltos
   - Sequências Numéricas (salto constante, salto crescente de 2ª ordem, alternância e intercalação)
   - Sequências Alfabéticas (o alfabeto de 26 letras da banca ACCESS e a tradução letra $\leftrightarrow$ número)
   - Sequências Periódicas (por que o resto da divisão encontra a posição $100$ ou $2026$ — cuidado com o resto $0$!)
   - Sequências de Figuras Visuais (quebrando rotação, cor e contagem em camadas separadas + SVG)
   - Síntese Feynman de 3 Linhas + 🛑 Checkpoints 01 a 03
3. [EIXO 2: Princípio da Regressão ou Reversão — Resolver de Trás para Frente](#eixo-2-princípio-da-regressão-ou-reversão--resolver-de-trás-para-frente)
   - Por que começar pelo fim evita equações cheias de frações
   - Tabela de Operações Inversas + A Regra da Ordem Invertida (meia e sapato)
   - A técnica da "Fração que Sobrou" (o erro que derruba 70% dos candidatos)
   - 3 Casos Guiados Desmontados Passo a Passo + Diagrama SVG Ida vs. Volta
   - Síntese Feynman de 3 Linhas + 🛑 Checkpoints 04 a 06
4. [EIXO 3: Progressão Aritmética (PA) — Crescimento em Degraus Iguais](#eixo-3-progressão-aritmética-pa--crescimento-em-degraus-iguais)
   - A ligação direta com a Função de 1º Grau e os 3 tipos de PA ($r > 0$, $r < 0$ e $r = 0$)
   - De onde vem $a_n = a_1 + (n - 1)\cdot r$ (o mistério dos $n - 1$ intervalos), a fórmula entre dois termos quaisquer e o **Caminho Inverso** ($n = \frac{a_n - a_1}{r} + 1$ + teste de pertencimento)
   - Propriedade do Termo Médio e a notação simétrica $(x - r,\; x,\; x + r)$
   - A Soma de Gauss $S_n = \frac{(a_1 + a_n)\cdot n}{2}$ demonstrada visualmente + Diagrama SVG
   - Síntese Feynman de 3 Linhas + 🛑 Checkpoints 07 a 09
5. [EIXO 4: Progressão Geométrica (PG) — O Poder da Multiplicação Constante](#eixo-4-progressão-geométrica-pg--o-poder-da-multiplicação-constante)
   - Somar passo fixo (PA) vs. multiplicar por fator fixo (PG) — aumentos percentuais em cadeia
   - Os 4 comportamentos possíveis da razão $q$ ($q > 1$, $0 < q < 1$, $q = 1$, $q < 0$)
   - De onde vêm $a_n = a_1 \cdot q^{n - 1}$, Termo Médio ($b^2 = a\cdot c$) e Soma Finita $S_n$ (cancelamento em cascata)
   - Soma Infinita ($|q| < 1$) + Quadro Comparativo PA $\times$ PG + Diagrama SVG Comparativo
   - Síntese Feynman de 3 Linhas + 🛑 Checkpoints 10 a 12
6. [Bateria de 11 Questões Reais e Adaptadas no Padrão Instituto ACCESS](#bateria-de-11-questões-reais-e-adaptadas-no-padrão-instituto-access)
7. [Checklist de Fixação Ativa para o Caderno](#checklist-de-fixação-ativa-para-o-caderno)

---

## Prólogo: Por que o Instituto ACCESS Ama Padrões Escondidos no Tempo?

Se você olhar as provas municipais recentes do **Instituto ACCESS** (como Promissão/SP 2026, Contagem/MG 2026, Apiaí/SP 2025 e Rodeiro/MG 2025), vai notar um padrão curioso na prova de Matemática e Raciocínio Lógico: raramente a banca dá uma equação pronta na folha. Em vez disso, ela mostra **uma fila organizada de acontecimentos ao longo dos dias ou minutos** — quantos protocolos entraram no dia 1, no dia 2, no dia 3 — ou mostra **o final da história** e pede para você descobrir **quanto havia no começo**.

Toda a **Semana 06** existe para dominar essas quatro engrenagens sem decorar fórmulas no escuro:

1. **Descobrir a regra escondida** de listas de números, códigos de letras, figuras que giram e palavras que se repetem em ciclo.
2. **Andar no sentido contrário do tempo** (começar pelo que restou no fim do expediente para recuperar o estoque inicial sem montar equações gigantes).
3. **Controlar crescimentos em degraus iguais** (Progressão Aritmética — PA), prevendo qualquer dia futuro e somando totais acumulados em segundos.
4. **Controlar multiplicações sucessivas** (Progressão Geométrica — PG), entendendo por que crescer $50\%$ todo mês dispara exponencialmente enquanto somar valores fixos sobe em linha reta.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>MAPA DA SEMANA 06: OS 4 EIXOS NA ORDEM LÓGICA</span>
    </div>
    <span class="edu-comp-badge">Do Padrão às Progressões</span>
  </div>
  <div class="edu-cards-grid grid-4">
    <div class="edu-card card-indigo">
      <div class="edu-card-top">
        <span class="card-icon">🔢</span>
        <span class="card-badge">Eixo 1</span>
      </div>
      <h4 class="card-title">Sequências Lógicas</h4>
      <p class="card-text">Números (1ª e 2ª ordem), alfabeto de 26 letras, ciclos com resto da divisão e análise visual de figuras em camadas.</p>
    </div>
    <div class="edu-card card-amber">
      <div class="edu-card-top">
        <span class="card-icon">⏪</span>
        <span class="card-badge">Eixo 2</span>
      </div>
      <h4 class="card-title">Regressão / Reversão</h4>
      <p class="card-text">Como rebobinar problemas passo a passo de trás para frente invertendo operações, ordem e frações que sobraram.</p>
    </div>
    <div class="edu-card card-emerald">
      <div class="edu-card-top">
        <span class="card-icon">🪜</span>
        <span class="card-badge">Eixo 3</span>
      </div>
      <h4 class="card-title">PA (Soma Fixa)</h4>
      <p class="card-text">O segredo dos $(n - 1)$ degraus em $a_n = a_1 + (n - 1)r$, termo médio e a soma pareada de Gauss sem decoreba.</p>
    </div>
    <div class="edu-card card-rose">
      <div class="edu-card-top">
        <span class="card-icon">🚀</span>
        <span class="card-badge">Eixo 4</span>
      </div>
      <h4 class="card-title">PG (Produto Fixo)</h4>
      <p class="card-text">Fator multiplicativo $q$, variação percentual encadeada, termo geral $a_1 \cdot q^{n-1}$, soma finita e soma infinita.</p>
    </div>
  </div>
</div>

---

## EIXO 1: Sequências Lógicas — Números, Letras, Figuras e Ciclos Periódicos

### 1. O que é uma sequência na realidade (e o cuidado entre Posição e Valor)

Antes de falar em fórmulas, imagine prateleiras numeradas em um arquivo municipal: **Gaveta 1**, **Gaveta 2**, **Gaveta 3**, **Gaveta 4**. Dentro de cada gaveta há uma etiqueta com um número, uma letra ou um desenho.

Essa distinção resolve metade dos erros em prova:
- A <mark class="hl-indigo">posição</mark> (chamada de índice $n$: $1º, 2º, 3º, 4º\dots$) diz **em qual degrau da fila você está** (como o número da gaveta).
- O <mark class="hl-emerald">termo</mark> (chamado de $a_n$: $a_1, a_2, a_3\dots$) é **o valor que está guardado dentro daquele degrau**.
- A <mark class="hl-amber">lei de formação</mark> é a **regra secreta** que explica como sair de um termo para o seguinte.

> [!NOTE]
> **Por que nunca chutar o próximo número no "olhômetro"?**
> Se uma sequência começa com `2, 4, ...`, o próximo termo pode ser `6` (regra: $+2$), mas também pode ser `8` (regra: $\times 2$) ou `7` (regra: $+2, +3, +4$). Uma lei de formação só fica confirmada quando funciona em **todas** as passagens fornecidas no enunciado!

---

### 2. Sequências Numéricas: Os 4 Padrões Clássicos (Um por Vez)

Em vez de misturar todos os tipos numéricos de uma vez, vamos isolar cada estratégia de investigação. Sempre comece calculando as **diferenças entre vizinhos** (quanto somou ou diminuiu de um termo para o próximo).

#### Padrão A — Salto Constante (Mesma soma ou subtração)
Você calcula a diferença entre cada par consecutivo e descobre que o intervalo é exatamente igual do começo ao fim.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>EXEMPLO PADRÃO A: SALTO CONSTANTE</span>
    </div>
    <span class="edu-comp-badge">1º Nível Igual</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-indigo">Termos da sequência</mark></span>
    <span><mark class="hl-emerald">Salto repetido</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">7</mark> &rarr; <mark class="hl-emerald">+4</mark> &rarr; <mark class="hl-indigo">11</mark> &rarr; <mark class="hl-emerald">+4</mark> &rarr; <mark class="hl-indigo">15</mark> &rarr; <mark class="hl-emerald">+4</mark> &rarr; <mark class="hl-indigo">19</mark> &rarr; <mark class="hl-emerald">+4</mark> &rarr; <mark class="hl-emerald">23</mark></div>
      <div class="edu-ex-note">Diferenças constantes ($+4$) indicam uma Progressão Aritmética pura — que veremos em profundidade no Eixo 3.</div>
    </div>
  </div>
</div>

```text
Termos :    7      11      15      19      [23]
Saltos :      (+4)    (+4)    (+4)    (+4)   <-- 1º andar sempre igual!
```

#### Padrão B — Saltos que Mudam com Lógica (2ª Ordem ou Multiplicação dos Saltos)
E se as primeiras diferenças não forem iguais? **Não entre em pânico!** Escreva os saltos exatamente embaixo dos espaços entre vizinhos e observe a **diferença entre os próprios saltos** (chamada de *sequência de segunda ordem*). Esse é um padrão queridinho da banca **Instituto ACCESS**!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>EXEMPLOS PADRÃO B: DIFERENÇAS EM ESCADA (2ª ORDEM)</span>
    </div>
    <span class="edu-comp-badge">Muito Cobrado na ACCESS</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-indigo">Termos</mark></span>
    <span><mark class="hl-amber">1º Andar (Saltos)</mark></span>
    <span><mark class="hl-rose">2º Andar (Regra do Salto)</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">Sequência <mark class="hl-indigo">2, 4, 7, 11, 16, ...</mark> &rarr; Saltos: <mark class="hl-amber">+2, +3, +4, +5</mark> &rarr; Próximo salto: <mark class="hl-rose">+6</mark> &rarr; <mark class="hl-emerald">22</mark></div>
      <div class="edu-ex-note">Cada novo salto aumenta $+1$ em relação ao salto anterior ($2 \to 3 \to 4 \to 5 \to 6$).</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">Sequência <mark class="hl-indigo">3, 5, 8, 13, 22, ...</mark> (Rodeiro/MG 2025) &rarr; Saltos: <mark class="hl-amber">+2, +3, +5, +9</mark> &rarr; <mark class="hl-emerald">39</mark></div>
      <div class="edu-ex-note">Olhe a diferença entre os saltos: $3-2 = \mathbf{+1}$, $5-3 = \mathbf{+2}$, $9-5 = \mathbf{+4}$ (<mark class="hl-rose">dobra a cada passo!</mark>). Então o salto seguinte cresce $+8$, dando $9+8 = \mathbf{+17}$ e $22+17 = \mathbf{39}$.</div>
    </div>
  </div>
</div>

```text
Exemplo 1 (saltos somando +1):
  Termos   :   2     4     7     11     16     [22]
  1º Andar :     +2    +3    +4     +5     +6
  2º Andar :        +1    +1     +1     +1       <-- soma sempre +1 no salto

Exemplo 2 (Rodeiro/MG 2025 — saltos dobrando a diferença):
  Termos   :   3     5     8     13     22     [39]
  1º Andar :     +2    +3    +5     +9     +17
  2º Andar :        +1    +2    +4     +8        <-- dobra (+1, +2, +4, +8)
```

#### Padrão C — Alternância de Dois Comandos ou Sinais
Às vezes a regra alterna duas ações diferentes (como $-1$, depois $-2$, depois $-1$, depois $-2$; ou $\times 2$, depois $+3$). Você percebe isso assim que anota os saltos entre vizinhos.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>EXEMPLOS PADRÃO C: ALTERNÂNCIA DE OPERAÇÕES</span>
    </div>
    <span class="edu-comp-badge">Passo 1 / Passo 2</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-indigo">Termos</mark></span>
    <span><mark class="hl-amber">Comando 1</mark></span>
    <span><mark class="hl-sky">Comando 2</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">9</mark> &rarr; <mark class="hl-amber">−1</mark> &rarr; <mark class="hl-indigo">8</mark> &rarr; <mark class="hl-sky">−2</mark> &rarr; <mark class="hl-indigo">6</mark> &rarr; <mark class="hl-amber">−1</mark> &rarr; <mark class="hl-indigo">5</mark> &rarr; <mark class="hl-sky">−2</mark> &rarr; <mark class="hl-emerald">3</mark></div>
      <div class="edu-ex-note">Questão real de Estrela Dalva/MG (ACCESS 2025): basta observar o ritmo $-1, -2, -1, -2$ em cadeia.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">2</mark> &rarr; <mark class="hl-amber">×2</mark> &rarr; <mark class="hl-indigo">4</mark> &rarr; <mark class="hl-sky">+3</mark> &rarr; <mark class="hl-indigo">7</mark> &rarr; <mark class="hl-amber">×2</mark> &rarr; <mark class="hl-indigo">14</mark> &rarr; <mark class="hl-sky">+3</mark> &rarr; <mark class="hl-indigo">17</mark> &rarr; <mark class="hl-amber">×2</mark> &rarr; <mark class="hl-emerald">34</mark></div>
      <div class="edu-ex-note">Sempre que os números derem um "pulo brusco" seguido de um "passinho curto", teste multiplicar ($\times$) alternado com somar ($+$).</div>
    </div>
  </div>
</div>

#### Padrão D — Duas Sequências Intercaladas (Ímpares vs. Pares)
Se a lista parece subir e descer sem sentido quando olhamos vizinhos seguidos (ex.: `10, 50, 13, 45, 16, 40, ...`), **separe as posições ímpares ($1ª, 3ª, 5ª\dots$) das posições pares ($2ª, 4ª, 6ª\dots$)**. Na verdade são duas filas caminhando juntas sem se misturar!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>EXEMPLO PADRÃO D: DUAS FILAS ENTRELAÇADAS</span>
    </div>
    <span class="edu-comp-badge">Posições Ímpares × Pares</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-indigo">Posições ímpares (1º, 3º, 5º...)</mark></span>
    <span><mark class="hl-purple">Posições pares (2º, 4º, 6º...)</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">10</mark>, <mark class="hl-purple">50</mark>, <mark class="hl-indigo">13</mark>, <mark class="hl-purple">45</mark>, <mark class="hl-indigo">16</mark>, <mark class="hl-purple">40</mark>, <mark class="hl-indigo">?</mark></div>
      <div class="edu-ex-note">Fila índigo ($1ª, 3ª, 5ª, 7ª$): $+3$ sempre ($10 \to 13 \to 16 \to \mathbf{19}$). Fila roxa ($2ª, 4ª, 6ª$): $-5$ sempre ($50 \to 45 \to 40$). Como o `?` está na $7ª$ posição (ímpar), a resposta é $\mathbf{19}$.</div>
    </div>
  </div>
</div>

---

### 3. Sequências Alfabéticas: A Regra das 26 Letras na Banca ACCESS

Muita gente trava quando a questão mostra letras em vez de números — como `D, H, K, O, R, ?`. Por quê? Porque nosso cérebro não está acostumado a "somar" e "subtrair" letras diretamente. O segredo é transformar **imediatamente cada letra em seu número de posição no alfabeto oficial de 26 letras** (incluindo **K, W e Y**!).

> [!IMPORTANT]
> **Por que usar 26 letras e NÃO 23?**
> Desde o Acordo Ortográfico vigente no Brasil, **K, W e Y** fazem parte oficialmente do alfabeto português (26 letras). As provas recentes do **Instituto ACCESS** (como Promissão/SP 2026 e Apiaí/SP 2025) usam **sempre o alfabeto completo de 26 letras**. Na dúvida, anote a tabela abaixo no canto do rascunho em 15 segundos!

| Posição | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Letra** | **A** | **B** | **C** | **D** | **E** | **F** | **G** | **H** | **I** | **J** | **K** | **L** | **M** |
| **Posição** | **14** | **15** | **16** | **17** | **18** | **19** | **20** | **21** | **22** | **23** | **24** | **25** | **26** |
| **Letra** | **N** | **O** | **P** | **Q** | **R** | **S** | **T** | **U** | **V** | **W** | **X** | **Y** | **Z** |

*Dica rápida de âncora:* Memorize apenas 5 marcas para conferir sem erro: **$E = 5$**, **$J = 10$**, **$O = 15$**, **$T = 20$**, **$Y = 25$** (*E-J-O-T-Y* = de 5 em 5!).

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>EXEMPLOS ALFABÉTICOS: CONVERTENDO LETRAS EM SALTOS NUMÉRICOS</span>
    </div>
    <span class="edu-comp-badge">Alfabeto 26 Letras</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">D</mark>(4) &rarr; <mark class="hl-amber">+4</mark> &rarr; <mark class="hl-indigo">H</mark>(8) &rarr; <mark class="hl-sky">+3</mark> &rarr; <mark class="hl-indigo">K</mark>(11) &rarr; <mark class="hl-amber">+4</mark> &rarr; <mark class="hl-indigo">O</mark>(15) &rarr; <mark class="hl-sky">+3</mark> &rarr; <mark class="hl-indigo">R</mark>(18) &rarr; <mark class="hl-amber">+4</mark> &rarr; <mark class="hl-emerald">V</mark>(22)</div>
      <div class="edu-ex-note">Posições: $4 \to (+4) \to 8 \to (+3) \to 11 \to (+4) \to 15 \to (+3) \to 18$. O padrão alterna $+4$ e $+3$, levando à posição $\mathbf{22}$ (letra <mark class="hl-emerald">V</mark>).</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">B</mark>(2) &rarr; <mark class="hl-amber">+2</mark> &rarr; <mark class="hl-indigo">D</mark>(4) &rarr; <mark class="hl-amber">+3</mark> &rarr; <mark class="hl-indigo">G</mark>(7) &rarr; <mark class="hl-amber">+4</mark> &rarr; <mark class="hl-indigo">K</mark>(11) &rarr; <mark class="hl-amber">+5</mark> &rarr; <mark class="hl-indigo">P</mark>(16) &rarr; <mark class="hl-rose">+6</mark> &rarr; <mark class="hl-emerald">V</mark>(22)</div>
      <div class="edu-ex-note">Posições: $2 \to (+2) \to 4 \to (+3) \to 7 \to (+4) \to 11 \to (+5) \to 16$. O salto cresce $+1$ por passo, dando $16 + 6 = \mathbf{22}$ (letra <mark class="hl-emerald">V</mark>).</div>
    </div>
  </div>
</div>

---

### 4. Sequências Periódicas (Cíclicas): A Técnica do Resto da Divisão

Agora imagine uma pergunta típica de concurso: *"Na palavra repetida `BIRIGUIBIRIGUIBIRIGUI...`, qual letra estará na **250ª posição**?"*

Ninguém vai escrever $250$ letras na prova. Qual é a lógica por trás dessa conta?
Quando um bloco se repete em **ciclos idênticos** (a palavra `BIRIGUI` tem **7 letras**), cada bloco completo consome **7 posições**. Ao dividir a posição pedida ($250$) pelo tamanho do bloco ($7$), você está perguntando: **"Quantas voltas inteiras cabem e quantos passos sobram para a última volta incompleta?"**

1. Conte o **tamanho $T$ do ciclo** (quantos itens existem antes de começar a repetir tudo do zero).
2. Divida a **posição desejada $P$ pelo tamanho $T$**.
3. Olhe exclusivamente para o **RESTO ($R$)** dessa divisão:
   - Se o resto for $1$, você caiu no **1º elemento** do ciclo.
   - Se o resto for $2$, caiu no **2º elemento** do ciclo.
   - E atenção absoluta à maior pegadinha da prova: **se o resto for ZERO ($R = 0$)**, significa que a última volta fechou redondinha — você parou exatamente no **ÚLTIMO elemento** do ciclo!

```text
Posição 250 na palavra BIRIGUI (T = 7 letras: 1:B, 2:I, 3:R, 4:I, 5:G, 6:U, 7:I)

  250 | 7
 -245 |----     (35 ciclos completos consumiram 35 x 7 = 245 posições)
 ----   35
    5  <-- RESTO = 5

Posição 250 = 5ª letra do ciclo B-I-R-I-[G]-U-I  -->  Letra G!
Se fosse posição 210 (210 ÷ 7 = 30, resto 0)     -->  7ª (última) letra = I!
```

> [!WARNING]
> **O cuidado número 1 em calendários e ciclos:**
> Se hoje é **quarta-feira** e você quer saber o dia da semana daqui a **$100$ dias**: como a semana tem $7$ dias, divida $100 \div 7 \Rightarrow 14$ semanas e **resto $2$**. Conte **2 dias depois de quarta**: quinta ($+1$), **sexta-feira ($+2$)**. Se o resto fosse $0$, cairia exatamente em outra **quarta-feira**! *(Já quando a questão lista um padrão posicional começando no termo 1 — como `CONQUISTACONQUISTA...` — resto 1 = 1ª letra, resto 2 = 2ª letra e resto 0 = última letra da palavra).*

---

### 5. Sequências de Figuras: Como Ler Rotação, Cor e Contagem em Camadas

Questões visuais de sequências de figuras assustam quando o candidato tenta "olhar a figura inteira de uma vez". O segredo para acertar 100% dessas questões é **quebrar o desenho em pistas independentes** e acompanhar uma pista por vez:

1. **Rotação:** Olhe para uma seta, ponteiro ou canto pintado e pergunte: ela girou no **sentido horário** (como o ponteiro do relógio: topo $\rightarrow$ direita $\rightarrow$ baixo $\rightarrow$ esquerda) ou **anti-horário**? Em $90^\circ$ (um quarto de volta) ou $45^\circ$ (meio quarto)?
2. **Alternância de cor / preenchimento:** O centro fica alternando preto/branco (ciclo de 2) ou branco/cinza/preto (ciclo de 3)?
3. **Quantidade de elementos internos:** Conte pontos, linhas ou lados em cada quadro ($1, 2, 3, 4\dots$).

Veja no diagrama abaixo como os dois conceitos — **rotação visual** e **ciclo de resto** — funcionam exatamente juntos como um relógio de $4$ posições:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL: ROTAÇÃO EM 90° E CICLO DE RESTO (MOD 4)</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 295" class="w-full h-auto" role="img" aria-label="Diagrama mostrando sequência de quatro figuras com seta girando 90 graus no sentido horário, círculo alternando cor e contagem de pontos, associando cada etapa ao resto da divisão por 4">
    <rect x="0" y="0" width="760" height="295" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="27" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Analise 1 pista por vez: Rotação (+90° horário) + Cor alternada + Pontos (+1)</text>

    <!-- Fig 1 -->
    <rect x="26" y="44" width="148" height="168" rx="10" fill="#ffffff" stroke="#6366f1" stroke-width="2" />
    <text x="100" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#4338ca">Figura 1 (Resto 1)</text>
    <circle cx="100" cy="122" r="18" fill="#4f46e5" stroke="#312e81" stroke-width="2" />
    <line x1="100" y1="102" x2="100" y2="85" stroke="#059669" stroke-width="3" />
    <polygon points="100,80 94,89 106,89" fill="#059669" />
    <circle cx="100" cy="180" r="4" fill="#d97706" />
    <text x="100" y="200" text-anchor="middle" font-size="11" fill="#475569">Topo | Cheio | 1 pt</text>

    <!-- Seta 1->2 -->
    <path d="M 179 122 L 201 122" stroke="#64748b" stroke-width="2.5" />
    <polygon points="207,122 199,117 199,127" fill="#64748b" />

    <!-- Fig 2 -->
    <rect x="212" y="44" width="148" height="168" rx="10" fill="#ffffff" stroke="#6366f1" stroke-width="2" />
    <text x="286" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#4338ca">Figura 2 (Resto 2)</text>
    <circle cx="286" cy="122" r="18" fill="#ffffff" stroke="#312e81" stroke-width="2" />
    <line x1="306" y1="122" x2="323" y2="122" stroke="#059669" stroke-width="3" />
    <polygon points="328,122 319,116 319,128" fill="#059669" />
    <circle cx="280" cy="180" r="4" fill="#d97706" /><circle cx="292" cy="180" r="4" fill="#d97706" />
    <text x="286" y="200" text-anchor="middle" font-size="11" fill="#475569">Dir. | Vazio | 2 pts</text>

    <!-- Seta 2->3 -->
    <path d="M 365 122 L 387 122" stroke="#64748b" stroke-width="2.5" />
    <polygon points="393,122 385,117 385,127" fill="#64748b" />

    <!-- Fig 3 -->
    <rect x="398" y="44" width="148" height="168" rx="10" fill="#ffffff" stroke="#6366f1" stroke-width="2" />
    <text x="472" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#4338ca">Figura 3 (Resto 3)</text>
    <circle cx="472" cy="122" r="18" fill="#4f46e5" stroke="#312e81" stroke-width="2" />
    <line x1="472" y1="142" x2="472" y2="159" stroke="#059669" stroke-width="3" />
    <polygon points="472,164 466,155 478,155" fill="#059669" />
    <circle cx="460" cy="180" r="4" fill="#d97706" /><circle cx="472" cy="180" r="4" fill="#d97706" /><circle cx="484" cy="180" r="4" fill="#d97706" />
    <text x="472" y="200" text-anchor="middle" font-size="11" fill="#475569">Baixo | Cheio | 3 pts</text>

    <!-- Seta 3->4 -->
    <path d="M 551 122 L 573 122" stroke="#64748b" stroke-width="2.5" />
    <polygon points="579,122 571,117 571,127" fill="#64748b" />

    <!-- Fig 4 -->
    <rect x="584" y="44" width="148" height="168" rx="10" fill="#ffffff" stroke="#059669" stroke-width="2.5" />
    <text x="658" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">Figura 4 (Resto 0)</text>
    <circle cx="658" cy="122" r="18" fill="#ffffff" stroke="#312e81" stroke-width="2" />
    <line x1="638" y1="122" x2="621" y2="122" stroke="#059669" stroke-width="3" />
    <polygon points="616,122 625,116 625,128" fill="#059669" />
    <circle cx="640" cy="180" r="4" fill="#d97706" /><circle cx="652" cy="180" r="4" fill="#d97706" /><circle cx="664" cy="180" r="4" fill="#d97706" /><circle cx="676" cy="180" r="4" fill="#d97706" />
    <text x="658" y="200" text-anchor="middle" font-size="11" fill="#475569">Esq. | Vazio | 4 pts</text>

    <!-- Barra resumo inferior em 2 linhas -->
    <rect x="26" y="226" width="706" height="54" rx="8" fill="#eef2ff" stroke="#a5b4fc" stroke-width="1" />
    <text x="380" y="247" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">Exemplo — Como achar a Figura 100 usando o Resto:</text>
    <text x="380" y="267" text-anchor="middle" font-size="12" fill="#3730a3">100 ÷ 4 = 25 (Resto 0 → Seta à Esquerda, igual à Fig. 4)  |  100 é par → Círculo Vazio  |  100 pontos</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 1**
> 1. Toda sequência separa o **número da fila** ($n$) do **valor guardado nele** ($a_n$); para descobrir o segredo numérico, anote as diferenças entre vizinhos (e, se ainda variar, as diferenças das diferenças!).
> 2. Em códigos de letras na banca ACCESS, traduza para o **alfabeto completo de 26 letras** ($E=5, J=10, O=15, T=20, Y=25$) e resolva como sequência numérica.
> 3. Em padrões repetitivos ou rotações de figuras, divida a posição pedida pelo tamanho do ciclo: o **resto** diz onde você parou — e **resto $0$** sempre aponta para o **último item do bloco**.

---

### 🛑 Checkpoints do Eixo 1 (Fixação Imediata)

### Questão 01
**Banca:** Adaptada Padrão Instituto ACCESS | **Foco:** Sequências Numéricas (2ª Ordem e Alternância)
Durante o controle de protocolos digitais em uma repartição municipal, a servidora Marina observou que o volume de cadastros registrados nos cinco primeiros dias seguiu exatamente a sequência lógica: `4, 6, 10, 18, 34, ...`.

Mantida exatamente a mesma lei de formação observada nos cinco primeiros termos, qual será o valor correspondente ao **6º termo** dessa sequência?

(A) O sexto termo corresponde ao número 66.
(B) O sexto termo corresponde ao número 58.
(C) O sexto termo corresponde ao número 64.
(D) O sexto termo corresponde ao número 68.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Analisando os saltos entre vizinhos: $6 - 4 = \mathbf{+2}$; $10 - 6 = \mathbf{+4}$; $18 - 10 = \mathbf{+8}$; $34 - 18 = \mathbf{+16}$. Os saltos dobram a cada degrau ($2 \to 4 \to 8 \to 16 \to \mathbf{32}$). Somando o próximo salto: $34 + 32 = \mathbf{66}$.
- **(B) ERRADA:** Resultaria de um aumento fixo equivocado ($+24$), ignorando que o salto multiplica por $2$.
- **(C) ERRADA:** Erro típico de somar $30$ ou apenas dobrar o termo anterior ($34 \times 2 - 4$).
- **(D) ERRADA:** Seria o dobro puro do 5º termo ($34 \times 2 = 68$), esquecendo que a regra dobra o *salto*, e não o termo em si.
</details>

### Questão 02
**Banca:** Adaptada Padrão Instituto ACCESS | **Foco:** Sequências Alfabéticas (26 Letras)
Para etiquetar pastas confidenciais de licitação, o setor de compras utiliza o alfabeto oficial de 26 letras e gera o seguinte código sequencial de duas letras por passo lógico: `B, E, I, N, ...`.

Seguindo rigorosamente o mesmo padrão de avanço das posições alfabéticas, qual letra ocupará a **5ª posição** desse código?

(A) A letra ocupante será S.
(B) A letra ocupante será T.
(C) A letra ocupante será U.
(D) A letra ocupante será R.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Traduzindo para posições no alfabeto de 26 letras: $B = 2$, $E = 5$, $I = 9$, $N = 14$. Os saltos são: $2 \xrightarrow{+3} 5 \xrightarrow{+4} 9 \xrightarrow{+5} 14$. O próximo salto será $+6$: $14 + 6 = \mathbf{20}$. Na tabela $E(5), J(10), O(15), T(20)$, a 20ª letra é **T**.
- **(A) ERRADA:** Corresponde à posição $19$ ($+5$ repetido sem crescer).
- **(C) ERRADA:** Corresponde à posição $21$ (salto $+7$ indevido).
- **(D) ERRADA:** Corresponde à posição $18$ ($+4$ errado).
</details>

### Questão 03
**Banca:** Adaptada Padrão Instituto ACCESS | **Foco:** Sequências Periódicas e Regra do Resto
Um painel luminoso da Prefeitura exibe continuamente a sigla institucional sem espaços: `BIRIGUIBIRIGUIBIRIGUI...`. Um técnico de informática precisa identificar qual caractere estará iluminado exatamente na **349ª posição** dessa sequência contínua.

Considerando o tamanho fixo do bloco de repetição, a letra presente na **349ª posição** será:

(A) A letra iluminada será R.
(B) A letra iluminada será I.
(C) A letra iluminada será U.
(D) A letra iluminada será B.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** A palavra `BIRIGUI` forma um bloco repetitivo de $T = 7$ letras (`1:B, 2:I, 3:R, 4:I, 5:G, 6:U, 7:I`). Dividindo $349$ por $7$:
  $$349 = 49 \times 7 + \mathbf{6}$$
  Como o resto da divisão é **$6$**, a 349ª posição cai exatamente na **6ª letra** do ciclo: **U**. *(Já na 350ª posição, o resto seria $0$ e apontaria para a 7ª/última letra: `I`.)*
- **(A) ERRADA:** A letra `R` ocuparia a 3ª posição do bloco (resto $3$).
- **(B) ERRADA:** A letra `I` aparece nas posições de resto $2, 4$ e $0$ (como na 350ª posição).
- **(D) ERRADA:** A letra `B` aparece apenas quando o resto é $1$.
</details>

---

## EIXO 2: Princípio da Regressão ou Reversão — Resolver de Trás para Frente

### 1. O problema que a Reversão resolve (e por que ela economiza minutos preciosos)

Imagine o seguinte enunciado clássico de prova administrativa:

> *"Um servidor começou o dia com certa quantidade de processos na mesa. De manhã, analisou **a metade** deles e despachou **mais 4**. À tarde, analisou **a metade do que havia sobrado** e arquivou **mais 3**. Ao encerrar o expediente, restaram **9 processos** na mesa. Quantos processos havia no início da manhã?"*

Se você tentar resolver isso "indo para frente" montando uma equação gigante com $x$:

$$\frac{\frac{x}{2} - 4}{2} - 3 = 9$$

A maioria dos candidatos se confunde no meio dos parênteses, erra o sinal ao distribuir $-4$ dentro da fração e perde 4 minutos na conta.

Qual é a lógica real do **Princípio da Regressão (ou Reversão)**?
Se você conhece o **ponto de chegada** ($9$ processos no fim) e sabe **todas as ações que aconteceram no caminho**, você não precisa inventar letra $x$: basta **rebobinar o filme de trás para frente**, desfazendo cada ação pela sua **operação inversa**!

---

### 2. As Duas Leis de Ouro da Reversão

Para rebobinar qualquer problema sem errar um único número, você só precisa respeitar duas regras lógicas:

#### Lei 1 — Inverta CADA operação (Tabela de Operações Inversas)

| O que aconteceu na história (**Ida**) | Como desfazer ao rebobinar (**Volta**) |
| :--- | :--- |
| Ganhou / Somou $+k$ | Subtrai $-k$ |
| Gastou / Tirou / Perdeu $-k$ | Devolve / Soma $+k$ |
| Multiplicou por $k$ (ex.: dobrou, triplicou) | Divide por $k$ ($\div k$) |
| Dividiu por $k$ (ex.: repartiu em $k$ partes) | Multiplica por $k$ ($\times k$) |
| **Gastou metade** ($\div 2$, sobrou $\frac{1}{2}$) | **Multiplica por $2$** ($\times 2$) |
| **Gastou fração $\frac{p}{q}$** | **Veja quanto SOBROU $\left(\frac{q-p}{q}\right)$**: divide pelo numerador da sobra e multiplica pelo denominador! |

> [!CAUTION]
> **A Maior Armadilha da Reversão (Fração Gasta vs. Fração que Sobrou):**
> Suponha que você gastou **$\frac{1}{3}$** do seu dinheiro e **sobrou R$ 120,00**. Muita gente pega R$ 120,00 e multiplica por $3$ ($360$ — **ERRADO!**).
> Pense na realidade: se você partiu a barra em $3$ pedaços iguais e gastou $1$ pedaço, **os R$ 120,00 que sobraram equivalem aos outros $\frac{2}{3}$** (dois pedaços)!
> Logo: se $2$ pedaços valem $120$, **cada pedaço** vale $120 \div 2 = 60$, e os $3$ pedaços juntos valiam $60 \times 3 = \mathbf{180}$!

#### Lei 2 — Inverta a ORDEM das etapas (Analogia da Meia e do Sapato)
De manhã, você primeiro coloca a **meia** e depois calça o **sapato**. À noite, para desfazer o processo, você não pode tirar a meia primeiro! Você começa pelo **último passo** (tira o sapato) para depois desfazer o **primeiro** (tira a meia).

Na matemática é idêntico: **a última coisa que o texto diz que aconteceu é a PRIMEIRA conta que você desfaz na volta!**

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL: REBOBINANDO DO FIM PARA O INÍCIO</span>
    </div>
    <span class="edu-comp-badge">Ida × Volta</span>
  </div>
  <svg viewBox="0 0 760 270" class="w-full h-auto" role="img" aria-label="Diagrama comparando a ida do problema da esquerda para a direita com a volta pelo principio da reversao da direita para a esquerda">
    <rect x="0" y="0" width="760" height="270" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">Exemplo: "Metade + 4 de manhã" e "Metade do resto + 3 à tarde", sobrando 9</text>
    <text x="380" y="43" text-anchor="middle" font-size="11.5" fill="#475569">Na volta, invertemos tanto as operações quanto a ordem em que aconteceram</text>

    <!-- Linha de IDA -->
    <text x="30" y="75" font-size="12" font-weight="700" fill="#4338ca">IDA (Texto):</text>
    <rect x="28" y="88" width="96" height="44" rx="8" fill="#eef2ff" stroke="#6366f1" stroke-width="2" />
    <text x="76" y="115" text-anchor="middle" font-size="13.5" font-weight="700" fill="#312e81">Início = ?</text>

    <path d="M 128 110 L 170 110" stroke="#6366f1" stroke-width="2" /><polygon points="175,110 167,105 167,115" fill="#6366f1" />
    <rect x="136" y="84" width="30" height="17" rx="4" fill="#eef2ff" />
    <text x="151" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">÷ 2</text>

    <rect x="179" y="88" width="96" height="44" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" />
    <text x="227" y="115" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">Metade</text>

    <path d="M 279 110 L 321 110" stroke="#6366f1" stroke-width="2" /><polygon points="326,110 318,105 318,115" fill="#6366f1" />
    <rect x="287" y="84" width="30" height="17" rx="4" fill="#eef2ff" />
    <text x="302" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">− 4</text>

    <rect x="330" y="88" width="98" height="44" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" />
    <text x="379" y="115" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">Após manhã</text>

    <path d="M 432 110 L 474 110" stroke="#6366f1" stroke-width="2" /><polygon points="479,110 471,105 471,115" fill="#6366f1" />
    <rect x="440" y="84" width="30" height="17" rx="4" fill="#eef2ff" />
    <text x="455" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">÷ 2</text>

    <rect x="483" y="88" width="96" height="44" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" />
    <text x="531" y="115" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">Metade</text>

    <path d="M 583 110 L 625 110" stroke="#6366f1" stroke-width="2" /><polygon points="630,110 622,105 622,115" fill="#6366f1" />
    <rect x="591" y="84" width="30" height="17" rx="4" fill="#eef2ff" />
    <text x="606" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">− 3</text>

    <rect x="634" y="88" width="96" height="44" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="2" />
    <text x="682" y="115" text-anchor="middle" font-size="13.5" font-weight="700" fill="#065f46">Fim = 9</text>

    <!-- Linha de VOLTA -->
    <text x="30" y="177" font-size="12" font-weight="700" fill="#b45309">VOLTA (Reversão — de trás para frente):</text>
    <rect x="28" y="192" width="96" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2.5" />
    <text x="76" y="219" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e">56!</text>

    <path d="M 175 214 L 133 214" stroke="#d97706" stroke-width="2.5" /><polygon points="128,214 136,209 136,219" fill="#d97706" />
    <rect x="137" y="188" width="30" height="17" rx="4" fill="#fef3c7" />
    <text x="152" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">× 2</text>

    <rect x="179" y="192" width="96" height="44" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5" />
    <text x="227" y="219" text-anchor="middle" font-size="13.5" font-weight="700" fill="#92400e">28</text>

    <path d="M 326 214 L 284 214" stroke="#d97706" stroke-width="2.5" /><polygon points="279,214 287,209 287,219" fill="#d97706" />
    <rect x="288" y="188" width="30" height="17" rx="4" fill="#fef3c7" />
    <text x="303" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">+ 4</text>

    <rect x="330" y="192" width="98" height="44" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5" />
    <text x="379" y="219" text-anchor="middle" font-size="13.5" font-weight="700" fill="#92400e">24</text>

    <path d="M 479 214 L 437 214" stroke="#d97706" stroke-width="2.5" /><polygon points="432,214 440,209 440,219" fill="#d97706" />
    <rect x="441" y="188" width="30" height="17" rx="4" fill="#fef3c7" />
    <text x="456" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">× 2</text>

    <rect x="483" y="192" width="96" height="44" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5" />
    <text x="531" y="219" text-anchor="middle" font-size="13.5" font-weight="700" fill="#92400e">12</text>

    <path d="M 630 214 L 588 214" stroke="#d97706" stroke-width="2.5" /><polygon points="583,214 591,209 591,219" fill="#d97706" />
    <rect x="592" y="188" width="30" height="17" rx="4" fill="#fef3c7" />
    <text x="607" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">+ 3</text>

    <rect x="634" y="192" width="96" height="44" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="2" />
    <text x="682" y="219" text-anchor="middle" font-size="13.5" font-weight="700" fill="#065f46">Fim = 9</text>
  </svg>
</div>

---

### 3. Três Casos Guiados Passo a Passo (Sem Pular Nada)

#### Caso 1 — Cadeia Numérica Direta
*"Pensei em um número, multipliquei por 3, somei 12, dividi o resultado por 6 e obtive 7. Em qual número pensei?"*

```text
IDA   :  [ ? ]  -- (× 3) -->  [   ]  -- (+ 12) -->  [   ]  -- (÷ 6) -->  7
VOLTA :  [10 ]  <-- (÷ 3) --  [30 ]  <-- (− 12) --  [42 ]  <-- (× 6) --  7

Prova real indo para frente: 10 × 3 = 30  ->  30 + 12 = 42  ->  42 ÷ 6 = 7 (Bateu!)
```

#### Caso 2 — Metade Mais um Fixo (O Clássico da Mesa de Processos)
No exemplo do diagrama acima: metade $+ 4$ de manhã; metade do restante $+ 3$ à tarde; sobraram $9$.
- **Atenção ao português:** dizer *"despachou metade mais 4"* significa que tirou metade ($\div 2$) **e depois tirou mais 4** ($- 4$).
- Logo, na volta, desfazemos na ordem inversa:
  1. Última ação da tarde ($-3$) $\longrightarrow$ soma $+3$: $9 + 3 = 12$.
  2. Ação anterior da tarde (tirou metade: $\div 2$) $\longrightarrow$ dobra ($\times 2$): $12 \times 2 = 24$ (o que havia antes do almoço).
  3. Segunda ação da manhã (tirou mais 4: $-4$) $\longrightarrow$ soma $+4$: $24 + 4 = 28$.
  4. Primeira ação da manhã (tirou metade: $\div 2$) $\longrightarrow$ dobra ($\times 2$): $28 \times 2 = \mathbf{56\text{ processos}}$!

#### Caso 3 — Fração do Que Sobrou + Valor Fixo (Com Prova Real)
*"Paulo saiu com uma quantia. Na 1ª parada, gastou $\frac{1}{4}$ do que levava. Na 2ª parada, gastou R$ 15,00. Na 3ª parada, gastou metade do que lhe restava, ficando exatamente com R$ 30,00. Quanto Paulo tinha ao sair?"*

```text
Passo 1 (desfaz a 3ª parada): sobrou 30 após gastar 1/2  -> 30 × 2 = R$ 60,00
Passo 2 (desfaz a 2ª parada): gastou 15 fixos             -> 60 + 15 = R$ 75,00
Passo 3 (desfaz a 1ª parada): gastou 1/4 do total, logo R$ 75,00 é o que SOBROU = 3/4!
  Se 3 partes = 75  ->  1 parte = 75 ÷ 3 = 25  ->  4 partes = 25 × 4 = R$ 100,00!

Prova real na ida:
  Tinha R$ 100 -> gastou 1/4 (R$ 25), restou R$ 75 -> gastou R$ 15, restou R$ 60
  -> gastou metade (R$ 30), sobrou exatamente R$ 30,00!
```

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 2**
> 1. Quando o problema narra uma sequência de perdas/ganhos e dá apenas o **resultado final**, comece pelo fim e desfaça cada etapa na **ordem inversa** (*última ação sai primeiro*).
> 2. Troque sempre cada conta pela sua oposta ($+ \leftrightarrow -$, $\times \leftrightarrow \div$); se tirou "metade mais 4", volte somando $4$ primeiro e dobrando depois.
> 3. Quando alguém gasta uma fração $\frac{p}{q}$, o valor que ficou na mão representa o **complemento que sobrou** $\left(\frac{q-p}{q}\right)$ — ache $1$ pedaço dividindo pelo numerador da sobra e multiplique pelo denominador.

---

### 🛑 Checkpoints do Eixo 2 (Fixação Imediata)

### Questão 04
**Banca:** Adaptada Padrão Instituto ACCESS | **Foco:** Reversão Direta de Operações
Em um treinamento de lógica na escola de servidores, o instrutor propôs o seguinte desafio numérico: *"Pensei em um número inteiro positivo, multipliquei-o por $4$, subtraí $8$ do produto obtido, dividi a diferença por $5$ e cheguei ao resultado final $12$."*

Aplicando o Princípio da Regressão para desfazer as operações de trás para frente, o número inicial pensado pelo instrutor era igual a:

(A) O número pensado inicialmente era 15.
(B) O número pensado inicialmente era 19.
(C) O número pensado inicialmente era 14.
(D) O número pensado inicialmente era 17.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Rebobinando a partir do resultado $12$:
  1. Dividiu por $5 \longrightarrow$ multiplica por $5$: $12 \times 5 = 60$.
  2. Subtraiu $8 \longrightarrow$ soma $8$: $60 + 8 = 68$.
  3. Multiplicou por $4 \longrightarrow$ divide por $4$: $68 \div 4 = \mathbf{17}$.
  Conferência: $(17 \times 4 - 8) \div 5 = (68 - 8) \div 5 = 60 \div 5 = 12$.
- **(A), (B) e (C) ERRADAS:** Resultam de inverter a ordem das operações ou esquecer de somar $8$ antes de dividir por $4$.
</details>

### Questão 05
**Banca:** Adaptada Padrão Instituto ACCESS | **Foco:** Reversão com Fração Restante
Ao longo de três horas de atendimento no guichê de tributos, Carla atendeu todos os contribuintes de uma fila inicial em três etapas sucessivas: na 1ª hora, atendeu $\frac{1}{3}$ do total da fila; na 2ª hora, atendeu exatamente $6$ contribuintes; e na 3ª hora, atendeu a metade daqueles que ainda restavam, encerrando o turno com apenas $7$ contribuintes aguardando atendimento no salão.

Quantos contribuintes estavam inicialmente na fila antes da abertura do guichê?

(A) Havia inicialmente 30 contribuintes na fila.
(B) Havia inicialmente 24 contribuintes na fila.
(C) Havia inicialmente 42 contribuintes na fila.
(D) Havia inicialmente 27 contribuintes na fila.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Rebobinando do fim ($7$ contribuintes):
  1. Antes da 3ª hora (atendeu metade): $7 \times 2 = 14$ contribuintes.
  2. Antes da 2ª hora (atendeu $6$ fixos): $14 + 6 = 20$ contribuintes.
  3. Antes da 1ª hora (atendeu $\frac{1}{3}$, logo sobrou $\frac{2}{3} = 20$): se $2$ partes valem $20$, $1$ parte vale $10$, e o total ($3$ partes) vale $3 \times 10 = \mathbf{30}$ contribuintes.
  Prova real: $30 - 10 = 20 \to 20 - 6 = 14 \to 14 \div 2 = 7$.
- **(B), (C) e (D) ERRADAS:** Erro clássico de tratar $20$ como $\frac{1}{3}$ ($20 \times 3 = 60$) ou aplicar $\frac{1}{3}$ sobre $14$.
</details>

### Questão 06
**Banca:** Adaptada Padrão Instituto ACCESS | **Foco:** Problema de Distribuição em Etapas (Reversão)
O almoxarifado recebeu uma remessa fechada de caixas de canetas. No primeiro dia, enviou metade do estoque mais $5$ caixas para a Secretaria de Educação. No segundo dia, enviou metade do restante mais $3$ caixas para a Secretaria de Saúde, restando ainda $12$ caixas guardadas no depósito central.

Considerando essas movimentações, quantas caixas compunham a remessa original recebida pelo almoxarifado?

(A) A remessa original tinha 64 caixas.
(B) A remessa original tinha 70 caixas.
(C) A remessa original tinha 58 caixas.
(D) A remessa original tinha 60 caixas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Rebobinando do saldo final ($12$ caixas):
  1. Desfaz o 2º dia (tirou metade e depois $-3$): primeiro devolve $+3 \Rightarrow 12 + 3 = 15$; depois dobra $\Rightarrow 15 \times 2 = 30$ caixas antes do 2º dia.
  2. Desfaz o 1º dia (tirou metade e depois $-5$): primeiro devolve $+5 \Rightarrow 30 + 5 = 35$; depois dobra $\Rightarrow 35 \times 2 = \mathbf{70}$ caixas no início.
  Prova real: $70 \div 2 - 5 = 30 \to 30 \div 2 - 3 = 12$.
- **(A), (C) e (D) ERRADAS:** Ocorrem quando o candidato dobra antes de somar a parte fixa ($12 \times 2 + 3 = 27$).
</details>

---

## EIXO 3: Progressão Aritmética (PA) — Crescimento em Degraus Iguais

### 1. O que é uma PA na vida real (e a conexão com a Semana 05)

Na **Semana 05**, você aprendeu a Função de 1º Grau: $f(x) = ax + b$, em que cada passo $+1$ no eixo $x$ gera sempre o mesmo salto $+a$ no valor final. Uma **Progressão Aritmética (PA)** é exatamente essa mesma ideia aplicada apenas a posições inteiras ($1º, 2º, 3º\dots$ termos): uma sequência em que **cada termo, a partir do segundo, nasce somando um número fixo $r$ ao termo anterior**.

Esse número fixo **$r$** chama-se **razão da PA**. Você descobre $r$ fazendo:

$$r = a_2 - a_1 = a_3 - a_2 = a_{\text{frente}} - a_{\text{trás}}$$

Dependendo do sinal da razão $r$, existem **3 comportamentos distintos** — vamos ver **um por vez** com exemplos claros:

#### Tipo 1 — PA Crescente ($r > 0$)
Quando somamos um valor positivo a cada passo, os termos sobem em degraus constantes.
<div class="edu-component my-6">
  <div class="edu-comp-header"><div class="edu-comp-title"><span>PA CRESCENTE ($r > 0$)</span></div><span class="edu-comp-badge">Sobe de forma constante</span></div>
  <div class="edu-ex-list"><div class="edu-ex-item">
    <div class="edu-ex-sentence"><mark class="hl-indigo">6</mark>, <mark class="hl-indigo">8</mark>, <mark class="hl-indigo">10</mark>, <mark class="hl-indigo">12</mark>, <mark class="hl-indigo">14</mark> &nbsp;|&nbsp; <mark class="hl-emerald">$r = 8 - 6 = +2$</mark></div>
    <div class="edu-ex-note">Como $r = +2 > 0$, a distância percorrida pelo atleta aumenta 2 km a cada novo dia.</div>
  </div></div>
</div>

#### Tipo 2 — PA Decrescente ($r < 0$)
Quando a razão é negativa, cada novo passo subtrai o mesmo valor fixo. *(Atenção: não existe "razão positiva que diminui" — você **sempre** faz termo da frente menos termo de trás!)*
<div class="edu-component my-6">
  <div class="edu-comp-header"><div class="edu-comp-title"><span>PA DECRESCENTE ($r < 0$)</span></div><span class="edu-comp-badge">Cai em degraus iguais</span></div>
  <div class="edu-ex-list"><div class="edu-ex-item">
    <div class="edu-ex-sentence"><mark class="hl-indigo">50</mark>, <mark class="hl-indigo">43</mark>, <mark class="hl-indigo">36</mark>, <mark class="hl-indigo">29</mark>, ... &nbsp;|&nbsp; <mark class="hl-rose">$r = 43 - 50 = -7$</mark></div>
    <div class="edu-ex-note">Erro clássico: dizer $r = 7$. Lembre-se: $r = a_2 - a_1 = 43 - 50 = -7$.</div>
  </div></div>
</div>

#### Tipo 3 — PA Constante ou Estacionária ($r = 0$)
Se a razão vale zero, nada muda de uma posição para a seguinte.
<div class="edu-component my-6">
  <div class="edu-comp-header"><div class="edu-comp-title"><span>PA CONSTANTE ($r = 0$)</span></div><span class="edu-comp-badge">Patamar reto</span></div>
  <div class="edu-ex-list"><div class="edu-ex-item">
    <div class="edu-ex-sentence"><mark class="hl-indigo">15</mark>, <mark class="hl-indigo">15</mark>, <mark class="hl-indigo">15</mark>, <mark class="hl-indigo">15</mark>, ... &nbsp;|&nbsp; <mark class="hl-sky">$r = 15 - 15 = 0$</mark></div>
    <div class="edu-ex-note">Todos os termos são idênticos, mas continua sendo uma PA válida de razão $r = 0$.</div>
  </div></div>
</div>

---

### 2. De onde vem a Fórmula do Termo Geral ($a_n$) — e por que aparece $(n - 1)$?

Nunca mais decore a fórmula sem entender por que há um **"menos 1"** dentro do parêntese! Imagine uma rua com **5 postes** igualmente espaçados:
- Do poste 1 até o poste 2: **1 salto** ($+r$).
- Do poste 1 até o poste 3: **2 saltos** ($+2r$).
- Do poste 1 até o poste 5: **4 saltos** ($+4r$ — e não 5!).

Em geral, para ir do **1º termo ($a_1$)** até o **n-ésimo termo ($a_n$)**, você sempre dá exatamente **$(n - 1)$ saltos de tamanho $r$**:

$$a_n = a_1 + (n - 1)\cdot r$$

E tem uma consequência ainda mais poderosa! E se a prova **não der $a_1$**, mas der o 3º termo ($a_3 = 14$) e o 10º termo ($a_{10} = 56$)? Quantos saltos existem entre o 3º degrau e o 10º degrau? Basta fazer $10 - 3 = \mathbf{7\text{ saltos}}$!

$$a_n = a_k + (n - k)\cdot r$$

Veja como isso desmonta a questão real de **Promissão/SP 2026** sem precisar de sistema nem decoreba:

```text
Dados: a3 = 14  e  a10 = 56.
De a3 até a10 damos (10 - 3) = 7 saltos iguais!

  56 = 14 + 7r  -->  7r = 56 - 14 = 42  -->  r = 42 ÷ 7 = 6!

Quer voltar de a3 até a1? Dê 2 passos para trás (-2r):
  a1 = a3 - 2r = 14 - 2(6) = 14 - 12 = 2!

Quer ir de a10 até a20? Dê mais 10 passos para frente (+10r):
  a20 = a10 + 10r = 56 + 10(6) = 56 + 60 = 116!
```

#### 2.1. O Caminho Inverso: Como Descobrir a Posição ($n$) ou Quantidade de Termos a Partir do Valor ($a_n$)

Até aqui, a prova dava a posição $n$ e pedia o valor $a_n$. Mas é muito comum o Instituto ACCESS fazer a **pergunta invertida**: entregar o primeiro termo $a_1$, a razão $r$ e um valor final $a_n$, e perguntar **"qual posição esse número ocupa?"** ou **"quantos termos existem nessa sequência?"**.

Para nunca errar isso, olhe o que acontece quando isolamos o **$n$** na fórmula $a_n = a_1 + (n - 1)\cdot r$:

1. Tire o ponto de partida $a_1$ do valor final ($a_n - a_1$) para descobrir a **distância total percorrida**.
2. Divida essa distância pelo tamanho de cada degrau ($r$) para saber **quantos saltos** foram dados: $\frac{a_n - a_1}{r} = n - 1$.
3. Some **$+1$** para incluir o poste inicial $a_1$ na contagem!

$$n = \frac{a_n - a_1}{r} + 1 \qquad \text{(ou seja: } \text{posição} = \text{número de saltos} + 1\text{)}$$

##### Exemplo 1 — Caso Clássico na Prática (PA Crescente)
> *"Em uma PA, o primeiro termo é $12$ e a razão é $3$. Qual posição ocupa o número $48$ nessa sequência?"*

```text
Dados: a1 = 12,  r = +3,  an = 48.  Queremos descobrir n!

MÉTODO 1 — Montando a equação passo a passo (sem decorar nada):
  an = a1 + (n - 1)·r
  48 = 12 + (n - 1)·3
  48 - 12 = (n - 1)·3        (distância total percorrida = 36)
  36 = (n - 1)·3
  n - 1 = 36 ÷ 3 = 12        (foram dados 12 saltos de tamanho 3!)
  n = 12 + 1 = 13            (12 saltos + o poste inicial a1 = 13ª posição!)

MÉTODO 2 — Fórmula direta do Caminho Inverso:
  n = (48 - 12) / 3 + 1 = 36 / 3 + 1 = 12 + 1 = 13ª posição!

PROVA REAL:
  a13 = 12 + (13 - 1)·3 = 12 + 12·3 = 12 + 36 = 48  ✓
```

##### Exemplo 2 — Cuidado na PA Decrescente ($r < 0$) + Teste de Pertencimento
E se a PA estiver **descendo**? Por exemplo: $a_1 = 100$, $r = -4$, qual posição ocupa o número $32$? Basta manter os sinais na mesma fórmula:

$$n = \frac{a_n - a_1}{r} + 1 = \frac{32 - 100}{-4} + 1 = \frac{-68}{-4} + 1 = 17 + 1 = \mathbf{18\text{ª posição}}$$

*(Prova Real: $a_{18} = 100 + 17 \cdot (-4) = 100 - 68 = 32$ ✓ — menos dividido por menos dá sempre positivo, porque posição $n$ é número natural $\ge 1$!)*

> [!NOTE]
> **Teste de Pertencimento (Como saber se um número faz parte da PA?):**
> Um número $X$ só pertence à PA se a divisão **$\dfrac{X - a_1}{r}$** der um **número inteiro não negativo** ($0, 1, 2, 3\dots$).
> - *Exemplo:* O número **$50$** pertence à PA $12, 15, 18, \dots$ ($a_1 = 12, r = 3$)?
> - Calculando os saltos: $\dfrac{50 - 12}{3} = \dfrac{38}{3} = 12{,}666\dots$ Como **não deu divisão exata**, não existe posição inteira para $50$ — logo, **$50$ não pertence a essa PA** (os termos pulam de $48$ para $51$)!

| Comparação Rápida | O que fazer | Armadilha Clássica da Banca |
| :--- | :--- | :--- |
| **Certo** | Descontar $a_1$, dividir por $r$ e **somar $+1$**: $\frac{48 - 12}{3} + 1 = \mathbf{13}$ | — |
| **Erro 1 (Esquecer o $+1$)** | Responder apenas os $12$ saltos ($\frac{48 - 12}{3} = 12$) | A banca quase sempre coloca $12$ na alternativa (A) ou (B)! |
| **Erro 2 (Dividir direto por $r$)** | Fazer $48 \div 3 = 16$ sem descontar $a_1 = 12$ | Só funciona se $a_1 = r$; se $a_1 \neq r$, gera erro fatal |
| **Erro 3 (Sinal na PA decrescente)** | Usar $r = +4$ em vez de $r = -4$ quando a sequência cai | Resulta em salto negativo impossível |

---

### 3. Propriedade do Termo Médio e a Notação Esperta de 3 Termos

Olhe três termos seguidos de qualquer PA — por exemplo: $10,\; 16,\; 22$ ($r = 6$). Repare que o termo do meio ($16$) é exatamente a **média aritmética** dos seus dois vizinhos:

$$a_2 = \frac{a_1 + a_3}{2} = \frac{10 + 22}{2} = 16$$

**Por quê?** Porque o da esquerda vale $(x - r)$ e o da direita vale $(x + r)$. Quando você soma os dois, $-r$ cancela $+r$ e sobram $2x$, que dividido por $2$ devolve $x$!

> [!NOTE]
> **Quando a prova diz "três números em PA somam tanto e multiplicam tanto":**
> Em vez de escrever $x,\; x + r,\; x + 2r$, escreva os três números de modo simétrico: **$(x - r,\;\; x,\;\; x + r)$**. Na soma, o $-r$ e o $+r$ se anulam na hora e você descobre o termo do meio **$x$** em uma única linha!

---

### 4. De onde vem a Fórmula da Soma de Gauss ($S_n$) — e o que ela faz na prática

**O que a fórmula faz (e a diferença para o $a_n$):**
Até aqui, a fórmula do termo geral ($a_n$) servia para descobrir **um único degrau isolado** — por exemplo: *"Quantos processos o servidor arquivou **no 30º dia**?"* ($a_{30}$).
Já a **Fórmula da Soma de Gauss ($S_n$)** serve para calcular o **acumulado total** desde o 1º termo até o $n$-ésimo termo de uma vez só, sem ter que somar dezenas de números na mão — por exemplo: *"Quantos processos ele arquivou **no total, somando do 1º ao 30º dia**?"* ($S_{30} = a_1 + a_2 + a_3 + \dots + a_{30}$).

**De onde vem a fórmula? (O truque da fila dobrada — vale para $n$ par ou ímpar!)**
Reza a história que, aos 9 anos, Carl Friedrich Gauss precisou somar todos os números de $1$ até $100$. Em vez de somar um por um, ele explorou a simetria da PA. Mas como essa lógica funciona mesmo quando a quantidade de termos é **ímpar** (quando sobra um termo solitário no meio)?

Use a **técnica da fila dobrada**. Imagine que queremos somar a PA $4, 7, 10, 13, 16$ ($5$ termos, razão $r = +3$). Escreva a soma na ordem normal, escreva a mesma soma **invertida** logo abaixo e some coluna por coluna:

```text
Soma normal (S)       :   4  +  7  + 10  + 13  + 16
Soma invertida (S)    :  16  + 13  + 10  +  7  +  4
---------------------------------------------------- +
Soma das 2 filas (2S) :  20  + 20  + 20  + 20  + 20   --> 5 colunas IGUAIS a 20!
```

1. **Por que TODAS as colunas dão o mesmo valor ($a_1 + a_n = 20$)?**
   Porque na fila de cima cada passo soma a razão ($+3$), enquanto na fila de baixo cada passo subtrai a razão ($-3$). Um passo para frente compensa exatamente um passo para trás ($+3 - 3 = 0$), então **toda coluna** mantém exatamente a mesma soma das pontas: $(a_1 + a_n)$.
2. **Por que multiplicamos por $n$?**
   Como todas as $n$ colunas têm o mesmo valor $(a_1 + a_n)$, somar tudo vira uma multiplicação simples: nas **duas filas juntas**, temos $2S = 20 \cdot 5 = 100$.
3. **Por que dividimos por $2$ no final?**
   Porque duplicamos a PA para formar esse "retângulo perfeito" de colunas iguais! Dividindo por $2$, ficamos apenas com a soma de **uma** fila: $S = \frac{100}{2} = 50$. *(Confira na mão: $4 + 7 + 10 + 13 + 16 = 50$!)*

> [!NOTE]
> Quando $n$ é **par** (como de $1$ a $100$, ou na PA de $6$ termos do diagrama abaixo), você também pode enxergar diretamente como $\frac{n}{2}$ pares simétricos ligados por arcos — dá exatamente a mesma fórmula!

Daí nasce, com 100% de lógica, a **Fórmula da Soma dos $n$ primeiros termos de uma PA**:

$$S_n = \frac{(a_1 + a_n) \cdot n}{2}$$

Traduzindo cada peça para o português claro:
- **$S_n$**: soma acumulada do $1º$ termo até o $n$-ésimo termo.
- **$(a_1 + a_n)$**: soma das duas pontas (primeiro termo $+$ último termo que entra na soma) — é o valor fixo de **cada coluna**.
- **$n$**: **quantidade de termos** somados — é quantas colunas existem.
- **$\div 2$**: desfaz a duplicação da fila (ou forma os $\frac{n}{2}$ pares).

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL: DEGRAUS DA PA E ARCOS DA SOMA DE GAUSS</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 305" class="w-full h-auto" role="img" aria-label="Diagrama ilustrando uma PA de 6 termos 4, 7, 10, 13, 16, 19 com arcos de Gauss conectando pares simétricos somando sempre 23">
    <rect x="0" y="0" width="760" height="305" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">PA: 4, 7, 10, 13, 16, 19 (n = 6 termos, r = +3) → Pareamento de Gauss</text>

    <!-- 3 Arcos de Gauss bem espaçados -->
    <path d="M 80 162 C 80 42, 680 42, 680 162" fill="none" stroke="#4f46e5" stroke-width="2.2" />
    <rect x="322" y="42" width="116" height="22" rx="6" fill="#eef2ff" stroke="#6366f1" />
    <text x="380" y="57" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">4 + 19 = 23</text>

    <path d="M 200 162 C 200 82, 560 82, 560 162" fill="none" stroke="#059669" stroke-width="2.2" />
    <rect x="322" y="80" width="116" height="22" rx="6" fill="#ecfdf5" stroke="#10b981" />
    <text x="380" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">7 + 16 = 23</text>

    <path d="M 320 162 C 320 120, 440 120, 440 162" fill="none" stroke="#d97706" stroke-width="2.2" />
    <rect x="322" y="118" width="116" height="22" rx="6" fill="#fffbeb" stroke="#f59e0b" />
    <text x="380" y="133" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">10 + 13 = 23</text>

    <!-- Caixas dos 6 termos (centros: 80, 200, 320, 440, 560, 680; largura 80; vãos de 40px) -->
    <rect x="40" y="166" width="80" height="44" rx="8" fill="#ffffff" stroke="#4f46e5" stroke-width="2" />
    <text x="80" y="184" text-anchor="middle" font-size="11" fill="#64748b">a₁</text>
    <text x="80" y="202" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">4</text>

    <rect x="160" y="166" width="80" height="44" rx="8" fill="#ffffff" stroke="#059669" stroke-width="2" />
    <text x="200" y="184" text-anchor="middle" font-size="11" fill="#64748b">a₂</text>
    <text x="200" y="202" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">7</text>

    <rect x="280" y="166" width="80" height="44" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="2" />
    <text x="320" y="184" text-anchor="middle" font-size="11" fill="#64748b">a₃</text>
    <text x="320" y="202" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">10</text>

    <rect x="400" y="166" width="80" height="44" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="2" />
    <text x="440" y="184" text-anchor="middle" font-size="11" fill="#64748b">a₄</text>
    <text x="440" y="202" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">13</text>

    <rect x="520" y="166" width="80" height="44" rx="8" fill="#ffffff" stroke="#059669" stroke-width="2" />
    <text x="560" y="184" text-anchor="middle" font-size="11" fill="#64748b">a₅</text>
    <text x="560" y="202" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">16</text>

    <rect x="640" y="166" width="80" height="44" rx="8" fill="#ffffff" stroke="#4f46e5" stroke-width="2" />
    <text x="680" y="184" text-anchor="middle" font-size="11" fill="#64748b">a₆</text>
    <text x="680" y="202" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">19</text>

    <!-- Salto limpo +3 em todos os 5 vãos -->
    <text x="140" y="192" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">+3</text>
    <text x="260" y="192" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">+3</text>
    <text x="380" y="192" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">+3</text>
    <text x="500" y="192" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">+3</text>
    <text x="620" y="192" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">+3</text>

    <!-- Resultado inferior em 2 linhas curtas -->
    <rect x="40" y="228" width="680" height="58" rx="8" fill="#ecfdf5" stroke="#6ee7b7" />
    <text x="380" y="250" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">3 pares iguais somando 23 cada → S₆ = (4 + 19) × 6 / 2 = 23 × 3 = 69</text>
    <text x="380" y="271" text-anchor="middle" font-size="11.5" fill="#047857">Funciona para n par ou ímpar: a média (a₁ + aₙ)/2 vezes n dá sempre o total exato!</text>
  </svg>
</div>

**Como usar na prova? Os 2 cenários clássicos**

- **Cenário 1 — A prova já dá $a_1$, $a_n$ e $n$ (aplicação direta):**
  *Exemplo clássico de Gauss:* quanto vale a soma de todos os números inteiros de $1$ até $100$?
  - Dados: $a_1 = 1$, $a_{100} = 100$ e $n = 100$ termos.
  - Aplicando Gauss:
    $$S_{100} = \frac{(1 + 100) \cdot 100}{2} = \frac{101 \cdot 100}{2} = 101 \cdot 50 = 5.050$$

- **Cenário 2 (Favorito do Instituto ACCESS!) — A prova dá $a_1$, $r$ e $n$, mas NÃO dá o último termo $a_n$:**
  *Exemplo prático:* *"Um servidor arquivou $10$ processos no $1º$ dia e, a cada dia seguinte, arquivou $5$ processos a mais que no dia anterior. Quantos processos ele arquivou **ao todo nos $7$ primeiros dias**?"*
  Repare que você tem $a_1 = 10$, $r = +5$ e $n = 7$, mas **falta o $a_7$** para fechar os parênteses de Gauss! Resolva sempre em **2 passos**:
  1. **Passo 1 — Ache o último termo ($a_7$) com o Termo Geral:**
     $$a_7 = a_1 + (7 - 1) \cdot r = 10 + 6 \cdot 5 = 10 + 30 = 40$$
  2. **Passo 2 — Agora que conhece as duas pontas ($a_1 = 10$ e $a_7 = 40$), aplique Gauss:**
     $$S_7 = \frac{(10 + 40) \cdot 7}{2} = \frac{50 \cdot 7}{2} = 25 \cdot 7 = 175 \text{ processos}$$
  *(Prova real na mão: $10 + 15 + 20 + 25 + 30 + 35 + 40 = 175$. Exato!)*

**Quadro Comparativo ($a_n$ vs. $S_n$) e Armadilhas de Prova**

| O que você quer | O que calcula na prática | Palavras-gatilho no enunciado | Fórmula |
| :--- | :--- | :--- | :--- |
| **Termo Geral ($a_n$)** | Valor de **um único degrau** | *"no 15º dia"*, *"na 20ª semana"*, *"qual posição ocupa"* | $a_n = a_1 + (n - 1)\cdot r$ |
| **Soma de Gauss ($S_n$)** | **Total acumulado** do $1º$ ao $nº$ degrau | *"ao todo nos 15 dias"*, *"soma dos $n$ primeiros"*, *"total produzido no período"* | $S_n = \frac{(a_1 + a_n)\cdot n}{2}$ |

**Armadilhas que mais derrubam candidatos:**
1. **Colocar $a_n$ no lugar de $n$:** $n$ é a **quantidade de termos** ($7$ dias), e $a_n$ é o **valor do último termo** ($40$ processos). Nunca coloque $40$ fora dos parênteses multiplicando!
2. **Esquecer o $\div 2$ no final:** fazer apenas $(a_1 + a_n) \cdot n$ entrega o dobro da resposta correta (as duas filas da demonstração juntas).

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 3**
> 1. Uma PA avança em degraus iguais somando sempre a mesma razão $r = a_{\text{frente}} - a_{\text{trás}}$ ($r > 0$ sobe, $r < 0$ desce, $r = 0$ fica parada).
> 2. Para ir do termo $a_k$ ao termo $a_n$, você dá $(n - k)$ saltos: $a_n = a_k + (n - k)\cdot r$. No caminho inverso, para achar a **posição $n$** de um valor $a_n$, conte os saltos e some o poste inicial: $n = \frac{a_n - a_1}{r} + 1$.
> 3. A soma dos $n$ primeiros termos agrupa pontas que têm o mesmo resultado: $S_n = \frac{(a_1 + a_n)\cdot n}{2}$ (o valor do par vezes a quantidade de pares).

---

### 🛑 Checkpoints do Eixo 3 (Fixação Imediata)

### Questão 07
**Banca:** Adaptada Padrão Instituto ACCESS | **Foco:** Termo Geral da PA sem Conhecer $a_1$
Um centro municipal de digitalização acompanha a produtividade diária da equipe segundo uma Progressão Aritmética crescente. Sabe-se que no **4º dia** do mês foram digitalizados $115$ documentos e, no **9º dia**, o total diário atingiu $165$ documentos.

Mantido exatamente esse ritmo diário de crescimento em PA, quantos documentos serão digitalizados no **15º dia**?

(A) Serão digitalizados 215 documentos no 15º dia.
(B) Serão digitalizados 235 documentos no 15º dia.
(C) Serão digitalizados 225 documentos no 15º dia.
(D) Serão digitalizados 220 documentos no 15º dia.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Entre o 4º dia ($a_4 = 115$) e o 9º dia ($a_9 = 165$) existem $9 - 4 = 5$ saltos iguais ($5r$):
  $$5r = 165 - 115 = 50 \implies r = 10\text{ documentos por dia}$$
  Do 9º dia até o 15º dia faltam $15 - 9 = 6$ saltos de $10$:
  $$a_{15} = a_9 + 6r = 165 + 6 \cdot 10 = 165 + 60 = \mathbf{225}$$
- **(A), (B) e (D) ERRADAS:** Decorrem de errar o número de intervalos entre os dias (ex.: somar $5r$ ou $7r$ ao $a_9$).
</details>

### Questão 08
**Banca:** Adaptada Padrão Instituto ACCESS | **Foco:** Soma dos Termos da PA (Soma de Gauss)
Para treinar digitação de processos, Henrique estabeleceu um plano progressivo em PA durante **12 dias consecutivos**: no 1º dia digitou $18$ páginas e, a cada novo dia, aumentou exatamente $4$ páginas em relação ao dia imediatamente anterior.

Ao encerrar o **12º dia**, qual terá sido a quantidade TOTAL acumulada de páginas digitadas por Henrique?

(A) O total acumulado será de 460 páginas.
(B) O total acumulado será de 492 páginas.
(C) O total acumulado será de 444 páginas.
(D) O total acumulado será de 480 páginas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Primeiro achamos o último termo ($a_{12}$) dando $11$ saltos de $4$:
  $$a_{12} = 18 + (12 - 1)\cdot 4 = 18 + 44 = 62\text{ páginas}$$
  Agora aplicamos a Soma de Gauss para $n = 12$ dias ($6$ pares):
  $$S_{12} = \frac{(18 + 62)\cdot 12}{2} = 80 \cdot 6 = \mathbf{480\text{ páginas}}$$
- **(A), (B) e (C) ERRADAS:** Erros comuns incluem usar $a_{12} = 18 + 12\cdot 4 = 66$ (que daria $504$) ou esquecer de dividir por $2$.
</details>

### Questão 09
**Banca:** Adaptada Padrão Instituto ACCESS | **Foco:** Propriedade do Termo Médio na PA
Os números representados pelas expressões $(x - 2)$, $(2x + 1)$ e $(4x - 2)$ formam, exatamente nessa ordem, três termos consecutivos de uma Progressão Aritmética crescente.

Com base nas propriedades da PA, assinale a alternativa que apresenta CORRETAMENTE o valor da razão $r$ dessa progressão.

(A) A razão dessa progressão é igual a 9.
(B) A razão dessa progressão é igual a 6.
(C) A razão dessa progressão é igual a 7.
(D) A razão dessa progressão é igual a 5.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Pela propriedade do termo médio, o termo central é a média dos vizinhos (logo, o dobro do meio equivale à soma dos extremos):
  $$2 \cdot (2x + 1) = (x - 2) + (4x - 2)$$
  $$4x + 2 = 5x - 4 \implies x = 6$$
  Substituindo $x = 6$ nos três termos: $a_1 = 6 - 2 = \mathbf{4}$; $a_2 = 2(6) + 1 = \mathbf{13}$; $a_3 = 4(6) - 2 = \mathbf{22}$. Logo, a razão é $r = 13 - 4 = \mathbf{9}$.
- **(B), (C) e (D) ERRADAS:** Correspondem a responder apenas o valor de $x$ ($6$) sem calcular a razão, ou a erros de sinal na resolução de $4x + 2 = 5x - 4$.
</details>

---

## EIXO 4: Progressão Geométrica (PG) — O Poder da Multiplicação Constante

### 1. Somar sempre o mesmo número (PA) vs. Multiplicar sempre pelo mesmo fator (PG)

Se na PA você sobe uma escada com degraus sempre da mesma altura ($+10, +10, +10$), na **Progressão Geométrica (PG)** você **multiplica** o valor atual por um fator fixo **$q$** para gerar o próximo:

$$a_2 = a_1 \cdot q, \qquad a_3 = a_2 \cdot q, \qquad \dots$$

E como descobrir a razão **$q$** quando a questão só mostra a lista de números? Fazendo a operação inversa da multiplicação — ou seja, **dividindo o termo da frente pelo de trás**:

$$q = \frac{a_2}{a_1} = \frac{a_3}{a_2}$$

> [!IMPORTANT]
> **Onde a PG aparece disfarçada em provas municipais (Fator Percentual!):**
> Quando uma prova diz *"um vídeo teve 2.000 visualizações no 1º mês e aumentou **50% ao mês** em relação ao mês anterior"* (questão real de **Apiaí/SP 2025**!), isso é uma **PG pura**!
> Lembra da **Semana 03**? Aumentar $+50\%$ significa multiplicar por **$1{,}50$** (ou $\frac{3}{2}$)! Portanto: $a_1 = 2.000$, $q = 1{,}5$, $a_2 = 3.000$, $a_3 = 4.500$.

Dependendo da razão $q$ (assumindo $a_1 > 0$ nos três primeiros casos), veja os **4 comportamentos da PG, um por vez**:

#### Tipo 1 — PG Crescente ($q > 1$, com $a_1 > 0$)
Multiplicar por algo maior que $1$ (como $\times 2$ ou $\times 1{,}5$) faz o número disparar rapidamente.
<div class="edu-component my-6">
  <div class="edu-comp-header"><div class="edu-comp-title"><span>PG CRESCENTE ($q > 1$)</span></div><span class="edu-comp-badge">Explosão Multiplicativa</span></div>
  <div class="edu-ex-list"><div class="edu-ex-item">
    <div class="edu-ex-sentence"><mark class="hl-indigo">10</mark>, <mark class="hl-indigo">20</mark>, <mark class="hl-indigo">40</mark>, <mark class="hl-indigo">80</mark>, <mark class="hl-indigo">160</mark> &nbsp;|&nbsp; <mark class="hl-emerald">$q = 20 \div 10 = 2$</mark></div>
    <div class="edu-ex-note">Questão de Rodeiro/MG (ACCESS 2025): dobrar diariamente faz apenas 5 dias acumularem $10+20+40+80+160 = 310$.</div>
  </div></div>
</div>

#### Tipo 2 — PG Decrescente ($0 < q < 1$, com $a_1 > 0$)
Multiplicar por uma fração própria (como $\frac{1}{2}$ ou $0{,}8$) encolhe o valor a cada passo sem nunca chegar a zero.
<div class="edu-component my-6">
  <div class="edu-comp-header"><div class="edu-comp-title"><span>PG DECRESCENTE ($0 < q < 1$)</span></div><span class="edu-comp-badge">Redução Proporcional</span></div>
  <div class="edu-ex-list"><div class="edu-ex-item">
    <div class="edu-ex-sentence"><mark class="hl-indigo">80</mark>, <mark class="hl-indigo">40</mark>, <mark class="hl-indigo">20</mark>, <mark class="hl-indigo">10</mark>, <mark class="hl-indigo">5</mark> &nbsp;|&nbsp; <mark class="hl-amber">$q = 40 \div 80 = \frac{1}{2} = 0{,}5$</mark></div>
    <div class="edu-ex-note">Descontos sucessivos de $20\%$ ao mês também formam uma PG decrescente de razão $q = 0{,}80$.</div>
  </div></div>
</div>

#### Tipo 3 — PG Constante ($q = 1$)
Multiplicar sempre por $1$ mantém o termo intacto ($7, 7, 7, 7, \dots$).

#### Tipo 4 — PG Alternada / Oscilante ($q < 0$)
Quando a razão $q$ é **negativa**, o sinal **troca a cada termo** (positivo $\to$ negativo $\to$ positivo $\to$ negativo)!
<div class="edu-component my-6">
  <div class="edu-comp-header"><div class="edu-comp-title"><span>PG ALTERNADA ($q < 0$)</span></div><span class="edu-comp-badge">Troca de Sinal</span></div>
  <div class="edu-ex-list"><div class="edu-ex-item">
    <div class="edu-ex-sentence"><mark class="hl-indigo">3</mark>, <mark class="hl-rose">−6</mark>, <mark class="hl-indigo">12</mark>, <mark class="hl-rose">−24</mark>, <mark class="hl-indigo">48</mark> &nbsp;|&nbsp; <mark class="hl-rose">$q = -6 \div 3 = -2$</mark></div>
    <div class="edu-ex-note">Ímpares ($a_1, a_3, a_5$) têm o mesmo sinal do começo; pares ($a_2, a_4$) ficam com sinal oposto.</div>
  </div></div>
</div>

---

### 2. Termo Geral da PG ($a_n$) e Termo Médio Geométrico

A mesma lógica dos "intervalos entre postes" da PA vale na PG — só que em vez de **somar $r$** um total de $(n - 1)$ vezes, você **multiplica por $q$** um total de $(n - 1)$ vezes (o que vira potência $q^{n-1}$!):

$$a_n = a_1 \cdot q^{n-1} \qquad \text{ou, partindo de qualquer termo } a_k:\quad a_n = a_k \cdot q^{n-k}$$

E o **termo médio** de três termos seguidos $(a,\; b,\; c)$ em PG? Como $\frac{b}{a} = \frac{c}{b}$, multiplicando em cruz descobrimos:

$$b^2 = a \cdot c \quad \text{(o do meio ao quadrado é o produto dos vizinhos)}$$

*Exemplo rápido:* Em $4,\; b,\; 36$ (PG positiva), temos $b^2 = 4 \times 36 = 144 \implies b = \sqrt{144} = 12$. De fato: $4 \xrightarrow{\times 3} 12 \xrightarrow{\times 3} 36$!

---

### 3. De onde vem a Soma Finita ($S_n$) e a Soma Infinita ($S_\infty$) da PG

Como somar $10 + 20 + 40 + 80 + 160$ sem fazer tudo na mão quando há $8$ ou $10$ termos? Olhe o truque genial de multiplicar a soma por $q$ e subtrair:

```text
Queremos  S_n = a1 + a1·q + a1·q² + ... + a1·q^(n-1)
Multiplica tudo por q:
        q·S_n =      a1·q + a1·q² + ... + a1·q^(n-1) + a1·q^n

Subtraindo a 1ª da 2ª, TODO O MIOLO CANCELA:
  q·S_n - S_n = a1·q^n - a1
  S_n · (q - 1) = a1 · (q^n - 1)   -->   S_n = a1 · (q^n - 1) / (q - 1)
```

$$S_n = a_1 \cdot \frac{q^n - 1}{q - 1} \quad (q \neq 1)$$

E quando a PG é **infinita e encolhe** (com $-1 < q < 1$, como $1 + \frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \dots$)? Pense em uma barra de chocolate inteira: você come metade ($\frac{1}{2}$), depois metade do que falta ($\frac{1}{4}$), depois metade ($\frac{1}{8}$)... Somando infinitos pedaços, você se aproxima exatamente de **$1$ barra** (ou na fórmula, $q^n \to 0$ quando $n \to \infty$):

$$S_\infty = \frac{a_1}{1 - q} \quad (\text{válida apenas para } -1 < q < 1)$$

---

### 4. Comparativo Definitivo: PA $\times$ PG

| Critério | Progressão Aritmética (**PA**) | Progressão Geométrica (**PG**) |
| :--- | :--- | :--- |
| **Operação entre vizinhos** | **Soma / Subtração** constante ($+r$) | **Multiplicação / Divisão** constante ($\times q$) |
| **Como achar a razão** | $r = a_2 - a_1$ | $q = \dfrac{a_2}{a_1}$ |
| **Função irmã (Semana 05)** | Função de 1º Grau (reta) | Crescimento / decaimento exponencial (curva) |
| **Termo geral** | $a_n = a_1 + (n - 1)\cdot r$ | $a_n = a_1 \cdot q^{n - 1}$ |
| **Entre quaisquer dois termos** | $a_n = a_k + (n - k)\cdot r$ | $a_n = a_k \cdot q^{n - k}$ |
| **Termo central (3 vizinhos)** | $b = \dfrac{a + c}{2}$ (média aritmética) | $b^2 = a \cdot c$ (média geométrica) |
| **Soma dos $n$ termos** | $S_n = \dfrac{(a_1 + a_n)\cdot n}{2}$ | $S_n = a_1 \cdot \dfrac{q^n - 1}{q - 1}$ ($q \neq 1$) |

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL: PA LINEAR (+10/MÊS) VS. PG MULTIPLICATIVA (×2/MÊS)</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 295" class="w-full h-auto" role="img" aria-label="Gráfico comparando o crescimento em linha reta de uma PA começando em 10 com razão +10 versus uma PG começando em 10 com razão 2 ao longo de 5 passos">
    <rect x="0" y="0" width="760" height="295" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="27" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Mesmo ponto de partida (a₁ = 10): PA (+10 por passo) vs. PG (×2 por passo)</text>

    <!-- Grades horizontais (y=225 é base 0; y=65 é 160 -> 1px por unidade!) -->
    <line x1="75" y1="225" x2="635" y2="225" stroke="#64748b" stroke-width="2" />
    <line x1="75" y1="55" x2="75" y2="225" stroke="#64748b" stroke-width="2" />
    <line x1="75" y1="185" x2="635" y2="185" stroke="#e2e8f0" stroke-dasharray="4 4" />
    <line x1="75" y1="145" x2="635" y2="145" stroke="#e2e8f0" stroke-dasharray="4 4" />
    <line x1="75" y1="105" x2="635" y2="105" stroke="#e2e8f0" stroke-dasharray="4 4" />
    <line x1="75" y1="65" x2="635" y2="65" stroke="#e2e8f0" stroke-dasharray="4 4" />

    <!-- Eixo Y -->
    <text x="64" y="229" text-anchor="end" font-size="11" fill="#64748b">0</text>
    <text x="64" y="189" text-anchor="end" font-size="11" fill="#64748b">40</text>
    <text x="64" y="149" text-anchor="end" font-size="11" fill="#64748b">80</text>
    <text x="64" y="109" text-anchor="end" font-size="11" fill="#64748b">120</text>
    <text x="64" y="69" text-anchor="end" font-size="11" fill="#64748b">160</text>

    <!-- Eixo X (110, 235, 360, 485, 610) -->
    <text x="110" y="246" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Passo 1</text>
    <text x="235" y="246" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Passo 2</text>
    <text x="360" y="246" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Passo 3</text>
    <text x="485" y="246" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Passo 4</text>
    <text x="610" y="246" text-anchor="middle" font-size="11.5" font-weight="600" fill="#475569">Passo 5</text>

    <!-- Legenda limpa no canto superior esquerdo -->
    <rect x="92" y="54" width="295" height="58" rx="8" fill="#ffffff" stroke="#cbd5e1" />
    <line x1="106" y1="73" x2="132" y2="73" stroke="#e11d48" stroke-width="3" />
    <circle cx="119" cy="73" r="4" fill="#e11d48" />
    <text x="142" y="77" font-size="11.5" font-weight="700" fill="#9f1239">PG (×2): dispara em curva exponencial</text>
    <line x1="106" y1="96" x2="132" y2="96" stroke="#059669" stroke-width="3" />
    <circle cx="119" cy="96" r="4" fill="#059669" />
    <text x="142" y="100" font-size="11.5" font-weight="700" fill="#065f46">PA (+10): sobe devagar em linha reta</text>

    <!-- Linha PA: (110,215) (235,205) (360,195) (485,185) (610,175) -->
    <polyline points="110,215 235,205 360,195 485,185 610,175" fill="none" stroke="#059669" stroke-width="3" />
    <circle cx="110" cy="215" r="5" fill="#059669" />
    <circle cx="235" cy="205" r="5" fill="#059669" />
    <circle cx="360" cy="195" r="5" fill="#059669" />
    <circle cx="485" cy="185" r="5" fill="#059669" />
    <circle cx="610" cy="175" r="5" fill="#059669" />
    <!-- Valores PA sempre ABAIXO da reta verde -->
    <text x="235" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">20</text>
    <text x="360" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">30</text>
    <text x="485" y="203" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">40</text>
    <text x="626" y="179" font-size="12" font-weight="700" fill="#065f46">PA = 50</text>

    <!-- Linha PG: (110,215) (235,205) (360,185) (485,145) (610,65) -->
    <polyline points="110,215 235,205 360,185 485,145 610,65" fill="none" stroke="#e11d48" stroke-width="3" />
    <circle cx="110" cy="215" r="5" fill="#e11d48" />
    <circle cx="235" cy="205" r="5" fill="#e11d48" />
    <circle cx="360" cy="185" r="5" fill="#e11d48" />
    <circle cx="485" cy="145" r="5" fill="#e11d48" />
    <circle cx="610" cy="65" r="5" fill="#e11d48" />
    <!-- Valores PG sempre ACIMA da curva vermelha -->
    <text x="110" y="202" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">10 (igual)</text>
    <text x="235" y="191" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">20 (igual)</text>
    <text x="360" y="171" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">40</text>
    <text x="485" y="131" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">80</text>
    <text x="626" y="69" font-size="12.5" font-weight="700" fill="#be123c">PG = 160</text>

    <text x="380" y="274" text-anchor="middle" font-size="11.5" fill="#475569">No Passo 5, a PG já superou o triplo do valor da PA (160 contra 50) partindo do mesmo a₁ = 10.</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 4**
> 1. Na PG cada novo termo nasce **multiplicando** o anterior pela razão $q = \frac{a_2}{a_1}$; todo aumento percentual fixo ($+p\%$) corresponde a multiplicar em PG de razão $q = 1 + \frac{p}{100}$.
> 2. De $a_1$ até $a_n$ você multiplica por $q$ exatamente $(n - 1)$ vezes ($a_n = a_1 \cdot q^{n-1}$), e entre $3$ termos seguidos vale $b^2 = a \cdot c$.
> 3. A soma finita cancela o meio por diferença em cascata ($S_n = a_1 \cdot \frac{q^n - 1}{q - 1}$), e se $|q| < 1$ a soma infinita converge para $S_\infty = \frac{a_1}{1 - q}$.

---

### 🛑 Checkpoints do Eixo 4 (Fixação Imediata)

### Questão 10
**Banca:** Adaptada Padrão Instituto ACCESS | **Foco:** Termo Geral da PG e Crescimento Percentual
Em uma campanha de recadastramento municipal, o portal registrou $400$ acessos na 1ª semana e obteve crescimento constante em Progressão Geométrica, dobrando a quantidade de acessos a cada semana seguinte ($q = 2$).

Mantida exatamente essa progressão, quantos acessos serão registrados especificamente na **6ª semana**?

(A) Serão registrados 6.400 acessos.
(B) Serão registrados 12.800 acessos.
(C) Serão registrados 25.600 acessos.
(D) Serão registrados 9.600 acessos.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Aplicando $a_n = a_1 \cdot q^{n - 1}$ para $n = 6$, $a_1 = 400$ e $q = 2$:
  $$a_6 = 400 \cdot 2^{6 - 1} = 400 \cdot 2^5 = 400 \cdot 32 = \mathbf{12.800\text{ acessos}}$$
- **(A) ERRADA:** Corresponde ao $a_5$ ($400 \cdot 2^4 = 6.400$), erro clássico de usar $n-2$ ou parar um passo antes.
- **(C) ERRADA:** Corresponde ao $a_7$ ($400 \cdot 2^6 = 25.600$), usando expoente $n$ em vez de $n - 1$.
- **(D) ERRADA:** Tentativa incorreta de calcular como PA ou multiplicação linear ($400 \cdot 24$).
</details>

### Questão 11
**Banca:** Adaptada Padrão Instituto ACCESS | **Foco:** Soma Finita de PG
Uma rede de mensagens de alerta da Defesa Civil envia uma notificação para $3$ coordenadores na 1ª rodada; na 2ª rodada cada um encaminha para mais $3$ novas pessoas ($9$ novos contatos), e assim sucessivamente, triplicando os novos alcançados a cada rodada em PG ($a_1 = 3,\; q = 3$).

Considerando apenas as **4 primeiras rodadas**, qual é o número TOTAL acumulado de notificações enviadas?

(A) O total acumulado será de 81 notificações.
(B) O total acumulado será de 108 notificações.
(C) O total acumulado será de 120 notificações.
(D) O total acumulado será de 123 notificações.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Usando a soma finita $S_n = a_1 \cdot \frac{q^n - 1}{q - 1}$ para $n = 4$, $a_1 = 3$ e $q = 3$:
  $$S_4 = 3 \cdot \frac{3^4 - 1}{3 - 1} = 3 \cdot \frac{81 - 1}{2} = 3 \cdot \frac{80}{2} = 3 \cdot 40 = \mathbf{120\text{ notificações}}$$
  Conferindo termo a termo: $3 + 9 + 27 + 81 = 120$.
- **(A) ERRADA:** $81$ é apenas a 4ª rodada ($a_4$), não a soma acumulada.
- **(B) ERRADA:** Soma incompleta ($9 + 27 + 81 - 9$).
- **(D) ERRADA:** Soma $120 + 3$ duplicando o 1º termo por descuido.
</details>

### Questão 12
**Banca:** Adaptada Padrão Instituto ACCESS | **Foco:** PG Infinita e Conceito de Razão
Um município repassa mensalmente uma verba de reserva técnica cuja redução programada obedece a uma Progressão Geométrica infinita de primeiro termo $a_1 = 120\text{ mil reais}$ e razão $q = \frac{1}{4}$ ($a_2 = 30\text{ mil reais},\; a_3 = 7{,}5\text{ mil reais}\dots$).

Se esse modelo continuasse indefinidamente pelos meses seguintes, a soma total acumulada de todos os infinitos repasses se aproximaria de:

(A) A soma acumulada tenderia a 150 mil reais.
(B) A soma acumulada tenderia a 180 mil reais.
(C) A soma acumulada tenderia a 200 mil reais.
(D) A soma acumulada tenderia a 160 mil reais.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Como $|q| = \frac{1}{4} < 1$, a soma infinita converge perfeitamente:
  $$S_\infty = \frac{a_1}{1 - q} = \frac{120}{1 - \frac{1}{4}} = \frac{120}{\frac{3}{4}} = 120 \cdot \frac{4}{3} = 40 \cdot 4 = \mathbf{160\text{ mil reais}}$$
- **(A), (B) e (C) ERRADAS:** Decorrem de errar a divisão de frações ($\frac{120}{3/4} \neq 120 \cdot \frac{3}{4}$) ou somar apenas os 3 primeiros termos ($157{,}5$).
</details>

---

## Bateria de 11 Questões Reais e Adaptadas no Padrão Instituto ACCESS

> [!NOTE]
> As questões **13, 14, 15, 19, 20 e 21** são **100% autênticas de provas oficiais do Instituto ACCESS (2024–2026)** com gabaritos definitivos conferidos. As questões **16, 17, 18, 22 e 23** foram elaboradas/adaptadas no padrão municipal de 4 alternativas da banca para fechar 100% do edital da Semana 06.

### Questão 13
**Banca:** Instituto ACCESS — Prefeitura de Promissão/SP (2026 — Escriturário, Q14)
Uma equipe de criptografia desenvolveu um código alfabético baseado na posição das letras: `D, H, K, O, R, ...`

Cada letra representa um avanço específico em relação à anterior, conforme regras internas do sistema. As posições no alfabeto são 4, 8, 11, 15 e 18.

Com base na regularidade observada, determine a posição da próxima letra da sequência.

(A) A próxima letra ocupa a posição 22.
(B) A próxima letra ocupa a posição 21.
(C) A próxima letra ocupa a posição 23.
(D) A próxima letra ocupa a posição 20.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** O próprio enunciado já traduz as letras para posições numéricas: $4, 8, 11, 15, 18$. Observando os saltos:
  $4 \xrightarrow{\mathbf{+4}} 8 \xrightarrow{\mathbf{+3}} 11 \xrightarrow{\mathbf{+4}} 15 \xrightarrow{\mathbf{+3}} 18$.
  A regra alterna $+4$ e $+3$. Como o último salto foi $+3$, o próximo é $+4$: $18 + 4 = \mathbf{22}$ (letra V).
- **(B), (C) e (D) ERRADAS:** $21$ repetiria o $+3$; $23$ e $20$ quebram o padrão alternado.
</details>

### Questão 14
**Banca:** Instituto ACCESS — Câmara Municipal de Conquista/MG (2024 — Assistente Legislativo, Q12)
A sequência a seguir segue um padrão `CONQUISTACONQUISTACONQUISTA...`

A letra que corresponde ao 100º termo da sequência é

(A) A.
(B) C.
(C) N.
(D) O.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Contamos o tamanho do bloco repetitivo `CONQUISTA`:
  `1:C | 2:O | 3:N | 4:Q | 5:U | 6:I | 7:S | 8:T | 9:A` $\rightarrow$ tamanho do ciclo $T = 9$ letras.
  Dividimos a posição $100$ por $9$:
  $$100 = 11 \times 9 + \mathbf{1}$$
  Como o **resto é $1$**, o 100º termo coincide com a **1ª letra** do ciclo: **C**.
- **(A) ERRADA:** A letra `A` seria a resposta apenas se o resto fosse $0$ (posição múltipla de 9, como a 99ª).
- **(C) e (D) ERRADAS:** Corresponderiam aos restos $3$ (`N`) e $2$ (`O`).
</details>

### Questão 15
**Banca:** Instituto ACCESS — Prefeitura de Rodeiro/MG (2025 — Assistente Administrativo, Q17)
Um sistema automático de controle de fluxo em uma linha de produção, registra a quantidade de unidades processadas por minuto e um técnico analisa a sequência registrada. Nos primeiros registros de um determinado dia, o técnico anotou as seguintes quantidades: `3, 5, 8, 13 e 22` unidades por minuto. Percebendo que o sistema parecia seguir uma regra de crescimento, ele pode prever as próximas quantidades por minuto. Desta forma, qual será a quantidade de unidades no **7º minuto**?

(A) 72 unidades.
(B) 53 unidades.
(C) 84 unidades.
(D) 95 unidades.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Vamos desmontar os saltos passo a passo (2ª ordem):
  - Termos dados ($1º$ ao $5º$ minuto): `3, 5, 8, 13, 22`.
  - Saltos de 1º nível: $5-3 = \mathbf{+2}$; $8-5 = \mathbf{+3}$; $13-8 = \mathbf{+5}$; $22-13 = \mathbf{+9}$.
  - Saltos de 2º nível (diferença entre saltos): $3-2 = \mathbf{+1}$; $5-3 = \mathbf{+2}$; $9-5 = \mathbf{+4}$ (dobra a cada minuto!).
  - Seguindo a dobra ($+1, +2, +4 \rightarrow \mathbf{+8} \rightarrow \mathbf{+16}$):
    - 6º minuto: próximo salto = $9 + 8 = +17 \implies a_6 = 22 + 17 = 39$ unidades.
    - 7º minuto: próximo salto = $17 + 16 = +33 \implies a_7 = 39 + 33 = \mathbf{72\text{ unidades}}$.
- **(B), (C) e (D) ERRADAS:** Decorrem de confundir o termo de 6º minuto ou aplicar somas lineares sem dobrar a 2ª diferença.
</details>

### Questão 16
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um software municipal gera ícones de protocolo seguindo exatamente a sequência visual dos quatro primeiros quadros ilustrados abaixo:

<div class="edu-component my-4">
  <svg viewBox="0 0 720 190" class="w-full h-auto" role="img" aria-label="Quatro quadros em sequência: Q1 seta para cima círculo cheio 1 barra; Q2 seta para direita círculo vazio 2 barras; Q3 seta para baixo círculo cheio 3 barras; Q4 seta para esquerda círculo vazio 4 barras">
    <rect x="0" y="0" width="720" height="190" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <!-- Q1 -->
    <rect x="20" y="15" width="145" height="160" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.5" />
    <text x="92" y="35" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">1º Quadro</text>
    <circle cx="92" cy="96" r="16" fill="#1e293b" />
    <line x1="92" y1="76" x2="92" y2="59" stroke="#4f46e5" stroke-width="3" /><polygon points="92,54 87,62 97,62" fill="#4f46e5" />
    <line x1="92" y1="150" x2="92" y2="162" stroke="#d97706" stroke-width="3" />
    <!-- Q2 -->
    <rect x="198" y="15" width="145" height="160" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.5" />
    <text x="270" y="35" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">2º Quadro</text>
    <circle cx="270" cy="96" r="16" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
    <line x1="290" y1="96" x2="307" y2="96" stroke="#4f46e5" stroke-width="3" /><polygon points="312,96 304,91 304,101" fill="#4f46e5" />
    <line x1="265" y1="150" x2="265" y2="162" stroke="#d97706" stroke-width="3" />
    <line x1="275" y1="150" x2="275" y2="162" stroke="#d97706" stroke-width="3" />
    <!-- Q3 -->
    <rect x="376" y="15" width="145" height="160" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.5" />
    <text x="448" y="35" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">3º Quadro</text>
    <circle cx="448" cy="96" r="16" fill="#1e293b" />
    <line x1="448" y1="116" x2="448" y2="133" stroke="#4f46e5" stroke-width="3" /><polygon points="448,138 443,130 453,130" fill="#4f46e5" />
    <line x1="438" y1="150" x2="438" y2="162" stroke="#d97706" stroke-width="3" />
    <line x1="448" y1="150" x2="448" y2="162" stroke="#d97706" stroke-width="3" />
    <line x1="458" y1="150" x2="458" y2="162" stroke="#d97706" stroke-width="3" />
    <!-- Q4 -->
    <rect x="554" y="15" width="145" height="160" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.5" />
    <text x="626" y="35" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">4º Quadro</text>
    <circle cx="626" cy="96" r="16" fill="#ffffff" stroke="#1e293b" stroke-width="2" />
    <line x1="606" y1="96" x2="589" y2="96" stroke="#4f46e5" stroke-width="3" /><polygon points="584,96 592,91 592,101" fill="#4f46e5" />
    <line x1="611" y1="150" x2="611" y2="162" stroke="#d97706" stroke-width="3" />
    <line x1="621" y1="150" x2="621" y2="162" stroke="#d97706" stroke-width="3" />
    <line x1="631" y1="150" x2="631" y2="162" stroke="#d97706" stroke-width="3" />
    <line x1="641" y1="150" x2="641" y2="162" stroke="#d97706" stroke-width="3" />
  </svg>
</div>

Analisando a lei visual de formação em camadas, assinale a alternativa que descreve CORRETAMENTE as características exatas do **13º quadro** dessa sequência.

(A) Seta apontando para a direita, círculo central vazio e 13 barras na base.
(B) Seta apontando para cima, círculo central vazio e 13 barras na base.
(C) Seta apontando para baixo, círculo central preenchido e 13 barras na base.
(D) Seta apontando para cima, círculo central preenchido e 13 barras na base.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Analisando uma camada por vez para a posição $13$:
  1. **Rotação da seta:** ciclo de $4$ posições (1: Cima, 2: Direita, 3: Baixo, 4: Esquerda). Dividindo $13 \div 4 = 3$, **resto $1$** $\rightarrow$ igual ao 1º quadro (**apontando para cima**).
  2. **Círculo central:** ciclo de $2$ (Ímpares = preenchido; Pares = vazio). Como $13$ é ímpar $\rightarrow$ **círculo preenchido**.
  3. **Barras na base:** $1, 2, 3, 4 \dots \rightarrow$ no 13º quadro haverá **13 barras**.
- **(A), (B) e (C) ERRADAS:** Erram a posição da seta pelo resto ou invertem a cor do círculo na posição ímpar.
</details>

### Questão 17
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Lucas, Oficial Administrativo recém-empossado no setor de protocolo, recebeu pela manhã um lote fechado de processos pendentes. Durante o turno da manhã, despachou a metade do lote inicial mais $4$ processos. No turno da tarde, despachou a metade do que restara do período da manhã mais $3$ processos, encerrando o expediente com exatamente $9$ processos pendentes sobre sua mesa.

Com base exclusivamente nessas informações, qual era a quantidade TOTAL de processos no lote inicial recebido por Lucas pela manhã?

(A) Havia inicialmente 48 processos no lote.
(B) Havia inicialmente 52 processos no lote.
(C) Havia inicialmente 60 processos no lote.
(D) Havia inicialmente 56 processos no lote.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Aplicando o Princípio da Regressão a partir do fim ($9$ processos restantes):
  1. Volta da tarde (despachou metade e depois mais $3$): $9 + 3 = 12 \longrightarrow 12 \times 2 = 24$ processos antes da tarde.
  2. Volta da manhã (despachou metade e depois mais $4$): $24 + 4 = 28 \longrightarrow 28 \times 2 = \mathbf{56\text{ processos}}$ no lote inicial.
  Prova real: $56 \div 2 - 4 = 24 \longrightarrow 24 \div 2 - 3 = 9$.
- **(A), (B) e (C) ERRADAS:** Decorrem de errar a ordem de inversão (dobrar antes de somar a parcela fixa).
</details>

### Questão 18
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Dona Helena saiu de casa levando uma quantia em dinheiro para pagar despesas do mês. Na primeira parada, gastou exatamente $\frac{1}{3}$ do valor inicial em materiais escolares. Na segunda parada, pagou uma conta fixa de R$ 20,00. Na terceira parada, gastou metade do que ainda lhe restava na farmácia, retornando para casa com exatamente R$ 50,00 na carteira.

Aplicando o Princípio da Reversão, analise as afirmativas a seguir e classifique cada uma como verdadeira (V) ou falsa (F):

(__) Antes de entrar na farmácia (terceira parada), Dona Helena possuía R$ 100,00 na carteira.
(__) Os R$ 120,00 que ela tinha após a primeira parada correspondiam a exatamente $\frac{2}{3}$ do valor inicial.
(__) A quantia inicial que Dona Helena levava ao sair de casa era igual a R$ 180,00.
(__) O valor gasto apenas na primeira parada em materiais escolares foi de R$ 90,00.

A sequência CORRETA, de cima para baixo, é:

(A) V, F, V, F.
(B) V, V, V, F.
(C) F, V, V, F.
(D) V, V, F, V.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA (V, V, V, F):** Rebobinando do fim (R$ 50,00):
  - **Item 1 (V):** Na 3ª parada gastou metade $\rightarrow$ antes da farmácia tinha $50 \times 2 = \mathbf{100}$ (**R$ 100,00**).
  - **Item 2 (V):** Antes da 2ª parada (R$ 20,00): $100 + 20 = 120$ (R$ 120,00). Como havia gastado $\frac{1}{3}$ na 1ª parada, os R$ 120,00 equivalem aos $\frac{2}{3}$ restantes.
  - **Item 3 (V):** Se $\frac{2}{3} = 120$, então $\frac{1}{3} = 60$ e o total inicial ($\frac{3}{3}$) é $3 \times 60 = \mathbf{180}$ (**R$ 180,00**).
  - **Item 4 (F):** O gasto da 1ª parada ($\frac{1}{3}$ de R$ 180,00) foi de **R$ 60,00**, e não R$ 90,00.
- **(A), (C) e (D) ERRADAS:** Apresentam erro na avaliação do complemento $\frac{2}{3}$ ou no valor gasto na 1ª etapa.
</details>

### Questão 19
**Banca:** Instituto ACCESS — Prefeitura de Contagem/MG (2026 — Assistente Administrativo, Q13)
Jordão é triatleta e no primeiro dia de uma sequência de treinos de bicicleta percorreu $6\text{ km}$, depois passou a aumentar $2\text{ km}$ a cada novo dia. Considerando que ele treinou por $7$ dias, avalie as seguintes afirmações:

I. No sétimo dia ele percorreu $18\text{ km}$.
II. A razão da progressão é igual a $2$.
III. A soma das distâncias dos sete primeiros dias é $98\text{ km}$.
IV. No quarto dia ele percorreu $14\text{ km}$.

Está CORRETO o que se afirma em:

(A) II e IV, apenas.
(B) I e II, apenas.
(C) I e III, apenas.
(D) I e IV, apenas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA (I e II, apenas):** Vamos conferir os 4 itens usando PA com $a_1 = 6$, $r = 2$ e $n = 7$:
  - **Item I (Correto):** $a_7 = a_1 + 6r = 6 + 6(2) = 6 + 12 = \mathbf{18\text{ km}}$.
  - **Item II (Correto):** Como aumenta $2\text{ km}$ a cada novo dia, a razão é **$r = 2$**.
  - **Item III (Errado):** $S_7 = \frac{(a_1 + a_7)\cdot 7}{2} = \frac{(6 + 18)\cdot 7}{2} = \frac{24 \cdot 7}{2} = 12 \cdot 7 = \mathbf{84\text{ km}}$ (e não $98\text{ km}$).
  - **Item IV (Errado):** $a_4 = a_1 + 3r = 6 + 3(2) = \mathbf{12\text{ km}}$ (e não $14\text{ km}$).
- **(A), (C) e (D) ERRADAS:** Incluem os itens falsos III ou IV.
</details>

### Questão 20
**Banca:** Instituto ACCESS — Prefeitura de Promissão/SP (2026 — Escriturário, Q12)
Relatórios de produtividade de uma central de atendimento indicam que o número de chamados atendidos diariamente por um novo software cresce segundo uma progressão aritmética. No $3º$ dia de implantação, foram realizados $14$ atendimentos, enquanto no $10º$ dia esse número saltou para $56$.

Analise as assertivas e classifique como verdadeira (V) ou falsa (F).

(__) O vigésimo termo dessa sequência corresponde a 116.
(__) A soma dos atendimentos realizados nos dez primeiros dias é igual a 310.
(__) O primeiro termo ($a_1$) dessa progressão é igual a 2.
(__) A razão dessa progressão é negativa, caracterizando uma PA decrescente.

A sequência CORRETA, de cima para baixo, é:

(A) F, V, V, F.
(B) F, V, V, V.
(C) V, F, V, F.
(D) V, F, F, V.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA (V, F, V, F):** Usando intervalos entre $a_3 = 14$ e $a_{10} = 56$:
  - $a_{10} - a_3 = 7r \implies 56 - 14 = 7r \implies 42 = 7r \implies r = \mathbf{+6}$.
  - **Item 1 (V):** $a_{20} = a_{10} + 10r = 56 + 10(6) = \mathbf{116}$.
  - **Item 3 (V):** $a_1 = a_3 - 2r = 14 - 2(6) = \mathbf{2}$.
  - **Item 2 (F):** $S_{10} = \frac{(a_1 + a_{10})\cdot 10}{2} = \frac{(2 + 56)\cdot 10}{2} = 58 \cdot 5 = \mathbf{290}$ (e não $310$).
  - **Item 4 (F):** Como $r = +6 > 0$, a PA é **crescente**.
- **(A), (B) e (D) ERRADAS:** Trazem sequências incompatíveis com $r = +6$ e $S_{10} = 290$.
</details>

### Questão 21
**Banca:** Instituto ACCESS — Prefeitura de Rodeiro/MG (2025 — Assistente Administrativo, Q15)
Um servidor registra o tráfego diário de mensagens e observa que a quantidade enviada segue uma PG com cinco termos, cujo primeiro termo é $10$ e a razão é $2$.

Determine o total acumulado de mensagens enviadas nesses cinco dias.

(A) O total acumulado corresponde a 270 mensagens.
(B) O total acumulado corresponde a 360 mensagens.
(C) O total acumulado corresponde a 310 mensagens.
(D) O total acumulado corresponde a 330 mensagens.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Aplicando a soma dos $n = 5$ termos da PG ($a_1 = 10$, $q = 2$):
  $$S_5 = 10 \cdot \frac{2^5 - 1}{2 - 1} = 10 \cdot \frac{32 - 1}{1} = 10 \cdot 31 = \mathbf{310\text{ mensagens}}$$
  Conferindo dia a dia: $10 + 20 + 40 + 80 + 160 = 310$.
- **(A), (B) e (D) ERRADAS:** Decorrem de errar $2^5$ ou somar de forma aritmética incorreta.
</details>

### Questão 22
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um analista administrativo comparou quatro séries de registros internos envolvendo Progressões Aritméticas (PA) e Progressões Geométricas (PG). Relacione corretamente a **Coluna I** (descrição da série) com a **Coluna II** (respectiva razão e próximo termo ou valor acumulado):

**Coluna I:**
1. Estoque inicial de $100$ pastas com retirada fixa de $12$ pastas por dia ($100, 88, 76, \dots$).
2. Visualizações de edital com $1.000$ acessos no 1º mês e aumento de $50\%$ ao mês ($1.000, 1.500, \dots$).
3. Oscilação térmica experimental registrada em PG alternada ($4, -12, 36, \dots$).
4. Meta diária estacionária de $45$ atendimentos mantida idêntica ao longo da semana ($45, 45, 45, \dots$).

**Coluna II:**
(__) Trata-se de uma PA constante de razão $r = 0$, cujo próximo termo é $45$.
(__) Trata-se de uma PG alternada de razão $q = -3$, cujo próximo termo é $-108$.
(__) Trata-se de uma PA decrescente de razão $r = -12$, cujo próximo termo é $64$.
(__) Trata-se de uma PG crescente de razão $q = 1{,}5$, cujo próximo termo é $2.250$.

Assinale a alternativa que apresenta a sequência numérica CORRETA da Coluna II, de cima para baixo.

(A) 4 – 3 – 2 – 1.
(B) 1 – 3 – 4 – 2.
(C) 4 – 2 – 1 – 3.
(D) 4 – 3 – 1 – 2.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA (4 – 3 – 1 – 2):**
  - 1ª linha da Coluna II: `45, 45, 45...` $\rightarrow$ PA constante ($r = 0$, próximo = $45$) $\rightarrow$ **Item 4**.
  - 2ª linha da Coluna II: `4, -12, 36...` $\rightarrow$ PG alternada ($q = -12 / 4 = -3$, próximo = $36 \cdot (-3) = -108$) $\rightarrow$ **Item 3**.
  - 3ª linha da Coluna II: `100, 88, 76...` $\rightarrow$ PA decrescente ($r = -12$, próximo = $76 - 12 = 64$) $\rightarrow$ **Item 1**.
  - 4ª linha da Coluna II: `1.000, 1.500...` $\rightarrow$ PG crescente com $+50\%$ ($q = 1{,}5$, próximo = $1.500 \times 1{,}5 = 2.250$) $\rightarrow$ **Item 2**.
- **(A), (B) e (C) ERRADAS:** Trocam a ordem entre PA decrescente ($1$), PG percentual ($2$) e PA constante ($4$).
</details>

### Questão 23
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo | **Foco:** Descobrir a Posição ($n$) a partir do Valor ($a_n$) na PA
No setor de protocolo da Prefeitura, a quantidade diária de processos digitalizados durante um mutirão seguiu uma Progressão Aritmética crescente. No 1º dia foram digitalizados $14$ processos e, a cada novo dia, a equipe aumentou exatamente $4$ processos em relação ao dia imediatamente anterior.

Mantido esse ritmo constante, em qual dia do mutirão a equipe alcançará exatamente **$78$ processos** digitalizados em um único dia?

(A) No 16º dia.
(B) No 17º dia.
(C) No 18º dia.
(D) No 19º dia.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Temos $a_1 = 14$, $r = +4$ e $a_n = 78$. Aplicando o caminho inverso (ou isolando $n$ na fórmula do termo geral):
  $$n = \frac{a_n - a_1}{r} + 1 = \frac{78 - 14}{4} + 1 = \frac{64}{4} + 1 = 16 + 1 = \mathbf{17\text{º dia}}$$
  **Prova Real:** $a_{17} = 14 + (17 - 1) \cdot 4 = 14 + 16 \cdot 4 = 14 + 64 = \mathbf{78}$ processos ✓.
- **(A) ERRADA:** Esqueceu de somar $+1$ após dividir a distância pelos saltos ($\frac{64}{4} = 16$ é o número de saltos, não a posição do dia).
- **(C) e (D) ERRADAS:** Decorrem de errar a subtração $78 - 14$ ou tentar dividir $78$ por $4$ sem descontar o valor inicial $a_1 = 14$.
</details>

---

## Checklist de Fixação Ativa para o Caderno
- [ ] Consigo diferenciar em qualquer sequência o **índice da posição ($n$)** do **valor guardado nela ($a_n$)** e testar saltos de 1ª e 2ª ordem?
- [ ] Sei montar rapidamente o **alfabeto completo de 26 letras** com âncoras `E=5, J=10, O=15, T=20, Y=25` e aplicar a regra do **resto zero = último elemento do ciclo**?
- [ ] Resolvo problemas de **"metade mais tanto"** e **"fração do restante"** usando o Princípio da Regressão de trás para frente, invertendo ordem e convertendo fração gasta em **fração que sobrou**?
- [ ] Entendo de onde vêm $a_n = a_k + (n - k)r$, o caminho inverso $n = \frac{a_n - a_1}{r} + 1$ (com $+1$ e teste de pertencimento) e a **Soma de Gauss** $S_n = \frac{(a_1 + a_n)\cdot n}{2}$ na PA sem confundir $r < 0$?
- [ ] Consigo reconhecer variações percentuais repetidas como **PG de razão $q = 1 \pm i$** e calcular termo geral, soma finita $S_n$ e soma infinita $S_\infty$?
