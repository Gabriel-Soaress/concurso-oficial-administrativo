# Revisão Geral e Fixação: 40 Questões — Sequências, Regressão, PA e PG (Matemática — Semana 06)

> **Objetivo deste Caderno:** Consolidar todo o conteúdo da **Semana 06** com foco duplo: **5 questões diretas** por bloco para automatizar as fórmulas e **5 questões com enunciado contextualizado (padrão Instituto ACCESS)** por bloco para treinar leitura de banca. Cada bloco começa com um **Resumo Rápido de Fórmulas e Gatilhos**.  
> **Pré-requisito recomendado:** [Aula Completa — Semana 06 (Matemática e RLM)](matematica_semana_06.md) (Eixos 1, 2, 3 e 4).  
> **Estrutura:** 4 Blocos temáticos (10 questões cada) — **Bloco 1:** Sequências Lógicas (Q01–Q10) | **Bloco 2:** Princípio da Regressão (Q11–Q20) | **Bloco 3:** Progressão Aritmética — PA (Q21–Q30) | **Bloco 4:** Progressão Geométrica — PG (Q31–Q40).

---

## BLOCO 1: Sequências Lógicas — Números, Letras, Ciclos e Figuras

> [!IMPORTANT]
> **📌 Resumo Rápido e Fórmulas do Bloco 1 (Sequências Lógicas):**
> 1. **Posição ($n$) vs. Valor ($a_n$):** $n$ é o número da fila ($1º, 2º, 3º\dots$); $a_n$ é o conteúdo guardado naquela posição. Sempre teste sua regra em **todas** as passagens antes de fechar o próximo termo.
> 2. **4 Padrões Numéricos Principais:**
>    * **Salto constante:** diferença igual entre vizinhos ($+k$ ou $-k$).
>    * **2ª ordem:** a diferença entre vizinhos forma outra sequência regular (ex.: $+2, +4, +6, +8\dots$).
>    * **Alternância de operações:** duas operações se revezam (ex.: $\times 2$, $-2$, $\times 2$, $-2\dots$).
>    * **Sequências intercaladas:** posições ímpares ($1ª, 3ª, 5ª\dots$) e pares ($2ª, 4ª, 6ª\dots$) correm por trilhos independentes.
> 3. **Sequências Alfabéticas (Padrão ACCESS — 26 letras):** use os marcos de 5 em 5 para não errar a contagem:
>    $$\text{E}=5 \quad|\quad \text{J}=10 \quad|\quad \text{O}=15 \quad|\quad \text{T}=20 \quad|\quad \text{Y}=25$$
> 4. **Ciclos Periódicos (Fórmula do Resto):** para um bloco que se repete a cada $T$ elementos, divida a posição desejada $n$ por $T$:
>    $$n \div T = Q \text{ ciclos completos, com } \text{Resto } R$$
>    * Se **$R \neq 0$**: pegue o **$R$-ésimo** item do ciclo.
>    * Se **$R = 0$**: pegue o **último ($T$-ésimo)** item do ciclo *(nunca o primeiro!)*
>    * Para contar **quantas vezes** um item aparece em $n$ posições: $(Q \times \text{ocorrências por ciclo}) + \text{ocorrências nos } R \text{ primeiros itens}$.
> 5. **Figuras Visuais em Camadas:** analise separadamente **rotação** (ciclo de posições), **preenchimento/cor** (par vs. ímpar) e **contagem de elementos** (fórmula em função de $n$).

### Questão 01
**Bloco:** 01 — Sequências Lógicas | **Tipo:** Direta (Fixação — 2ª Ordem)

Observe a sequência numérica a seguir e determine o próximo termo (6º termo):
$$3,\quad 5,\quad 9,\quad 15,\quad 23,\quad ?$$
(A) $29$
(B) $31$
(C) $33$
(D) $35$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**

**Resolução Passo a Passo:**
1. **Investigar as diferenças entre termos vizinhos:**
   * $5 - 3 = +2$
   * $9 - 5 = +4$
   * $15 - 9 = +6$
   * $23 - 15 = +8$
2. **Perceber o padrão de 2ª ordem:** os saltos aumentam de $2$ em $2$ ($+2, +4, +6, +8$).
3. **Aplicar o próximo salto ($+10$):**
   $$a_6 = 23 + 10 = 33$$
* **Por que as outras estão erradas?**
  - (A) somou $+6$ por distração.
  - (B) repetiu o último salto ($+8$) em vez de avançar para $+10$.
  - (D) somou $+12$ pulando o salto $+10$.

</details>

### Questão 02
**Bloco:** 01 — Sequências Lógicas | **Tipo:** Direta (Fixação — Sequência Intercalada)

Considere a sequência numérica abaixo, formada por dois padrões independentes intercalados:
$$10,\quad 4,\quad 15,\quad 8,\quad 20,\quad 12,\quad 25,\quad ?,\quad ?$$
Quais são, respectivamente, o **8º** e o **9º** termos dessa sequência?
(A) $14$ e $29$
(B) $16$ e $30$
(C) $16$ e $29$
(D) $30$ e $16$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**

**Resolução Passo a Passo:**
1. **Separar o trilho das posições ímpares ($1ª, 3ª, 5ª, 7ª, 9ª$):**
   $$10 \xrightarrow{+5} 15 \xrightarrow{+5} 20 \xrightarrow{+5} 25 \xrightarrow{+5} \mathbf{30} \text{ (9º termo)}$$
2. **Separar o trilho das posições pares ($2ª, 4ª, 6ª, 8ª$):**
   $$4 \xrightarrow{+4} 8 \xrightarrow{+4} 12 \xrightarrow{+4} \mathbf{16} \text{ (8º termo)}$$
3. **Respeitar a ordem pedida ("8º e 9º"):** **$16$ e $30$**.
* **Por que as outras estão erradas?**
  - (A) e (C) erraram a razão de um dos dois trilhos.
  - (D) acertou os números, mas inverteu a ordem ($9º$ antes do $8º$).

</details>

### Questão 03
**Bloco:** 01 — Sequências Lógicas | **Tipo:** Direta (Fixação — Alfabeto de 26 Letras)

Utilizando o alfabeto oficial de $26$ letras, determine a próxima letra da sequência:
$$C,\quad F,\quad I,\quad L,\quad O,\quad ?$$
(A) $R$
(B) $Q$
(C) $S$
(D) $P$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**

**Resolução Passo a Passo:**
1. **Traduzir as letras para suas posições numéricas ($E=5, J=10, O=15$):**
   * $C = 3$
   * $F = 6$
   * $I = 9$
   * $L = 12$
   * $O = 15$
2. **Identificar o salto numérico:** $+3$ em $+3$ ($3, 6, 9, 12, 15$).
3. **Calcular a próxima posição e voltar para o alfabeto:**
   $$15 + 3 = 18ª \text{ letra} \implies O(15),\; P(16),\; Q(17),\; \mathbf{R(18)}$$
* **Por que as outras estão erradas?**
  - (B), (C) e (D) correspondem respectivamente às posições $17$, $19$ e $16$.

</details>

### Questão 04
**Bloco:** 01 — Sequências Lógicas | **Tipo:** Direta (Fixação — Ciclo com Resto $\neq 0$)

As letras da palavra **`BIRIGUI`** são repetidas indefinidamente na mesma ordem:
$$\text{B I R I G U I B I R I G U I}\dots$$
Qual letra ocupa exatamente a **100ª posição** dessa fila?
(A) $B$
(B) $R$
(C) $U$
(D) $I$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**

**Resolução Passo a Passo:**
1. **Medir o tamanho do ciclo ($T$):** `B-I-R-I-G-U-I` possui **$7$ letras** ($1ª=\text{B},\; 2ª=\text{I},\; 3ª=\text{R},\; 4ª=\text{I},\; 5ª=\text{G},\; 6ª=\text{U},\; 7ª=\text{I}$).
2. **Dividir a posição $100$ por $7$:**
   $$100 \div 7 = 14 \text{ ciclos completos } (14 \times 7 = 98) \quad \text{com } \mathbf{\text{Resto } = 2}$$
3. **Ler o resto no bloco inicial:** resto $2$ aponta para a **$2ª$ letra** do ciclo, que é **`I`**.
* **Por que as outras estão erradas?**
  - (A), (B) e (C) correspondem respectivamente às posições de resto $1$ ($B$), $3$ ($R$) e $6$ ($U$).

</details>

### Questão 05
**Bloco:** 01 — Sequências Lógicas | **Tipo:** Direta (Fixação — Ciclo com Resto $0$)

Considere a sequência periódica de quatro símbolos abaixo, repetida sem interrupções:
$$\blacktriangle,\quad \bullet,\quad \blacksquare,\quad \bigstar,\quad \blacktriangle,\quad \bullet,\quad \blacksquare,\quad \bigstar,\quad \dots$$
Qual símbolo ocupará a **84ª posição**?
(A) $\blacktriangle$
(B) $\bigstar$
(C) $\bullet$
(D) $\blacksquare$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**

**Resolução Passo a Passo:**
1. **Medir o ciclo ($T = 4$):** $1º=\blacktriangle$, $2º=\bullet$, $3º=\blacksquare$, $4º=\bigstar$.
2. **Dividir a posição $84$ por $4$:**
   $$84 \div 4 = 21 \text{ ciclos exatos, com } \mathbf{\text{Resto } = 0}$$
3. **Aplicar a regra de ouro do Resto Zero:** divisão exata fecha exatamente um bloco inteiro; portanto, o termo pedido é o **último símbolo do bloco ($4º$)** = **$\bigstar$**.
* **Por que as outras estão erradas?**
  - (A) caiu na armadilha clássica de associar resto $0$ ao $1º$ símbolo ($\blacktriangle$).
  - (C) e (D) correspondem a restos $2$ e $3$.

</details>

### Questão 06
**Bloco:** 01 — Sequências Lógicas | **Tipo:** Enunciado (Padrão ACCESS — Alternância)

O setor de protocolo de uma prefeitura registrou, ao longo de sete semanas consecutivas, a quantidade de requerimentos digitais conferidos por uma equipe em treinamento, obtendo a seguinte série numérica:
$$4,\quad 8,\quad 6,\quad 12,\quad 10,\quad 20,\quad ?$$
Mantida exatamente a mesma lei de formação alternada, quantos requerimentos foram conferidos na **7ª semana**?
(A) $18$
(B) $22$
(C) $30$
(D) $40$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**

**Resolução Passo a Passo:**
1. **Testar as passagens de um termo ao seguinte:**
   * $4 \xrightarrow{\times 2} 8$
   * $8 \xrightarrow{-2} 6$
   * $6 \xrightarrow{\times 2} 12$
   * $12 \xrightarrow{-2} 10$
   * $10 \xrightarrow{\times 2} 20$
2. **Identificar a regra confirmada em todas as etapas:** alterna **multiplicar por $2$** e **subtrair $2$**.
3. **Executar a próxima operação ($-2$):**
   $$20 - 2 = 18$$
* **Por que as outras estão erradas?**
  - (B) somou $+2$ em vez de subtrair $2$.
  - (C) somou $+10$ imaginando crescimento aditivo aleatório.
  - (D) repetiu $\times 2$ sem respeitar a alternância.

</details>

### Questão 07
**Bloco:** 01 — Sequências Lógicas | **Tipo:** Enunciado (Padrão ACCESS — Ciclo em Escala)

Cinco servidores municipais — **Ana, Bruno, Carla, Diego e Elisa**, exatamente nessa ordem fixa — revezam-se em um plantão diário de atendimento, sendo apenas um servidor por dia e reiniciando o rodízio após Elisa. Sabendo que **Ana** assumiu o **1º plantão** do semestre, quem assumirá o **73º plantão**?
(A) Ana.
(B) Bruno.
(C) Carla.
(D) Diego.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**

**Resolução Passo a Passo:**
1. **Montar o ciclo ($T = 5$):**
   * Resto $1 \to$ Ana
   * Resto $2 \to$ Bruno
   * Resto $3 \to$ Carla
   * Resto $4 \to$ Diego
   * Resto $0 \to$ Elisa
2. **Dividir $73$ por $5$:**
   $$73 \div 5 = 14 \text{ ciclos completos } (14 \times 5 = 70) \quad \text{com } \mathbf{\text{Resto } = 3}$$
3. **Identificar o servidor do resto $3$:** **Carla**.
* **Por que as outras estão erradas?**
  - (A), (B) e (D) correspondem a restos $1$, $2$ e $4$.

</details>

### Questão 08
**Bloco:** 01 — Sequências Lógicas | **Tipo:** Enunciado (Padrão ACCESS — Código Alfanumérico)

Para catalogar caixas no arquivo permanente, um auxiliar administrativo gerou etiquetas sequenciais seguindo um código combinado de uma letra do alfabeto de $26$ letras e um número:
$$\text{B4},\quad \text{E9},\quad \text{H14},\quad \text{K19},\quad ?$$
Seguindo rigorosamente o mesmo padrão nas duas camadas, qual deve ser a **5ª etiqueta** da série?
(A) $\text{M24}$
(B) $\text{N23}$
(C) $\text{O24}$
(D) $\text{N24}$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**

**Resolução Passo a Passo:**
1. **Analisar a camada das letras ($E=5, J=10, O=15$):**
   $$B(2) \xrightarrow{+3} E(5) \xrightarrow{+3} H(8) \xrightarrow{+3} K(11) \xrightarrow{+3} 14ª \text{ letra} = \mathbf{N}$$
   *(Conferindo após $J=10$: $K=11, L=12, M=13, N=14$.)*
2. **Analisar a camada numérica:**
   $$4 \xrightarrow{+5} 9 \xrightarrow{+5} 14 \xrightarrow{+5} 19 \xrightarrow{+5} \mathbf{24}$$
3. **Juntar as duas camadas:** **`N24`**.
* **Por que as outras estão erradas?**
  - (A) errou a contagem da letra ($M=13$, apenas $+2$ após $K$).
  - (B) somou $+4$ ao número em vez de $+5$.
  - (C) avançou $+4$ letras ($O=15$).

</details>

### Questão 09
**Bloco:** 01 — Sequências Lógicas | **Tipo:** Enunciado (Padrão ACCESS — Figuras em Camadas)

Um sistema de sinalização visual exibe cartões numerados que evoluem simultaneamente em três características (direção da seta, preenchimento do círculo e quantidade de pontos), conforme os $4$ primeiros cartões descritos abaixo:

```text
Cartão 1:  Seta para Cima (↑)     |  Círculo Cheio (●)  |  3 pontos
Cartão 2:  Seta para Direita (→)  |  Círculo Vazio (○)  |  6 pontos
Cartão 3:  Seta para Baixo (↓)    |  Círculo Cheio (●)  |  9 pontos
Cartão 4:  Seta para Esquerda (←) |  Círculo Vazio (○)  |  12 pontos
```

Mantendo exatamente as mesmas regras para cada camada, quais serão as características do **Cartão 18**?
(A) Seta para a Direita ($\to$), círculo vazio ($\circ$) e $54$ pontos.
(B) Seta para a Direita ($\to$), círculo cheio ($\bullet$) e $54$ pontos.
(C) Seta para Baixo ($\downarrow$), círculo vazio ($\circ$) e $51$ pontos.
(D) Seta para Esquerda ($\leftarrow$), círculo vazio ($\circ$) e $54$ pontos.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**

**Resolução Passo a Passo:**
1. **Camada 1 — Rotação da seta (ciclo $T = 4$):**
   * $18 \div 4 = 4$ ciclos completos e **resto $2$**.
   * Resto $2$ repete exatamente a seta do **Cartão 2**: **Direita ($\to$)**.
2. **Camada 2 — Círculo (alternância par/ímpar):**
   * Cartões ímpares ($1, 3\dots$) $\to$ Cheio ($\bullet$).
   * Cartões pares ($2, 4\dots$) $\to$ **Vazio ($\circ$)**. Como $18$ é par, o círculo é **vazio ($\circ$)**.
3. **Camada 3 — Quantidade de pontos ($3 \times n$):**
   $$3 \times 18 = 54 \text{ pontos}$$
4. **Resultado completo:** Seta para a **Direita ($\to$)**, círculo **vazio ($\circ$)** e **$54$ pontos**.
* **Por que as outras estão erradas?**
  - (B) errou a paridade do $18$, marcando círculo cheio.
  - (C) usou resto $3$ na seta e multiplicou por $17$.
  - (D) considerou resto $0$ na divisão de $18$ por $4$.

</details>

### Questão 10
**Bloco:** 01 — Sequências Lógicas | **Tipo:** Enunciado (Padrão ACCESS — Contagem em Ciclos)

Uma máquina protocoladora carimba lotes repetindo sempre a etiqueta na ordem **`A - B - C - A - B - C - ...`**, começando pela letra `A` no $1º$ carimbo. Ao final dos primeiros **$50$ carimbos** realizados no turno da manhã, quantas vezes a letra **`B`** terá sido carimbada?
(A) $15$
(B) $16$
(C) $17$
(D) $18$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**

**Resolução Passo a Passo:**
1. **Identificar o bloco periódico:** `A - B - C` ($T = 3$ carimbos, contendo **$1$ letra `B`** por ciclo).
2. **Dividir $50$ por $3$:**
   $$50 \div 3 = 16 \text{ ciclos completos } (16 \times 3 = 48) \quad \text{com } \mathbf{\text{Resto } = 2}$$
3. **Somar as ocorrências dos ciclos inteiros + resto:**
   * Nos $16$ ciclos completos: $16 \times 1 = 16$ letras `B`.
   * Nos $2$ carimbos finais (posições $49$ e $50$), a sequência recomeça com **`A`** ($49ª$) e **`B`** ($50ª$) $\to$ mais **$1$** letra `B`.
   * **Total:** $16 + 1 = 17$ ocorrências.
* **Por que as outras estão erradas?**
  - (B) contou apenas os $16$ ciclos completos e esqueceu de verificar o resto $2$.
  - (A) e (D) erraram a divisão ou somaram as $2$ posições do resto como se ambas fossem `B`.

</details>

---

## BLOCO 2: Princípio da Regressão ou Reversão — De Trás para Frente

> [!IMPORTANT]
> **📌 Resumo Rápido e Fórmulas do Bloco 2 (Princípio da Regressão):**
> 1. **Regra da Ordem Invertida (Meia e Sapato):** na volta, **inverta as operações E a ordem** — desfaça sempre a **última** ação primeiro até voltar ao início.
> 2. **Tabela de Operações Inversas:**
>    * Somou $+k \;\xleftarrow{\text{volta}}\; \mathbf{-k}$ *(subtrai)* $\qquad\quad$ Subtraiu $-k \;\xleftarrow{\text{volta}}\; \mathbf{+k}$ *(soma)*
>    * Multiplicou $\times k \;\xleftarrow{\text{volta}}\; \mathbf{\div k}$ *(divide)* $\qquad$ Dividiu $\div k \;\xleftarrow{\text{volta}}\; \mathbf{\times k}$ *(multiplica)*
> 3. **Técnica da Fração que Sobrou (Obrigatória em provas da ACCESS):**
>    * Se gastou/retirou $\dfrac{a}{b}$ de um valor, **sobrou a fração complementar** $\dfrac{b - a}{b}$.
>    * **Fórmula da Volta por Partes:** se as $(b - a)$ partes restantes valem $R$:
>      $$1 \text{ parte} = \frac{R}{b - a} \implies \text{Valor antes da retirada} = \left(\frac{R}{b - a}\right) \cdot b$$
> 4. **Variação Percentual na Volta:** se houve desconto de $p\%$, sobrou $(100\% - p\%)$ do anterior $\implies \text{Anterior} = \dfrac{\text{Restante}}{1 - p/100}$.
> 5. **Prova Real Obrigatória:** pegue a resposta encontrada e faça a história **para frente** até conferir o valor final do enunciado!

### Questão 11
**Bloco:** 02 — Princípio da Regressão | **Tipo:** Direta (Fixação — 3 Operações Encadeadas)

Pensei em um número inteiro positivo, multipliquei-o por $3$, somei $8$ ao resultado, dividi tudo por $2$ e obtive exatamente $19$. Qual foi o número em que pensei inicialmente?
(A) $9$
(B) $10$
(C) $11$
(D) $15$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**

**Resolução Passo a Passo (Rebobinando da última para a primeira operação):**
```text
IDA:   [ ? ]  -- (× 3) -->  [   ]  -- (+ 8) -->  [   ]  -- (÷ 2) -->  19
VOLTA:  10    <-- (÷ 3) --   30    <-- (- 8) --   38    <-- (× 2) --  19
```
1. Desfaz $\div 2$: $19 \times 2 = 38$.
2. Desfaz $+8$: $38 - 8 = 30$.
3. Desfaz $\times 3$: $30 \div 3 = 10$.
* **Prova Real (na ida):** $10 \times 3 = 30 \to 30 + 8 = 38 \to 38 \div 2 = 19$ ✓.
* **Por que as outras estão erradas?**
  - (A), (C) e (D) falham ao testar na prova real direta.

</details>

### Questão 12
**Bloco:** 02 — Princípio da Regressão | **Tipo:** Direta (Fixação — Metade, Soma e Produto)

Um número foi dividido pela metade, depois somado a $12$ e, por fim, multiplicado por $3$, resultando em $60$. Qual era esse número inicial?
(A) $10$
(B) $12$
(C) $14$
(D) $16$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**

**Resolução Passo a Passo:**
```text
IDA:   [ ? ]  -- (÷ 2) -->  [   ]  -- (+ 12) -->  [   ]  -- (× 3) -->  60
VOLTA:  16    <-- (× 2) --    8    <-- (- 12) --   20    <-- (÷ 3) --  60
```
1. Desfaz $\times 3$: $60 \div 3 = 20$.
2. Desfaz $+12$: $20 - 12 = 8$.
3. Desfaz $\div 2$: $8 \times 2 = 16$.
* **Prova Real (na ida):** $16 \div 2 = 8 \to 8 + 12 = 20 \to 20 \times 3 = 60$ ✓.
* **Por que as outras estão erradas?**
  - (B) e (C) erraram a ordem ou o sinal ao desfazer $+12$.

</details>

### Questão 13
**Bloco:** 02 — Princípio da Regressão | **Tipo:** Direta (Fixação — Fração Única que Sobrou)

De um total desconhecido de fichas de cadastro, retiraram-se $\dfrac{2}{5}$ e ainda restaram exatamente $36$ fichas na caixa. Quantas fichas havia inicialmente?
(A) $60$
(B) $72$
(C) $80$
(D) $90$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**

**Resolução Passo a Passo:**
1. **Achar a fração que sobrou:** se retiraram $\frac{2}{5}$, restaram $1 - \frac{2}{5} = \mathbf{\frac{3}{5}}$.
2. **Calcular $1$ parte e o todo ($5$ partes):**
   * $3$ partes $= 36 \implies 1\text{ parte} = \frac{36}{3} = 12$.
   * $5$ partes $= 5 \times 12 = 60$.
* **Prova Real:** $\frac{2}{5}$ de $60 = 24$ retiradas $\implies 60 - 24 = 36$ restantes ✓.
* **Por que as outras estão erradas?**
  - (D) dividiu $36$ por $2$ em vez de dividir pelas $3$ partes que sobraram ($36 \div 2 \times 5 = 90$).

</details>

### Questão 14
**Bloco:** 02 — Princípio da Regressão | **Tipo:** Direta (Fixação — Duas Frações Sucessivas do Restante)

De uma quantia inicial, gastou-se $\dfrac{1}{3}$ em um pagamento e, em seguida, $\dfrac{1}{4}$ **do valor restante**, sobrando exatamente $30$ reais. Qual era a quantia inicial?
(A) $48$ reais
(B) $54$ reais
(C) $60$ reais
(D) $72$ reais

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**

**Resolução Passo a Passo (De trás para frente):**
1. **Desfazer a 2ª etapa (gastou $\frac{1}{4}$ do restante $\implies$ sobrou $\frac{3}{4}$):**
   * $3$ partes $= 30 \implies 1\text{ parte} = 10 \implies 4\text{ partes} = 40$ *(valor após o 1º gasto)*.
2. **Desfazer a 1ª etapa (gastou $\frac{1}{3}$ do início $\implies$ sobrou $\frac{2}{3}$):**
   * $2$ partes $= 40 \implies 1\text{ parte} = 20 \implies 3\text{ partes} = 60$ reais.
* **Prova Real:** $60 - \frac{1}{3}(20) = 40$; depois $40 - \frac{1}{4}(10) = 30$ ✓.
* **Por que as outras estão erradas?**
  - (D) somou as frações diretamente ($\frac{1}{3} + \frac{1}{4} = \frac{7}{12}$) ignorando que a 2ª incidiu apenas sobre o restante.

</details>

### Questão 15
**Bloco:** 02 — Princípio da Regressão | **Tipo:** Direta (Fixação — Desconto Percentual + Subtração)

Sobre um orçamento inicial, aplicou-se uma redução de $20\%$ e, do valor obtido, subtraiu-se ainda a taxa fixa de $40$ reais, resultando no saldo final de $200$ reais. Qual era o orçamento inicial?
(A) $240$ reais
(B) $250$ reais
(C) $288$ reais
(D) $300$ reais

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**

**Resolução Passo a Passo:**
1. **Desfazer a última ação ($-40$):**
   $$200 + 40 = 240 \text{ reais}$$
2. **Desfazer a redução de $20\%$:** reduzir $20\%$ deixa **$80\%$** ($0{,}80$) do valor anterior:
   $$\text{Inicial} = \frac{240}{0{,}80} = \frac{2400}{8} = 300 \text{ reais}$$
* **Prova Real:** $300 - 20\%\text{ de }300\;(60) = 240 \to 240 - 40 = 200$ ✓.
* **Por que as outras estão erradas?**
  - (C) somou $20\%$ em cima de $240$ ($240 \times 1{,}20 = 288$), errando a base percentual!

</details>

### Questão 16
**Bloco:** 02 — Princípio da Regressão | **Tipo:** Enunciado (Padrão ACCESS — Fluxo de Almoxarifado)

No almoxarifado de uma escola municipal, o controle semanal de resmas de papel registrou os seguintes movimentos sucessivos: na segunda-feira foram utilizadas $14$ resmas; na terça-feira chegou uma remessa de reforço que **dobrou** exatamente a quantidade de resmas existente naquele momento; na quarta-feira foram distribuídas $22$ resmas, encerrando o dia com $40$ resmas no depósito. Quantas resmas havia no início de segunda-feira?
(A) $40$
(B) $45$
(C) $52$
(D) $62$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**

**Resolução Passo a Passo:**
```text
IDA:   [ ? ] -- (-14) --> [   ] -- (× 2) --> [   ] -- (-22) --> 40
VOLTA:  45   <-- (+14) --  31   <-- (÷ 2) --  62   <-- (+22) -- 40
```
1. **Volta da quarta-feira ($-22 \to +22$):** $40 + 22 = 62$ resmas.
2. **Volta da terça-feira ($\times 2 \to \div 2$):** $62 \div 2 = 31$ resmas.
3. **Volta da segunda-feira ($-14 \to +14$):** $31 + 14 = 45$ resmas.
* **Prova Real:** $(45 - 14) = 31 \to 31 \times 2 = 62 \to 62 - 22 = 40$ ✓.
* **Por que as outras estão erradas?**
  - (A), (C) e (D) erraram a inversão ou a ordem das operações.

</details>

### Questão 17
**Bloco:** 02 — Princípio da Regressão | **Tipo:** Enunciado (Padrão ACCESS — Tramitação em 3 Setores)

Um lote de processos entrou na repartição pública e tramitou por três setores consecutivos: o Setor A analisou e arquivou $\dfrac{1}{4}$ do total de processos recebidos; o Setor B analisou e arquivou $\dfrac{2}{5}$ **dos processos restantes**; por fim, o Setor C recebeu exatamente $27$ processos para conclusão. Quantos processos compunham o lote inicial?
(A) $60$
(B) $64$
(C) $75$
(D) $90$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**

**Resolução Passo a Passo:**
1. **Rebobinar o Setor B:** arquivou $\frac{2}{5}$ do restante $\implies$ sobrou $\mathbf{\frac{3}{5}}$, que equivalem aos $27$ processos do Setor C:
   $$3\text{ partes} = 27 \implies 1\text{ parte} = 9 \implies 5\text{ partes} = 45 \text{ processos}$$
2. **Rebobinar o Setor A:** arquivou $\frac{1}{4}$ do lote inicial $\implies$ sobrou $\mathbf{\frac{3}{4}}$, que equivalem a $45$:
   $$3\text{ partes} = 45 \implies 1\text{ parte} = 15 \implies 4\text{ partes} = 60 \text{ processos}$$
* **Prova Real:** $60$ no início $\xrightarrow{-1/4\;(15)} 45 \xrightarrow{-2/5\;(18)} 27$ ✓.
* **Por que as outras estão erradas?**
  - (C) errou a fração complementar ou aplicou $\frac{2}{5}$ sobre o total inicial.

</details>

### Questão 18
**Bloco:** 02 — Princípio da Regressão | **Tipo:** Enunciado (Padrão ACCESS — "Metade mais Fixo")

Um mensageiro saiu da secretaria carregando uma pasta de ofícios para entrega. No Prédio A, entregou metade dos ofícios que carregava e **mais $10$**. No Prédio B, entregou metade dos ofícios que ainda restavam na pasta e **mais $5$**, encerrando o percurso com exatamente $15$ ofícios sem entrega. Quantos ofícios havia na pasta ao sair da secretaria?
(A) $70$
(B) $85$
(C) $100$
(D) $110$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**

**Resolução Passo a Passo:**
*Cuidado vital na ordem da ida:* em cada prédio, primeiro ele tira a **metade ($\div 2$)** e depois tira **mais o fixo ($-10$ ou $-5$)**. Logo, na volta, primeiro **soma o fixo** e depois **dobra ($\times 2$)**!
1. **Voltar do Prédio B (sobrou $15$):**
   $$15 \xrightarrow{+5} 20 \xrightarrow{\times 2} 40 \text{ ofícios antes do Prédio B}$$
2. **Voltar do Prédio A:**
   $$40 \xrightarrow{+10} 50 \xrightarrow{\times 2} \mathbf{100} \text{ ofícios no início}$$
* **Prova Real:**
  * Prédio A: metade de $100$ ($50$) $+ 10 = 60$ entregues $\implies$ sobram $40$.
  * Prédio B: metade de $40$ ($20$) $+ 5 = 25$ entregues $\implies$ sobram $15$ ✓.
* **Por que as outras estão erradas?**
  - (A) e (B) dobraram antes de somar o valor fixo ou inverteram o sinal.

</details>

### Questão 19
**Bloco:** 02 — Princípio da Regressão | **Tipo:** Enunciado (Padrão ACCESS — Transferência entre Gavetas)

Um arquivo possui duas gavetas, **X** e **Y**, contendo juntas fichas de servidores. Em uma reorganização, transferiram-se $15$ fichas da gaveta **X** para a gaveta **Y**; logo depois, transferiram-se $7$ fichas da gaveta **Y** para a gaveta **X**. Ao final dessas duas movimentações, ambas as gavetas ficaram exatamente com $40$ fichas cada uma. Quantas fichas havia inicialmente na gaveta **X**?
(A) $32$
(B) $33$
(C) $47$
(D) $48$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**

**Resolução Passo a Passo:**
```text
Fim:                  X = 40       |  Y = 40
Desfaz 7 de (Y -> X): X = 40 - 7 = 33  |  Y = 40 + 7 = 47
Desfaz 15 de (X -> Y): X = 33 + 15 = 48 |  Y = 47 - 15 = 32
```
1. **Total constante:** $40 + 40 = 80$ fichas no sistema.
2. **Resposta:** inicialmente havia **$48$** fichas em **X** (e $32$ em **Y**).
* **Prova Real:** $(48,\;32) \xrightarrow{15\text{ de }X\to Y} (33,\;47) \xrightarrow{7\text{ de }Y\to X} (40,\;40)$ ✓.
* **Por que as outras estão erradas?**
  - (A) informou o valor inicial da gaveta **Y** ($32$).
  - (B) parou na etapa intermediária ($33$).

</details>

### Questão 20
**Bloco:** 02 — Princípio da Regressão | **Tipo:** Enunciado (Padrão ACCESS — Verba Municipal)

Uma secretaria municipal recebeu uma verba extra para reformas e realizou três aplicações sucessivas: destinou $\dfrac{1}{3}$ do valor total para compra de equipamentos, pagou R\$ 600,00 em reparos elétricos e aplicou metade do saldo restante em treinamento da equipe, sobrando ainda em caixa exatamente R\$ 1.200,00. Qual era o valor total dessa verba extra?
(A) R\$ 3.600,00
(B) R\$ 4.500,00
(C) R\$ 4.800,00
(D) R\$ 5.400,00

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**

**Resolução Passo a Passo:**
1. **Desfazer a 3ª etapa (gastou metade $\implies$ sobrou metade = R\$ 1.200,00):**
   $$\text{Antes do treinamento} = 1.200 \times 2 = \text{R\$ } 2.400{,}00$$
2. **Desfazer a 2ª etapa (pagou R\$ 600,00 $\to$ soma R\$ 600,00):**
   $$\text{Antes dos reparos} = 2.400 + 600 = \text{R\$ } 3.000{,}00$$
3. **Desfazer a 1ª etapa (gastou $\frac{1}{3}$ $\implies$ sobrou $\mathbf{\frac{2}{3}}$ = R\$ 3.000,00):**
   * $2\text{ partes} = 3.000 \implies 1\text{ parte} = 1.500 \implies 3\text{ partes} = \mathbf{\text{R\$ } 4.500{,}00}$.
* **Prova Real:** $4.500 - 1.500\;(1/3) = 3.000 \to 3.000 - 600 = 2.400 \to 2.400 \div 2 = 1.200$ ✓.
* **Por que as outras estão erradas?**
  - (A), (C) e (D) erraram a ordem de reversão ou a fração complementar $\frac{2}{3}$.

</details>

---

## BLOCO 3: Progressão Aritmética (PA) — Termo Geral, Caminho Inverso e Soma de Gauss

> [!IMPORTANT]
> **📌 Resumo Rápido e Fórmulas do Bloco 3 (Progressão Aritmética — PA):**
> 1. **Razão ($r$):** salto fixo somado a cada passo $\implies r = a_2 - a_1$ *(pode ser $>0$ crescente, $<0$ decrescente ou $=0$ constante)*.
> 2. **Fórmula do Termo Geral (acha o valor do degrau $n$):**
>    $$a_n = a_1 + (n - 1)\cdot r \qquad\text{ou entre quaisquer dois termos:}\qquad a_n = a_k + (n - k)\cdot r$$
>    *(Para descobrir $r$ entre dois termos conhecidos: $r = \dfrac{a_n - a_k}{n - k}$.)*
> 3. **Caminho Inverso (descobre a posição $n$ a partir de um valor dado):**
>    $$n = \frac{a_n - a_1}{r} + 1$$
>    *(Só some $+1$ ao final! Se a divisão $\frac{a_n - a_1}{r}$ der resto $\neq 0$, o número **não pertence** à PA.)*
> 4. **Termo Médio e Notação Simétrica:**
>    * Em $3$ termos seguidos $(a, b, c)$: $b = \dfrac{a + c}{2} \iff 2b = a + c$.
>    * Para montar problemas com $3$ termos e soma conhecida: use **$(x - r,\; x,\; x + r)$** porque o $r$ se cancela na soma ($3x = \text{Soma}$)!
> 5. **Fórmula da Soma de Gauss ($S_n$ — calcula o acumulado do $1º$ ao $n$-ésimo termo):**
>    $$S_n = \frac{(a_1 + a_n)\cdot n}{2}$$
>    * **Cuidado:** se o enunciado der $a_1$, $r$ e $n$, **ache $a_n$ primeiro** ($a_n = a_1 + (n-1)r$) e só depois aplique Gauss! Nunca coloque $a_n$ fora dos parênteses no lugar de $n$.

### Questão 21
**Bloco:** 03 — Progressão Aritmética (PA) | **Tipo:** Direta (Fixação — Termo Geral)

Em uma Progressão Aritmética (PA), o primeiro termo é $a_1 = 7$ e a razão é $r = 4$. Qual é o valor do **25º termo ($a_{25}$)**?
(A) $103$
(B) $104$
(C) $107$
(D) $99$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**

**Resolução Passo a Passo:**
1. **Substituir na fórmula $a_n = a_1 + (n - 1)\cdot r$:**
   $$a_{25} = 7 + (25 - 1) \cdot 4 = 7 + 24 \cdot 4 = 7 + 96 = 103$$
* **Por que as outras estão erradas?**
  - (C) multiplicou por $25$ em vez de $(25 - 1) = 24$ saltos ($7 + 100 = 107$).
  - (D) deu $23$ saltos em vez de $24$.

</details>

### Questão 22
**Bloco:** 03 — Progressão Aritmética (PA) | **Tipo:** Direta (Fixação — Ponte em PA Decrescente)

Em uma PA, sabe-se que $a_4 = 50$ e $a_{10} = 26$. Qual é o valor do **15º termo ($a_{15}$)** dessa progressão?
(A) $2$
(B) $4$
(C) $6$
(D) $10$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**

**Resolução Passo a Passo:**
1. **Achar a razão $r$ pela ponte entre $a_4$ e $a_{10}$ ($6$ saltos):**
   $$r = \frac{a_{10} - a_4}{10 - 4} = \frac{26 - 50}{6} = \frac{-24}{6} = -4$$
2. **Pular direto de $a_{10}$ para $a_{15}$ ($15 - 10 = 5$ saltos):**
   $$a_{15} = a_{10} + 5 \cdot r = 26 + 5 \cdot (-4) = 26 - 20 = 6$$
* **Por que as outras estão erradas?**
  - (A) e (B) deram número errado de saltos após $a_{10}$.
  - (D) deu $4$ saltos em vez de $5$.

</details>

### Questão 23
**Bloco:** 03 — Progressão Aritmética (PA) | **Tipo:** Direta (Fixação — Caminho Inverso para Achar $n$)

Em uma Progressão Aritmética, o primeiro termo é $a_1 = 12$ e a razão é $r = 3$. Qual **posição ($n$)** o número $69$ ocupa nessa sequência?
(A) $18ª$ posição
(B) $19ª$ posição
(C) $21ª$ posição
(D) $20ª$ posição

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**

**Resolução Passo a Passo:**
1. **Aplicar a fórmula do caminho inverso $n = \dfrac{a_n - a_1}{r} + 1$:**
   * Distância percorrida: $69 - 12 = 57$.
   * Quantidade de saltos de tamanho $3$: $\dfrac{57}{3} = 19$ saltos.
   * Posição final ($1º$ poste $+$ saltos): $n = 19 + 1 = 20ª\text{ posição}$.
* **Prova Real:** $a_{20} = 12 + 19 \cdot 3 = 12 + 57 = 69$ ✓.
* **Por que as outras estão erradas?**
  - (B) contou apenas os $19$ saltos e esqueceu de somar $+1$ do primeiro termo!

</details>

### Questão 24
**Bloco:** 03 — Progressão Aritmética (PA) | **Tipo:** Direta (Fixação — Termo Médio Algébrico)

Sabendo que os termos $(2x - 1,\; 3x + 2,\; 5x + 3)$ formam, nessa ordem, uma Progressão Aritmética, determine o valor de $x$ e a razão $r$:
(A) $x = 2$ e $r = 4$
(B) $x = 2$ e $r = 5$
(C) $x = 3$ e $r = 5$
(D) $x = 1$ e $r = 4$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**

**Resolução Passo a Passo:**
1. **Aplicar a propriedade do Termo Médio ($2 \cdot \text{Meio} = \text{Pontas}$):**
   $$2(3x + 2) = (2x - 1) + (5x + 3)$$
   $$6x + 4 = 7x + 2 \implies 4 - 2 = 7x - 6x \implies \mathbf{x = 2}$$
2. **Substituir $x = 2$ para achar os $3$ termos reais e a razão:**
   * $a_1 = 2(2) - 1 = 3$
   * $a_2 = 3(2) + 2 = 8$
   * $a_3 = 5(2) + 3 = 13$
   * **Razão:** $r = 8 - 3 = \mathbf{5}$ ✓.
* **Por que as outras estão erradas?**
  - (A), (C) e (D) erram ao conferir a sequência numérica $(3, 8, 13)$.

</details>

### Questão 25
**Bloco:** 03 — Progressão Aritmética (PA) | **Tipo:** Direta (Fixação — Soma de Gauss em 2 Passos)

Calcule a soma dos **$20$ primeiros termos ($S_{20}$)** da Progressão Aritmética $(5,\; 9,\; 13,\; \dots)$:
(A) $810$
(B) $820$
(C) $860$
(D) $1.720$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**

**Resolução Passo a Passo:**
*Note que o enunciado dá $a_1 = 5$, $r = 4$ e $n = 20$, mas **não dá $a_{20}$** — resolva em $2$ passos!*
1. **Passo 1 — Achar o último termo ($a_{20}$):**
   $$a_{20} = 5 + (20 - 1) \cdot 4 = 5 + 19 \cdot 4 = 5 + 76 = 81$$
2. **Passo 2 — Aplicar a Soma de Gauss:**
   $$S_{20} = \frac{(a_1 + a_{20}) \cdot 20}{2} = \frac{(5 + 81) \cdot 20}{2} = 86 \cdot 10 = 860$$
* **Por que as outras estão erradas?**
  - (D) esqueceu de dividir por $2$ no final ($86 \times 20 = 1.720$).
  - (A) calculou apenas $81 \times 10$.

</details>

### Questão 26
**Bloco:** 03 — Progressão Aritmética (PA) | **Tipo:** Enunciado (Padrão ACCESS — Caminho Inverso)

Para regularizar um passivo documental, um oficial administrativo arquivou $18$ processos no $1º$ dia de trabalho e aumentou exatamente $6$ processos na sua cota diária a cada dia útil seguinte ($18,\; 24,\; 30,\; \dots$). Mantido esse ritmo constante, em qual **dia** desse cronograma o servidor arquivará exatamente **$90$ processos em um único dia**?
(A) $12º$ dia.
(B) $13º$ dia.
(C) $14º$ dia.
(D) $15º$ dia.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**

**Resolução Passo a Passo:**
1. **Identificar que a pergunta pede um dia isolado ($a_n = 90$), logo usamos a fórmula da posição $n$:**
   * $a_1 = 18$, $r = 6$, $a_n = 90$.
2. **Calcular $n$:**
   $$n = \frac{90 - 18}{6} + 1 = \frac{72}{6} + 1 = 12 + 1 = \mathbf{13º \text{ dia}}$$
* **Prova Real:** no $13º$ dia, $a_{13} = 18 + 12 \cdot 6 = 18 + 72 = 90$ processos ✓.
* **Por que as outras estão erradas?**
  - (A) dividiu $72 \div 6 = 12$ e esqueceu de somar $+1$ do primeiro dia.

</details>

### Questão 27
**Bloco:** 03 — Progressão Aritmética (PA) | **Tipo:** Enunciado (Padrão ACCESS — Soma de Gauss Aplicada)

Durante um mutirão de atendimento, uma unidade municipal imprimiu $15$ guias na $1ª$ hora de expediente e, em cada hora seguinte, imprimiu exatamente $5$ guias a mais que na hora anterior. Ao final das **$12$ primeiras horas** de mutirão, quantas guias foram impressas **ao todo**?
(A) $70$
(B) $450$
(C) $480$
(D) $510$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**

**Resolução Passo a Passo:**
*Palavra-gatilho **"ao todo nas $12$ primeiras horas"** pede a **Soma de Gauss ($S_{12}$)**!*
1. **Passo 1 — Achar o valor da $12ª$ hora ($a_{12}$):**
   $$a_{12} = 15 + (12 - 1) \cdot 5 = 15 + 11 \cdot 5 = 15 + 55 = 70 \text{ guias}$$
2. **Passo 2 — Aplicar Gauss:**
   $$S_{12} = \frac{(15 + 70) \cdot 12}{2} = 85 \cdot 6 = 510 \text{ guias}$$
* **Por que as outras estão erradas?**
  - (A) calculou apenas $a_{12} = 70$ (última hora isolada), esquecendo de somar todas as $12$ horas.
  - (C) errou $a_{12}$ multiplicando $12 \times 5$ ou usou $11$ termos na soma.

</details>

### Questão 28
**Bloco:** 03 — Progressão Aritmética (PA) | **Tipo:** Enunciado (Padrão ACCESS — PA Decrescente Acumulada)

Na fase de transição para o sistema digital, um setor consumiu $40$ formulários de papel no $1º$ dia e conseguiu reduzir esse consumo em exatamente $3$ formulários por dia nos dias subsequentes ($40,\; 37,\; 34,\; \dots$). Qual foi o total acumulado de formulários consumidos **nos $10$ primeiros dias**?
(A) $265$
(B) $280$
(C) $295$
(D) $530$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**

**Resolução Passo a Passo:**
1. **Identificar os dados:** PA decrescente com $a_1 = 40$, $r = -3$ e $n = 10$.
2. **Passo 1 — Achar o consumo do $10º$ dia ($a_{10}$):**
   $$a_{10} = 40 + (10 - 1) \cdot (-3) = 40 - 27 = 13 \text{ formulários}$$
3. **Passo 2 — Aplicar Gauss:**
   $$S_{10} = \frac{(40 + 13) \cdot 10}{2} = 53 \cdot 5 = 265 \text{ formulários}$$
* **Por que as outras estão erradas?**
  - (D) esqueceu de dividir por $2$ ($53 \times 10 = 530$).
  - (B) somou $+3$ em algum passo ou errou a multiplicação de $53 \times 5$.

</details>

### Questão 29
**Bloco:** 03 — Progressão Aritmética (PA) | **Tipo:** Enunciado (Padrão ACCESS — Notação Simétrica)

As verbas mensais destinadas a três setores municipais formam uma Progressão Aritmética crescente cuja soma total é R\$ 90.000,00. Sabendo que a diferença entre a maior e a menor dessas três verbas é de R\$ 12.000,00, qual é o valor da **maior verba**?
(A) R\$ 24.000,00
(B) R\$ 30.000,00
(C) R\$ 36.000,00
(D) R\$ 42.000,00

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**

**Resolução Passo a Passo:**
1. **Usar a notação simétrica de $3$ termos:** $(x - r,\;\; x,\;\; x + r)$.
2. **Usar a soma para achar o termo central $x$:**
   $$(x - r) + x + (x + r) = 90.000 \implies 3x = 90.000 \implies x = \text{R\$ } 30.000{,}00$$
3. **Usar a diferença entre as pontas para achar $r$:**
   $$(x + r) - (x - r) = 12.000 \implies 2r = 12.000 \implies r = \text{R\$ } 6.000{,}00$$
4. **Calcular a maior verba ($x + r$):**
   $$30.000 + 6.000 = \mathbf{\text{R\$ } 36.000{,}00}$$
* **Prova Real:** as verbas são R\$ 24.000,00, R\$ 30.000,00 e R\$ 36.000,00 $\to$ Soma $= 90.000$ e Diferença $= 12.000$ ✓.
* **Por que as outras estão erradas?**
  - (A) entregou a menor verba; (B) entregou a verba média; (D) somou $12.000$ direto em vez de $6.000$.

</details>

### Questão 30
**Bloco:** 03 — Progressão Aritmética (PA) | **Tipo:** Enunciado (Padrão ACCESS — Ponte + Soma de Gauss)

Em uma campanha municipal de vacinação, aplicaram-se exatamente $120$ doses no $3º$ dia e $220$ doses no $8º$ dia. Sabendo que o número de doses aplicadas diariamente cresceu em Progressão Aritmética ao longo de toda a campanha, quantas doses foram aplicadas **ao todo nos $10$ primeiros dias**?
(A) $1.700$
(B) $1.600$
(C) $1.800$
(D) $3.400$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**

**Resolução Passo a Passo:**
1. **Achar a razão $r$ pela ponte entre $a_3$ e $a_8$:**
   $$r = \frac{220 - 120}{8 - 3} = \frac{100}{5} = 20 \text{ doses/dia}$$
2. **Achar as duas pontas ($a_1$ e $a_{10}$):**
   * $a_1 = a_3 - 2r = 120 - 40 = 80$.
   * $a_{10} = a_8 + 2r = 220 + 40 = 260$.
3. **Aplicar Gauss:**
   $$S_{10} = \frac{(80 + 260) \cdot 10}{2} = 340 \cdot 5 = 1.700 \text{ doses}$$
* **Por que as outras estão erradas?**
  - (D) esqueceu de dividir por $2$ ($340 \times 10 = 3.400$).
  - (B) e (C) erraram $a_1$ ou $a_{10}$ ao recuar/avançar.

</details>

---

## BLOCO 4: Progressão Geométrica (PG) — Termo Geral, Percentuais, Soma Finita e Infinita

> [!IMPORTANT]
> **📌 Resumo Rápido e Fórmulas do Bloco 4 (Progressão Geométrica — PG):**
> 1. **Razão ($q$):** fator constante **multiplicado** a cada passo $\implies q = \dfrac{a_2}{a_1}$.
>    * **$q > 1$** (com $a_1 > 0$): dispara exponencialmente $\qquad$ **$0 < q < 1$**: encolhe até zero
>    * **$q = 1$**: constante $\qquad\qquad\qquad\qquad\qquad\qquad\;\;\;$ **$q < 0$**: alternante ($+,\; -,\; +,\; -\dots$)
> 2. **Variações Percentuais em Cadeia viram PG!**
>    * **Aumento fixo de $p\%$** por período: $q = 1 + \dfrac{p}{100}$ *(ex.: $+10\% \implies q = 1{,}10$)*.
>    * **Desconto/depreciação fixa de $p\%$** por período: $q = 1 - \dfrac{p}{100}$ *(ex.: $-20\% \implies q = 0{,}80$)*.
> 3. **Termo Geral da PG:**
>    $$a_n = a_1 \cdot q^{n - 1}$$
>    *(Atenção em problemas de tempo: se o valor inicial está no **"ano 0" / "hoje"** e rendeu por **$t$ anos**, há $t$ multiplicações: $V_t = V_0 \cdot q^t$!)*
> 4. **Termo Médio Geométrico:** em $3$ termos seguidos $(a, b, c)$ vale **$b^2 = a \cdot c$**.
> 5. **Soma Finita ($q \neq 1$) e Soma Infinita ($|q| < 1$):**
>    $$S_n = a_1 \cdot \frac{q^n - 1}{q - 1} \qquad\qquad\qquad S_\infty = \frac{a_1}{1 - q} \quad (\text{apenas para } -1 < q < 1)$$

### Questão 31
**Bloco:** 04 — Progressão Geométrica (PG) | **Tipo:** Direta (Fixação — Termo Geral)

Em uma Progressão Geométrica (PG), o primeiro termo é $a_1 = 3$ e a razão é $q = 2$. Qual é o valor do **7º termo ($a_7$)**?
(A) $96$
(B) $128$
(C) $144$
(D) $192$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**

**Resolução Passo a Passo:**
1. **Substituir em $a_n = a_1 \cdot q^{n - 1}$:**
   $$a_7 = 3 \cdot 2^{7 - 1} = 3 \cdot 2^6 = 3 \cdot 64 = 192$$
* **Conferindo passo a passo:** $3 \to 6 \to 12 \to 24 \to 48 \to 96 \to \mathbf{192}$ ($7º$ termo) ✓.
* **Por que as outras estão erradas?**
  - (A) calculou $a_6 = 96$ (parou um passo antes).
  - (B) calculou apenas $2^7$ sem o $a_1 = 3$.

</details>

### Questão 32
**Bloco:** 04 — Progressão Geométrica (PG) | **Tipo:** Direta (Fixação — PG Alternante com $q < 0$)

Dada a Progressão Geométrica $(5,\; -10,\; 20,\; -40,\; \dots)$, determine o valor do seu **6º termo ($a_6$)**:
(A) $-320$
(B) $-160$
(C) $+160$
(D) $+80$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**

**Resolução Passo a Passo:**
1. **Calcular a razão $q$:**
   $$q = \frac{-10}{5} = -2$$
2. **Aplicar $a_6 = a_1 \cdot q^{5}$ (expoente ímpar preserva o sinal negativo!):**
   $$a_6 = 5 \cdot (-2)^5 = 5 \cdot (-32) = -160$$
* **Conferindo termo a termo:** $a_4=-40 \xrightarrow{\times(-2)} a_5=+80 \xrightarrow{\times(-2)} a_6=\mathbf{-160}$ ✓.
* **Por que as outras estão erradas?**
  - (C) errou a regra de sinais de potência ímpar, deixando $+160$.
  - (A) avançou até $a_7 = +320$ ou dobrou errado.

</details>

### Questão 33
**Bloco:** 04 — Progressão Geométrica (PG) | **Tipo:** Direta (Fixação — Termo Médio Algébrico)

Sabendo que os números positivos $(x,\;\; x + 4,\;\; x + 12)$ formam, nessa ordem, uma Progressão Geométrica crescente, determine o valor de $x$ e da razão $q$:
(A) $x = 4$ e $q = 2$
(B) $x = 4$ e $q = 4$
(C) $x = 2$ e $q = 3$
(D) $x = 8$ e $q = 2$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**

**Resolução Passo a Passo:**
1. **Aplicar a propriedade do Termo Médio ($b^2 = a \cdot c$):**
   $$(x + 4)^2 = x \cdot (x + 12)$$
   $$x^2 + 8x + 16 = x^2 + 12x$$
   $$16 = 12x - 8x \implies 4x = 16 \implies \mathbf{x = 4}$$
2. **Conferir a PG e achar $q$:**
   $$(4,\;\; 8,\;\; 16) \implies q = \frac{8}{4} = \mathbf{2}$$
* **Por que as outras estão erradas?**
  - (B), (C) e (D) não satisfazem $b^2 = a \cdot c$ ao testar nos três termos.

</details>

### Questão 34
**Bloco:** 04 — Progressão Geométrica (PG) | **Tipo:** Direta (Fixação — Soma Finita)

Calcule a soma dos **$5$ primeiros termos ($S_5$)** da Progressão Geométrica em que $a_1 = 2$ e $q = 3$:
(A) $162$
(B) $240$
(C) $242$
(D) $484$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**

**Resolução Passo a Passo:**
1. **Aplicar $S_n = a_1 \cdot \dfrac{q^n - 1}{q - 1}$:**
   $$S_5 = 2 \cdot \frac{3^5 - 1}{3 - 1} = 2 \cdot \frac{243 - 1}{2} = 242$$
* **Prova Real (somando os $5$ termos):** $2 + 6 + 18 + 54 + 162 = 242$ ✓.
* **Por que as outras estão erradas?**
  - (A) calculou apenas o 5º termo ($a_5 = 162$).
  - (D) esqueceu de dividir por $(3 - 1) = 2$.

</details>

### Questão 35
**Bloco:** 04 — Progressão Geométrica (PG) | **Tipo:** Direta (Fixação — Soma Infinita)

Determine o limite da soma dos infinitos termos da série geométrica abaixo:
$$S_\infty = 16 + 8 + 4 + 2 + \dots$$
(A) $28$
(B) $30$
(C) $31$
(D) $32$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**

**Resolução Passo a Passo:**
1. **Verificar a razão ($|q| < 1$):**
   $$q = \frac{8}{16} = \frac{1}{2}$$
2. **Aplicar $S_\infty = \dfrac{a_1}{1 - q}$:**
   $$S_\infty = \frac{16}{1 - \frac{1}{2}} = \frac{16}{\frac{1}{2}} = 16 \cdot 2 = 32$$
* **Por que as outras estão erradas?**
  - (A), (B) e (C) representam somas parciais finitas ($16+8+4 = 28$, $28+2 = 30$, etc.) sem ir ao limite infinito.

</details>

### Questão 36
**Bloco:** 04 — Progressão Geométrica (PG) | **Tipo:** Enunciado (Padrão ACCESS — Soma Finita Aplicada)

Para testar a velocidade de um comunicado interno, um aviso oficial foi enviado para $4$ servidores na $1ª$ hora; na $2ª$ hora, cada um retransmitiu para novos colegas de modo que o número de **novos** alcançados foi $8$; na $3ª$ hora foram $16$, mantendo exatamente essa dobra a cada hora. Quantos servidores receberam o aviso **no acumulado das $6$ primeiras horas**?
(A) $128$
(B) $252$
(C) $256$
(D) $508$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**

**Resolução Passo a Passo:**
1. **Identificar a PG:** $a_1 = 4$, $q = 2$, $n = 6$.
2. **Aplicar a Soma Finita:**
   $$S_6 = 4 \cdot \frac{2^6 - 1}{2 - 1} = 4 \cdot (64 - 1) = 4 \cdot 63 = 252 \text{ servidores}$$
* **Prova Real (hora a hora):** $4 + 8 + 16 + 32 + 64 + 128 = 252$ ✓.
* **Por que as outras estão erradas?**
  - (A) calculou apenas os alcançados na 6ª hora ($a_6 = 128$).
  - (C) fez $4 \cdot 64 = 256$ esquecendo o $-1$ da fórmula.

</details>

### Questão 37
**Bloco:** 04 — Progressão Geométrica (PG) | **Tipo:** Enunciado (Padrão ACCESS — Aumento Percentual em Cadeia)

Um fundo de reserva municipal foi aberto hoje com saldo de R\$ 10.000,00 e recebe rendimento fixo de $10\%$ ao ano sobre o saldo acumulado ao final de cada ano. Qual será o montante total desse fundo ao final de **$3$ anos completos**?
(A) R\$ 13.310,00
(B) R\$ 13.000,00
(C) R\$ 12.100,00
(D) R\$ 14.641,00

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**

**Resolução Passo a Passo:**
1. **Converter $+10\%$ em razão de PG:** $q = 1 + 0{,}10 = 1{,}10$.
2. **Aplicar $3$ multiplicações anuais:**
   * Após $1$ ano: $10.000 \times 1{,}1 = 11.000$.
   * Após $2$ anos: $11.000 \times 1{,}1 = 12.100$.
   * Após $3$ anos: $12.100 \times 1{,}1 = \mathbf{\text{R\$ } 13.310{,}00}$.
   *(Ou direto: $10.000 \cdot (1{,}1)^3 = 10.000 \cdot 1{,}331 = 13.310$.)*
* **Por que as outras estão erradas?**
  - (B) aplicou juros simples ($10\% \times 3 = 30\%$ $\to$ erro clássico!).
  - (C) parou no $2º$ ano; (D) avançou para o $4º$ ano.

</details>

### Questão 38
**Bloco:** 04 — Progressão Geométrica (PG) | **Tipo:** Enunciado (Padrão ACCESS — Depreciação Percentual)

Uma copiadora multifuncional foi adquirida por uma prefeitura por R\$ 20.000,00. Estima-se que o equipamento sofra uma desvalorização contábil de $20\%$ ao ano sobre seu valor ao final do ano anterior. Qual será o valor contábil desse equipamento após **$3$ anos de uso**?
(A) R\$ 8.000,00
(B) R\$ 12.800,00
(C) R\$ 10.240,00
(D) R\$ 12.000,00

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**

**Resolução Passo a Passo:**
1. **Converter desvalorização de $20\%$ em razão $q$:** perder $20\%$ significa ficar com **$80\%$** ($q = 1 - 0{,}20 = 0{,}8$).
2. **Multiplicar por $0{,}8$ durante $3$ anos:**
   * Após $1$ ano: $20.000 \times 0{,}8 = 16.000$.
   * Após $2$ anos: $16.000 \times 0{,}8 = 12.800$.
   * Após $3$ anos: $12.800 \times 0{,}8 = \mathbf{\text{R\$ } 10.240{,}00}$.
* **Por que as outras estão erradas?**
  - (A) e (D) subtraíram $3 \times 20\% = 60\%$ de forma linear ($20.000 \times 0{,}4 = 8.000$ ou $12.000$).
  - (B) parou após $2$ anos.

</details>

### Questão 39
**Bloco:** 04 — Progressão Geométrica (PG) | **Tipo:** Enunciado (Padrão ACCESS — Soma Infinita Contextualizada)

Em um projeto contínuo de expansão de fibra óptica municipal, instalaram-se $60\text{ km}$ de rede na $1ª$ etapa e, a cada nova etapa, a extensão instalada corresponde exatamente a $\dfrac{1}{3}$ da extensão instalada na etapa imediatamente anterior. Mantida indefinidamente essa regra, a soma total de quilômetros instalados converge para:
(A) $75\text{ km}$
(B) $80\text{ km}$
(C) $120\text{ km}$
(D) $90\text{ km}$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**

**Resolução Passo a Passo:**
1. **Identificar os dados da PG infinita:** $a_1 = 60\text{ km}$ e $q = \dfrac{1}{3}$ (como $|q| < 1$, a soma converge!).
2. **Aplicar $S_\infty = \dfrac{a_1}{1 - q}$:**
   $$S_\infty = \frac{60}{1 - \frac{1}{3}} = \frac{60}{\frac{2}{3}} = 60 \cdot \frac{3}{2} = 90\text{ km}$$
* **Por que as outras estão erradas?**
  - (B) somou apenas as duas primeiras etapas ($60 + 20 = 80$).
  - (C) dobrou $60$ usando $q = \frac{1}{2}$ em vez de $\frac{1}{3}$.

</details>

### Questão 40
**Bloco:** 04 — Progressão Geométrica (PG) | **Tipo:** Enunciado (Padrão ACCESS — Julgamento de Itens Romanos: PA vs. PG)

Em um programa de metas, os setores **Alfa** e **Beta** começaram realizando $10$ atendimentos cada um no $1º$ mês. O setor **Alfa** aumenta sua produção em **PA** de razão $r = 10$ ($10,\; 20,\; 30,\; \dots$), enquanto o setor **Beta** cresce em **PG** de razão $q = 2$ ($10,\; 20,\; 40,\; \dots$).

A respeito das metas desses dois setores, analise as afirmativas a seguir:
I. No $2º$ mês, ambos os setores realizam exatamente a mesma quantidade de atendimentos.
II. No $5º$ mês, o setor Beta realiza exatamente o triplo dos atendimentos do setor Alfa.
III. A soma dos atendimentos acumulados pelo setor Beta nos $4$ primeiros meses é igual à soma acumulada pelo setor Alfa nos $5$ primeiros meses.

Está(ão) correta(s):
(A) apenas a afirmativa I.
(B) apenas as afirmativas I e II.
(C) apenas as afirmativas I e III.
(D) todas as afirmativas.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**

**Resolução Passo a Passo:**
1. **Listar os primeiros meses lado a lado:**
   * **Alfa (PA, $r=10$):** $10,\; 20,\; 30,\; 40,\; 50\dots$
   * **Beta (PG, $q=2$):** $10,\; 20,\; 40,\; 80,\; 160\dots$
2. **Julgar cada afirmativa:**
   * **Item I — VERDADEIRA:** no $2º$ mês, ambos têm **$20$** atendimentos.
   * **Item II — FALSA:** no $5º$ mês, Alfa faz **$50$** (o triplo seria $150$), enquanto Beta faz **$160$** (ou seja, já **superou** o triplo!).
   * **Item III — VERDADEIRA:**
     * Beta ($4$ meses): $10 + 20 + 40 + 80 = \mathbf{150}$.
     * Alfa ($5$ meses): $10 + 20 + 30 + 40 + 50 = \mathbf{150}$.
3. **Conclusão:** apenas **I e III** estão corretas (**C**).

</details>
