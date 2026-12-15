# Semana 07: Matemática e Raciocínio Lógico-Matemático (RLM) — Lógica Proposicional, Equivalências, De Morgan e Argumentação Dedutiva

> **Cargo-Alvo:** Oficial Administrativo — Concurso Municipal (Prefeitura de Birigui/SP)  
> **Banca Referência:** Instituto ACCESS  
> **Pré-Requisitos na Trilha:** Requer **Semana 02** (Diagramas de Venn — base direta para *Todo / Algum / Nenhum*), **Semana 03** (Conjunções coordenativas e subordinadas condicionais — *e, ou, se... então*), **Semana 04** (Estrutura da oração com sujeito e verbo definidos) e **Semana 06** (Raciocínio reverso passo a passo). Prepara diretamente para interpretação rigorosa de normas (LAI/LGPD nas Semanas 10–11) e análise combinatória condicional (Semana 09).  
> **Material de Treino:** 4 Eixos em linguagem acessível desmontando cada tabela e dedução nos bastidores + 4 diagramas visuais SVG + 12 Checkpoints diretos + Bateria Final de 10 Questões no Padrão Instituto ACCESS (7 oficiais autênticas + 3 adaptadas em múltiplos formatos).

---

## Sumário da Aula
1. [Prólogo: A Lógica como "Matemática das Frases" no Serviço Público](#prólogo-a-lógica-como-matemática-das-frases-no-serviço-público)
2. [EIXO 1: Proposições, Princípios Lógicos e os 5 Conectivos — A "Matemática das Frases"](#eixo-1-proposições-princípios-lógicos-e-os-5-conectivos--a-matemática-das-frases)
   - O que é Proposição (Teste do Juiz `V` ou `F`) × O que NÃO é Proposição (com exemplos)
   - Os 3 Princípios Fundamentais da Lógica Clássica (Identidade, Não Contradição e Terceiro Excluído)
   - Proposição Simples × Composta + Negação (`~`) e Dupla Negação (`~~p ≡ p`)
   - Os 5 Conectivos Lógicos (um por vez: `E`, `OU`, `OU... OU`, `SE... ENTÃO` e `SE E SOMENTE SE`) + Condição Suficiente × Necessária
   - Diagrama Visual (SVG) + Síntese Feynman de 3 Linhas + 🛑 Checkpoints 01 a 03
3. [EIXO 2: Tabela-Verdade nos Bastidores — Construção Passo a Passo, Precedência e Classificação](#eixo-2-tabela-verdade-nos-bastidores--construção-passo-a-passo-precedência-e-classificação)
   - O que a Tabela-Verdade faz na realidade e de onde vem a fórmula das $2^n$ linhas
   - Ordem de Precedência dos Conectivos (a "ordem das operações" das frases)
   - Desmontando 2 Tabelas-Verdade completas coluna por coluna
   - Classificação da Coluna Final: Tautologia, Contradição e Contingência (um por vez)
   - Engenharia Reversa na Tabela-Verdade (atalho de prova quando falta tempo)
   - Diagrama Visual (SVG) + Síntese Feynman de 3 Linhas + 🛑 Checkpoints 04 a 06
4. [EIXO 3: Negações (Leis de De Morgan) e Equivalências Lógicas — Reescrever sem Mudar a Verdade](#eixo-3-negações-leis-de-morgan-e-equivalências-lógicas--reescrever-sem-mudar-a-verdade)
   - Negação × Equivalência (inverter o resultado vs. trocar apenas a roupa da frase)
   - Negações passo a passo: 1ª e 2ª Leis de De Morgan, Negação da Condicional (Regra do `MANÉ`), Bicondicional e Disjunção Exclusiva
   - Negação dos Quantificadores (`TODO`, `ALGUM`, `NENHUM`)
   - As 2 Equivalências Campeãs da Condicional (`Contrapositiva` e Disjunção Equivalente `NEYMAR`) + falsas equivalências
   - Diagrama Visual (SVG) + Síntese Feynman de 3 Linhas + 🛑 Checkpoints 07 a 09
5. [EIXO 4: Lógica de Argumentação, Diagramas Lógicos e Dedução na Prática](#eixo-4-lógica-de-argumentação-diagramas-lógicos-e-dedução-na-prática)
   - Argumento, Premissas, Conclusão, Dedução × Indução e Verdade × Validade
   - Regras Válidas (`Modus Ponens`, `Modus Tollens`, Silogismos) × As 2 Falácias Clássicas da Banca
   - Método Prático Universal de Validação em Cascata (desmontado linha a linha)
   - Diagramas Lógicos (`Todo / Nenhum / Algum`) conectados aos Diagramas de Venn
   - Dedução de Ordem, Tabela de Associação Lógica (`[V]` / `[X]`) e Verdades & Mentiras
   - Diagrama Visual (SVG) + Síntese Feynman de 3 Linhas + 🛑 Checkpoints 10 a 12
6. [Bateria Final: 10 Questões no Padrão Instituto ACCESS (Reais + Adaptadas)](#bateria-final-10-questões-no-padrão-instituto-access-reais--adaptadas)
7. [Checklist de Fixação Ativa para o Caderno](#checklist-de-fixação-ativa-para-o-caderno)

---

## Prólogo: A Lógica como "Matemática das Frases" no Serviço Público

Na aritmética e na álgebra que você viu nas Semanas 01 a 06, operamos **números** ($2, 5, x$) usando **sinais de operação** ($+, -, \times, \div$). Na **Lógica Proposicional** (Semana 07), fazemos exatamente a mesma coisa — só que em vez de somar e multiplicar quantidades, nós **combinamos afirmações completas** usando conectivos de ligação (`e`, `ou`, `se... então`) para descobrir duas coisas vitais em editais, portarias e provas da banca **Instituto ACCESS**:

1. **Essa regra composta dá Verdadeiro ou Falso** em um caso concreto do balcão?
2. **Qual conclusão é obrigatoriamente verdadeira** (ou qual é uma armadilha falsa) quando juntamos várias regras ao mesmo tempo?

Para não cair no vício de "achar bonito pelo som das palavras", trataremos toda frase lógica como um circuito elétrico exato: **ou a energia passa (`V`), ou a energia está cortada (`F`)**.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>MAPA DA SEMANA 07: OS 4 EIXOS NA ORDEM NATURAL</span>
    </div>
    <span class="edu-comp-badge">Do Conceito à Dedução</span>
  </div>
  <div class="edu-cards-grid grid-4">
    <div class="edu-card card-indigo">
      <div class="edu-card-top">
        <span class="card-icon">🔌</span>
        <span class="card-badge">Eixo 1</span>
      </div>
      <h4 class="card-title">Proposições & Conectivos</h4>
      <p class="card-text">O que entra no jogo (`V` ou `F`), os 3 princípios básicos e o funcionamento exato dos 5 conectivos lógicos.</p>
    </div>
    <div class="edu-card card-amber">
      <div class="edu-card-top">
        <span class="card-icon">🧮</span>
        <span class="card-badge">Eixo 2</span>
      </div>
      <h4 class="card-title">Tabela-Verdade Real</h4>
      <p class="card-text">Por que existem $2^n$ linhas, ordem de precedência, tautologia/contradição e engenharia reversa sem chute.</p>
    </div>
    <div class="edu-card card-emerald">
      <div class="edu-card-top">
        <span class="card-icon">🔄</span>
        <span class="card-badge">Eixo 3</span>
      </div>
      <h4 class="card-title">De Morgan & Equivalências</h4>
      <p class="card-text">Como negar qualquer conectivo ou quantificador (`Todo/Algum/Nenhum`) e reescrever frases sem perder o valor lógico.</p>
    </div>
    <div class="edu-card card-sky">
      <div class="edu-card-top">
        <span class="card-icon">🕵️</span>
        <span class="card-badge">Eixo 4</span>
      </div>
      <h4 class="card-title">Argumentação & Dedução</h4>
      <p class="card-text">`Modus Ponens/Tollens`, falácias formais, diagramas de conjuntos, grades de associação e verdades e mentiras.</p>
    </div>
  </div>
</div>

---

## EIXO 1: Proposições, Princípios Lógicos e os 5 Conectivos — A "Matemática das Frases"

### 1. O que é uma Proposição (e por que nem toda frase entra na Lógica)

Antes de qualquer conta, precisamos saber **que tipo de frase serve como peça de trabalho** para a Lógica.

Imagine um **juiz em um tribunal lógico**: ele só possui dois carimbos na mesa — um carimbo **VERDADEIRO (`V`)** e um carimbo **FALSO (`F`)**. Se você entregar uma frase ao juiz e ele conseguir declarar com segurança *"essa afirmação é verdadeira"* ou *"essa afirmação é falsa"* (sem precisar perguntar "quem?", "qual número?" ou "como assim?"), então você tem uma <mark class="hl-indigo">proposição lógica</mark>.

Em português simples, toda proposição precisa de **3 ingredientes obrigatórios** (conectando direto com a Semana 04!):
1. Ser uma frase **declarativa** (que afirma ou nega um fato sobre o mundo).
2. Ter **verbo** (para expressar uma ação, estado ou relação clara).
3. Ter **sentido completo e fechado**, permitindo julgar `V` ou `F` sem depender de uma incógnita solta.

Agora, vamos conhecer **um por vez** os **6 grupos de frases que NÃO são proposições** (porque travam os dois carimbos do juiz):

1. **Frases Interrogativas (Perguntas):** Uma pergunta não afirma nada — ela *pede* uma informação. Não faz sentido dizer *"Verdadeiro"* ou *"Falso"* para uma pergunta.
2. **Frases Imperativas (Ordens, pedidos ou recomendações):** Uma ordem manda alguém fazer algo, mas não descreve um fato verificável como certo ou errado.
3. **Frases Exclamativas ou Optativas (Desejos/Surpresas):** Expressam emoção ou torcida (*"Que ótimo!"*, *"Tomara que dê certo!"*), sem valor objetivo de verdade.
4. **Frases Nominais (Sem Verbo):** Títulos de placa ou expressões soltas não estabelecem nenhuma ligação declarativa com um predicado.
5. **Sentenças Abertas (O grande alvo de prova!):** São frases que até têm verbo, mas contêm uma **variável desconhecida** — um $x$, um $y$ ou um pronome solto sem dono (*"ele"*, *"aquilo"*, *"este servidor"*). Como o juiz não sabe quem é o sujeito ou qual é o valor de $x$, a frase fica no limbo: para $x = 7$ ela seria verdadeira, para $x = 1$ seria falsa! **Logo, não é proposição.**
6. **Paradoxos (Frases autocontraditórias):** Se você tentar carimbar *"Esta frase é falsa"* como `V`, ela mesma diz que é `F`; se tentar carimbar como `F`, então o que ela disse seria mentira, tornando-a `V`! Ela entra em loop infinito e não aceita nenhum dos dois carimbos.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>TESTE DO JUIZ NA PRÁTICA: O QUE É E O QUE NÃO É PROPOSIÇÃO</span>
    </div>
    <span class="edu-comp-badge">Critério V ou F</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-emerald">É Proposição (aceita V ou F)</mark></span>
    <span><mark class="hl-rose">NÃO é Proposição (trava o carimbo)</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-emerald">Birigui fica no interior de São Paulo.</mark></div>
      <div class="edu-ex-note">É declarativa, tem verbo (<em>fica</em>) e sentido fechado → <strong>É proposição</strong> (e é <code>V</code>).</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-emerald">A capital do Brasil é Buenos Aires.</mark></div>
      <div class="edu-ex-note">Atenção! Ser <code>F</code> <strong>não impede</strong> de ser proposição: tem sujeito, verbo e podemos carimbar <code>F</code> com certeza → <strong>É proposição</strong> (<code>F</code>).</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose">Qual é o prazo do protocolo?</mark> / <mark class="hl-rose">Assine o ofício agora!</mark></div>
      <div class="edu-ex-note">Pergunta e ordem imperativa não afirmam fatos verificáveis → <strong>Não são proposições</strong>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose">x + 5 = 12</mark> / <mark class="hl-rose">Ele foi aprovado no concurso.</mark></div>
      <div class="edu-ex-note"><strong>Sentenças abertas:</strong> falta definir quem é <code>x</code> e quem é <code>Ele</code>. Sem saber isso, o juiz não pode carimbar <code>V</code> nem <code>F</code> → <strong>Não são proposições</strong>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose">Esta afirmação é falsa.</mark></div>
      <div class="edu-ex-note"><strong>Paradoxo:</strong> se for <code>V</code>, passa a ser <code>F</code>; se for <code>F</code>, passa a ser <code>V</code>. Loop infinito → <strong>Não é proposição</strong>.</div>
    </div>
  </div>
</div>

> [!WARNING]
> **Pegadinha clássica de prova sobre Quantificadores:**
> A frase `$x + 5 = 12$` sozinha é uma **sentença aberta** (não é proposição). Porém, se você colocar um quantificador fechando o universo — *"Existe um número natural $x$ tal que $x + 5 = 12$"* ou *"Para todo número real $x$, $x + 1 > x$"* — ela deixa de ficar aberta e passa a ser uma **proposição completa** (`V`)!

---

### 2. Os 3 Princípios Fundamentais da Lógica Clássica (Por que as Regras Funcionam)

Toda a Lógica cobrada pela banca Instituto ACCESS (como vimos na prova oficial de AMARP/MG) apoia-se em **três regras de ferro** que impedem qualquer contradição de raciocínio:

1. **Princípio da Identidade:** Uma proposição é sempre idêntica a si mesma (`p ≡ p`). Se você definiu na questão que a letra $p$ representa *"O documento foi protocolado"*, esse significado não pode mudar no meio da conta.
2. **Princípio da Não Contradição:** Uma mesma proposição **jamais pode ser Verdadeira e Falsa ao mesmo tempo** ($p$ e $\sim p$ não podem ser verdadeiras juntas). É impossível o balcão estar *aberto* e *não aberto* no mesmo instante sob o mesmo critério.
3. **Princípio do Terceiro Excluído (ligado ao Princípio da Bivalência):** Para toda proposição, **só existem dois valores possíveis** (`V` ou `F` — *bivalência*), sem uma terceira opção ("meio-verdade" ou "indefinido"). Ou a proposição $p$ é verdadeira, ou a sua negação $\sim p$ é verdadeira — **uma das duas vence, e a terceira via está excluída**.

---

### 3. Proposição Simples × Proposição Composta e a Negação (`~`)

Agora que sabemos o que é proposição, precisamos separar um tijolo individual de uma parede montada com vários tijolos:

- **Proposição Simples (ou Atômica):** Traz **uma única afirmação** indivisível e nenhum conectivo ligando duas orações. Representamos por letras minúsculas: $p$, $q$, $r$, $s$. Exemplo: $p:$ *"Marcos chegou no horário."*
- **Proposição Composta (ou Molecular):** Junta **duas ou mais proposições simples** usando <mark class="hl-purple">conectivos lógicos</mark> (ou modifica uma delas). Exemplo: *"Marcos chegou no horário **e** atendeu o cidadão."*

Antes dos conectivos de ligação, conheça o **modificador mais básico da lógica**: a **Negação** (símbolos $\sim p$ ou $\neg p$, lidos como *"não $p$"*).
A negação funciona exatamente como um **inversor de interruptor**:
- Se $p$ é **`V`**, então $\sim p$ vira **`F`**.
- Se $p$ é **`F`**, então $\sim p$ vira **`V`**.

E o que acontece se você apertar o interruptor duas vezes seguidas — isto é, negar uma proposição já negada? Pelo **Princípio da Dupla Negação**, **$\sim(\sim p) \equiv p$**: inverter duas vezes devolve a lâmpada ao estado original! Dizer *"Não é verdade que a porta não fechou"* equivale exatamente a dizer *"A porta fechou"*.

---

### 4. Os 5 Conectivos Lógicos — Um por Vez, com Analogia e Regra de Ouro

Os conectivos lógicos funcionam como **portões eletrônicos** que recebem duas afirmações de entrada ($p$ e $q$) e decidem o resultado final (`V` ou `F`). Vamos desmontar cada um isoladamente — **nunca decorando tabelas cegas**, mas entendendo o porquê de cada resultado.

#### Conectivo 1: Conjunção ("E" — símbolo $\land$)
- **Intuição prática:** Pense em um **cofre bancário de 2 chaves** (a chave $p$ do gerente e a chave $q$ do tesoureiro). Para o cofre abrir (**resultado `V`**), você precisa das **duas chaves giradas ao mesmo tempo**. Se apenas uma faltar (ou as duas faltarem), o cofre continua fechado (`F`).
- **Disfarces em português na prova:** além de **`e`**, a banca também usa **`mas`**, **`porém`**, **`contudo`**, **`todavia`**, **`entretanto`** e **`nem`** (*"...não estuda nem trabalha"* = *"não estuda **e** não trabalha"*!). Cuidado: em Língua Portuguesa, *"mas"* marca oposição argumentativa (Semana 05), mas **na Lógica Proposicional, `"mas"` exige as duas partes verdadeiras — vale exatamente como `"e"`**!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>CONJUNÇÃO (`p ∧ q`): SÓ É VERDADEIRA QUANDO TUDO É VERDADEIRO</span>
    </div>
    <span class="edu-comp-badge">Cadeado Duplo</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-indigo">Proposição p</mark></span>
    <span><mark class="hl-purple">Conectivo (∧)</mark></span>
    <span><mark class="hl-sky">Proposição q</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">2 + 2 = 4</mark> (`V`) <mark class="hl-purple">e</mark> <mark class="hl-sky">Brasília é a capital do Brasil</mark> (`V`).</div>
      <div class="edu-ex-note">As duas são verdadeiras → resultado <code>V</code>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">2 + 2 = 4</mark> (`V`), <mark class="hl-purple">mas</mark> <mark class="hl-sky">3 × 3 = 10</mark> (`F`).</div>
      <div class="edu-ex-note">`"mas"` opera logicamente como conjunção (`∧`). Como uma das partes falhou (`F`), o conjunto todo vira <code>F</code>.</div>
    </div>
  </div>
</div>

---

#### Conectivo 2: Disjunção Inclusiva ("OU" — símbolo $\lor$)
- **Intuição prática:** Imagine a exigência de uma vaga de balcão: *"Precisa saber falar **inglês OU espanhol**."* Para o candidato ser aprovado (**resultado `V`**), basta cumprir **pelo menos um** requisito — pode saber só inglês (`V, F`), só espanhol (`F, V`) ou **os dois idiomas (`V, V`)**! A única maneira de o candidato ser reprovado (**resultado `F`**) é não saber **nenhum dos dois** (`F, F`).
- **Por que se chama "inclusiva"?** Porque ela **inclui** a possibilidade de ambas acontecerem juntas (`V` com `V` dá `V`!).

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DISJUNÇÃO INCLUSIVA (`p ∨ q`): SÓ É FALSA QUANDO AMBAS SÃO FALSAS</span>
    </div>
    <span class="edu-comp-badge">Pelo Menos Uma</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">O sol é uma estrela</mark> (`V`) <mark class="hl-purple">ou</mark> <mark class="hl-sky">a Lua é feita de queijo</mark> (`F`).</div>
      <div class="edu-ex-note">Basta <strong>uma</strong> das partes ser verdadeira para a frase toda ser <code>V</code>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">10 é ímpar</mark> (`F`) <mark class="hl-purple">ou</mark> <mark class="hl-sky">fevereiro sempre tem 35 dias</mark> (`F`).</div>
      <div class="edu-ex-note">Unicamente quando <strong>as duas</strong> são falsas ao mesmo tempo é que a disjunção inclusiva falha → <code>F</code>.</div>
    </div>
  </div>
</div>

---

#### Conectivo 3: Disjunção Exclusiva ("OU... OU..." — símbolo $\underline{\lor}$ ou $\veebar$)
- **Intuição prática:** Pense em um edital onde cada candidato escolhe **apenas uma** opção de turno no formulário: *"**Ou** a prova será pela manhã, **ou** a prova será à tarde."* Também é o exemplo clássico do cardápio: *"**Ou** você pede sorvete, **ou** você pede bolo (mas não os dois)."*
- **Como funciona:** Ela **exclui** o empate! Se as duas acontecerem juntas (`V` e `V`), a exclusividade foi quebrada (`F`). Se nenhuma acontecer (`F` e `F`), também falhou (`F`). Portanto, ela **só é Verdadeira quando as entradas são DIFERENTES** (`V` com `F`, ou `F` com `V`).

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DISJUNÇÃO EXCLUSIVA (`p ⊻ q`): SÓ É VERDADEIRA COM VALORES DIFERENTES</span>
    </div>
    <span class="edu-comp-badge">Escolha Única</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-purple">Ou</mark> <mark class="hl-indigo">o número 7 é primo</mark> (`V`), <mark class="hl-purple">ou</mark> <mark class="hl-sky">o número 7 é par</mark> (`F`).</div>
      <div class="edu-ex-note">Entradas opostas (`V` e `F`): exatamente uma ocorreu → resultado <code>V</code>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-purple">Ou</mark> <mark class="hl-indigo">2 é par</mark> (`V`), <mark class="hl-purple">ou</mark> <mark class="hl-sky">3 é ímpar</mark> (`V`).</div>
      <div class="edu-ex-note">Armadilha clássica! Como ambas são `V` ao mesmo tempo, a regra de exclusividade ("um ou outro, nunca ambos") foi violada → resultado <code>F</code>.</div>
    </div>
  </div>
</div>

---

#### Conectivo 4: Condicional ("SE..., ENTÃO..." — símbolo $\to$) — O Campeão das Provas!

Esse é o conectivo em que 70% dos iniciantes travam se tentarem decorar sem entender. Vamos desvendar a **lógica real** por trás da tabela do condicional usando a **Analogia da Promessa do Pai (ou do Chefe)**.

Imagine que seu chefe prometa formalmente:
> *"**Se** você entregar todos os ofícios até 16h ($p$), **então** eu libero você 1 hora mais cedo ($q$)."*

No final da tarde, em **quatro cenários possíveis**, quando podemos dizer que o chefe **mentiu (quebrou a promessa = `F`)**?

1. **Você entregou tudo (`p = V`) e ele liberou você (`q = V`):** Promessa cumprida! $\rightarrow$ **`V`**.
2. **Você entregou tudo (`p = V`), mas ele NÃO liberou (`q = F`):** Aqui sim você tem todo o direito de reclamar: **a condição aconteceu (`V`) e o prometido não foi entregue (`F`)**! Promessa quebrada! $\rightarrow$ **`F`**.
3. **Você NÃO entregou tudo (`p = F`), mas ele ficou de bom humor e liberou mesmo assim (`q = V`):** Ele mentiu? **Não!** Ele nunca prometeu o que aconteceria se você não entregasse — a promessa só ativava se $p$ fosse verdadeiro! Sem mentira $\rightarrow$ **`V`**.
4. **Você NÃO entregou (`p = F`) e ele NÃO liberou (`q = F`):** Nada foi prometido para esse caso, e nada aconteceu. Promessa não violada $\rightarrow$ **`V`**.

Olhe que clareza absoluta: o condicional $p \to q$ **SÓ É FALSO** em um único caso famoso — a famosa combinação **"Vera Fischer" (`V → F = F`)**, quando o **antecedente** ($p$, quem vem depois do *"se"*) é Verdadeiro e o **consequente** ($q$, quem vem depois do *"então"*) é Falso!

##### Os Disfarces do Condicional e Condição Suficiente × Necessária

A banca Instituto ACCESS adora escrever o condicional $p \to q$ **sem usar a forma explícita `Se p, então q`**. Fique atento à direção exata da seta (`Antecedente → Consequente`):

| Forma escrita na frase | Tradução em $p \to q$ | Quem é quem na frase |
| :--- | :--- | :--- |
| **Se** estuda, **então** passa. | $E \to P$ | Direto: `Se [antecedente], então [consequente]`. |
| Estuda, **logo / portanto** passa. | $E \to P$ | A conclusão depois de `logo` é o consequente. |
| **Quando / Como / Toda vez que** chove, fico em casa. | $C \to F$ | A condição/causa vem depois de `quando`/`como`. |
| **Todo** servidor **é** concursado. | $S \to C$ | **Todo A é B** traduz exatamente como $A \to B$! |
| Fico em casa **se** chover. *(Ordem invertida!)* | $C \to F$ | **CUIDADO:** a palavra `se` gruda sempre no **antecedente** ($C$), mesmo no meio da frase! |
| Chover **é condição suficiente** para ficar em casa. | $C \to F$ | **Suficiente** = basta isso para disparar a seta = **antecedente** (lado esquerdo da seta). |
| Ficar em casa **é condição necessária** para que chova? *(ou: "Só passo se eu estudar")* | $C \to F$ *(ou $P \to E$)* | **Necessária / "Somente se"** = precisa acontecer obrigatoriamente quando o outro ocorre = **consequente** (ponta da seta)! |

> [!IMPORTANT]
> **Por que "Condição Suficiente" fica à esquerda e "Condição Necessária" fica à direita?**
> Em *"Se chover ($p$), então o chão molha ($q$)"*:
> - **Chover ($p$) é suficiente** para molhar o chão: basta chover que você já garante que o chão vai molhar (mesmo que haja outras formas, como um caminhão-pipa). Logo, quem vem **antes** da seta é **condição suficiente**.
> - **O chão molhar ($q$) é necessário** caso tenha chovido: é impossível ter chovido e o chão continuar seco (porque daria `V → F = F`!). Logo, quem fica **na ponta** da seta é **condição necessária**.
> - Na expressão **"somente se"**: *"Você entra na sala **somente se** tiver crachá"* $\Rightarrow$ ter crachá é **obrigatório/necessário** para entrar $\Rightarrow$ `Entra → Tem crachá`!

---

#### Conectivo 5: Bicondicional ("SE E SOMENTE SE" — símbolo $\leftrightarrow$)
- **Intuição prática:** Diferente da via de mão única (`p → q`), o bicondicional é uma **via de mão dupla** (`p → q` e ao mesmo tempo `q → p`): *"Você entra no prédio **se e somente se** apresentar a credencial."* Significa que credencial garante entrada (`p → q`) **e** entrada só ocorre com credencial (`q → p`).
- **Regra de ouro:** Os dois lados funcionam como **irmãos gêmeos (espelho)**. O bicondicional só é **Verdadeiro quando as duas partes têm o MESMO valor lógico** (`V ↔ V = V` e `F ↔ F = V`). Se um lado for `V` e o outro `F`, dá **`F`**!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DUELO CONDICIONAL (`→`) × BICONDICIONAL (`↔`) NA PRÁTICA</span>
    </div>
    <span class="edu-comp-badge">Mão Única vs. Mão Dupla</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-amber">Se 2 + 2 = 5 (`F`), então Brasília é a capital do Brasil (`V`).</mark></div>
      <div class="edu-ex-note">No condicional (`→`), antecedente `F` com consequente `V` é <strong>VERDADEIRO</strong> (`V`) — não houve `V → F`.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose">2 + 2 = 5 (`F`) se e somente se Brasília é a capital do Brasil (`V`).</mark></div>
      <div class="edu-ex-note">No bicondicional (`↔`), os valores são diferentes (`F` e `V`), então a proposição composta é <strong>FALSA</strong> (`F`)!</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-emerald">10 é ímpar (`F`) se e somente se a Lua é um planeta (`F`).</mark></div>
      <div class="edu-ex-note">Mesmo valor lógico dos dois lados (`F` com `F`): irmãos iguais no bicondicional → resultado <strong>VERDADEIRO</strong> (`V`)!</div>
    </div>
  </div>
</div>

Veja os 5 conectivos reunidos em um único mapa de consulta rápida:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 1: OS 5 CONECTIVOS E SUAS REGRAS DE OURO</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 320" class="w-full h-auto" role="img" aria-label="Mapa comparativo dos cinco conectivos lógicos: conjunção, disjunção inclusiva, disjunção exclusiva, condicional e bicondicional com símbolo, conectivo e caso crítico">
    <rect x="0" y="0" width="760" height="320" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Resumo Visual: Qual Combinação Decide Cada Conectivo?</text>

    <!-- Card 1: E -->
    <rect x="20" y="46" width="136" height="218" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="2" />
    <text x="88" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">Conjunção</text>
    <text x="88" y="96" text-anchor="middle" font-size="22" font-weight="700" fill="#4f46e5">p ∧ q</text>
    <text x="88" y="118" text-anchor="middle" font-size="12" fill="#4338ca">"e" / "mas"</text>
    <line x1="34" y1="132" x2="142" y2="132" stroke="#c7d2fe" stroke-width="1.5" />
    <text x="88" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Só é V em:</text>
    <rect x="40" y="166" width="96" height="28" rx="6" fill="#10b981" />
    <text x="88" y="185" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">V ∧ V = V</text>
    <text x="88" y="218" text-anchor="middle" font-size="10.5" fill="#475569">Faltou uma chave?</text>
    <text x="88" y="234" text-anchor="middle" font-size="10.5" fill="#475569">Cofre fecha (F)</text>

    <!-- Card 2: OU -->
    <rect x="166" y="46" width="136" height="218" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2" />
    <text x="234" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">Disj. Inclusiva</text>
    <text x="234" y="96" text-anchor="middle" font-size="22" font-weight="700" fill="#059669">p ∨ q</text>
    <text x="234" y="118" text-anchor="middle" font-size="12" fill="#047857">"ou"</text>
    <line x1="180" y1="132" x2="288" y2="132" stroke="#a7f3d0" stroke-width="1.5" />
    <text x="234" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">Só é F em:</text>
    <rect x="186" y="166" width="96" height="28" rx="6" fill="#e11d48" />
    <text x="234" y="185" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">F ∨ F = F</text>
    <text x="234" y="218" text-anchor="middle" font-size="10.5" fill="#475569">Basta 1 verdadeira</text>
    <text x="234" y="234" text-anchor="middle" font-size="10.5" fill="#475569">(V ∨ V também é V)</text>

    <!-- Card 3: OU...OU -->
    <rect x="312" y="46" width="136" height="218" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2" />
    <text x="380" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">Disj. Exclusiva</text>
    <text x="380" y="96" text-anchor="middle" font-size="22" font-weight="700" fill="#d97706">p ⊻ q</text>
    <text x="380" y="118" text-anchor="middle" font-size="12" fill="#b45309">"ou p, ou q"</text>
    <line x1="326" y1="132" x2="434" y2="132" stroke="#fde68a" stroke-width="1.5" />
    <text x="380" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Só é V quando:</text>
    <rect x="328" y="166" width="104" height="28" rx="6" fill="#d97706" />
    <text x="380" y="185" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">DIFERENTES</text>
    <text x="380" y="218" text-anchor="middle" font-size="10.5" fill="#475569">V ⊻ F = V | F ⊻ V = V</text>
    <text x="380" y="234" text-anchor="middle" font-size="10.5" fill="#475569">Iguais (VV/FF) → F</text>

    <!-- Card 4: SE...ENTÃO -->
    <rect x="458" y="46" width="136" height="218" rx="10" fill="#fff1f2" stroke="#f43f5e" stroke-width="2" />
    <text x="526" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">Condicional</text>
    <text x="526" y="96" text-anchor="middle" font-size="22" font-weight="700" fill="#e11d48">p → q</text>
    <text x="526" y="118" text-anchor="middle" font-size="12" fill="#be123c">"se p, então q"</text>
    <line x1="472" y1="132" x2="580" y2="132" stroke="#fecdd3" stroke-width="1.5" />
    <text x="526" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">Só é F em:</text>
    <rect x="478" y="166" width="96" height="28" rx="6" fill="#e11d48" />
    <text x="526" y="185" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">V → F = F</text>
    <text x="526" y="218" text-anchor="middle" font-size="10.5" fill="#475569">"Vera Fischer"</text>
    <text x="526" y="234" text-anchor="middle" font-size="10.5" fill="#475569">p=Sufic. | q=Necess.</text>

    <!-- Card 5: SE E SOMENTE SE -->
    <rect x="604" y="46" width="136" height="218" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2" />
    <text x="672" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#075985">Bicondicional</text>
    <text x="672" y="96" text-anchor="middle" font-size="22" font-weight="700" fill="#0284c7">p ↔ q</text>
    <text x="672" y="118" text-anchor="middle" font-size="11.5" fill="#0369a1">"se e somente se"</text>
    <line x1="618" y1="132" x2="726" y2="132" stroke="#bae6fd" stroke-width="1.5" />
    <text x="672" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">Só é V quando:</text>
    <rect x="622" y="166" width="100" height="28" rx="6" fill="#0284c7" />
    <text x="672" y="185" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">IGUAIS</text>
    <text x="672" y="218" text-anchor="middle" font-size="10.5" fill="#475569">V ↔ V = V | F ↔ F = V</text>
    <text x="672" y="234" text-anchor="middle" font-size="10.5" fill="#475569">Opostos → F</text>

    <rect x="20" y="274" width="720" height="32" rx="8" fill="#e2e8f0" />
    <text x="380" y="294" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">Negação (~p) apenas vira o valor: ~V = F e ~F = V  |  Dupla negação: ~(~p) ≡ p</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 1**
> 1. Só é **proposição lógica** a frase declarativa com verbo e sujeito fechado que aceita julgamento `V` ou `F` — perguntas, ordens, exclamações, frases sem verbo, **sentenças abertas** (com $x$ ou *"ele"* solto) e paradoxos ficam de fora.
> 2. A Lógica Clássica repousa em Identidade, Não Contradição (`p` e `~p` não coexistem) e Terceiro Excluído/Bivalência (`V` ou `F`, sem meio-termo).
> 3. Cada conectivo tem um gatilho único: **E (`∧`)** só é `V` em `VV`; **OU (`∨`)** só é `F` em `FF`; **OU...OU (`⊻`)** só é `V` quando diferentes; **SE...ENTÃO (`→`)** só é `F` em `V → F` (*Vera Fischer*); **SE E SOMENTE SE (`↔`)** só é `V` quando iguais.

---

### 🛑 Checkpoints do Eixo 1 (Fixação Imediata)

### Questão 01
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Durante uma capacitação para novos servidores do setor de protocolo em Birigui, o instrutor apresentou quatro frases extraídas de documentos internos para treinar a identificação de proposições lógicas completas:

I. *"O requerimento foi protocolado no prazo regulamentar."*
II. *"Arquive imediatamente essas guias no armário central!"*
III. *"A variável $y$ representa um número inteiro maior que 10."*
IV. *"Cinco é menor que dois."*

Considerando os princípios lógicos que delimitam uma proposição fechada, assinale a alternativa CORRETA:

(A) Apenas as frases I e II constituem proposições lógicas válidas.
(B) Apenas as frases I e IV constituem proposições lógicas válidas.
(C) Apenas as frases I, III e IV constituem proposições lógicas válidas.
(D) Apenas as frases II e III constituem proposições lógicas válidas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:**
  - **Item I (É proposição):** Frase declarativa, com verbo e sentido fechado; pode ser julgada `V` ou `F`.
  - **Item II (NÃO é proposição):** Frase imperativa/ordem (*"Arquive..."*); ordens não possuem valor lógico.
  - **Item III (NÃO é proposição):** Sentença aberta; como $y$ é uma variável não especificada (sem quantificador nem valor atribuído), a frase não pode ser carimbada como `V` ou `F`.
  - **Item IV (É proposição):** Frase declarativa fechada cujo valor lógico pode ser julgado com precisão — mesmo sendo **falsa** (`F`), continua sendo perfeitamente uma proposição lógica!
- **(A), (C) e (D) ERRADAS:** Misturam frases imperativas (II) ou sentenças abertas com variável indefinida (III) entre as proposições válidas.
</details>

### Questão 02
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Sejam as proposições simples $p$: *"Brasília é a capital do Brasil"* (valor lógico Verdadeiro) e $q$: *"O mês de abril possui 31 dias"* (valor lógico Falso). A partir dessas duas proposições, um analista formulou quatro proposições compostas em um exercício de triagem:

1. $p \land q$
2. $p \lor q$
3. $p \to q$
4. $q \leftrightarrow \sim p$

A sequência dos valores lógicos dessas quatro proposições compostas, de 1 a 4, é respectivamente:

(A) V – V – F – F.
(B) F – V – V – F.
(C) F – F – F – V.
(D) F – V – F – V.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA (F – V – F – V):** Substituindo $p = V$, $q = F$ e $\sim p = F$:
  1. $p \land q \implies V \land F = \mathbf{F}$ (na conjunção `E`, basta uma falsa para tudo ser `F`).
  2. $p \lor q \implies V \lor F = \mathbf{V}$ (na disjunção inclusiva `OU`, basta uma verdadeira para dar `V`).
  3. $p \to q \implies V \to F = \mathbf{F}$ (caso clássico da "Vera Fischer": antecedente `V` com consequente `F` torna o condicional `F`).
  4. $q \leftrightarrow \sim p \implies F \leftrightarrow F = \mathbf{V}$ (no bicondicional, valores lógicos **iguais** — ambos falsos — resultam em `V`).
- **(A), (B) e (C) ERRADAS:** Erram a combinação da condicional `V → F = F` ou do bicondicional com dois lados falsos (`F ↔ F = V`).
</details>

### Questão 03
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Considere verdadeira a regra interna da Secretaria de Administração: *"O servidor recebe a gratificação de atendimento **somente se** concluir o curso de Protocolo Digital"*. Seja $G$ a proposição *"O servidor recebe a gratificação de atendimento"* e $C$ a proposição *"O servidor conclui o curso de Protocolo Digital"*.

Traduzindo corretamente essa exigência normativa para a linguagem da lógica proposicional, assinale a alternativa CORRETA:

(A) A expressão equivale a $G \to C$, sendo concluir o curso condição necessária para receber a gratificação.
(B) A expressão equivale a $C \to G$, sendo concluir o curso condição necessária para receber a gratificação.
(C) A expressão equivale a $G \to C$, sendo concluir o curso condição suficiente para receber a gratificação.
(D) A expressão equivale a $C \to G$, sendo receber a gratificação condição necessária para concluir o curso.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Em *"P **somente se** Q"*, o termo após *"somente se"* é um pré-requisito obrigatório (**condição necessária**): você não consegue $G$ sem que $C$ tenha acontecido. Portanto, toda vez que $G$ ocorre, $C$ obrigatoriamente ocorreu ($G \to C$). Nessa seta, quem está à esquerda ($G$) é condição suficiente e quem está na ponta ($C$) é **condição necessária**.
- **(B) e (D) ERRADAS:** Invertem o sentido para $C \to G$ (*"Se concluir o curso, então recebe"*), o que não está garantido — concluir o curso é obrigatório, mas não garante sozinho a gratificação.
- **(C) ERRADA:** A escrita simbólica $G \to C$ está certa, mas chama $C$ (consequente) de condição suficiente quando o consequente é sempre **condição necessária**.
</details>

---

## EIXO 2: Tabela-Verdade nos Bastidores — Construção Passo a Passo, Precedência e Classificação

### 1. O que é a Tabela-Verdade e de onde vem a fórmula $2^n$ linhas?

Muita gente olha uma Tabela-Verdade pronta cheia de letras `V` e `F` e pensa que precisa decorar o padrão de preenchimento. Não precisa! A Tabela-Verdade faz apenas uma coisa no mundo real: **testa todos os cenários possíveis ao mesmo tempo**, como simular todas as posições dos interruptores da casa para ver quando a lâmpada da sala acende.

Por que o número de linhas cresce seguindo exatamente a potência **$2^n$** (onde $n$ é a quantidade de **proposições simples DISTINTAS** da frase)?
Pelo Princípio da Bivalência (Eixo 1), cada proposição distinta só pode assumir **$2$ estados** (`V` ou `F`):
- **1 proposição ($n = 1$, apenas $p$):** são **$2^1 = 2$ cenários** (`V` e `F`).
- **2 proposições distintas ($n = 2$, letras $p$ e $q$):** para cada um dos $2$ estados de $p$, a letra $q$ pode combinar com outros $2$ estados $\Rightarrow 2 \times 2 = 2^2 = \mathbf{4\text{ linhas}}$.
- **3 proposições distintas ($n = 3$, letras $p, q, r$):** cada combinação de $(p, q)$ abre mais $2$ ramos para $r$ $\Rightarrow 2 \times 2 \times 2 = 2^3 = \mathbf{8\text{ linhas}}$.
- **4 proposições distintas ($n = 4$):** $2^4 = \mathbf{16\text{ linhas}}$.

> [!WARNING]
> **Pegadinha clássica da contagem de linhas:**
> Na expressão `~(p ∧ q) → (~p ∨ p)`, quantas linhas tem a Tabela-Verdade?
> Embora a letra $p$ apareça **três vezes** e exista negação `~p`, **quantas proposições simples DISTINTAS** existem na fórmula? Apenas **duas** ($p$ e $q$)! Logo, $n = 2 \implies 2^2 = \mathbf{4\text{ linhas}}$ — jamais $2^3$ ou $2^4$! Repetir uma letra ou negá-la não cria nova coluna de interruptor independente.

##### Padrão organizado para preencher as colunas iniciais sem esquecer nenhum caso
Para não repetir nem pular nenhuma combinação ao montar a tabela no rascunho, use o padrão da **metade-em-metade**:
- Em **4 linhas ($p, q$):**
  - Coluna $p$: metade `V`, metade `F` $\rightarrow$ **`V, V, F, F`**
  - Coluna $q$: alterna de $1$ em $1$ $\rightarrow$ **`V, F, V, F`**
- Em **8 linhas ($p, q, r$):**
  - Coluna $p$: $4$ `V`, $4$ `F`
  - Coluna $q$: $2$ `V`, $2$ `F`, $2$ `V`, $2$ `F`
  - Coluna $r$: `V, F, V, F, V, F, V, F`

---

### 2. Ordem de Precedência dos Conectivos (A Ordem das Contas nas Frases)

Na Semana 01, aprendemos que em $2 + 3 \times 4$ resolvemos primeiro a multiplicação, e não da esquerda para a direita. Com os conectivos lógicos é exatamente igual! Se uma fórmula não tiver parênteses separando tudo, você **tem uma fila de prioridade obrigatória** para calcular:

1. **`( ... )` Parênteses / Colchetes:** de dentro para fora (sempre primeiro!).
2. **`~` Negação:** cola apenas na proposição ou no bloco imediatamente seguinte.
3. **`∧` Conjunção (`E`) e `∨` Disjunção (`OU`):** na ausência de parênteses, avaliam-se após a negação *(obs.: entre `∧` e `∨` juntos sem parênteses, recomenda-se sempre usar parênteses para evitar ambiguidade, embora muitos manuais deem leve prioridade ao `∧`)*.
4. **`→` Condicional (`SE... ENTÃO`):** vem depois de `~`, `∧` e `∨`. Por isso, `p ∧ q → r` significa `(p ∧ q) → r`, e não `p ∧ (q → r)`.
5. **`↔` Bicondicional (`SE E SOMENTE SE`):** é sempre o **último** a ser resolvido (o conectivo principal quando não houver parênteses externos).

---

### 3. Desmontando 2 Tabelas-Verdade Completas nos Bastidores

Para dominar de verdade, vamos construir **duas tabelas inteiras passo a passo**, como uma conta armada no rascunho — sem pular nenhuma coluna intermediária.

#### Exemplo Guiado 1 — Provando nos bastidores por que $\sim(p \land q)$ gera $\sim p \lor \sim q$

Observe cada coluna construída na ordem exata de precedência:
- Primeiro resolvemos os parênteses `(p ∧ q)`, depois negamos o resultado para obter `~(p ∧ q)`.
- Separadamente, montamos `~p`, depois `~q`, e por fim juntamos os dois com `OU` (`~p ∨ ~q`).

```text
Linha |  p  |  q  | (p ∧ q) | ~(p ∧ q) || ~p | ~q | (~p ∨ ~q)
------+-----+-----+---------+----------++----+----+-----------
  1   |  V  |  V  |    V    |    F     || F  | F  |     F
  2   |  V  |  F  |    F    |    V     || F  | V  |     V
  3   |  F  |  V  |    F    |    V     || V  | F  |     V
  4   |  F  |  F  |    F    |    V     || V  | V  |     V
```

Olhe atentamente para a coluna **`~(p ∧ q)`** e compare com a coluna **`(~p ∨ ~q)`**:
Linha 1 (`F` e `F`), Linha 2 (`V` e `V`), Linha 3 (`V` e `V`), Linha 4 (`V` e `V`)! Elas são **idênticas em todas as 4 situações possíveis**. Você acabou de provar por conta própria a **1ª Lei de De Morgan** que usaremos no Eixo 3!

#### Exemplo Guiado 2 — Construindo `(p → q) ↔ (~q → ~p)`

Agora vamos montar uma bicondicional comparando a frase normal `p → q` com a sua irmã invertida e negada `~q → ~p`:

```text
Linha |  p  |  q  | ~q | ~p | (p → q) | (~q → ~p) | (p → q) ↔ (~q → ~p)
------+-----+-----+----+----+---------+-----------+---------------------
  1   |  V  |  V  | F  | F  |    V    |     V     |          V
  2   |  V  |  F  | V  | F  |    F    |     F     |          V
  3   |  F  |  V  | F  | V  |    V    |     V     |          V
  4   |  F  |  F  | V  | V  |    V    |     V     |          V
```

Preste atenção na Linha 2 (`p = V, q = F`):
- Na coluna `(p → q)`: `V → F = F`.
- Na coluna `(~q → ~p)`: `~q` é `V` e `~p` é `F`, logo `V → F = F` também!
- No passo final (`↔`): como os dois lados valem **`F` e `F` (iguais!)**, o resultado do bicondicional é **`V`**! A última coluna ficou `V, V, V, V`.

---

### 4. Classificação da Coluna Final: Tautologia, Contradição e Contingência

Quando terminamos de preencher a **última coluna** da Tabela-Verdade de uma proposição composta, só existem **três nomes possíveis** para o resultado final. Vamos ver **um por vez** com seu exemplo imediato:

1. **<mark class="hl-emerald">Tautologia</mark> (Sempre Verdadeira):**
   A coluna final resulta exclusivamente em **`V`** em todas as linhas possíveis — não importa se as peças simples são `V` ou `F`, a frase inteira nunca falha.
   *Exemplo prático:* *"Hoje vai chover **ou** hoje não vai chover"* ($p \lor \sim p$). Se chover (`V ∨ F = V`); se não chover (`F ∨ V = V`). É sempre verdade! O próprio exemplo `(p → q) ↔ (~q → ~p)` acima também fechou `V, V, V, V`, logo é uma tautologia!

2. **<mark class="hl-rose">Contradição</mark> (Sempre Falsa):**
   A coluna final resulta exclusivamente em **`F`** em todas as linhas possíveis — é logicamente impossível que aconteça.
   *Exemplo prático:* *"O candidato foi aprovado **e** o candidato não foi aprovado"* ($p \land \sim p$). Como um lado é `V` e o outro obrigatoriamente é `F`, na conjunção `E` teremos sempre `V ∧ F = F` ou `F ∧ V = F`. Nunca dá verdadeiro!

3. **<mark class="hl-amber">Contingência</mark> (Pode ser V ou F):**
   A coluna final apresenta **pelo menos um `V` e pelo menos um `F`** misturados. O resultado *depende* do valor real de cada proposição simples no dia.
   *Exemplo prático:* `p ∧ q` (dá `V` na linha 1 e `F` nas linhas 2, 3 e 4) ou `p → q` (`F` na linha 2 e `V` nas demais).

---

### 5. Atalho de Prova: Engenharia Reversa na Tabela-Verdade (Sem Montar 8 Linhas!)

Muitas questões difíceis de concurso trazem 3 ou 4 proposições combinadas e dizem no enunciado: **"Sabe-se que a proposição composta abaixo é FALSA (ou VERDADEIRA)."**

Você **NÃO** deve montar uma tabela de 8 ou 16 linhas! Use a **Engenharia Reversa** (parecida com o Princípio da Reversão da Semana 06): comece pelo **conectivo principal** e descubra qual é a única combinação que gera aquele resultado travado!

**Exemplo Guiado de Engenharia Reversa:**
Suponha que a banca informe que a afirmação inteira é **FALSA**:
$$(p \land \sim q) \to (r \lor s) \quad \text{é } \mathbf{F}$$

Desmontando de fora para dentro:
1. Qual é o **conectivo principal** no meio? É a seta do condicional **`→`**.
2. Quando um condicional `A → B` é **FALSO**? **Em um único caso na vida**: quando o bloco inteiro da esquerda é **`V`** e o bloco inteiro da direita é **`F`**!
   - Bloco esquerdo: $(p \land \sim q) = \mathbf{V}$
   - Bloco direito: $(r \lor s) = \mathbf{F}$
3. Agora abrimos cada bloco sozinho:
   - Na esquerda, temos uma conjunção `E` que deu **`V`**: isso só acontece quando os dois lados são `V`! Logo, **$p = \mathbf{V}$** e $\sim q = \mathbf{V} \implies$ **$q = \mathbf{F}$**.
   - Na direita, temos um `OU` (`∨`) que deu **`F`**: isso só acontece quando os dois lados são `F`! Logo, **$r = \mathbf{F}$** e **$s = \mathbf{F}$**.
4. Pronto! Em menos de 20 segundos, sem tabela gigante, descobrimos com 100% de certeza que: **$p = V$, $q = F$, $r = F$ e $s = F$**.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 2: MÁQUINA DA TABELA-VERDADE</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 285" class="w-full h-auto" role="img" aria-label="Diagrama da máquina da tabela-verdade mostrando cálculo 2 elevado a n linhas, fila de precedência dos conectivos e semáforo de tautologia, contingência e contradição">
    <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Engrenagem Completa da Tabela-Verdade</text>

    <!-- Bloco 1: 2^n -->
    <rect x="20" y="44" width="220" height="222" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="2" />
    <text x="130" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#3730a3">1. Quantas Linhas? (2ⁿ)</text>
    <text x="130" y="88" text-anchor="middle" font-size="11" fill="#4338ca">n = proposições distintas</text>
    <rect x="38" y="102" width="184" height="30" rx="6" fill="#ffffff" stroke="#a5b4fc" />
    <text x="130" y="121" text-anchor="middle" font-size="12" fill="#1e293b">n = 1 (p) → 2¹ = 2 linhas</text>
    <rect x="38" y="140" width="184" height="30" rx="6" fill="#ffffff" stroke="#a5b4fc" />
    <text x="130" y="159" text-anchor="middle" font-size="12" fill="#1e293b">n = 2 (p, q) → 2² = 4 linhas</text>
    <rect x="38" y="178" width="184" height="30" rx="6" fill="#ffffff" stroke="#a5b4fc" />
    <text x="130" y="197" text-anchor="middle" font-size="12" fill="#1e293b">n = 3 (p, q, r) → 2³ = 8 linhas</text>
    <text x="130" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Repetir p ou ~p NÃO</text>
    <text x="130" y="247" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">aumenta o valor de n!</text>

    <!-- Bloco 2: Precedência -->
    <rect x="260" y="44" width="236" height="222" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2" />
    <text x="378" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">2. Ordem de Cálculo</text>
    <text x="378" y="88" text-anchor="middle" font-size="11" fill="#b45309">De cima para baixo</text>
    <rect x="280" y="100" width="196" height="26" rx="5" fill="#fef3c7" stroke="#f59e0b" />
    <text x="378" y="117" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">1º) Parênteses ( ... )</text>
    <rect x="280" y="132" width="196" height="26" rx="5" fill="#ffffff" stroke="#fcd34d" />
    <text x="378" y="149" text-anchor="middle" font-size="11.5" fill="#1e293b">2º) Negação ( ~ )</text>
    <rect x="280" y="164" width="196" height="26" rx="5" fill="#ffffff" stroke="#fcd34d" />
    <text x="378" y="181" text-anchor="middle" font-size="11.5" fill="#1e293b">3º) Conjunção ( ∧ ) e Disj. ( ∨ )</text>
    <rect x="280" y="196" width="196" height="26" rx="5" fill="#ffffff" stroke="#fcd34d" />
    <text x="378" y="213" text-anchor="middle" font-size="11.5" fill="#1e293b">4º) Condicional ( → )</text>
    <rect x="280" y="228" width="196" height="26" rx="5" fill="#ffffff" stroke="#fcd34d" />
    <text x="378" y="245" text-anchor="middle" font-size="11.5" fill="#1e293b">5º) Bicondicional ( ↔ )</text>

    <!-- Bloco 3: Coluna Final -->
    <rect x="516" y="44" width="224" height="222" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2" />
    <text x="628" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">3. Coluna Final</text>
    <rect x="534" y="88" width="188" height="50" rx="7" fill="#d1fae5" stroke="#059669" />
    <text x="628" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">TAUTOLOGIA</text>
    <text x="628" y="126" text-anchor="middle" font-size="11" fill="#047857">Tudo V (V, V, V, V)</text>
    <rect x="534" y="148" width="188" height="50" rx="7" fill="#fef3c7" stroke="#d97706" />
    <text x="628" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">CONTINGÊNCIA</text>
    <text x="628" y="186" text-anchor="middle" font-size="11" fill="#b45309">Mistura V e F (ex: V, F, V, V)</text>
    <rect x="534" y="208" width="188" height="50" rx="7" fill="#ffe4e6" stroke="#e11d48" />
    <text x="628" y="228" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">CONTRADIÇÃO</text>
    <text x="628" y="246" text-anchor="middle" font-size="11" fill="#be123c">Tudo F (F, F, F, F)</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 2**
> 1. O tamanho da Tabela-Verdade é **$2^n$**, onde $n$ conta apenas as proposições simples **diferentes** (negar ou repetir letras não cria linhas extras).
> 2. Resolva seguindo a precedência exata: **parênteses $\to$ `~` $\to$ `∧ / ∨` $\to$ `→` $\to$ `↔`**. A última coluna define o veredicto: só `V` = **Tautologia**, só `F` = **Contradição**, mista = **Contingência**.
> 3. Quando a banca der o valor final da expressão grande (especialmente se um `E` for `V`, um `OU` for `F` ou um `SE... ENTÃO` for `F`), use a **engenharia reversa** para descobrir o valor de cada letra em segundos.

---

### 🛑 Checkpoints do Eixo 2 (Fixação Imediata)

### Questão 04
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O servidor Lucas está programando as validações lógicas de um formulário eletrônico usando a proposição composta:

$$[(p \land \sim q) \to (r \lor p)] \leftrightarrow (\sim r \land q)$$

Considerando o número de proposições simples **distintas** presentes nessa expressão, quantas linhas terá a Tabela-Verdade completa necessária para testar todas as combinações de valores possíveis?

(A) A Tabela-Verdade completa possuirá exatamente 4 linhas.
(B) A Tabela-Verdade completa possuirá exatamente 6 linhas.
(C) A Tabela-Verdade completa possuirá exatamente 8 linhas.
(D) A Tabela-Verdade completa possuirá exatamente 16 linhas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Embora a expressão contenha repetições e negações ($p$, $\sim q$, $r$, $p$, $\sim r$, $q$), há apenas **$n = 3$ proposições simples distintas**: $p$, $q$ e $r$. Aplicando a fórmula do total de linhas: $2^n = 2^3 = 2 \times 2 \times 2 = \mathbf{8\text{ linhas}}$.
- **(A) ERRADA:** Corresponderia a apenas 2 proposições distintas ($2^2 = 4$).
- **(B) ERRADA:** Erro típico de multiplicar $2 \times 3 = 6$ em vez de calcular a potência $2^3$.
- **(D) ERRADA:** Erro comum de contar letras repetidas ou suas negações como variáveis independentes ($2^4 = 16$).
</details>

### Questão 05
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Ao auditar regras de segurança de acesso ao sistema municipal, a técnica Helena construiu a Tabela-Verdade das três expressões lógicas abaixo para verificar seu comportamento em todos os cenários possíveis:

I. $p \lor \sim p$
II. $(p \land q) \land \sim p$
III. $(p \land q) \to p$

Classificando a última coluna de cada Tabela-Verdade quanto a **Tautologia**, **Contradição** ou **Contingência**, assinale a alternativa CORRETA:

(A) As expressões I e III são tautologias, e a expressão II é uma contradição.
(B) Apenas a expressão I é uma tautologia, enquanto II e III são contingências.
(C) As expressões I e II são contradições, e a expressão III é uma tautologia.
(D) A expressão I é uma tautologia, enquanto II e III são ambas contradições.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Testando cada expressão em todas as linhas:
  - **I ($p \lor \sim p$):** Como $p$ e $\sim p$ têm sempre valores opostos (`V` e `F`, ou `F` e `V`), no conectivo `OU` uma delas sempre será `V` $\implies$ coluna final `V, V` (**Tautologia**).
  - **II ($(p \land q) \land \sim p$):** Exige simultaneamente que $p$ seja `V` (para $(p \land q)$ ser `V`) e que $\sim p$ seja `V` (ou seja, $p = F$). Pela Não Contradição, é impossível nas 4 linhas $\implies$ coluna final `F, F, F, F` (**Contradição**).
  - **III ($(p \land q) \to p$):** Para dar `F`, precisaríamos de $(p \land q) = V$ e $p = F$. Mas se $(p \land q) = V$, então $p$ já vale `V`! Jamais ocorre `V → F` $\implies$ coluna final `V, V, V, V` (**Tautologia**).
- **(B), (C) e (D) ERRADAS:** Deixam de reconhecer que $(p \land q) \to p$ é sempre verdadeira ou confundem II com contingência.
</details>

### Questão 06
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um sistema automatizado de triagem acusou que a proposição composta abaixo assumiu valor lógico **FALSO**:

> *"Se Ana digitou o ofício e Bruno não revisou a ata, então Carlos arquivou o processo ou Diana enviou o e-mail."*

Utilizando exclusivamente a análise lógica da Tabela-Verdade dessa afirmação composta, assinale a alternativa CORRETA sobre os valores individuais das ações:

(A) Ana não digitou o ofício e Carlos arquivou o processo.
(B) Carlos arquivou o processo e Diana enviou o e-mail.
(C) Bruno revisou a ata e Diana não enviou o e-mail.
(D) Ana digitou o ofício e Carlos não arquivou o processo.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Chamando as ações simples de $A$ (Ana digitou), $\sim B$ (Bruno não revisou), $C$ (Carlos arquivou) e $D$ (Diana enviou), a estrutura inteira é $(A \land \sim B) \to (C \lor D) = \mathbf{F}$.
  1. Como o conectivo principal é `→` e deu **Falso**, estamos obrigatoriamente no caso `V → F`:
     - Antecedente: $(A \land \sim B) = \mathbf{V}$
     - Consequente: $(C \lor D) = \mathbf{F}$
  2. No antecedente (`E` verdadeiro), ambos são verdadeiros: **$A = V$** (*Ana digitou o ofício*) e **$\sim B = V$** (*Bruno não revisou a ata*, logo $B = F$).
  3. No consequente (`OU` falso), ambos são falsos: **$C = F$** (*Carlos não arquivou o processo*) e **$D = F$** (*Diana não enviou o e-mail*).
  Portanto, ambas as partes da letra (D) são verdadeiras!
- **(A), (B) e (C) ERRADAS:** Contradizem diretamente os valores determinados por `V → F = F` ($A = V$, $B = F$, $C = F$, $D = F$).
</details>

---

## EIXO 3: Negações (Leis de De Morgan) e Equivalências Lógicas — Reescrever sem Mudar a Verdade

### 1. Negação × Equivalência: A Diferença que Ninguém Pode Confundir

Antes de decorar qualquer regrinha, entenda a diferença entre essas duas operações — porque em prova a banca oferece uma **equivalência** como distrator quando pediu uma **negação** (e vice-versa!):

- **<mark class="hl-rose">Negação</mark> ($\sim P$):** É o **oposto exato** da frase original. Na Tabela-Verdade, onde a frase original era `V`, a negação vira `F`; onde era `F`, vira `V`. Muda 100% o sentido de verdade!
- **<mark class="hl-emerald">Equivalência</mark> ($P \equiv Q$):** É uma **reescrita com outra roupa**. Você troca o conectivo ou inverte a ordem, mas a coluna final da Tabela-Verdade continua **exatamente idêntica** à original. Se a original era `V`, a equivalente também é `V`.

---

### 2. Negações — Uma por Vez, com Prova Lógica e Certo × Errado

#### Caso 1 — Negação do "E" (`~(p ∧ q) ≡ ~p ∨ ~q`) — 1ª Lei de De Morgan

Por que não basta negar as duas palavras mantendo o `"e"`?
Imagine que seu chefe diga: *"Para ganhar o abono, você precisa **chegar no horário (`p`) E entregar o relatório (`q`)**."*
Para provar que alguém **NÃO** cumpriu essa regra (negar a afirmação!), você precisa provar que ela falhou nas duas coisas ao mesmo tempo? **Não!** Basta provar que **ou** não chegou no horário, **ou** não entregou o relatório!
Por isso, o matemático Augustus De Morgan formalizou a regra de ouro:

> **1ª Lei de De Morgan:** $\sim(p \land q) \equiv \sim p \lor \sim q$  
> *"Nega a primeira, **troca o `E` por `OU`**, e nega a segunda."*

*(Já provamos essa igualdade coluna por coluna no Eixo 2!)*

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>1ª LEI DE DE MORGAN NA PRÁTICA: NEGAR O "E"</span>
    </div>
    <span class="edu-comp-badge">Certo × Errado</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Frase original:</strong> <mark class="hl-indigo">Bruno é alto</mark> <mark class="hl-purple">e</mark> <mark class="hl-sky">Carlos não é careca</mark>.</div>
      <div class="edu-ex-note"><mark class="hl-emerald"><strong>CERTO:</strong></mark> Bruno <strong>não</strong> é alto <strong>ou</strong> Carlos <strong>é</strong> careca. (Negou as duas e trocou <code>E</code> por <code>OU</code>; como "não é careca" já tinha "não", sua negação limpa é "é careca" — dupla negação!)</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose"><strong>ERRADO (armadilha):</strong></mark> Bruno não é alto <strong>e</strong> Carlos é careca.</div>
      <div class="edu-ex-note">Esqueceu de trocar o <code>E</code> por <code>OU</code>! Se Bruno for baixo e Carlos continuar não sendo careca, a frase original já foi negada mesmo sem ambos falharem juntos.</div>
    </div>
  </div>
</div>

---

#### Caso 2 — Negação do "OU" (`~(p ∨ q) ≡ ~p ∧ ~q`) — 2ª Lei de De Morgan

Agora inverta a lógica! A vaga diz: *"Exige experiência em **protocolo (`p`) OU arquivo (`q`)**."*
Quando uma pessoa **NÃO** cumpre essa regra flexível? Quando ela **não tem protocolo E também não tem arquivo** — ou seja, quando os dois falham ao mesmo tempo!

> **2ª Lei de De Morgan:** $\sim(p \lor q) \equiv \sim p \land \sim q$  
> *"Nega a primeira, **troca o `OU` por `E`**, e nega a segunda."*

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>2ª LEI DE DE MORGAN NA PRÁTICA: NEGAR O "OU"</span>
    </div>
    <span class="edu-comp-badge">Certo × Errado</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Frase original:</strong> <mark class="hl-indigo">A portaria entra em vigor hoje</mark> <mark class="hl-purple">ou</mark> <mark class="hl-sky">o edital será adiado</mark>.</div>
      <div class="edu-ex-note"><mark class="hl-emerald"><strong>CERTO:</strong></mark> A portaria <strong>não</strong> entra em vigor hoje <strong>e</strong> o edital <strong>não</strong> será adiado. (Negou as duas e trocou <code>OU</code> por <code>E</code>).</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose"><strong>ERRADO (armadilha):</strong></mark> A portaria não entra em vigor hoje <strong>ou</strong> o edital não será adiado.</div>
      <div class="edu-ex-note">Manteve o <code>OU</code>! Basta uma parte falhar no `OU` para a original ainda sobreviver se a outra for `V`. Para destruir o `OU`, você precisa derrubar os dois com `E`.</div>
    </div>
  </div>
</div>

---

#### Caso 3 — Negação do Condicional (`~(p → q) ≡ p ∧ ~q`) — A Famosa Regra do "MANÉ"

Voltemos à nossa promessa no Eixo 1:
*"**Se** eu passar no concurso ($p$), **então** pago o jantar ($q$)."*

Como você **desmascara** essa pessoa (prova que a promessa dela é **falsa**)?
A única linha em toda a Tabela-Verdade onde $p \to q$ dá **Falso (`F`)** é a linha da *Vera Fischer*: **$p$ aconteceu (`V`) E $q$ não aconteceu (`F`)**! Ou seja: *"Eu passei no concurso **e** não paguei o jantar."*

Daí nasce o mnemônico mais valioso dos concursos: **Regra do MANÉ**!

> **Negação de $p \to q$ (Regra do MANÉ):** $\sim(p \to q) \equiv p \land \sim q$  
> **MA**ntém a primeira parte como está, troca o **`Se... então`** por **`E`**, e **NE**ga a segunda parte!

> [!CAUTION]
> **O erro nº 1 dos candidatos ao negar "Se..., então...":**
> **NEGAR uma condicional JAMAIS produz outro "Se..., então..."!** Se a questão pediu a **NEGAÇÃO** de *"Se chover, então não vou trabalhar"*, riscar imediatamente qualquer alternativa que comece com *"Se..."* já elimina 2 ou 3 armadilhas! A negação de `p → q` usa o conectivo **`E`**: *"Choveu **e** fui trabalhar."*

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>NEGAÇÃO DA CONDICIONAL (`MANÉ`): MANTÉM A 1ª + E + NEGA A 2ª</span>
    </div>
    <span class="edu-comp-badge">Certo × Errado</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Frase original:</strong> Se <mark class="hl-indigo">o protocolo abrir</mark>, então <mark class="hl-sky">o documento não atrasa</mark>.</div>
      <div class="edu-ex-note"><mark class="hl-emerald"><strong>CERTO (`p ∧ ~q`):</strong></mark> O protocolo abriu <strong>e</strong> o documento atrasou. (Manteve a 1ª exatamente igual, colocou <code>E</code>, e negou *"não atrasa"* virando *"atrasou"*).</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose"><strong>ERRADO (confundiu com Equivalência):</strong></mark> Se o protocolo não abrir, então o documento atrasa.</div>
      <div class="edu-ex-note">Manteve `Se... então...`! Quem pede negação da condicional obrigatoriamente troca pela conjunção `E` (a regra `MANÉ`).</div>
    </div>
  </div>
</div>

---

#### Caso 4 — Negação do Bicondicional (`↔`) e do "OU... OU..." (`⊻`)

Lembra que no Eixo 1 eles são opostos exatos?
- O **Bicondicional (`↔`)** é `V` quando as duas entradas são **IGUAIS** (`VV` ou `FF`), e `F` quando são **DIFERENTES**.
- A **Disjunção Exclusiva (`⊻`)** é `V` quando as duas entradas são **DIFERENTES**, e `F` quando são **IGUAIS**.

Logo, um é exatamente a negação do outro!
- $\sim(p \leftrightarrow q) \equiv p \veebar q$ (ou então $(p \land \sim q) \lor (\sim p \land q)$).
- $\sim(p \veebar q) \equiv p \leftrightarrow q$.
*Exemplo:* Negação de *"Vou ao teatro se e somente se chover"* $\equiv$ *"**Ou** vou ao teatro **ou** chove"* (também pode aparecer como *"Vou ao teatro e não chove, ou não vou ao teatro e chove"*).

---

#### Caso 5 — Negação dos Quantificadores (`TODO`, `ALGUM`, `NENHUM`)

Para negar frases com quantidades lógicas, pense com bom senso de fiscal:
- Quando alguém afirma **"TODOS os processos têm capa azul"**, você precisa pintar todas as capas de vermelho para provar que essa frase é mentira? **Claro que não!** Basta encontrar **UM ÚNICO processo** sem capa azul que a afirmação *"todos têm"* já desabou!
- E quando alguém afirma **"NENHUM estagiário chegou atrasado"**, basta encontrar **UM ÚNICO estagiário** que chegou atrasado para desmentir o *"nenhum"*!

| Quantificador Original | Para NEGAR, troque por... | Exemplo Prático da Negação Correta | Armadilha Fatal (ERRADO!) |
| :--- | :--- | :--- | :--- |
| **TODO** $A$ é $B$ *(universal afirmativo)* | **ALGUM / PELO MENOS UM / EXISTE** $A$ que **NÃO** é $B$ | Original: *"Todos os alunos foram aprovados."* $\rightarrow$ Negação: **"Pelo menos um aluno não foi aprovado."** | Dizer *"Nenhum aluno foi aprovado"* ou *"Todos não foram aprovados"* — exagero! |
| **NENHUM** $A$ é $B$ *(universal negativo)* | **ALGUM / PELO MENOS UM / EXISTE** $A$ que **É** $B$ | Original: *"Nenhum servidor faltou."* $\rightarrow$ Negação: **"Existe pelo menos um servidor que faltou."** | Dizer *"Todos os servidores faltaram"* — exagero! |
| **ALGUM** $A$ é $B$ *(existencial afirmativo)* | **NENHUM** $A$ é $B$ *(ou **Todo** $A$ não é $B$)* | Original: *"Algum documento está rasgado."* $\rightarrow$ Negação: **"Nenhum documento está rasgado."** | Dizer *"Algum documento não está rasgado"* (ambas podem ser `V` juntas!). |
| **ALGUM** $A$ **NÃO** é $B$ *(existencial negativo)* | **TODO** $A$ é $B$ | Original: *"Algum relatório não foi assinado."* $\rightarrow$ Negação: **"Todo relatório foi assinado."** | Dizer *"Nenhum relatório foi assinado"*. |

*(Dica mnemônica rápida: **TODO** e **NENHUM** se negam com **PELO MENOS UM / ALGUM**; **ALGUM** e **ALGUM NÃO** se negam com **NENHUM** e **TODO**! Jamais negue "Todo" trocando direto por "Nenhum", pois se metade da sala passar e metade reprovar, tanto "Todos passaram" quanto "Nenhum passou" seriam falsas ao mesmo tempo!)*

---

### 3. As 2 Equivalências Campeãs do Condicional (`p → q`)

Quando a banca pede **"uma afirmação logicamente EQUIVALENTE"** a `Se p, então q`, ela **NÃO** quer a negação (`MANÉ`). Ela quer uma **segunda frase que tenha exatamente o mesmo valor lógico em todas as 4 linhas da Tabela-Verdade**! Existem apenas **duas grandes equivalentes** do condicional que caem em 95% das provas:

#### Equivalência 1 — A Contrapositiva (`p → q ≡ ~q → ~p`): "Volta Negando"

Imagine uma lei municipal verdadeira:
> *"Se você mora em **Birigui (`p`)**, então você mora no **Estado de São Paulo (`q`)**."*

Pense na lógica espacial dessa frase: se todo morador de Birigui está dentro do Estado de São Paulo, o que podemos afirmar com 100% de certeza sobre uma pessoa que **NÃO mora no Estado de São Paulo (`~q`)**?
Ela **OBRIGATORIAMENTE não mora em Birigui (`~p`)**! Já uma pessoa que mora no Estado de São Paulo (`q`) pode muito bem morar em Araçatuba ou Campinas — não precisa morar em Birigui (`q → p` é falsa!). E quem não mora em Birigui (`~p`) pode muito bem morar em Penápolis dentro de SP (`~p → ~q` também é falsa!).

Daí sai a regra cristalina da **Contrapositiva**:

> **Equivalência Contrapositiva:** $p \to q \equiv \sim q \to \sim p$  
> *"Mantém o `Se... então...`, **INVERTE a ordem** das duas partes e **NEGA as duas partes**."*

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>CONTRAPOSITIVA × AS 2 FALSAS EQUIVALÊNCIAS (CUIDADO NA PROVA!)</span>
    </div>
    <span class="edu-comp-badge">Inverte + Nega</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Original (`p → q`):</strong> Se <mark class="hl-indigo">almoço cedo</mark>, então <mark class="hl-sky">não janto tarde</mark>.</div>
      <div class="edu-ex-note"><mark class="hl-emerald"><strong>EQUIVALENTE (`~q → ~p`):</strong></mark> Se <mark class="hl-sky">janto tarde</mark>, então <mark class="hl-indigo">não almoço cedo</mark>. (Trouxe a 2ª para frente tirando o "não", e mandou a 1ª para trás colocando o "não"!).</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose"><strong>FALSA EQUIVALÊNCIA 1 (`~p → ~q`, só negou sem inverter):</strong></mark> Se não almoço cedo, então janto tarde.</div>
      <div class="edu-ex-note">Erro fatal! Inverter a verdade dos dois sem trocar as posições altera a linha `F → V` da Tabela-Verdade.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose"><strong>FALSA EQUIVALÊNCIA 2 (`q → p`, só inverteu sem negar):</strong></mark> Se não janto tarde, então almoço cedo.</div>
      <div class="edu-ex-note">Erro fatal! Apenas inverter a seta (a chamada <em>recíproca</em>) não garante equivalência.</div>
    </div>
  </div>
</div>

---

#### Equivalência 2 — A Disjunção Equivalente (`p → q ≡ ~p ∨ q`): Regra do "NEYMAR"

E se nenhuma alternativa começar com `"Se... então..."` quando a banca pedir uma **EQUIVALENTE** de `p → q`? Então ela usou a segunda forma irmã: trocar o `"Se... então..."` por **`OU`**!

Por que `p → q` vale exatamente o mesmo que `~p ∨ q`?
Confira na Tabela-Verdade!
- Em `p → q`, o único jeito de dar **`F`** é quando `p = V` e `q = F`.
- Em `~p ∨ q`, o único jeito de um **`OU`** dar **`F`** é quando os dois lados são falsos: `~p = F` (logo `p = V`) e `q = F`!
Elas falham **exatamente na mesma linha (`p=V, q=F`)** e dão `V` nas outras três! Logo, são 100% equivalentes!

Memorize pelo famoso mnemônico **NEYMAR**:

> **Equivalência Disjuntiva (Regra do NEYMAR):** $p \to q \equiv \sim p \lor q$  
> **NE**ga a primeira parte, troca o **`Se... então`** por **`OU`**, e **MA**ntém a segunda parte igual!

**E no caminho de volta (`OU` $\to$ `Se... então`)?** Basta fazer o inverso! Se a frase original for `p ∨ q`, você **nega a primeira** (`~p`), troca o `OU` por `Se... então` e **mantém a segunda** (`~p → q`)! Confira: $\sim(\sim p) \lor q \equiv p \lor q$ ✓!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>EQUIVALÊNCIA DISJUNTIVA (`NEYMAR`): NEGA A 1ª + OU + MANTÉM A 2ª</span>
    </div>
    <span class="edu-comp-badge">Transformação Se ↔ Ou</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Original (`p → q`):</strong> Se <mark class="hl-indigo">o sistema cair</mark>, então <mark class="hl-sky">o balcão usa papel</mark>.</div>
      <div class="edu-ex-note"><mark class="hl-emerald"><strong>EQUIVALENTE (`~p ∨ q`):</strong></mark> O sistema <strong>não</strong> cai <mark class="hl-purple"><strong>ou</strong></mark> o balcão usa papel. (Negou a 1ª, trocou por <code>OU</code>, manteve a 2ª!).</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Original invertido (`p ∨ q`):</strong> <mark class="hl-indigo">Carlos estuda</mark> <mark class="hl-purple">ou</mark> <mark class="hl-sky">Carlos reprova</mark>.</div>
      <div class="edu-ex-note"><mark class="hl-emerald"><strong>EQUIVALENTE (`~p → q`):</strong></mark> Se Carlos <strong>não</strong> estudar, então Carlos reprova. (Também vale `~q → p`: Se Carlos não reprovar, então estudou!).</div>
    </div>
  </div>
</div>

##### Outras Equivalências Úteis Rápidas (Comutativa e De Morgan Inversa)
- **Comutativa:** `p ∧ q ≡ q ∧ p`, `p ∨ q ≡ q ∨ p`, `p ↔ q ≡ q ↔ p` e `p ⊻ q ≡ q ⊻ p` (a ordem não muda nada — **só no `→` é que a ordem importa!**).
- **Idempotência:** `p ∧ p ≡ p` e `p ∨ p ≡ p`.
- **Bicondicional desmembrada:** $p \leftrightarrow q \equiv (p \to q) \land (q \to p)$ (ida **E** volta juntas!).

Veja o painel mestre com todas as regras do Eixo 3 lado a lado para nunca confundir **Negação** com **Equivalência**:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 3: NEGAÇÕES (OPOSTO) × EQUIVALÊNCIAS (MESMA VERDADE)</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 315" class="w-full h-auto" role="img" aria-label="Painel visual separando Negações via Leis de De Morgan e MANÉ das Equivalências via Contrapositiva e NEYMAR, além da negação de quantificadores">
    <rect x="0" y="0" width="760" height="315" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="27" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">O Divisor de Águas do Eixo 3: Inverter (Negação) × Reescrever (Equivalência)</text>

    <!-- Lado Esquerdo: Negação -->
    <rect x="20" y="44" width="350" height="252" rx="10" fill="#fff1f2" stroke="#f43f5e" stroke-width="2" />
    <text x="195" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#9f1239">NEGAÇÃO (~): Inverte V ↔ F</text>

    <rect x="34" y="82" width="322" height="44" rx="7" fill="#ffffff" stroke="#fecdd3" />
    <text x="195" y="100" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">1ª De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q</text>
    <text x="195" y="117" text-anchor="middle" font-size="10.5" fill="#475569">Nega as duas e troca E por OU</text>

    <rect x="34" y="134" width="322" height="44" rx="7" fill="#ffffff" stroke="#fecdd3" />
    <text x="195" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">2ª De Morgan: ~(p ∨ q) ≡ ~p ∧ ~q</text>
    <text x="195" y="169" text-anchor="middle" font-size="10.5" fill="#475569">Nega as duas e troca OU por E</text>

    <rect x="34" y="186" width="322" height="48" rx="7" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5" />
    <text x="195" y="205" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">MANÉ (Condicional): ~(p → q) ≡ p ∧ ~q</text>
    <text x="195" y="223" text-anchor="middle" font-size="10.5" fill="#881337">MAntém a 1ª + E + NEga a 2ª (nunca mantém "Se")</text>

    <rect x="34" y="242" width="322" height="42" rx="7" fill="#ffffff" stroke="#fecdd3" />
    <text x="195" y="260" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">Quantificadores: TODO ↔ ALGUM NÃO</text>
    <text x="195" y="276" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">NENHUM ↔ ALGUM É  (jamais Todo ↔ Nenhum!)</text>

    <!-- Lado Direito: Equivalência -->
    <rect x="390" y="44" width="350" height="252" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2" />
    <text x="565" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">EQUIVALÊNCIA (≡): Mantém Tabela Idêntica</text>

    <rect x="404" y="82" width="322" height="62" rx="7" fill="#d1fae5" stroke="#059669" stroke-width="1.5" />
    <text x="565" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">1. Contrapositiva: (p → q) ≡ (~q → ~p)</text>
    <text x="565" y="120" text-anchor="middle" font-size="10.5" fill="#047857">Mantém "Se... então", INVERTE as posições e NEGA ambas</text>
    <text x="565" y="135" text-anchor="middle" font-size="10" fill="#9f1239">(Falsas: q → p ou ~p → ~q)</text>

    <rect x="404" y="154" width="322" height="62" rx="7" fill="#d1fae5" stroke="#059669" stroke-width="1.5" />
    <text x="565" y="174" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">2. Disjuntiva (NEYMAR): (p → q) ≡ (~p ∨ q)</text>
    <text x="565" y="192" text-anchor="middle" font-size="10.5" fill="#047857">NEga a 1ª + troca por OU + MAntém a 2ª</text>
    <text x="565" y="207" text-anchor="middle" font-size="10.5" fill="#047857">Volta: (p ∨ q) ≡ (~p → q) ≡ (~q → p)</text>

    <rect x="404" y="226" width="322" height="58" rx="7" fill="#ffffff" stroke="#a7f3d0" />
    <text x="565" y="246" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">Bicondicional × Exclusiva (Opostos)</text>
    <text x="565" y="264" text-anchor="middle" font-size="10.5" fill="#475569">~(p ↔ q) ≡ p ⊻ q   |   ~(p ⊻ q) ≡ p ↔ q</text>
    <text x="565" y="278" text-anchor="middle" font-size="10.5" fill="#475569">p ↔ q ≡ (p → q) ∧ (q → p)</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 3**
> 1. **Negação** inverte o resultado da frase (`V` vira `F`): nas **Leis de De Morgan**, negue tudo e troque **`E` $\leftrightarrow$ `OU`**; no **`Se... então`**, use o **`MANÉ`** (`p ∧ ~q`: mantém a 1ª, põe `E`, nega a 2ª).
> 2. **Quantificadores:** nunca negue `TODO` com `NENHUM`! A negação de *"Todo A é B"* é *"Pelo menos um / Algum A NÃO é B"*; e a negação de *"Nenhum A é B"* é *"Pelo menos um / Algum A É B"*.
> 3. **Equivalência** reescreve `p → q` mantendo o mesmo valor lógico: **Contrapositiva** (`~q → ~p`, inverte e nega as duas) ou **NEYMAR** (`~p ∨ q`, nega a 1ª, troca por `OU`, mantém a 2ª).

---

### 🛑 Checkpoints do Eixo 3 (Fixação Imediata)

### Questão 07
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um edital de chamamento municipal publicou a seguinte regra de indeferimento: *"O cadastro será cancelado **ou** a inscrição não terá validade técnica"*. Para elaborar uma nota técnica informando exatamente a **negação lógica** dessa afirmação, a servidora Renata deve registrar que:

(A) O cadastro será cancelado e a inscrição não terá validade técnica.
(B) O cadastro não será cancelado e a inscrição terá validade técnica.
(C) O cadastro não será cancelado ou a inscrição terá validade técnica.
(D) Se o cadastro não for cancelado, então a inscrição terá validade técnica.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Trata-se da **2ª Lei de De Morgan**, pois a proposição original usa o conectivo **`OU`**: $p \lor \sim q$, onde $p =$ *"O cadastro será cancelado"* e $\sim q =$ *"a inscrição não terá validade técnica"*. Para negar $\sim(p \lor \sim q)$, negamos ambas as partes e trocamos **`OU` por `E`**: $\sim p \land q$, ou seja, *"O cadastro **não** será cancelado **e** a inscrição **terá** validade técnica."*
- **(A) ERRADA:** Apenas trocou `OU` por `E`, deixando as duas proposições intactas sem negá-las.
- **(C) ERRADA:** Negou as duas proposições, mas esqueceu de trocar o conectivo `OU` por `E`.
- **(D) ERRADA:** Trouxe uma **equivalência** do tipo *NEYMAR* aplicada equivocadamente em forma de condicional quando o pedido era a negação com `E`.
</details>

### Questão 08
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Durante a conferência de prazos do setor de compras, o diretor afirmou ao estagiário Tiago: *"Se o fornecedor entregar as notas fiscais no prazo, então o pagamento será liberado na sexta-feira"*. Para demonstrar que a promessa do diretor foi descumprida — isto é, apresentar a **negação lógica** dessa proposição condicional —, assinale a alternativa CORRETA:

(A) Se o fornecedor não entregar as notas fiscais no prazo, então o pagamento não será liberado na sexta-feira.
(B) O fornecedor não entregou as notas fiscais no prazo e o pagamento foi liberado na sexta-feira.
(C) O fornecedor entregou as notas fiscais no prazo e o pagamento não foi liberado na sexta-feira.
(D) O fornecedor não entregou as notas fiscais no prazo ou o pagamento foi liberado na sexta-feira.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Aplicando a **Regra do MANÉ** ($\sim(p \to q) \equiv p \land \sim q$): **MA**ntém a primeira (*"O fornecedor entregou as notas fiscais no prazo"*), troca o condicional por **`E`**, e **NE**ga a segunda (*"o pagamento não foi liberado na sexta-feira"*). É o único caso em que a promessa condicional se torna falsa.
- **(A) ERRADA:** Erro típico de manter a estrutura `Se... então...` ao tentar negar uma condicional (e ainda com a falsa equivalência `~p → ~q`).
- **(B) ERRADA:** Negou a primeira em vez da segunda ($\sim p \land q$).
- **(D) ERRADA:** Apresentou a **equivalência** disjuntiva pelo método *NEYMAR* ($\sim p \lor q$), e não a negação da frase.
</details>

### Questão 09
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Em um comunicado oficial da Prefeitura, lê-se a norma: *"Se o usuário apresentar a guia autenticada, então o atendimento será concluído no mesmo dia"*. Assinale a alternativa que apresenta uma proposição **logicamente EQUIVALENTE** a essa norma:

(A) O usuário não apresenta a guia autenticada ou o atendimento é concluído no mesmo dia.
(B) O usuário apresenta a guia autenticada e o atendimento não é concluído no mesmo dia.
(C) Se o atendimento for concluído no mesmo dia, então o usuário apresentou a guia autenticada.
(D) Se o usuário não apresentar a guia autenticada, então o atendimento não será concluído no mesmo dia.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Como nenhuma alternativa trouxe a Contrapositiva (*"Se o atendimento não for concluído no mesmo dia, então o usuário não apresentou a guia"*), aplicamos a **Equivalência Disjuntiva (Regra do NEYMAR)**: $p \to q \equiv \sim p \lor q$. **NE**gamos a primeira (*"O usuário não apresenta a guia autenticada"*), trocamos pelo conectivo **`OU`**, e **MA**ntemos a segunda (*"o atendimento é concluído no mesmo dia"*).
- **(B) ERRADA:** Essa é a **negação** da condicional (`MANÉ`), nunca sua equivalência!
- **(C) ERRADA:** É a *recíproca* ($q \to p$, apenas inverteu sem negar as proposições), não equivalente à original.
- **(D) ERRADA:** É a *inversa* ($\sim p \to \sim q$, apenas negou sem inverter as posições), também sem equivalência lógica.
</details>

---

## EIXO 4: Lógica de Argumentação, Diagramas Lógicos e Dedução na Prática

### 1. O que é um Argumento, Dedução × Indução e Verdade × Validade

No dia a dia, "argumentar" parece tentar convencer alguém no grito. Na Lógica Matemática, um <mark class="hl-indigo">argumento</mark> é uma estrutura objetiva composta por duas partes:
- **<mark class="hl-sky">Premissas</mark>:** As afirmações dadas como ponto de partida (as pistas ou regras aceitas no problema).
- **<mark class="hl-emerald">Conclusão</mark>:** A afirmação final que tentamos garantir a partir dessas premissas.

Primeiro, diferencie os dois grandes tipos de raciocínio lógico (já cobrados pela ACCESS em Estrela Dalva/MG):
- **Lógica Dedutiva (Dedução):** Parte de uma **regra geral** (ex.: *"Todo aluno estuda"* e *"Caio é aluno"*) para cravar uma conclusão particular **100% obrigatória e necessária** (*"Caio estuda"*). Se as premissas são verdadeiras, é impossível a conclusão falhar!
- **Lógica Indutiva (Indução):** Observa **casos particulares repetidos** (ex.: *"Este paciente aprovou, o segundo aprovou, o terceiro aprovou..."*) para formular uma generalização **provável** — mas não 100% garantida.

Agora, a distinção mais importante deste Eixo: **Verdade Real × Validade Lógica**!
Um argumento é **VÁLIDO** quando a conclusão decorre **obrigatoriamente** das premissas dadas — mesmo que as premissas sejam absurdas no mundo real!
- *Exemplo:* Premissa 1: *"Todos os peixes voam."* Premissa 2: *"A baleia é um peixe."* Conclusão: *"Logo, a baleia voa."* Na biologia real tudo está errado, **mas o argumento é 100% LÓGICO E VÁLIDO**, porque *se* as duas premissas fossem `V`, a conclusão seria forçada a ser `V`!
- Por outro lado, um argumento é **INVÁLIDO (Falácia ou Sofisma)** quando as premissas podem ser todas `V` e, ainda assim, a conclusão consegue escapar sendo `F`!

---

### 2. As 4 Regras Válidas de Inferência × As 2 Falácias Clássicas da ACCESS

Veja **um padrão por vez** para reconhecer argumentos válidos e desmontar falácias na hora da prova (observe como tudo nasce diretamente da Tabela-Verdade do Eixo 1!):

1. **Modus Ponens (Afirmar o Antecedente $\implies$ VÁLIDO):**
   *Estrutura:* Premissa 1: $p \to q$ | Premissa 2: $p$ (**antecedente confirmado**) $\implies$ **Conclusão:** $q$.
   *Por que funciona?* Se a regra $p \to q$ é `V` e $p$ também é `V`, então $q$ **não pode ser `F`** (senão daria `V → F = F`, violando a premissa!).
   *Exemplo:* *"Se os alunos usam dispositivos fora da escola, então se engajam mais em aula. Os alunos usam fora da escola. Logo, se engajam mais em aula."* (Questão oficial de Apiaí/SP 2025!).

2. **Modus Tollens (Negar o Consequente $\implies$ VÁLIDO):**
   *Estrutura:* Premissa 1: $p \to q$ | Premissa 2: $\sim q$ (**consequente negado**) $\implies$ **Conclusão:** $\sim p$.
   *Por que funciona?* É a Contrapositiva ($\sim q \to \sim p$) em ação! Se $q$ não aconteceu e sabemos que $p$ sempre puxaria $q$, então $p$ **não pode ter acontecido**.
   *Exemplo:* *"Se o arquivo foi salvo, o aviso verde aparece. O aviso verde NÃO apareceu. Logo, o arquivo NÃO foi salvo."*

3. **Silogismo Hipotético / Transitivo (Efeito Dominó $\implies$ VÁLIDO):**
   *Estrutura:* Premissa 1: $p \to q$ | Premissa 2: $q \to r$ $\implies$ **Conclusão:** $p \to r$.
   *Exemplo:* *"Se chover, a rua alaga. Se a rua alagar, o ônibus atrasa. Logo, se chover, o ônibus atrasa."*

4. **Silogismo Disjuntivo (Eliminação do OU $\implies$ VÁLIDO):**
   *Estrutura:* Premissa 1: $p \lor q$ | Premissa 2: $\sim p$ $\implies$ **Conclusão:** $q$.
   *Por que funciona?* No `OU` verdadeiro, pelo menos um lado precisa ser `V`. Se você eliminou um lado ($\sim p$), o outro lado ($q$) obrigatoriamente é `V`!

Agora, compare com as **2 Armadilhas Famosas (FALÁCIAS FORMAIS)** que derrubam quem lê sem cuidado:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>ARGUMENTOS VÁLIDOS × FALÁCIAS CLÁSSICAS NA CONDICIONAL (`p → q`)</span>
    </div>
    <span class="edu-comp-badge">Nunca Caia Nisso</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-emerald">Válido (Conclusão Obrigatória)</mark></span>
    <span><mark class="hl-rose">Falácia Formal (Conclusão Inválida)</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Regra base (`p → q`):</strong> Se <mark class="hl-indigo">choveu</mark> ($p$), então <mark class="hl-sky">o pátio está molhado</mark> ($q$).</div>
      <div class="edu-ex-note">Use esta mesma frase nos quatro testes abaixo para enxergar o motivo exato de cada erro!</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-emerald"><strong>Modus Ponens (VÁLIDO):</strong></mark> Choveu ($p$) → Logo, o pátio está molhado ($q$).</div>
      <div class="edu-ex-note">Confirmou o antecedente ($p = V$). Como não existe `V → F`, $q$ é garantido!</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-emerald"><strong>Modus Tollens (VÁLIDO):</strong></mark> O pátio NÃO está molhado ($\sim q$) → Logo, NÃO choveu ($\sim p$).</div>
      <div class="edu-ex-note">Negou o consequente ($\sim q$). Pela contrapositiva ($\sim q \to \sim p$), garante $\sim p$!</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose"><strong>Falácia 1 — Afirmação do Consequente (INVÁLIDO):</strong></mark> O pátio está molhado ($q$) → Logo, choveu ($p$).</div>
      <div class="edu-ex-note"><strong>Por que é falsa?</strong> Alguém pode ter lavado o pátio com uma mangueira ou caminhão-pipa! Na Tabela-Verdade, `F → V` é verdadeiro sem que $p$ aconteça.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose"><strong>Falácia 2 — Negação do Antecedente (INVÁLIDO):</strong></mark> NÃO choveu ($\sim p$) → Logo, o pátio NÃO está molhado ($\sim q$).</div>
      <div class="edu-ex-note"><strong>Por que é falsa?</strong> Mesmo sem chuva, alguém pode ter molhado o pátio com a mangueira! Negar o lado esquerdo da seta não impede o direito de acontecer por outro motivo.</div>
    </div>
  </div>
</div>

---

### 3. O Método Prático Universal para Validar Qualquer Argumento em Cascata

Quando a prova entregar **3 ou 4 premissas seguidas** e perguntar o que se conclui delas, siga sempre este roteiro de **3 passos**:

1. **Considere TODAS as premissas dadas como 100% VERDADEIRAS (`V`).**
2. **Comece sempre pela premissa "âncora"** — isto é, uma **proposição simples solta** (ex.: *"Pedro não assinou"* $\implies P = F$) ou uma **conjunção `E`** (porque sabemos que no `E` verdadeiro os dois lados são obrigatoriamente `V`!).
3. **Vá substituindo esse valor nas outras premissas em cascata**, derrubando os dominós um após o outro até cravar o valor de todas as letras.

**Exemplo Guiado Desmontado Passo a Passo:**
Premissa 1: *Se Lucas for promovido, então Carla ganha aumento.* ($L \to C$)  
Premissa 2: *Se Carla ganhar aumento, então o orçamento sobe.* ($C \to O$)  
Premissa 3: *O orçamento não subiu **ou** Marcos assumiu o setor.* ($\sim O \lor M$)  
Premissa 4: *Marcos não assumiu o setor **e** Paulo tirou férias.* ($\sim M \land F$)  

Vamos desmontar na ordem certa (de trás para frente, pela âncora!):
```text
Passo 1 (Âncora na Premissa 4 — conjunção E verdadeira):
  ~M ∧ F = V  ==>  ~M = V (logo M = F: Marcos NÃO assumiu)  e  F = V (Paulo tirou férias).

Passo 2 (Substitua M = F na Premissa 3 — OU verdadeiro):
  ~O ∨ M = V  ==>  ~O ∨ F = V  ==>  Para o OU fechar V, o outro lado TEM que ser V!
  Logo ~O = V  ==>  O = F (O orçamento NÃO subiu!).

Passo 3 (Substitua O = F na Premissa 2 — Modus Tollens!):
  C → O = V  ==>  C → F = V  ==>  Para não dar "Vera Fischer" (V → F = F), C TEM que ser F!
  Logo C = F (Carla NÃO ganhou aumento!).

Passo 4 (Substitua C = F na Premissa 1 — Modus Tollens de novo!):
  L → C = V  ==>  L → F = V  ==>  L TEM que ser F!
  Logo L = F (Lucas NÃO foi promovido!).
```
Pronto! Sem adivinhação: **Lucas não foi promovido, Carla não ganhou aumento, o orçamento não subiu, Marcos não assumiu e Paulo tirou férias.** *(Se uma letra ficar indeterminada entre `V` e `F`, cuidado: não afirme certeza sobre ela!)*

---

### 4. Diagramas Lógicos (`TODO`, `NENHUM`, `ALGUM`) — Conectando com os Conjuntos da Semana 02

Quando as premissas usarem **quantificadores** em vez de `e`/`ou`/`se... então`, **NÃO resolva no ouvido — desenhe círculos!** É a aplicação direta dos Conjuntos da Semana 02:

- **`Todo A é B` (Inclusão):** Desenhe o conjunto $A$ **inteiro dentro** de $B$ ($A \subset B$). *(Atenção: não significa que todo $B$ seja $A$! Todo servidor de Birigui é brasileiro, mas nem todo brasileiro é servidor de Birigui.)*
- **`Nenhum A é B` (Separação Total / Disjuntos):** Desenhe $A$ e $B$ **totalmente separados**, sem tocar um no outro ($A \cap B = \emptyset$).
- **`Algum A é B` (Interseção Garantida):** Desenhe $A$ e $B$ se cruzando e **marque um ponto sólido `•` bem dentro da região comum** ($A \cap B \neq \emptyset$). *(Cuidado: na Lógica, "algum" significa **"pelo menos um"** — nunca significa "apenas uma minoria" ou "não são todos"!)*

**Exemplo Guiado com 3 Premissas (Estilo Rodeiro/MG):**
- P1: *Toda tarefa urgente deve ser revisada.* (`Urgente ⊂ Revisada`)
- P2: *Algumas tarefas urgentes são confidenciais.* (`•` na interseção de `Urgente ∩ Confidencial`)
- P3: *Nenhuma tarefa confidencial vai para estagiários.* (`Confidencial` e `Estagiários` totalmente separados!)

Como `Urgente` está dentro de `Revisada`, e existe `•` dentro de `Urgente ∩ Confidencial`:
1. Esse mesmo ponto `•` mostra que **existem tarefas urgentes e confidenciais que são revisadas**.
2. E como `Confidencial` está 100% proibida de tocar `Estagiários`, **nenhuma tarefa urgente e confidencial pode ir para estagiários**! (Repare que outras tarefas urgentes *não confidenciais* ainda poderiam ir — por isso a conclusão certa foca nas *"urgentes e confidenciais"*!).

---

### 5. Dedução de Ordem, Tabela de Associação Lógica e Verdades & Mentiras

Além dos conectivos e diagramas, o Instituto ACCESS cobra três quebra-cabeças práticos recorrentes nas provas de nível médio (como Passos/MG, Conquista/MG e Domingos Martins/ES):

1. **Problemas de Ordem (Fila ou Chegada):**
   - Traduza todas as pistas usando o sinal de ordem (`A > B` = chegou antes / é maior / ganha mais).
   - Exemplo rápido: *Aline antes de Diana (`A > D`), mas depois de Elaine (`E > A`). Beatriz antes de Carla (`B > C`), e Carla antes de Aline (`C > A`).*
   - Unindo as cadeias: `B > C > A > D` e `E > A`. Veja que **Elaine, Beatriz e Carla** ficaram antes de Aline, mas quem veio primeiro entre `E` e `B`/`C` ficou **em aberto** — **porém `D` (Diana) ficou com certeza atrás de todo mundo**, logo Diana foi a última! *(Regra de ouro: nunca invente uma ordem exata onde a pista deixou empates abertos!)*

2. **Problemas de Associação Lógica (Matriz `[V]` / `[X]`):**
   - Nunca tente guardar 3 pessoas $\times$ 3 setores $\times$ 3 cores na cabeça! Desenhe uma **tabela em grade**: sempre que confirmar um par (`[V]`), risque todo o resto da linha e da coluna daquele bloco com `[X]`. Quando sobrar só um espaço livre numa linha ou coluna, ele automaticamente vira `[V]`!
   *Exemplo rápido:* Ana, Bruno e Carla trabalham no Protocolo, Compras e Arquivo. (1) *Ana não trabalha em Compras nem no Arquivo* $\implies$ **Ana = Protocolo (`[V]`)** (risca Protocolo para Bruno e Carla!). (2) *Bruno não trabalha no Arquivo* $\implies$ como Protocolo já é de Ana, sobrou **Bruno = Compras (`[V]`)** e **Carla = Arquivo (`[V]`)**!

3. **Problemas de Verdades e Mentiras (Teste por Hipótese e Contradição):**
   - Se a questão disser *"apenas um fala a verdade"* (ou *"apenas um mente"*), **teste uma hipótese por vez** (ex.: suponha que João diz a verdade) e cheque se a contagem de mentirosos e sinceros fecha sem contradição!
   - *Dica relâmpago:* se duas pessoas dão depoimentos **totalmente opostos** (ex.: *João diz "Foi Pedro"* e *Pedro diz "Não fui eu"*), com certeza **um deles diz a verdade e o outro mente**! Se só houver 1 sincero na sala inteira, ele já está dentro dessa dupla — logo **todos os outros fora da dupla estão mentindo**!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 4: CAIXA DE FERRAMENTAS DA DEDUÇÃO E ARGUMENTAÇÃO</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 285" class="w-full h-auto" role="img" aria-label="Painel visual do Eixo 4 exibindo os diagramas lógicos de Todo, Nenhum e Algum, além do exemplo de grade de associação lógica">
    <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Diagramas Lógicos (Quantificadores) e Tabela de Associação</text>

    <!-- Todo A é B -->
    <rect x="18" y="46" width="172" height="220" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="2" />
    <text x="104" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">TODO A é B (A ⊂ B)</text>
    <circle cx="104" cy="148" r="54" fill="#c7d2fe" stroke="#4f46e5" stroke-width="2" />
    <text x="104" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">B</text>
    <circle cx="104" cy="158" r="28" fill="#6366f1" stroke="#312e81" stroke-width="2" />
    <text x="104" y="163" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">A</text>
    <text x="104" y="226" text-anchor="middle" font-size="10.5" fill="#1e293b">A fica inteiro dentro de B.</text>
    <text x="104" y="242" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9f1239">Todo B é A? FALSO!</text>

    <!-- Nenhum A é B -->
    <rect x="200" y="46" width="172" height="220" rx="10" fill="#fff1f2" stroke="#f43f5e" stroke-width="2" />
    <text x="286" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">NENHUM A é B</text>
    <circle cx="248" cy="148" r="32" fill="#fda4af" stroke="#e11d48" stroke-width="2" />
    <text x="248" y="153" text-anchor="middle" font-size="12" font-weight="700" fill="#881337">A</text>
    <circle cx="324" cy="148" r="32" fill="#fecdd3" stroke="#e11d48" stroke-width="2" />
    <text x="324" y="153" text-anchor="middle" font-size="12" font-weight="700" fill="#881337">B</text>
    <text x="286" y="226" text-anchor="middle" font-size="10.5" fill="#1e293b">Conjuntos separados.</text>
    <text x="286" y="242" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">Simétrico: Nenhum B é A!</text>

    <!-- Algum A é B -->
    <rect x="382" y="46" width="172" height="220" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2" />
    <text x="468" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">ALGUM A é B</text>
    <circle cx="446" cy="148" r="36" fill="rgba(16,185,129,0.25)" stroke="#059669" stroke-width="2" />
    <text x="424" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">A</text>
    <circle cx="490" cy="148" r="36" fill="rgba(14,165,233,0.22)" stroke="#0284c7" stroke-width="2" />
    <text x="512" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#075985">B</text>
    <circle cx="468" cy="148" r="5.5" fill="#d97706" stroke="#ffffff" stroke-width="1.5" />
    <text x="468" y="226" text-anchor="middle" font-size="10.5" fill="#1e293b">Ponto • garante pelo</text>
    <text x="468" y="242" text-anchor="middle" font-size="10.5" fill="#1e293b">menos 1 na interseção!</text>

    <!-- Tabela de Associação -->
    <rect x="564" y="46" width="178" height="220" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2" />
    <text x="653" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">Grade Lógica [V] / [X]</text>
    <rect x="578" y="84" width="150" height="128" rx="6" fill="#ffffff" stroke="#fcd34d" />
    <line x1="628" y1="84" x2="628" y2="212" stroke="#cbd5e1" />
    <line x1="661" y1="84" x2="661" y2="212" stroke="#cbd5e1" />
    <line x1="694" y1="84" x2="694" y2="212" stroke="#cbd5e1" />
    <line x1="578" y1="114" x2="728" y2="114" stroke="#cbd5e1" />
    <line x1="578" y1="146" x2="728" y2="146" stroke="#cbd5e1" />
    <line x1="578" y1="178" x2="728" y2="178" stroke="#cbd5e1" />
    <text x="644" y="103" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Pr</text>
    <text x="677" y="103" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Co</text>
    <text x="711" y="103" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Ar</text>
    <text x="603" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Ana</text>
    <text x="644" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">V</text>
    <text x="677" y="134" text-anchor="middle" font-size="11" fill="#e11d48">X</text>
    <text x="711" y="134" text-anchor="middle" font-size="11" fill="#e11d48">X</text>
    <text x="603" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Bru</text>
    <text x="644" y="166" text-anchor="middle" font-size="11" fill="#e11d48">X</text>
    <text x="677" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">V</text>
    <text x="711" y="166" text-anchor="middle" font-size="11" fill="#e11d48">X</text>
    <text x="603" y="199" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Car</text>
    <text x="644" y="199" text-anchor="middle" font-size="11" fill="#e11d48">X</text>
    <text x="677" y="199" text-anchor="middle" font-size="11" fill="#e11d48">X</text>
    <text x="711" y="199" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">V</text>
    <text x="653" y="230" text-anchor="middle" font-size="10" fill="#78350f">1 V fecha toda a linha</text>
    <text x="653" y="244" text-anchor="middle" font-size="10" fill="#78350f">e toda a coluna com X!</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 4**
> 1. Um argumento é **válido** quando a conclusão decorre **obrigatoriamente** das premissas dadas (independente de serem realistas): confie no *Modus Ponens* (`p → q, p ⊢ q`), *Modus Tollens* (`p → q, ~q ⊢ ~p`) e desconfie das 2 falácias (*afirmar consequente* e *negar antecedente*).
> 2. Para validar várias premissas compostas, assuma todas como **`V`**, ache a proposição simples (ou `E`) como âncora e propague os valores em cascata até travar a conclusão.
> 3. Em quantificadores, desenhe os **Diagramas de Venn** (`Todo` = dentro; `Nenhum` = separados; `Algum` = ponto na interseção); em associação e ordem, monte a grade `[V]`/`[X]` sem tentar guardar tudo de cabeça.

---

### 🛑 Checkpoints do Eixo 4 (Fixação Imediata)

### Questão 10
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
No setor de licitações da Prefeitura, considere verdadeiras as quatro afirmações a seguir:

- Se o edital for republicado, então o pregão atrasará.
- Se o pregão atrasar, então o contrato atual será prorrogado.
- O contrato atual **não** foi prorrogado ou a equipe de compras fará hora extra.
- A equipe de compras **não** fez hora extra.

A partir exclusivamente dessas premissas verdadeiras, assinale a conclusão logicamente NECESSÁRIA:

(A) O edital foi republicado, mas o pregão não sofreu atraso.
(B) O pregão atrasou e o contrato atual foi devidamente prorrogado.
(C) O contrato atual foi prorrogado e o edital não foi republicado.
(D) O contrato atual não foi prorrogado e o edital não foi republicado.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Aplicando o método das premissas verdadeiras em cascata (de trás para frente pela âncora):
  1. Premissa 4 (simples = `V`): *"A equipe não fez hora extra"* $\implies H = \mathbf{F}$.
  2. Premissa 3 (`~P ∨ H = V`): como $H = F$, para a disjunção continuar `V`, precisamos de $\sim P = \mathbf{V} \implies$ **$P = F$** (*O contrato atual não foi prorrogado*).
  3. Premissa 2 (`A → P = V`): como $P = F$, por *Modus Tollens*, **$A = F$** (*O pregão não atrasou*).
  4. Premissa 1 (`E → A = V`): como $A = F$, novamente por *Modus Tollens*, **$E = F$** (*O edital não foi republicado*).
  Logo, é obrigatório que o contrato não tenha sido prorrogado **e** o edital não tenha sido republicado.
- **(A), (B) e (C) ERRADAS:** Contradizem a cadeia de *Modus Tollens* disparada por $H = F$.
</details>

### Questão 11
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Durante uma auditoria interna de processos administrativos, um servidor defendeu a seguinte argumentação diante da chefia:

*"Se o processo contiver erro formal no protocolo de entrada, então o sistema emitirá alerta vermelho. O sistema emitiu alerta vermelho agora mesmo nesta tela. Logo, conclui-se obrigatoriamente que o processo contém erro formal no protocolo de entrada."*

Avaliando rigorosamente a estrutura lógica desse raciocínio, assinale a alternativa CORRETA:

(A) O argumento é válido por Modus Ponens, pois confirmou a condição suficiente.
(B) O argumento é inválido, pois comete a falácia da afirmação do consequente.
(C) O argumento é válido por Modus Tollens, pois aplicou a equivalência contrapositiva.
(D) O argumento é inválido, pois comete a falácia da negação do antecedente.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Temos a regra condicional $E \to A$ (*"Se erro formal, então alerta vermelho"*), seguida pela confirmação do **consequente** $A$ (*"emitiu alerta vermelho"*), tentando concluir o antecedente $E$. Isso constitui exatamente a **falácia da afirmação do consequente**: o alerta vermelho pode ter sido disparado por outro motivo (ex.: falta de assinatura digital ou prazo vencido), mesmo sem erro no protocolo de entrada (`F → V = V`).
- **(A) ERRADA:** O *Modus Ponens* afirma o *antecedente* ($E$), não o consequente ($A$).
- **(C) ERRADA:** O *Modus Tollens* nega o consequente ($\sim A$) para concluir $\sim E$.
- **(D) ERRADA:** A negação do antecedente parte de *"não houve erro formal"* ($\sim E$), o que não ocorreu aqui.
</details>

### Questão 12
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Três servidoras concursadas — Beatriz, Fernanda e Gabriela — atuam exclusivamente em um destes três setores municipais: Protocolo, Arquivo e Almoxarifado, não necessariamente nessa ordem, e utilizam pastas de cores distintas: amarela, azul e verde. Sabe-se que:

- Beatriz e Gabriela não atuam no Almoxarifado.
- Quem atua no Almoxarifado usa pasta amarela, e a responsável pelo Protocolo usa pasta azul.
- Gabriela não atua no Arquivo nem utiliza pasta verde.

Com base exclusiva nessas pistas dedutivas, assinale a alternativa CORRETA:

(A) Fernanda atua no Arquivo e utiliza pasta verde nas rotinas diárias.
(B) Beatriz atua no Protocolo e utiliza pasta azul nas rotinas diárias.
(C) Gabriela atua no Protocolo e Beatriz atua no Arquivo com pasta verde.
(D) Gabriela atua no Almoxarifado e Fernanda atua no Arquivo com pasta azul.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Preenchendo a grade de associação passo a passo:
  1. **Almoxarifado:** Nem Beatriz nem Gabriela atuam lá $\implies$ **Fernanda = Almoxarifado**. Como quem atua no Almoxarifado usa pasta amarela, **Fernanda usa pasta amarela**.
  2. **Gabriela:** Não atua no Arquivo (pista 3) nem no Almoxarifado (que já é de Fernanda) $\implies$ **Gabriela = Protocolo**, e pela pista 2 usa **pasta azul** (confirmando também que ela não usa pasta verde).
  3. **Beatriz:** Por eliminação direta das colunas restantes, **Beatriz = Arquivo** e utiliza a última cor livre: **pasta verde**.
- **(A) ERRADA:** Fernanda atua no Almoxarifado com pasta amarela, não no Arquivo.
- **(B) ERRADA:** Quem atua no Protocolo com pasta azul é Gabriela, não Beatriz.
- **(D) ERRADA:** Inverte os setores de Gabriela e Fernanda e atribui incorretamente a pasta azul a Fernanda.
</details>


---

## Bateria Final: 10 Questões no Padrão Instituto ACCESS (Reais + Adaptadas)

### Questão 13
**Banca:** Instituto ACCESS — AMARP/MG (2024 — Assistente Administrativo, Q17)
Na lógica, uma proposição condicional é uma proposição que afirma que uma proposição inicial implica uma outra proposição resultante. Em qual situação uma proposição condicional é considerada falsa?

(A) Quando a proposição inicial é falsa e a proposição resultante também é falsa.
(B) Quando a proposição inicial é verdadeira e a proposição resultante é verdadeira.
(C) Quando a proposição inicial é verdadeira e a proposição resultante é falsa.
(D) Quando ambas as proposições são falsas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Pela Tabela-Verdade do conectivo condicional ($p \to q$), existe um único caso em que a proposição composta assume valor lógico **Falso**: quando o antecedente (proposição inicial $p$) é **Verdadeiro** e o consequente (proposição resultante $q$) é **Falso** (a famosa combinação `V → F = F`, "Vera Fischer").
- **(A) e (D) ERRADAS:** Quando ambas são falsas (`F → F`), o condicional resulta em **Verdadeiro** (nenhuma promessa foi violada).
- **(B) ERRADA:** Quando ambas são verdadeiras (`V → V`), o condicional também resulta em **Verdadeiro**.
</details>

### Questão 14
**Banca:** Instituto ACCESS — Universidade Federal de Jataí/GO (UFJ 2023 — Assistente em Administração, Q17)
A negação da proposição lógica “Bruno é alto e Carlos não é careca“ é a afirmativa:

(A) Bruno não é alto e Carlos é careca.
(B) Bruno não é alto ou Carlos é careca.
(C) Bruno não é alto e Carlos não é careca.
(D) Bruno não é alto ou Carlos não é careca.
(E) Bruno é alto ou Carlos não é careca.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** A proposição original é uma conjunção (`E`): $p \land \sim q$, onde $p =$ *"Bruno é alto"* e $\sim q =$ *"Carlos não é careca"*. Pela **1ª Lei de De Morgan** ($\sim(p \land \sim q) \equiv \sim p \lor q$), negamos as duas partes e trocamos o **`e`** por **`ou`**: *"Bruno **não** é alto **ou** Carlos **é** careca"*.
- **(A) ERRADA:** Negou as duas proposições, mas esqueceu de trocar o conectivo `e` por `ou`.
- **(C) ERRADA:** Manteve o conectivo `e` e ainda deixou a segunda parte sem negar.
- **(D) ERRADA:** Trocou o conectivo para `ou`, mas esqueceu de negar *"Carlos não é careca"* (que perde o *"não"* na negação).
- **(E) ERRADA:** Manteve intactas ambas as proposições originais, trocando apenas o conectivo.
</details>

### Questão 15
**Banca:** Instituto ACCESS — Prefeitura Municipal de Tombos/MG (2023 — Agente de Administração Escolar, Q19)
Considere verdadeira a declaração: “Se almoço cedo, então não janto tarde.” Assim, é correto concluir que

(A) se não almoço cedo, então janto tarde.
(B) se não almoço cedo, então não janto tarde.
(C) se jantei tarde, é porque não almocei cedo.
(D) se não jantei tarde, é porque não almocei cedo.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Sejam $A =$ *"almoço cedo"* e $\sim J =$ *"não janto tarde"*. A declaração dada é $A \to \sim J$. Aplicando a **equivalência contrapositiva** ($p \to q \equiv \sim q \to \sim p$), invertemos a ordem e negamos ambas as partes: $J \to \sim A$, isto é, **"se jantei tarde, é porque não almocei cedo"** (também válida pelo *Modus Tollens*: se $\sim J$ foi negado, então $A$ também não ocorreu).
- **(A) ERRADA:** É a *inversa* ($\sim A \to J$), falsa equivalência (apenas negou sem inverter as posições).
- **(B) ERRADA:** Nega apenas o antecedente mantendo o consequente ($\sim A \to \sim J$), sem equivalência.
- **(D) ERRADA:** É a *recíproca* ($\sim J \to A$ misturada com negação no final), incorreta logicamente.
</details>

### Questão 16
**Banca:** Instituto ACCESS — Câmara Municipal de Conquista/MG (2024 — Assistente Legislativo, Q13)
Considere a afirmação: “Todos os alunos do curso foram aprovados no concurso.” A negação dessa afirmativa é que

(A) nenhum aluno do curso foi aprovado no concurso.
(B) pelo menos um aluno do curso foi aprovado no concurso.
(C) todos os alunos do curso não foram aprovados no concurso.
(D) pelo menos um aluno do curso não foi aprovado no concurso.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Para negar um quantificador universal afirmativo (**TODO** $A$ é $B$), basta exibir **um contraexemplo**: substituímos `Todos` por **`Pelo menos um` / `Algum` / `Existe um`** e acrescentamos a negação no verbo (**NÃO** foi aprovado). Assim, se ao menos um aluno não passou, já ficou provado que *"todos foram aprovados"* é falso.
- **(A) e (C) ERRADAS:** Erro clássico de tentar negar `Todo` usando `Nenhum` ou `Todos... não`; se metade dos alunos passar e metade reprovar, nem a frase original nem (A)/(C) são verdadeiras (violaria o Terceiro Excluído!).
- **(B) ERRADA:** *"Pelo menos um foi aprovado"* é perfeitamente compatível com *"todos foram aprovados"* — não nega a frase original.
</details>

### Questão 17
**Banca:** Instituto ACCESS — Prefeitura Municipal de Apiaí/SP (2025 — Escriturário Tipo 1, Q11)
Durante uma reunião pedagógica, a diretora de uma escola defende a ampliação do uso de tecnologia em sala de aula com o seguinte raciocínio:

"Se os alunos usam com frequência dispositivos digitais fora da escola, então eles se engajam mais quando a tecnologia é utilizada no ambiente escolar.
Como os estudantes têm contato diário com tecnologia fora da escola, é razoável ampliar seu uso em sala de aula para aumentar o engajamento."

Com base na lógica argumentativa, o raciocínio da diretora é um exemplo de:

(A) Falácia da negação do antecedente.
(B) Argumento válido por Modus Ponens.
(C) Falácia da afirmação do consequente.
(D) Argumento por indução incompleta.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** O raciocínio segue exatamente a estrutura canônica do **Modus Ponens**:
  - Premissa 1 ($p \to q$): Se os alunos usam tecnologia fora da escola ($p$), então se engajam mais com tecnologia na escola ($q$).
  - Premissa 2 ($p$): Os estudantes têm contato diário com tecnologia fora da escola (confirmação do **antecedente**).
  - Conclusão ($q$): Amplia-se o uso em aula para obter o maior engajamento.
- **(A) ERRADA:** A negação do antecedente afirmaria que os alunos *não* usam tecnologia fora da escola ($\sim p$).
- **(C) ERRADA:** A afirmação do consequente partiria do engajamento ($q$) para tentar provar o uso fora da escola ($p$).
- **(D) ERRADA:** O argumento parte de uma regra condicional geral aplicada a um caso específico — raciocínio **dedutivo**, não indutivo.
</details>

### Questão 18
**Banca:** Instituto ACCESS — Prefeitura Municipal de Rodeiro/MG (2025 — Assistente Administrativo, Q18)
Em um conjunto de regras internas, sabe-se que:
Toda tarefa urgente deve ser revisada imediatamente.
Algumas tarefas urgentes são também confidenciais.
Nenhuma tarefa confidencial pode ser repassada a estagiários.
Com base nessas relações, determine uma inferência lógica correta derivada dessas afirmações.

(A) Toda tarefa urgente e confidencial não pode ser repassada a estagiários, totalizando 0 repasses permitidos.
(B) Algumas tarefas urgentes podem ser enviadas a estagiários, permitindo 3 envios.
(C) As tarefas confidenciais podem ser revisadas por qualquer membro, garantindo 5 revisões.
(D) As tarefas urgentes podem ser sempre repassadas, alcançando 10 repasses possíveis.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Desenhando os diagramas de conjuntos (Eixo 4):
  - `Urgente ⊂ Revisada imediatamente`.
  - `Urgente ∩ Confidencial ≠ ∅` (existem tarefas na interseção das duas).
  - `Confidencial` e `Estagiários` são totalmente separados (`Nenhum confidencial → estagiário`).
  Portanto, toda tarefa que esteja na interseção (**urgente e confidencial**) pertence ao conjunto das confidenciais e **não pode**, em nenhuma hipótese, ser repassada a estagiários ($0$ repasses permitidos).
- **(B) ERRADA:** As premissas não garantem que existam tarefas urgentes não confidenciais aptas a ir para estagiários (nem quantificam 3 envios).
- **(C) ERRADA:** Nada nas regras afirma que tarefas confidenciais podem ser revisadas por "qualquer membro".
- **(D) ERRADA:** Contraria frontalmente a restrição das tarefas urgentes que também são confidenciais.
</details>

### Questão 19
**Banca:** Instituto ACCESS — Câmara Municipal de Conquista/MG (2024 — Assistente Legislativo, Q14)
Aline, Beatriz, Carla, Diana e Elaine saíram no mesmo horário até um evento. Sabe-se ainda que:
− Aline chegou primeiro do que Diana, mas depois do que Elaine no evento;
− Beatriz chegou antes de Carla, que, por sua vez, chegou primeiro do que Aline no evento.
É correto concluir que

(A) Aline chegou no evento primeiro do que Carla.
(B) Beatriz chegou no evento depois do que Elaine.
(C) Carla chegou depois do que Elaine no evento.
(D) Diana foi a última a chegar no evento.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Traduzindo cada pista em ordem cronológica (quem vem à esquerda chegou antes):
  - Pista 1: `Elaine > Aline > Diana`.
  - Pista 2: `Beatriz > Carla > Aline`.
  Juntando as duas cadeias em torno de Aline, descobrimos que **Elaine, Beatriz e Carla** chegaram todas **antes de Aline**, e somente **Diana** chegou **depois de Aline** (`{Elaine, Beatriz, Carla} > Aline > Diana`). Embora não saibamos a posição relativa exata entre Elaine, Beatriz e Carla, temos certeza absoluta de que **Diana ficou atrás das 4 colegas**, sendo a última a chegar.
- **(A) ERRADA:** Pela Pista 2, Carla chegou primeiro do que Aline.
- **(B) e (C) ERRADAS:** Nenhuma pista compara diretamente a hora de chegada de Elaine com Beatriz ou Carla; ambas as ordens ficam em aberto.
</details>

### Questão 20
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Considerando as propriedades da Lógica Proposicional — Tabela-Verdade, classificação das proposições compostas, negações e equivalências — analise as afirmativas a seguir e classifique cada uma como **V** (verdadeira) ou **F** (falsa):

(__) A Tabela-Verdade da proposição composta $(p \land \sim q) \to (\sim p \lor q)$ possui exatamente 4 linhas, pois existem apenas duas proposições simples distintas.
(__) Uma proposição composta que apresenta exclusivamente valores lógicos falsos na coluna final de sua Tabela-Verdade denomina-se tautologia.
(__) A negação lógica da proposição *"Se o processo for digitalizado, então será arquivado"* é *"O processo foi digitalizado e não foi arquivado"*.
(__) A proposição composta $p \land \sim p$ constitui um exemplo clássico de contingência, podendo ser verdadeira ou falsa conforme o contexto.

Assinale a alternativa que apresenta a sequência CORRETA, de cima para baixo:

(A) V – F – V – F.
(B) F – V – F – V.
(C) V – V – F – F.
(D) F – F – V – V.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA (V – F – V – F):**
  - **1ª (V):** Apesar das repetições e negações, há apenas $n = 2$ proposições distintas ($p$ e $q$), resultando em $2^2 = 4$ linhas.
  - **2ª (F):** Coluna final com todos os resultados falsos (`F, F, F, F`) chama-se **contradição** — tautologia é quando todos os resultados são verdadeiros (`V, V, V, V`).
  - **3ª (V):** Aplicando a **Regra do MANÉ** ($\sim(p \to q) \equiv p \land \sim q$): mantém a primeira (*"O processo foi digitalizado"*), troca por **`e`**, e nega a segunda (*"não foi arquivado"*).
  - **4ª (F):** Pela Não Contradição, $p \land \sim p$ nunca é verdadeira em nenhuma linha — trata-se de uma **contradição**, nunca de uma contingência.
- **(B), (C) e (D) ERRADAS:** Trocam a definição de tautologia/contradição ou o cálculo de linhas da Tabela-Verdade.
</details>

### Questão 21
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
No manual de atendimento ao cidadão de uma Prefeitura, considere a seguinte diretriz verdadeira:

> *"Se a certidão estiver vencida, então o requerimento será indeferido."*

Com base nas leis da lógica proposicional (equivalências, negações e regras de inferência), avalie as afirmativas a seguir:

I. Uma proposição logicamente **EQUIVALENTE** à diretriz oficial é: *"A certidão não está vencida ou o requerimento será indeferido"*.
II. A **NEGAÇÃO** lógica da disjunção *"O protocolo abre cedo ou o sistema trava"* é *"O protocolo não abre cedo e o sistema não trava"*.
III. Se constatarmos que o requerimento **não** foi indeferido no balcão, conclui-se validamente por *Modus Tollens* que a certidão **não** estava vencida.

Assinale a alternativa CORRETA:

(A) Apenas a afirmativa I.
(B) Apenas as afirmativas I, II e III.
(C) Apenas as afirmativas I e II.
(D) Apenas as afirmativas II e III.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Todas as três afirmativas aplicam com precisão as regras lógicas:
  - **I (Correta):** Aplicou perfeitamente a **Equivalência Disjuntiva (NEYMAR)** sobre $p \to q$: **NE**ga a 1ª (*"A certidão não está vencida"*), troca por **`ou`**, e **MA**ntém a 2ª (*"o requerimento será indeferido"*).
  - **II (Correta):** Aplicou perfeitamente a **2ª Lei de De Morgan** ($\sim(a \lor b) \equiv \sim a \land \sim b$), negando as duas proposições e trocando **`ou`** por **`e`**.
  - **III (Correta):** Aplicou corretamente o ***Modus Tollens*** ($p \to q$ e $\sim q \implies \sim p$): como a consequência (indeferimento) não aconteceu, o antecedente (certidão vencida) também não pode ter ocorrido.
- **(A), (C) e (D) ERRADAS:** Deixam de fora pelo menos um item totalmente verdadeiro.
</details>

### Questão 22
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um servidor analisou quatro casos cotidianos construídos sobre a regra condicional base: *"Se o servidor cumprir a meta diária ($M$), então receberá folga compensatória ($F$)"*. Relacione a **Coluna I** (conceito lógico aplicado) à respectiva formulação na **Coluna II**:

**Coluna I:**
1. *Modus Ponens* (argumento válido)
2. *Modus Tollens* (argumento válido)
3. Falácia da Afirmação do Consequente (argumento inválido)
4. Negação da Condicional — Regra do *MANÉ*

**Coluna II:**
(__) O servidor não recebeu folga compensatória; logo, conclui-se que não cumpriu a meta diária.
(__) O servidor cumpriu a meta diária e não recebeu folga compensatória.
(__) O servidor cumpriu a meta diária; logo, conclui-se que receberá folga compensatória.
(__) O servidor recebeu folga compensatória; logo, conclui-se que cumpriu a meta diária.

Assinale a alternativa que apresenta a sequência numérica CORRETA da Coluna II, de cima para baixo:

(A) 2 – 3 – 1 – 4.
(B) 1 – 4 – 2 – 3.
(C) 2 – 4 – 1 – 3.
(D) 3 – 4 – 1 – 2.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA (2 – 4 – 1 – 3):** Analisando linha a linha da Coluna II diante da regra $M \to F$:
  - **1ª linha:** Negou o consequente ($\sim F$) para concluir a negação do antecedente ($\sim M$) $\rightarrow$ ***Modus Tollens* (2)**.
  - **2ª linha:** Manteve o antecedente ($M$), trocou por **`e`**, e negou o consequente ($\sim F$) $\rightarrow$ **Negação da Condicional / Regra do *MANÉ* (4)**.
  - **3ª linha:** Confirmou o antecedente ($M$) para concluir o consequente ($F$) $\rightarrow$ ***Modus Ponens* (1)**.
  - **4ª linha:** Confirmou o consequente ($F$) tentando concluir o antecedente ($M$) — erro lógico pois a folga poderia vir de outro motivo, como doação de sangue ou convocação eleitoral $\rightarrow$ **Falácia da Afirmação do Consequente (3)**.
- **(A), (B) e (D) ERRADAS:** Invertem *Modus Ponens* com *Modus Tollens* ou confundem a negação `MANÉ` com a falácia formal.
</details>

---

## Checklist de Fixação Ativa para o Caderno
- [ ] Consigo aplicar o **"Teste do Juiz (`V` ou `F`)"** para separar proposições fechadas de perguntas, ordens, sentenças abertas (com $x$ ou *"ele"*) e paradoxos?
- [ ] Sei explicar o porquê da linha única falsa em cada conectivo — principalmente `V → F = F` (*Vera Fischer*), **`V ⊻ V = F`** (exclusiva) e **`F ↔ F = V`** (bicondicional) — além de distinguir condição **suficiente** (esquerda) de **necessária** (ponta da seta)?
- [ ] Consigo contar $2^n$ linhas apenas com proposições **distintas**, calcular qualquer Tabela-Verdade pela precedência (`()` $\to$ `~` $\to$ `∧/∨` $\to$ `→` $\to$ `↔`) e usar **engenharia reversa** sem montar tabela gigante?
- [ ] Domino **De Morgan** (`~(p∧q) ≡ ~p∨~q`, `~(p∨q) ≡ ~p∧~q`), **`MANÉ`** (`~(p→q) ≡ p∧~q`), negação de quantificadores (**Todo $\leftrightarrow$ Algum não**, **Nenhum $\leftrightarrow$ Algum**) e as duas equivalentes de `p → q` (**Contrapositiva** `~q → ~p` e **`NEYMAR`** `~p ∨ q`)?
- [ ] Consigo validar argumentos em cascata pelo método das premissas verdadeiras, separar **Modus Ponens / Tollens** das duas falácias clássicas e desenhar **Todo / Algum / Nenhum** em Diagramas de Venn sem chutar?
