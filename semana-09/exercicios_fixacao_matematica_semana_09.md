# Lista de Fixação por Eixos: Matemática e RLM — Semana 09 (Combinatória e Probabilidade)

> **Concurso:** Oficial Administrativo — Prefeitura Municipal de Birigui/SP (Padrão Instituto ACCESS)  
> **Total de Atividades:** **55 atividades 100% inéditas** (**25 exercícios diretos** iguais aos Treinos Relâmpago + **30 questões de múltipla escolha**, sendo **9 reais adaptadas** de concursos municipais de Oficial Administrativo e **21 inéditas** no padrão ACCESS).  
> **Como usar:** Em cada Eixo, leia os 3 cards de **Resumo Rápido**, faça primeiro as **4 contas diretas no caderno** (sem alternativas) e só depois avance para as **4 questões de concurso**. No final, encare a **Arena Mista Sem Dicas** (5 diretas + 10 questões estilo prova).

---

## Sumário da Aula
1. [EIXO 1: Contagem (`OU` × `E`), Tracinhos, Casa Chata e Fatorial](#eixo-1-contagem-ou--e-tracinhos-casa-chata-e-fatorial)
2. [EIXO 2: Permutações, Anagramas, Repetição, Elástico e Circular](#eixo-2-permutações-anagramas-repetição-elástico-e-circular)
3. [EIXO 3: O Duelo Arranjo × Combinação, Simetria e Restrições](#eixo-3-o-duelo-arranjo--combinação-simetria-e-restrições)
4. [EIXO 4: Probabilidade I — Laplace, as 3 Roupas e Complementar](#eixo-4-probabilidade-i--laplace-as-3-roupas-e-complementar)
5. [EIXO 5: Probabilidade II — União (`OU`), Sucessivos (`E`), Condicional e Simultâneo](#eixo-5-probabilidade-ii--união-ou-sucessivos-e-condicional-e-simultâneo)
6. [Bateria Final: Arena Mista Sem Dicas (5 Eixos Embaralhados)](#bateria-final-arena-mista-sem-dicas-5-eixos-embaralhados)
7. [Checklist de Fixação Ativa](#checklist-de-fixação-ativa)

---

## EIXO 1: Contagem (`OU` × `E`), Tracinhos, Casa Chata e Fatorial

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>RESUMO RÁPIDO · EIXO 1 (CONTAGEM E FATORIAL)</span>
    </div>
    <span class="edu-comp-badge">Antes do Treino</span>
  </div>
  <div class="edu-cards-grid grid-3">
    <div class="edu-card card-indigo">
      <div class="edu-card-top">
        <span class="card-icon">🔀</span>
        <span class="card-badge">OU × E</span>
      </div>
      <h4 class="card-title">Soma (OU) vs. Multiplica (E)</h4>
      <p class="card-text">Escolhas que <strong>se excluem</strong> (faz uma <strong>OU</strong> outra) <mark class="hl-amber">somam</mark>. Etapas em <strong>sequência</strong> (faz uma <strong>E</strong> depois outra) <mark class="hl-emerald">multiplicam</mark>. Em rotas mistas, multiplique dentro do caminho e some rotas alternativas.</p>
    </div>
    <div class="edu-card card-amber">
      <div class="edu-card-top">
        <span class="card-icon">📏</span>
        <span class="card-badge">Tracinhos</span>
      </div>
      <h4 class="card-title">Regra da Casa Chata</h4>
      <p class="card-text">Desenhe 1 tracinho por vaga e preencha <strong>primeiro a posição com restrição</strong> (sem zero na frente, par/ímpar no fim). Se houver <strong>repetição</strong>, o número não cai; se forem <strong>distintos</strong>, cai 1 a cada casa.</p>
    </div>
    <div class="edu-card card-emerald">
      <div class="edu-card-top">
        <span class="card-icon">❗</span>
        <span class="card-badge">Fatorial</span>
      </div>
      <h4 class="card-title">Simplificação Fatorial</h4>
      <p class="card-text"><strong><code>n! = n × (n−1) × ... × 1</code></strong>, com <strong><code>0! = 1</code></strong> e <strong><code>1! = 1</code></strong>. Em frações ou subtrações, nunca abra fatoriais gigantes: <strong>desça o maior até enxergar o menor</strong> e corte ou coloque em evidência.</p>
    </div>
  </div>
</div>

> [!NOTE]
> 🎯 **Treino Rápido Direto · Eixo 1 — Contagem e Fatorial**
> Resolva no caderno sem alternativas (4 contas rápidas para aquecer a mão):
> 1. Numa cafeteria há **4 tipos de café** e **5 tipos de chá**. Se você pedir apenas **1 bebida**, quantas escolhas tem?
> 2. Uma massaria oferece **3 molhos**, **4 tipos de massa** e **2 tipos de queijo**. Quantos pratos completos (`1 molho + 1 massa + 1 queijo`) podem ser montados?
> 3. Quantos números de **3 algarismos distintos** podem ser formados usando apenas os algarismos **`{2, 4, 6, 8, 9}`**?
> 4. Calcule o valor de $\dfrac{8!}{6!} + 4!$.

<details><summary><b>🔓 Ver Respostas Passo a Passo — Eixo 1</b></summary>

1. Escolha única (**OU**): $4 + 5 =$ **9 opções** *(pedir café exclui pedir chá na mesma escolha)*.
2. Etapas em sequência (**E**): $3 \times 4 \times 2 =$ **24 pratos** *(cada molho combina com todas as massas e queijos)*.
3. Sem zero no conjunto, 5 opções distintas: `[5] × [4] × [3] =` **60 números** *(cada tracinho gasta 1 algarismo)*.
4. $\dfrac{8 \cdot 7 \cdot \cancel{6!}}{\cancel{6!}} + (4 \cdot 3 \cdot 2 \cdot 1) = 56 + 24 =$ **80**.

</details>

### Questão 01
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em MS Concursos — Pref. de Santana de Parnaíba/SP, 2025 | Oficial Administrativo — Q13)
Fábio vai a um evento de motociclismo e decidiu escolher **1 capacete**, **1 jaqueta** e **1 par de botas**. Sabendo que ele tem à disposição **5 capacetes**, **4 jaquetas** e **3 pares de botas** todos diferentes, de quantas formas distintas Fábio poderá montar seu conjunto?

(A) 60 formas distintas.
(B) 12 formas distintas.
(C) 40 formas distintas.
(D) 120 formas distintas.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** São três decisões em sequência (capacete **E** jaqueta **E** bota). Pelo Princípio Multiplicativo (PFC):
  $$5 \times 4 \times 3 = \mathbf{60\text{ formas distintas}}$$
- **(B) ERRADA:** Apenas somou os valores ($5 + 4 + 3 = 12$) como se fossem escolhas excludentes (`OU`).
- **(C) ERRADA:** Multiplicação incorreta dos termos disponíveis.
- **(D) ERRADA:** Calculou $5! = 120$ ou dobrou o resultado real ($60 \times 2$).

</details>

### Questão 02
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Na Prefeitura de Birigui, um protocolo sai do Setor A rumo ao Setor C. Ele pode seguir por **2 malotes diretos** (sem escalas) **ou** passar primeiro pela triagem central: há **3 guichês de triagem** ligados ao Setor A e, de cada guichê, partem **4 mensageiros** diferentes para o Setor C. Quantos percursos distintos esse protocolo pode fazer de A até C?

(A) 9 percursos distintos.
(B) 24 percursos distintos.
(C) 14 percursos distintos.
(D) 10 percursos distintos.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Separe os dois caminhos que se excluem (**OU**):
  - **Via triagem** (`A → guichê E mensageiro → C`): $3 \times 4 = 12$ percursos.
  - **Malote direto** (`A → C`): $2$ percursos.
  - Total (**OU** → soma): $12 + 2 =$ **14 percursos distintos**.
- **(A) ERRADA:** Somou todos os números ($2 + 3 + 4 = 9$), ignorando o conectivo **E** na etapa da triagem.
- **(B) ERRADA:** Multiplicou tudo ($2 \times 3 \times 4 = 24$), como se o malote direto fosse combinado com a triagem.
- **(D) ERRADA:** Subtraiu $2$ em vez de somar ($12 - 2 = 10$).

</details>

### Questão 03
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um servidor precisa criar etiquetas numéricas de **3 algarismos distintos** que representem números **ímpares**, utilizando somente os dígitos do conjunto **`{0, 1, 2, 3, 4, 5}`**. Quantas etiquetas diferentes atendem simultaneamente a essas exigências?

(A) 60 etiquetas diferentes.
(B) 48 etiquetas diferentes.
(C) 54 etiquetas diferentes.
(D) 72 etiquetas diferentes.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Aplique a **Regra da Casa Chata** (duas restrições: ímpar no fim e **sem zero** no início):
  1. **Unidade (ímpar):** só cabem `{1, 3, 5}` → **`3` opções**.
  2. **Centena (não pode `0` nem o ímpar já gasto):** sobram `6 − 2` → **`4` opções**.
  3. **Dezena (agora o `0` pode! Já gastou 2 dígitos de 6):** sobram **`4` opções**.
  - Total: $3 \times 4 \times 4 =$ **48 etiquetas diferentes**.
- **(A) ERRADA:** Esqueceu de proibir o `0` na casa da centena ($3 \times 5 \times 4 = 60$).
- **(C) ERRADA:** Errou a contagem de opções restantes na centena/dezena.
- **(D) ERRADA:** Permitiu repetição na dezena/centena de maneira incorreta.

</details>

### Questão 04
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Simplificando corretamente a expressão fatorial $\dfrac{9! - 8!}{7!}$, obtém-se como resultado exato o número:

(A) 8.
(B) 56.
(C) 72.
(D) 64.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Desça o $9!$ até enxergar $8!$ e coloque $8!$ em evidência no numerador:
  $$\frac{9 \cdot 8! - 8!}{7!} = \frac{8! \cdot (9 - 1)}{7!} = \frac{8 \cdot \cancel{7!} \cdot 8}{\cancel{7!}} = 8 \times 8 = \mathbf{64}$$
- **(A) ERRADA:** Calculou apenas $(9 - 1) = 8$, esquecendo de simplificar $8! \div 7! = 8$.
- **(B) ERRADA:** Fez $8 \times 7 = 56$ (confundiu com $8! \div 6!$).
- **(C) ERRADA:** Calculou apenas $9! \div 7! = 9 \times 8 = 72$, ignorando a subtração de $8!$.

</details>

---

## EIXO 2: Permutações, Anagramas, Repetição, Elástico e Circular

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>RESUMO RÁPIDO · EIXO 2 (PERMUTAÇÕES E ANAGRAMAS)</span>
    </div>
    <span class="edu-comp-badge">Antes do Treino</span>
  </div>
  <div class="edu-cards-grid grid-3">
    <div class="edu-card card-indigo">
      <div class="edu-card-top">
        <span class="card-icon">👥</span>
        <span class="card-badge">Todos Entram</span>
      </div>
      <h4 class="card-title">Permutação Simples (Pₙ = n!)</h4>
      <p class="card-text">Usada quando <strong>todo mundo participa</strong> e só muda a ordem (filas, prateleiras e anagramas sem letras repetidas). Lembre: em concurso, o anagrama <strong>não precisa</strong> formar palavra com sentido no dicionário.</p>
    </div>
    <div class="edu-card card-amber">
      <div class="edu-card-top">
        <span class="card-icon">🧽</span>
        <span class="card-badge">Clones</span>
      </div>
      <h4 class="card-title">Com Repetição (n! ÷ a!b!)</h4>
      <p class="card-text">Se há elementos iguais (letras repetidas como em <em>ASSINAR</em> ou <em>SALAS</em>), <strong>divida pelos fatoriais das repetições</strong> para apagar as trocas idênticas que não criam um resultado novo.</p>
    </div>
    <div class="edu-card card-purple">
      <div class="edu-card-top">
        <span class="card-icon">🔄</span>
        <span class="card-badge">Especiais</span>
      </div>
      <h4 class="card-title">Elástico &amp; Mesa Redonda</h4>
      <p class="card-text"><strong>Sempre juntos:</strong> prenda o grupo num elástico (= 1 bloco) e multiplique pela ordem interna (exceto se a ordem for fixa!). <strong>Mesa circular:</strong> trave 1 âncora e faça <strong><code>(n − 1)!</code></strong>.</p>
    </div>
  </div>
</div>

> [!NOTE]
> 🎯 **Treino Rápido Direto · Eixo 2 — Permutações e Anagramas**
> Faça os cálculos no caderno antes de expandir a conferência:
> 1. De quantas formas **5 pastas distintas** podem ser empilhadas uma sobre a outra?
> 2. Quantos anagramas distintos têm as palavras **`ATA`** e **`SALAS`**?
> 3. **4 pessoas** vão entrar numa fila, mas **2 delas precisam ficar sempre juntas** (em qualquer ordem entre si). Quantas filas existem?
> 4. De quantas maneiras **8 pessoas** podem sentar-se em torno de uma **mesa redonda** sem lugares marcados?

<details><summary><b>🔓 Ver Respostas Passo a Passo — Eixo 2</b></summary>

1. Todos os 5 entram: $P_5 = 5! = 5 \times 4 \times 3 \times 2 \times 1 =$ **120 formas**.
2. **`ATA`** (3 letras, `A`×2): $\dfrac{3!}{2!} =$ **3** *(`ATA`, `AAT`, `TAA`)*. **`SALAS`** (5 letras, `S`×2 e `A`×2): $\dfrac{5!}{2!\,2!} = \dfrac{120}{4} =$ **30 anagramas**.
3. Truque do Elástico: `[AB]` + `C` + `D` = 3 blocos → $3! \times 2! = 6 \times 2 =$ **12 filas**.
4. Mesa circular (fixa 1 âncora): $PC_8 = (8 - 1)! = 7! =$ **5.040 maneiras**.

</details>

### Questão 05
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em Objetiva Concursos — ELETROCAR, 2025 | Oficial Administrativo — Q18)
Um grupo de **6 amigos** deseja tirar uma foto comemorativa, posicionando cada um dos integrantes **lado a lado** em uma única fila reta. De quantas maneiras diferentes esse grupo pode se organizar para a foto?

(A) 240 maneiras diferentes.
(B) 480 maneiras diferentes.
(C) 1.440 maneiras diferentes.
(D) 720 maneiras diferentes.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Todos os 6 amigos participam e só muda a posição de cada um na fila (**Permutação Simples**):
  $$P_6 = 6! = 6 \times 5 \times 4 \times 3 \times 2 \times 1 = \mathbf{720\text{ maneiras diferentes}}$$
- **(A) ERRADA:** Corresponde a $5! \times 2 = 240$, não a $6!$.
- **(B) ERRADA:** Calculou valor incompatível com $6!$.
- **(C) ERRADA:** Dobrou erroneamente o resultado ($720 \times 2 = 1.440$).

</details>

### Questão 06
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em MS Concursos — Pref. de Santana de Parnaíba/SP, 2025 | Oficial Administrativo — Q14)
Júlia possui **10 batons de tonalidades distintas**: **4 tons de vermelho**, **3 tons de nude** e **3 tons de rosa**. Ela pretende arrumá-los enfileirados em uma prateleira de modo que os batons do **mesmo grupo de cor fiquem sempre juntos**. De quantas maneiras distintas Júlia pode fazer essa arrumação?

(A) 864 maneiras distintas.
(B) 5.184 maneiras distintas.
(C) 216 maneiras distintas.
(D) 144 maneiras distintas.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Aplique o **Truque do Elástico** com 3 blocos de cor:
  - Ordem dos **3 blocos** (`[Vermelhos]`, `[Nudes]`, `[Rosas]`): $3! = 6$.
  - Ordem interna dos **4 vermelhos**: $4! = 24$.
  - Ordem interna dos **3 nudes**: $3! = 6$.
  - Ordem interna dos **3 rosas**: $3! = 6$.
  - Multiplicando tudo (**E**): $6 \times 24 \times 6 \times 6 = 144 \times 36 =$ **5.184 maneiras distintas**.
- **(A) ERRADA:** Esqueceu de multiplicar por um dos fatores $3!$ ($5.184 \div 6 = 864$).
- **(C) ERRADA:** Esqueceu de multiplicar pelo $4!$ dos vermelhos ($5.184 \div 24 = 216$).
- **(D) ERRADA:** Calculou apenas $4! \times 3! = 144$, deixando de fora a ordem dos blocos e o terceiro grupo.

</details>

### Questão 07
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O setor de informática criou códigos internos embaralhando todas as **7 letras** da palavra **`ASSINAR`** (com ou sem sentido na língua portuguesa). Quantos códigos distintos podem ser gerados dessa forma?

(A) 1.260 códigos distintos.
(B) 5.040 códigos distintos.
(C) 2.520 códigos distintos.
(D) 840 códigos distintos.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Conte as letras de **`ASSINAR`**: total = **`7`**, com **`A` repetido 2 vezes** e **`S` repetido 2 vezes** (`I`, `N` e `R` aparecem 1 vez cada):
  $$P_7^{2,2} = \frac{7!}{2!\,2!} = \frac{5.040}{2 \cdot 2} = \frac{5.040}{4} = \mathbf{1.260\text{ códigos distintos}}$$
- **(B) ERRADA:** Ignorou todas as letras repetidas ($7! = 5.040$).
- **(C) ERRADA:** Dividiu apenas por uma repetição ($5.040 \div 2 = 2.520$).
- **(D) ERRADA:** Dividiu por $3! = 6$ ($5.040 \div 6 = 840$), como se uma letra aparecesse 3 vezes.

</details>

### Questão 08
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Para uma reunião estratégica, **6 diretores** serão acomodados ao redor de uma **mesa redonda** sem cadeiras identificadas. Sabendo que o diretor-geral e o vice-diretor exigiram sentar-se **sempre lado a lado** (em qualquer ordem entre si), quantas disposições circulares distintas são possíveis?

(A) 120 disposições distintas.
(B) 24 disposições distintas.
(C) 48 disposições distintas.
(D) 240 disposições distintas.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Combine o **Truque do Elástico** com a **Permutação Circular**:
  1. O casal `[DG-VD]` vira **1 bloco**. Somado aos outros `4` diretores, temos **`5` blocos em mesa redonda**.
  2. Permutação circular dos `5` blocos: $PC_5 = (5 - 1)! = 4! = 24$.
  3. Ordem interna do casal (`DG-VD` ou `VD-DG`): $2! = 2$.
  4. Total: $24 \times 2 =$ **48 disposições distintas**.
- **(A) ERRADA:** Calculou a permutação circular de 6 pessoas sem a restrição ($5! = 120$).
- **(B) ERRADA:** Esqueceu de multiplicar pelo $2!$ interno do casal ($24$).
- **(D) ERRADA:** Multiplicou $5! \times 2! = 240$, esquecendo de subtrair $1$ na roda circular.

</details>

---

## EIXO 3: O Duelo Arranjo × Combinação, Simetria e Restrições

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>RESUMO RÁPIDO · EIXO 3 (ARRANJO × COMBINAÇÃO)</span>
    </div>
    <span class="edu-comp-badge">Antes do Treino</span>
  </div>
  <div class="edu-cards-grid grid-3">
    <div class="edu-card card-sky">
      <div class="edu-card-top">
        <span class="card-icon">🥇</span>
        <span class="card-badge">Ordem Importa</span>
      </div>
      <h4 class="card-title">Arranjo Simples (Aₙ,ₚ)</h4>
      <p class="card-text">Só uma parte entra (<code>p &lt; n</code>) e <strong>trocar A com B muda o resultado</strong> (cargos distintos, pódio, senhas distintas). Resolva só pelos <strong>tracinhos descendo a partir de n</strong>.</p>
    </div>
    <div class="edu-card card-purple">
      <div class="edu-card-top">
        <span class="card-icon">🤝</span>
        <span class="card-badge">Ordem NÃO Importa</span>
      </div>
      <h4 class="card-title">Combinação Simples (Cₙ,ₚ)</h4>
      <p class="card-text">Só uma parte entra e <strong>trocar A com B dá o mesmo grupo</strong> (comissão sem cargo, duplas, jogos, apertos de mão). Faça os <strong>tracinhos e divida por <code>p!</code></strong> para apagar clones.</p>
    </div>
    <div class="edu-card card-emerald">
      <div class="edu-card-top">
        <span class="card-icon">⚡</span>
        <span class="card-badge">Atalhos</span>
      </div>
      <h4 class="card-title">Simetria &amp; Restrição</h4>
      <p class="card-text"><strong>Simetria:</strong> <code>Cₙ,ₚ = Cₙ,ₙ₋ₚ</code> (ex.: <code>C₁₁,₉ = C₁₁,₂</code>). <strong>"Exatamente X e Y":</strong> multiplique combinações. <strong>"Pelo menos 1":</strong> faça <strong>Total − Nenhum</strong>!</p>
    </div>
  </div>
</div>

> [!NOTE]
> 🎯 **Treino Rápido Direto · Eixo 3 — Arranjo, Combinação e Atalhos**
> Resolva no caderno usando tracinhos (e dividindo por `p!` só quando a ordem não importar):
> 1. Calcule $A_{7,2}$.
> 2. Calcule $C_{7,2}$.
> 3. Use a simetria para calcular $C_{11,9}$.
> 4. De quantas formas podemos escolher **2 alunos** (sem cargo) dentre **6 candidatos**?

<details><summary><b>🔓 Ver Respostas Passo a Passo — Eixo 3</b></summary>

1. Arranjo (2 tracinhos partindo de 7): $7 \times 6 =$ **42**.
2. Combinação (apaga os clones com `÷ 2!`): $\dfrac{7 \times 6}{2!} = \dfrac{42}{2} =$ **21**.
3. Simetria (escolher 9 = deixar 2 fora): $C_{11,9} = C_{11,2} = \dfrac{11 \times 10}{2} =$ **55**.
4. Ordem não importa (`{A,B} = {B,A}`): $C_{6,2} = \dfrac{6 \times 5}{2} =$ **15 duplas**.

</details>

### Questão 09
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em Objetiva Concursos — Pref. de Ilópolis/RS, 2025 | Oficial Administrativo — Q11)
Durante uma feira de livros antigos, uma biblioteca municipal está selecionando **2 livros raros** de um conjunto de **5 exemplares exclusivos** para compor uma vitrine especial (sem ordem de destaque). Quantas combinações diferentes de livros podem ser escolhidas?

(A) 20 combinações diferentes.
(B) 40 combinações diferentes.
(C) 10 combinações diferentes.
(D) 120 combinações diferentes.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Como a ordem de escolha não muda o par exposto na vitrine, aplicamos **Combinação Simples**:
  $$C_{5,2} = \frac{5 \cdot 4}{2!} = \frac{20}{2} = \mathbf{10\text{ combinações diferentes}}$$
- **(A) ERRADA:** Calculou o **Arranjo** ($A_{5,2} = 5 \times 4 = 20$), contando cada par duas vezes.
- **(B) ERRADA:** Dobrou erroneamente o arranjo ($20 \times 2 = 40$).
- **(D) ERRADA:** Calculou a permutação de todos os livros ($5! = 120$).

</details>

### Questão 10
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em Instituto CONSULPLAN — Câmara de Caratinga/MG, 2024 | Oficial Administrativo — Q18)
O processo seletivo para um curso de especialização apresenta uma prova teórica com **13 questões dissertativas**, todas com a mesma pontuação. **Independentemente da ordem** das questões, cada candidato deve escolher exatamente **8 questões** para responder. A expressão que representa corretamente a quantidade de escolhas distintas é:

(A) $\dfrac{13!}{8!\,5!}$
(B) $\dfrac{13!}{5!}$
(C) $\dfrac{13!}{8!}$
(D) $8! \cdot 5!$

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** *"Independentemente da ordem"* é a assinatura clássica de **Combinação Simples**:
  $$C_{13,8} = \frac{13!}{8!\,(13 - 8)!} = \mathbf{\frac{13!}{8!\,5!}}$$
- **(B) ERRADA:** É a fórmula do **Arranjo** ($A_{13,8} = \frac{13!}{5!}$), que considera a ordem diferente.
- **(C) ERRADA:** É a fórmula de $A_{13,5}$, além de ignorar a divisão pelos clones.
- **(D) ERRADA:** Multiplica fatoriais no numerador sem dividir pelo total.

</details>

### Questão 11
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Em uma assembleia sindical com **9 candidatos** igualmente habilitados, serão eleitos **3 representantes** para ocupar, respectivamente, os cargos distintos de **Diretor**, **Tesoureiro** e **Relator**. Sabendo que ninguém pode acumular cargos, de quantas maneiras diferentes essa diretoria pode ser formada?

(A) 84 maneiras diferentes.
(B) 729 maneiras diferentes.
(C) 243 maneiras diferentes.
(D) 504 maneiras diferentes.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Cargos **distintos** → trocar duas pessoas de lugar muda a diretoria (**Arranjo Simples** = só tracinhos!):
  $$A_{9,3} = 9 \times 8 \times 7 = \mathbf{504\text{ maneiras diferentes}}$$
- **(A) ERRADA:** Calculou **Combinação** ($C_{9,3} = 504 \div 6 = 84$), como se não houvesse cargos definidos.
- **(B) ERRADA:** Permitiu acumular cargos ($9^3 = 729$).
- **(C) ERRADA:** Valor incompatível com a contagem sem reposição.

</details>

### Questão 12
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um departamento conta com **6 fiscais** e **4 técnicos**. Para conduzir uma vistoria externa, será formada uma equipe de **3 servidores** (sem cargos diferenciados) contendo **exatamente 2 fiscais e 1 técnico**. Quantas equipes distintas podem ser compostas?

(A) 19 equipes distintas.
(B) 60 equipes distintas.
(C) 120 equipes distintas.
(D) 30 equipes distintas.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Combinação com restrição usando a regra do **E** (multiplica os dois grupos):
  $$C_{6,2} \times C_{4,1} = \frac{6 \cdot 5}{2!} \times 4 = 15 \times 4 = \mathbf{60\text{ equipes distintas}}$$
- **(A) ERRADA:** Somou $15 + 4 = 19$ em vez de multiplicar (**E** multiplica!).
- **(C) ERRADA:** Calculou **Arranjo** nos fiscais ($A_{6,2} \times 4 = 30 \times 4 = 120$), contando os mesmos dois fiscais em dobro.
- **(D) ERRADA:** Dividiu erroneamente o resultado final por $2$.

</details>

---

## EIXO 4: Probabilidade I — Laplace, as 3 Roupas e Complementar

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>RESUMO RÁPIDO · EIXO 4 (FUNDAMENTOS E COMPLEMENTAR)</span>
    </div>
    <span class="edu-comp-badge">Antes do Treino</span>
  </div>
  <div class="edu-cards-grid grid-3">
    <div class="edu-card card-indigo">
      <div class="edu-card-top">
        <span class="card-icon">🎲</span>
        <span class="card-badge">Laplace</span>
      </div>
      <h4 class="card-title">Favoráveis ÷ Total</h4>
      <p class="card-text">Em sorteios equiprováveis, <strong><code>P(E) = n(E) ÷ n(Ω)</code></strong>. Monte sempre primeiro o todo (<strong><code>Ω</code></strong>) — lembre: 2 dados dão <strong>36 pares</strong> e <code>k</code> moedas dão <strong><code>2ᵏ</code> sequências</strong>.</p>
    </div>
    <div class="edu-card card-sky">
      <div class="edu-card-top">
        <span class="card-icon">👔</span>
        <span class="card-badge">3 Roupas</span>
      </div>
      <h4 class="card-title">Fração = Decimal = %</h4>
      <p class="card-text">O mesmo número veste 3 roupas (ex.: <strong><code>6/20 = 3/10 = 0,30 = 30%</code></strong>). E cheque a régua: toda probabilidade mora entre <strong><code>0</code> (impossível)</strong> e <strong><code>1</code> (certo)</strong>.</p>
    </div>
    <div class="edu-card card-rose">
      <div class="edu-card-top">
        <span class="card-icon">🛡️</span>
        <span class="card-badge">Atalho Ouro</span>
      </div>
      <h4 class="card-title">Complementar: 1 − P(oposto)</h4>
      <p class="card-text">Viu <strong>"NÃO ocorrer"</strong> ou <strong>"PELO MENOS UM"</strong>? Calcule só o caso oposto (<strong>"NENHUM"</strong>) e subtraia de <strong><code>1</code></strong> (ou <strong><code>100%</code></strong>). Poupa metade do tempo!</p>
    </div>
  </div>
</div>

> [!NOTE]
> 🎯 **Treino Rápido Direto · Eixo 4 — Laplace, 3 Roupas e Complementar**
> Resolva no caderno simplificando as frações até o fim:
> 1. No lançamento de **1 dado comum**, qual é $P(\text{sair múltiplo de 3})$?
> 2. Numa urna com **6 bolas pretas e 14 brancas**, escreva $P(\text{sair bola preta})$ nas **3 roupas** (fração simplificada, decimal e `%`).
> 3. Se a probabilidade de chover hoje é **`0,22`**, qual é a probabilidade de **NÃO** chover (em decimal e `%`)?
> 4. Ao lançar **2 dados comuns**, qual é a probabilidade de **NÃO** saírem dois números `6`?

<details><summary><b>🔓 Ver Respostas Passo a Passo — Eixo 4</b></summary>

1. Múltiplos de 3 em `{1,2,3,4,5,6}`: `{3, 6}` (2 casos) → $\dfrac{2}{6} =$ **$\dfrac{1}{3}$**.
2. Total = $6 + 14 = 20$: $\dfrac{6}{20} =$ **`3/10` = `0,30` = `30%`**.
3. Complementar: $1 - 0{,}22 =$ **`0,78` = `78%`**.
4. Total = $6 \times 6 = 36$; oposto `{(6,6)}` = `1` caso → $1 - \dfrac{1}{36} =$ **$\dfrac{35}{36}$**.

</details>

### Questão 13
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em MS Concursos — Pref. de Santana de Parnaíba/SP, 2025 | Oficial Administrativo — Q19)
Em uma promoção de aniversário, uma doceria produziu **80 brigadeiros**, dos quais exatamente **10 eram premiados** com vale-compra. Quando o primeiro cliente chegou e retirou aleatoriamente um único brigadeiro, qual era a probabilidade de ele escolher um brigadeiro premiado?

(A) A probabilidade era de 1/80.
(B) A probabilidade era de 1/8.
(C) A probabilidade era de 1/7.
(D) A probabilidade era de 1/10.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Pela Fórmula de Laplace (favoráveis ÷ total) e simplificando por `10`:
  $$P(\text{premiado}) = \frac{10}{80} = \mathbf{\frac{1}{8}}\quad (12{,}5\%)$$
- **(A) ERRADA:** Considerou apenas 1 brigadeiro premiado em vez de 10 ($\frac{1}{80}$).
- **(C) ERRADA:** Usou a razão entre premiados e *não* premiados ($10/70 = 1/7$), confundindo parte/parte com parte/todo.
- **(D) ERRADA:** Errou a simplificação de $10/80$.

</details>

### Questão 14
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Em uma dinâmica de treinamento, dois dados comuns e honestos de 6 faces são lançados ao mesmo tempo. Qual é a probabilidade de a **soma** dos pontos obtidos nas faces superiores ser exatamente igual a **9**?

(A) A probabilidade é de 1/18.
(B) A probabilidade é de 1/6.
(C) A probabilidade é de 1/4.
(D) A probabilidade é de 1/9.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Total de pares ordenados: $n(\Omega) = 6 \times 6 = 36$. Pares cuja soma é **`9`**: `(3,6)`, `(4,5)`, `(5,4)` e `(6,3)` → **`4` casos favoráveis**.
  $$P(\text{soma} = 9) = \frac{4}{36} = \mathbf{\frac{1}{9}}$$
- **(A) ERRADA:** Esqueceu os pares invertidos e contou apenas `2` casos (`2/36 = 1/18`).
- **(B) ERRADA:** Confundiu com a probabilidade de soma igual a `7` (`6/36 = 1/6`).
- **(C) ERRADA:** Confundiu a soma `9` com `9/36 = 1/4` em vez de contar os pares.

</details>

### Questão 15
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
No arquivo corrente de uma secretaria há **40 pastas**, das quais **14 apresentam pendência** de assinatura e as demais estão completas. Sorteando-se uma pasta ao acaso, qual é a probabilidade de ela **NÃO** apresentar pendência?

(A) A probabilidade é de 35%.
(B) A probabilidade é de 55%.
(C) A probabilidade é de 65%.
(D) A probabilidade é de 70%.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Pelo complementar, com pendência: $\frac{14}{40} = 0{,}35 = 35\%$. Logo, **sem** pendência ($40 - 14 = 26$):
  $$P(\text{não ter pendência}) = 100\% - 35\% = \mathbf{65\%}\quad \left(\frac{26}{40} = 0{,}65\right)$$
- **(A) ERRADA:** Respondeu a chance de **ter** pendência (`35%`), ignorando o comando **`NÃO`**.
- **(B) e (D) ERRADAS:** Valores incompatíveis com a razão $26/40$.

</details>

### Questão 16
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um dado honesto de 6 faces é lançado **3 vezes seguidas**. Qual é a probabilidade de aparecer o número **6 pelo menos uma vez** nesses três lançamentos?

(A) A probabilidade é de 91/216.
(B) A probabilidade é de 125/216.
(C) A probabilidade é de 1/2.
(D) A probabilidade é de 1/6.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Use o **Evento Complementar**! O oposto de *"pelo menos um 6"* é **"nenhum 6"** em todos os 3 lançamentos (5 faces possíveis em cada vez):
  $$P(\text{nenhum 6}) = \frac{5}{6} \times \frac{5}{6} \times \frac{5}{6} = \frac{125}{216}$$
  $$P(\text{pelo menos um 6}) = 1 - \frac{125}{216} = \mathbf{\frac{91}{216}}$$
- **(B) ERRADA:** Parou no complementar (*"nenhum 6"* = $125/216$) e esqueceu de subtrair de `1`.
- **(C) ERRADA:** Somou erroneamente $1/6 + 1/6 + 1/6 = 3/6 = 1/2$ (ignora a sobreposição entre lançamentos).
- **(D) ERRADA:** Calculou a probabilidade de apenas 1 único lançamento.

</details>

---

## EIXO 5: Probabilidade II — União (`OU`), Sucessivos (`E`), Condicional e Simultâneo

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>RESUMO RÁPIDO · EIXO 5 (COMPOSTA, CONDICIONAL E SIMULTÂNEA)</span>
    </div>
    <span class="edu-comp-badge">Antes do Treino</span>
  </div>
  <div class="edu-cards-grid grid-3">
    <div class="edu-card card-indigo">
      <div class="edu-card-top">
        <span class="card-icon">⭕</span>
        <span class="card-badge">OU / E</span>
      </div>
      <h4 class="card-title">União &amp; Sucessivos</h4>
      <p class="card-text"><strong>OU:</strong> <code>P(A) + P(B) − P(A ∩ B)</code> (subtraia o meio se houver!). <strong>E (sucessivos):</strong> multiplique — <strong>sem reposição</strong> cai em cima e embaixo (e se não fixar ordem, some todas as ordens).</p>
    </div>
    <div class="edu-card card-amber">
      <div class="edu-card-top">
        <span class="card-icon">✂️</span>
        <span class="card-badge">Condicional</span>
      </div>
      <h4 class="card-title">"Sabendo que..." = Tesoura</h4>
      <p class="card-text">A frase <strong>"sabendo que..."</strong> ou <strong>"dado que..."</strong> corta o resto do universo. O novo denominador é <strong>apenas o grupo da condição</strong> informada.</p>
    </div>
    <div class="edu-card card-emerald">
      <div class="edu-card-top">
        <span class="card-icon">🎯</span>
        <span class="card-badge">Simultâneo</span>
      </div>
      <h4 class="card-title">Sorteio Junto = Combinações</h4>
      <p class="card-text">Pediu para <strong>sortear 2 ou mais itens ao mesmo tempo</strong>? Monte <strong><code>C(favoráveis) ÷ C(totais)</code></strong> direto — dispensa contar ordens de saída!</p>
    </div>
  </div>
</div>

> [!NOTE]
> 🎯 **Treino Rápido Direto · Eixo 5 — União, Sucessivos e Simultâneo**
> Resolva no caderno identificando primeiro qual das 4 regras se aplica:
> 1. Entre fichas numeradas de **`1` a `12`**, sorteando 1 ficha, qual é $P(\text{par OU múltiplo de 3})$?
> 2. Numa urna com **4 bolas azuis e 6 amarelas** (`10` ao todo), retirando 2 **COM reposição**, qual é $P(\text{ambas azuis})$?
> 3. Na **mesma urna** (`4` azuis e `6` amarelas), retirando 2 **SEM reposição**, qual é $P(\text{ambas azuis})$?
> 4. Numa urna com **5 bolas pretas e 3 vermelhas**, sorteando **2 simultaneamente**, qual é $P(\text{ambas pretas})$?

<details><summary><b>🔓 Ver Respostas Passo a Passo — Eixo 5</b></summary>

1. Pares (6) + múltiplos de 3 (4) − múltiplos de 6 `{6, 12}` (2): $\dfrac{6 + 4 - 2}{12} = \dfrac{8}{12} =$ **$\dfrac{2}{3}$**.
2. Com reposição (total intacto = 10): $\dfrac{4}{10} \times \dfrac{4}{10} = \dfrac{16}{100} =$ **$\dfrac{4}{25}$** *(`16%`)*.
3. Sem reposição (cai 1 em cima e 1 embaixo): $\dfrac{4}{10} \times \dfrac{3}{9} = \dfrac{12}{90} =$ **$\dfrac{2}{15}$**.
4. Sorteio simultâneo (Combinação): $\dfrac{C_{5,2}}{C_{8,2}} = \dfrac{10}{28} =$ **$\dfrac{5}{14}$**.

</details>

### Questão 17
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em Objetiva Concursos — ELETROCAR, 2025 | Oficial Administrativo — Q17)
Em uma urna há **5 bolas vermelhas**, **4 bolas azuis**, **3 bolas verdes** e **2 bolas roxas**. Três bolas serão retiradas **sem reposição** e em sequência, de modo aleatório. Qual é a probabilidade de saírem exatamente nesta ordem específica: **primeiro azul, depois verde e por último roxa**?

(A) A probabilidade é de 1/91.
(B) A probabilidade é de 6/91.
(C) A probabilidade é de 5/546.
(D) A probabilidade é de 1/646.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Total inicial: $5 + 4 + 3 + 2 = 14$ bolas. Como a **ordem é fixa** e **não há reposição**, basta multiplicar etapa por etapa (o denominador cai 1 a cada retirada):
  $$P = \frac{4}{14} \times \frac{3}{13} \times \frac{2}{12} = \frac{24}{2.184} = \mathbf{\frac{1}{91}}$$
- **(B) ERRADA:** Multiplicou por $3! = 6$ (serviria apenas se fosse *"em qualquer ordem"*).
- **(C) ERRADA:** Incluiu indevidamente as bolas vermelhas na contagem.
- **(D) ERRADA:** Erro aritmético ao simplificar o denominador $14 \times 13 \times 12$.

</details>

### Questão 18
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em Instituto CONSULPLAN — Câmara de Caratinga/MG, 2024 | Oficial Administrativo — Q20, valores ajustados para consistência)
Quando Luciana vai ao shopping center, a probabilidade de visitar a loja **A** é **`0,6`**, a probabilidade de visitar a loja **B** é **`0,5`**, e a probabilidade de visitar **ambas** as lojas é **`0,4`**. Qual é a probabilidade de Luciana **NÃO** visitar nenhuma das duas lojas citadas?

(A) A probabilidade é de 0,1.
(B) A probabilidade é de 0,2.
(C) A probabilidade é de 0,3.
(D) A probabilidade é de 0,4.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Note primeiro que os dados são consistentes ($P(A \cap B) = 0{,}4 \le \min(0{,}6; 0{,}5)$). Aplicando a **Regra da União (`OU`)**:
  $$P(A \cup B) = 0{,}6 + 0{,}5 - 0{,}4 = 0{,}7$$
  Pelo **Complementar**, visitar *nenhuma* das lojas é:
  $$P(\overline{A \cup B}) = 1 - 0{,}7 = \mathbf{0{,}3}\quad (30\%)$$
- **(A), (B) e (D) ERRADAS:** Decorrem de errar a subtração da interseção ou de responder apenas $P(A \cap B) = 0{,}4$. *(Nota de rigor: a questão original trazia $P(B) = 0{,}4$ com $P(A \cap B) = 0{,}5$, o que é matematicamente impossível; aqui corrigimos os dados mantendo exatamente o mesmo resultado $0{,}3$.)*

</details>

### Questão 19
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em FADENOR/COTEC — Pref. de Jequitaí/MG, 2026 | Oficial Administrativo — Q20)
Considere uma urna com **100 bolas numeradas de 1 a 100**. Uma bola é retirada ao acaso e **sabe-se que** o seu número é divisível **por 3 e por 5 ao mesmo tempo**. Qual é a probabilidade de esse número ser exatamente o **15**?

(A) A probabilidade é de 1/100.
(B) A probabilidade é de 1/15.
(C) A probabilidade é de 1/3.
(D) A probabilidade é de 1/6.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** **Probabilidade Condicional!** Ser divisível por 3 e por 5 ao mesmo tempo equivale a ser múltiplo de $\text{MMC}(3,5) = 15$. De `1` a `100`, os múltiplos de `15` são apenas **`{15, 30, 45, 60, 75, 90}`** (`6` números!). Passando a tesoura, o novo universo tem `6` casos e só **`1`** é o número `15`:
  $$P(15 \mid \text{múlt. de 15}) = \mathbf{\frac{1}{6}}\quad (\approx 16{,}7\%)$$
- **(A) ERRADA:** Ignorou a condição e usou o total geral (`100`).
- **(B) ERRADA:** Dividiu por `15` em vez de contar quantos múltiplos de `15` existem até `100`.
- **(C) ERRADA:** Reduziu incorretamente o espaço amostral para apenas `3` elementos.

</details>

### Questão 20
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Uma comissão conta com **6 técnicos** e **4 analistas**. Sorteando-se **2 servidores simultaneamente** para uma auditoria, qual é a probabilidade de serem escolhidos exatamente **1 técnico e 1 analista**?

(A) A probabilidade é de 1/3.
(B) A probabilidade é de 8/15.
(C) A probabilidade é de 2/15.
(D) A probabilidade é de 4/15.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** **Combinatória + Probabilidade (sorteio simultâneo):**
  - Total de duplas entre `10` servidores: $C_{10,2} = \frac{10 \cdot 9}{2} = 45$.
  - Duplas favoráveis (`1` técnico **E** `1` analista): $C_{6,1} \times C_{4,1} = 6 \times 4 = 24$.
  - Simplificando por `3`:
    $$P = \frac{24}{45} = \mathbf{\frac{8}{15}}$$
- **(A) ERRADA:** Equivale a $\frac{15}{45}$ (duas pessoas sendo técnicos: $\frac{C_{6,2}}{45}$).
- **(C) ERRADA:** Equivale a $\frac{6}{45}$ (duas pessoas sendo analistas: $\frac{C_{4,2}}{45}$).
- **(D) ERRADA:** Esqueceu de multiplicar pelas duas ordens no método sequencial ($\frac{6}{10} \times \frac{4}{9} = \frac{4}{15}$).

</details>

---

## Bateria Final: Arena Mista Sem Dicas (5 Eixos Embaralhados)

> **Modo Prova Real — Zero Resumos!** Agora os 5 Eixos aparecem misturados. Resolva primeiro o **Sprint Relâmpago Misto** (5 contas diretas sem dizer qual ferramenta usar!) e depois enfrente as **10 questões no padrão Instituto ACCESS** (`Q21–Q30`).

> [!NOTE]
> 🎯 **Sprint Relâmpago Misto — Descubra a Ferramenta e Calcule!**
> Sem olhar a aula, diga mentalmente qual fórmula resolve cada item e calcule no caderno:
> 1. De quantas formas podemos escolher **2 cores de tinta** entre **8** para misturar e criar **uma única cor nova**?
> 2. Quantos códigos de **4 dígitos** existem usando apenas **`{1, 2, 3}`**, **podendo repetir** dígitos?
> 3. Numa urna com **8 bolas verdes e 12 azuis**, qual a probabilidade de a bola sorteada **NÃO** ser verde (em `%`)?
> 4. Quantos anagramas distintos tem a palavra **`MALETA`**?
> 5. Ao lançar 1 dado comum, **sabendo que saiu número menor que 5**, qual é a probabilidade de ele ser **ímpar**?

<details><summary><b>🔓 Ver Respostas Passo a Passo — Sprint Misto</b></summary>

1. **Combinação** (misturar azul+amarelo = amarelo+azul): $C_{8,2} = \dfrac{8 \cdot 7}{2} =$ **28 misturas**.
2. **PFC com repetição:** `[3] × [3] × [3] × [3] = 3⁴ =` **81 códigos**.
3. **Complementar / Laplace:** bolas não verdes = `12` de `20` → $\dfrac{12}{20} =$ **`3/5` = `60%`**.
4. **Permutação com repetição** (`6` letras, `A`×2): $\dfrac{6!}{2!} = \dfrac{720}{2} =$ **360 anagramas**.
5. **Condicional (tesoura!):** menor que 5 → `{1, 2, 3, 4}` (`4` casos); ímpares nesse grupo → `{1, 3}` (`2` casos) → $\dfrac{2}{4} =$ **`1/2` = `50%`**.

</details>

### Questão 21
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O servidor Lucas precisa cadastrar senhas numéricas de **4 algarismos distintos**, utilizando dígitos de `0` a `9`, com a exigência de que o **primeiro dígito seja par e diferente de zero**. Quantas senhas distintas podem ser cadastradas?

(A) 1.680 senhas distintas.
(B) 2.016 senhas distintas.
(C) 2.520 senhas distintas.
(D) 4.000 senhas distintas.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** **Casa Chata na 1ª posição!** Dígitos pares diferentes de zero: `{2, 4, 6, 8}` → **`4` opções**. Nas próximas casas, o `0` pode entrar, mas não pode repetir dígitos já usados:
  $$[4] \times [9] \times [8] \times [7] = 4 \times 504 = \mathbf{2.016\text{ senhas distintas}}$$
- **(A) ERRADA:** Usou `3` opções na 1ª casa ou errou o fator inicial ($3 \times 504 = 1.512$; aqui `1.680 = 5 × 8 × 7 × 6`).
- **(C) ERRADA:** Incluiu o `0` na 1ª casa ($5 \times 9 \times 8 \times 7 = 2.520$).
- **(D) ERRADA:** Permitiu repetição nas três últimas casas ($4 \times 10^3 = 4.000$).

</details>

### Questão 22
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Em um setor municipal trabalham **5 mulheres** e **3 homens**. A coordenação pretende formar uma **comissão de 3 servidores** (sem cargos diferenciados) com **pelo menos um homem**. De quantas maneiras distintas essa comissão pode ser formada?

(A) 56 maneiras distintas.
(B) 30 maneiras distintas.
(C) 36 maneiras distintas.
(D) 46 maneiras distintas.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Use o atalho **`Total − Nenhum`**:
  - Total de comissões de `3` entre `8`: $C_{8,3} = \frac{8 \cdot 7 \cdot 6}{6} = 56$.
  - Comissões **SEM homem** (só mulheres: `3` entre `5`): $C_{5,3} = C_{5,2} = \frac{5 \cdot 4}{2} = 10$.
  - Com **pelo menos 1 homem**: $56 - 10 =$ **46 maneiras distintas**.
- **(A) ERRADA:** Esqueceu de descontar as `10` comissões só de mulheres.
- **(B) ERRADA:** Contou apenas o caso de *exatamente 1 homem e 2 mulheres* ($3 \times 10 = 30$).
- **(C) ERRADA:** Subtraiu incorretamente $20$ do total.

</details>

### Questão 23
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Analise as afirmativas abaixo sobre **anagramas da palavra `PARECER`** (7 letras) e **permutação circular**:

I. O total de anagramas distintos da palavra **`PARECER`** é igual a **1.260**.
II. A quantidade de anagramas de **`PARECER`** em que as duas letras **`R`** aparecem **sempre juntas** (`RR`) é igual a **360**.
III. Cinco servidores podem sentar-se em torno de uma **mesa redonda** sem lugares marcados de exatamente **120** maneiras distintas.

Está **CORRETO** o que se afirma em:

(A) apenas as afirmativas I e II.
(B) apenas as afirmativas I e III.
(C) apenas as afirmativas II e III.
(D) todas as afirmativas (I, II e III).

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **I (V):** `PARECER` tem `7` letras, com **`E`×2** e **`R`×2** → $P_7^{2,2} = \frac{7!}{2!\,2!} = \frac{5.040}{4} =$ **1.260**.
- **II (V):** Bloco `[RR]` + `P, A, E, C, E` = **`6` blocos** (ainda com **`E`×2**!) → $\frac{6!}{2!} = \frac{720}{2} =$ **360** (dentro de `[RR]` não multiplica porque as letras são iguais).
- **III (F):** Em mesa redonda, usa-se $(n - 1)!$: $PC_5 = (5 - 1)! = 4! =$ **24** (e não $5! = 120$!).
- Portanto, apenas **I e II** estão corretas (**A**).

</details>

### Questão 24
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Dois dados comuns e honestos de 6 faces são lançados simultaneamente. Qual é a probabilidade de o **produto** dos dois números obtidos ser um número **ímpar**?

(A) A probabilidade é de 50%.
(B) A probabilidade é de 75%.
(C) A probabilidade é de 25%.
(D) A probabilidade é de 33%.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** O produto de dois números inteiros só é **ímpar** quando **ambos são ímpares** (`ímpar × ímpar = ímpar`; qualquer contato com par gera par!).
  - Total de pares: $6 \times 6 = 36$.
  - Ímpares em cada dado (`{1, 3, 5}`): $3 \times 3 = 9$ pares favoráveis.
  - Logo: $P = \frac{9}{36} = \frac{1}{4} = 0{,}25 =$ **25%**.
- **(A) ERRADA:** Achou que metade dos produtos seria ímpar (esqueceu que `par × ímpar = par`!).
- **(B) ERRADA:** Calculou a probabilidade de o produto ser **par** (`1 − 25% = 75%`).
- **(D) ERRADA:** Aproximação incompatível com $9/36$.

</details>

### Questão 25
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Uma urna contém **6 bolas brancas** e **4 bolas pretas**. Duas bolas serão retiradas sucessivamente, **sem reposição**. Avalie cada assertiva como verdadeira (**V**) ou falsa (**F**):

(   ) A probabilidade de ambas as bolas retiradas serem brancas é igual a `1/3`.
(   ) A probabilidade de ambas as bolas retiradas serem pretas é igual a `4/25`.
(   ) A probabilidade de sair exatamente uma branca e uma preta (em qualquer ordem) é `8/15`.
(   ) A probabilidade de sair pelo menos uma bola branca é igual a `13/15`.

A sequência **CORRETA**, de cima para baixo, é:

(A) V, F, V, V.
(B) V, V, F, V.
(C) F, F, V, V.
(D) V, F, F, V.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **1ª (V):** $\frac{6}{10} \times \frac{5}{9} = \frac{30}{90} =$ **`1/3`**.
- **2ª (F):** Sem reposição: $\frac{4}{10} \times \frac{3}{9} = \frac{12}{90} =$ **`2/15`** *(o valor `4/25` seria **com** reposição: $\frac{4}{10} \times \frac{4}{10}$!)*.
- **3ª (V):** Duas ordens `(B, P) OU (P, B)`: $\left(\frac{6}{10} \times \frac{4}{9}\right) + \left(\frac{4}{10} \times \frac{6}{9}\right) = \frac{48}{90} =$ **`8/15`**.
- **4ª (V):** Complementar de *"nenhuma branca"* (= ambas pretas = `2/15`): $1 - \frac{2}{15} =$ **`13/15`**.
- Sequência correta: **V, F, V, V** (**A**).

</details>

### Questão 26
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O valor exato da expressão numérica envolvendo fatoriais $\dfrac{10!}{8!\,2!} + \dfrac{5!}{3!}$ é igual a:

(A) 45.
(B) 55.
(C) 110.
(D) 65.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Simplifique cada fração separadamente descendo o maior fatorial até cortar com o menor:
  $$\frac{10 \cdot 9 \cdot \cancel{8!}}{\cancel{8!} \cdot 2} + \frac{5 \cdot 4 \cdot \cancel{3!}}{\cancel{3!}} = \frac{90}{2} + 20 = 45 + 20 = \mathbf{65}$$
- **(A) ERRADA:** Calculou apenas a primeira parcela ($45$).
- **(B) ERRADA:** Errou a segunda parcela ao calcular $5! \div 3! = 10$ em vez de $20$.
- **(C) ERRADA:** Esqueceu de dividir a primeira parcela por $2!$ ($90 + 20 = 110$).

</details>

### Questão 27
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Sete projetos municipais chegaram à fase final de um prêmio. A comissão compara duas formas de premiar: no **Formato I**, escolhe-se o **1º lugar** e o **2º lugar** (com valores diferentes); no **Formato II**, escolhem-se **2 projetos finalistas** para receber **menção honrosa idêntica**. A quantidade de resultados possíveis nos Formatos **I** e **II** é, respectivamente:

(A) 21 e 42.
(B) 49 e 21.
(C) 42 e 21.
(D) 42 e 14.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:**
  - **Formato I (1º e 2º distintos → ordem IMPORTA → Arranjo):** $A_{7,2} = 7 \times 6 =$ **42**.
  - **Formato II (menções idênticas → ordem NÃO importa → Combinação):** $C_{7,2} = \frac{7 \times 6}{2!} = \frac{42}{2} =$ **21**.
- **(A) ERRADA:** Inverteu os conceitos de Arranjo e Combinação.
- **(B) ERRADA:** Permitiu que o mesmo projeto ganhasse 1º e 2º lugar ($7^2 = 49$).
- **(D) ERRADA:** Multiplicou $7 \times 2 = 14$ em vez de aplicar a fórmula da combinação.

</details>

### Questão 28
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Sobre os conceitos fundamentais de **Probabilidade**, analise as afirmativas a seguir:

I. Um evento impossível tem probabilidade igual a `0`, enquanto um evento certo tem probabilidade igual a `1` (`100%`).
II. Se a probabilidade de um processo ser aprovado hoje é `0,35`, então a probabilidade de **não** ser aprovado hoje é `0,65`.
III. No lançamento simultâneo de duas moedas honestas, a probabilidade de saírem **duas caras** é igual a `1/2`.

Está **CORRETO** o que se afirma em:

(A) apenas as afirmativas I e III.
(B) apenas as afirmativas I e II.
(C) apenas as afirmativas II e III.
(D) todas as afirmativas (I, II e III).

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **I (V):** Limites exatos da Régua da Probabilidade ($0 \le P(E) \le 1$).
- **II (V):** Evento complementar: $P(\bar{E}) = 1 - 0{,}35 = 0{,}65$.
- **III (F):** Em 2 moedas, $\Omega = \{(Ca,Ca), (Ca,Co), (Co,Ca), (Co,Co)\}$ (`4` casos). Logo $P(\text{duas caras}) = \mathbf{1/4}$ (e não `1/2`).
- Portanto, apenas **I e II** estão corretas (**B**).

</details>

### Questão 29
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
A tabela abaixo apresenta a distribuição dos **60 servidores** de uma secretaria municipal por turno e vínculo funcional:

| Turno | Efetivos | Comissionados | Total |
| :--- | :---: | :---: | :---: |
| **Manhã** | 20 | 10 | 30 |
| **Tarde** | 18 | 12 | 30 |
| **Total** | **38** | **22** | **60** |

Sorteando-se um servidor ao acaso e **sabendo que ele é efetivo**, qual é a probabilidade de ele trabalhar no turno da **manhã**?

(A) A probabilidade é de 10/19.
(B) A probabilidade é de 1/3.
(C) A probabilidade é de 2/3.
(D) A probabilidade é de 19/30.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** **Probabilidade Condicional** (`"sabendo que ele é efetivo"`): passe a tesoura e fique apenas com a **coluna dos Efetivos** (novo total = **`38`**, e não `60`!). Dentre esses `38`, **`20`** trabalham de manhã:
  $$P(\text{Manhã} \mid \text{Efetivo}) = \frac{20}{38} = \mathbf{\frac{10}{19}}$$
- **(B) ERRADA:** Usou o total geral (`60`) em vez de recortar a condição (`20/60 = 1/3`).
- **(C) ERRADA:** Usou a linha da Manhã (`20/30 = 2/3`), invertendo a condição dada.
- **(D) ERRADA:** Calculou a chance de ser efetivo no total geral (`38/60 = 19/30`).

</details>

### Questão 30
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo (Associação de Colunas)
Relacione cada problema da **Coluna I** ao resultado exato correspondente na **Coluna II**:

**Coluna I**
1. Organizar **4 pastas distintas** em fila numa prateleira.
2. Escolher **presidente e vice** entre **8 candidatos**.
3. Escolher **2 relatórios iguais** entre **8 disponíveis**.
4. Sortear 1 pasta entre **10** (sendo **3 urgentes**) e sair urgente.

**Coluna II**
(   ) `28` — Combinação Simples ($C_{8,2}$).
(   ) `24` — Permutação Simples ($P_4$).
(   ) `30%` — Fórmula de Laplace ($3/10$).
(   ) `56` — Arranjo Simples ($A_{8,2}$).

Assinale a alternativa que apresenta a sequência **CORRETA** da Coluna II, de cima para baixo:

(A) 2, 1, 4, 3.
(B) 3, 4, 1, 2.
(C) 3, 1, 4, 2.
(D) 1, 3, 4, 2.

<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **1º parêntese → 3 (`28`):** ordem não importa ($C_{8,2} = \frac{8 \cdot 7}{2} = 28$).
- **2º parêntese → 1 (`24`):** todos os 4 entram na fila ($P_4 = 4! = 24$).
- **3º parêntese → 4 (`30%`):** Laplace ($\frac{3}{10} = 30\%$).
- **4º parêntese → 2 (`56`):** cargos distintos ($A_{8,2} = 8 \times 7 = 56$).
- Sequência correta: **3, 1, 4, 2** (**C**).

</details>

---

## Checklist de Fixação Ativa
- [ ] Consigo resolver uma questão de **`OU` × `E`**, **Casa Chata com zero** e **simplificação fatorial** sem travar.
- [ ] Diferencio **Permutação Simples**, **com Repetição**, **Truque do Elástico** e **Mesa Redonda `(n−1)!`**.
- [ ] Aplico o **Teste da Troca** para nunca confundir **Arranjo** com **Combinação** (e uso simetria `Cₙ,ₚ = Cₙ,ₙ₋ₚ`).
- [ ] Converto qualquer probabilidade nas **3 roupas** (`fração = decimal = %`) e mato *"pelo menos um"* com **`1 − P(nenhum)`**.
- [ ] Reconheço na hora **União (`OU`)**, **Sem reposição**, **Condicional (`"sabendo que..."`)** e **Sorteio simultâneo**.
