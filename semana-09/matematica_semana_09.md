# Semana 09: Matemática e Raciocínio Lógico-Matemático (RLM) — Análise Combinatória e Cálculo de Probabilidades

> **Cargo-Alvo:** Oficial Administrativo — Concurso Municipal (Prefeitura de Birigui/SP)  
> **Banca Referência:** Instituto ACCESS  
> **Pré-Requisitos Reais na Trilha (RLM):** Conecta diretamente as **Semanas 01 a 03** — especialmente **frações, simplificação, decimais, potenciação e porcentagem** (para transformar `6/20` em `0,30` e `30%`) e **Teoria dos Conjuntos / Diagramas de Venn** (Semana 02 — fundamental para entender a união `OU` e não contar a interseção duas vezes!). *(Nota: se o seu prompt automático mencionou "Sintaxe Simples e Composta", desconsidere — aquela linha veio do molde de Língua Portuguesa; aqui a base real é aritmética, frações e conjuntos!)*  
> **Estrutura da Aula:** 5 Eixos progressivos + **6 diagramas SVG responsivos** + **17 Treinos Relâmpago diretos** (respostas recolhíveis após cada subtópico) + **15 Checkpoints diretos** + Bateria Final de **10 Questões no Padrão Instituto ACCESS** (5 oficiais conferidas nos gabaritos definitivos + 5 adaptadas personificadas) = **25 Questões comentadas**.

---

## Sumário da Aula
1. [Prólogo: Por Que Essas Duas Matérias Sempre Andam Juntas?](#prólogo-por-que-essas-duas-matérias-sempre-andam-juntas)
2. [EIXO 1: Contagem Sem Enlouquecer — Princípio Aditivo (`OU`), Princípio Multiplicativo (`E`) e Fatorial (`n!`)](#eixo-1-contagem-sem-enlouquecer--princípio-aditivo-ou-princípio-multiplicativo-e-e-fatorial-n)
3. [EIXO 2: Permutações e Anagramas — Quando Todo Mundo Participa e Só Muda a Ordem](#eixo-2-permutações-e-anagramas--quando-todo-mundo-participa-e-só-muda-a-ordem)
4. [EIXO 3: O Duelo Decisivo — Arranjo × Combinação (A Pergunta Única: "A Ordem Importa?")](#eixo-3-o-duelo-decisivo--arranjo--combinação-a-pergunta-única-a-ordem-importa)
5. [EIXO 4: Cálculo de Probabilidades I — Fundamentos, Espaço Amostral e Evento Complementar](#eixo-4-cálculo-de-probabilidades-i--fundamentos-espaço-amostral-e-evento-complementar)
6. [EIXO 5: Cálculo de Probabilidades II — União (`OU`), Sucessivos (`E`), Condicional e Combinatória + Probabilidade](#eixo-5-cálculo-de-probabilidades-ii--união-ou-sucessivos-e-condicional-e-combinatória--probabilidade)
7. [Bateria Final: 10 Questões no Padrão Instituto ACCESS (5 Oficiais + 5 Adaptadas)](#bateria-final-10-questões-no-padrão-instituto-access-5-oficiais--5-adaptadas)
8. [Checklist de Fixação Ativa para o Caderno](#checklist-de-fixação-ativa-para-o-caderno)

---

## Prólogo: Por Que Essas Duas Matérias Sempre Andam Juntas?

Quase todo mundo já ouviu falar que "Análise Combinatória é difícil" ou que "Probabilidade é só decorar fórmula". Não é verdade — e você vai perceber isso em menos de cinco minutos!

A **Análise Combinatória** existe para resolver **um único problema humano muito prático**: *contar quantas possibilidades existem quando listar todas no braço daria trabalho demais ou causaria erro*. Já o **Cálculo de Probabilidades** pega essa contagem e responde à pergunta seguinte: *"Entre todas as possibilidades que existem, qual é a chance de acontecer exatamente o que eu quero?"*.

Pense nisto como dois andares do mesmo prédio:
- **1º andar (Combinatória):** descobre o **tamanho da lista** (quantas senhas, filas, equipes ou sorteios existem).
- **2º andar (Probabilidade):** compara os **casos que me favorecem** com o **total da lista** ($\frac{\text{quero}}{\text{tudo}}$).

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>MAPA DA SEMANA 09: OS 5 EIXOS DE CONTAGEM E CHANCE</span>
    </div>
    <span class="edu-comp-badge">Do Zero à Prova</span>
  </div>
  <div class="edu-cards-grid grid-3">
    <div class="edu-card card-indigo">
      <div class="edu-card-top">
        <span class="card-icon">🔢</span>
        <span class="card-badge">Eixo 1</span>
      </div>
      <h4 class="card-title">OU, E &amp; Fatorial</h4>
      <p class="card-text">A árvore de escolhas, quando <strong>somar</strong> vs. <strong>multiplicar</strong>, o método dos tracinhos e o porquê de <code>0! = 1</code>.</p>
    </div>
    <div class="edu-card card-emerald">
      <div class="edu-card-top">
        <span class="card-icon">🔀</span>
        <span class="card-badge">Eixo 2</span>
      </div>
      <h4 class="card-title">Permutações &amp; Anagramas</h4>
      <p class="card-text">Quando todo mundo entra na fila: simples, com letras repetidas (<code>BIRIGUI</code>), juntas ("elástico") e em mesa redonda.</p>
    </div>
    <div class="edu-card card-amber">
      <div class="edu-card-top">
        <span class="card-icon">⚖️</span>
        <span class="card-badge">Eixo 3</span>
      </div>
      <h4 class="card-title">Arranjo × Combinação</h4>
      <p class="card-text">A única pergunta que decide tudo: <em>"Trocar a ordem muda o resultado?"</em> — sem decoreba cega.</p>
    </div>
    <div class="edu-card card-sky">
      <div class="edu-card-top">
        <span class="card-icon">🎲</span>
        <span class="card-badge">Eixo 4</span>
      </div>
      <h4 class="card-title">Probabilidade I</h4>
      <p class="card-text">Espaço amostral, fração/decimal/porcentagem e o atalho mágico do <strong>"pelo menos um"</strong> (complementar).</p>
    </div>
    <div class="edu-card card-purple">
      <div class="edu-card-top">
        <span class="card-icon">🎯</span>
        <span class="card-badge">Eixo 5</span>
      </div>
      <h4 class="card-title">Probabilidade II</h4>
      <p class="card-text">União (<code>OU</code>), eventos sucessivos (com/sem reposição), condicional (<em>"sabendo que"</em>) e sorteio simultâneo com <code>C</code>.</p>
    </div>
  </div>
</div>

---

## EIXO 1: Contagem Sem Enlouquecer — Princípio Aditivo (`OU`), Princípio Multiplicativo (`E`) e Fatorial (`n!`)

Imagine que você acordou de manhã e separou **3 camisas** (branca, azul e cinza) e **2 calças** (preta e jeans). Antes de pensar em qualquer nome técnico de Matemática, responda a duas perguntas diferentes:

1. *"Se eu quiser vestir apenas **uma peça** hoje (escolho uma camisa **OU** uma calça para doar), quantas escolhas tenho?"* → Apenas **5 peças** (`3 + 2`).
2. *"Se eu quiser montar um **look completo** (escolho uma camisa **E** uma calça), quantos conjuntos diferentes consigo vestir?"* → Para **cada** camisa existem **2** calças: `2 + 2 + 2 = 3 × 2 = 6` looks!

É exatamente daí que nascem os dois primeiros tijolos da Análise Combinatória!

### 1.1. Enxergando os Bastidores: A Árvore de Decisões

Sempre que você duvidar se deve somar ou multiplicar, desenhe uma **árvore de possibilidades** (mesmo que só com os primeiros galhos). Olhe como ela escancara a diferença:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA 1A — ÁRVORE DE DECISÕES: SOMAR ("OU") × MULTIPLICAR ("E")</span>
    </div>
    <span class="edu-comp-badge">Intuição Visual</span>
  </div>
  <svg viewBox="0 0 760 250" class="w-full h-auto" role="img" aria-label="Árvore de decisões mostrando 3 camisas multiplicadas por 2 calças formando 6 looks completos contra 3 mais 2 igual a 5 opções isoladas">
    <rect x="10" y="10" width="470" height="230" rx="14" fill="#eef2ff" stroke="#6366f1" stroke-width="2"/>
    <text x="245" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#312e81">ETAPAS EM SEQUÊNCIA ("E") → MULTIPLICA (3 × 2 = 6)</text>
    <circle cx="52" cy="132" r="14" fill="#4f46e5"/>
    <text x="52" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Início</text>
    <!-- Ramificações Camisas -->
    <line x1="66" y1="126" x2="136" y2="72" stroke="#4f46e5" stroke-width="2"/>
    <line x1="66" y1="132" x2="136" y2="132" stroke="#4f46e5" stroke-width="2"/>
    <line x1="66" y1="138" x2="136" y2="192" stroke="#4f46e5" stroke-width="2"/>
    <rect x="136" y="56" width="90" height="30" rx="8" fill="#ffffff" stroke="#4f46e5" stroke-width="1.5"/>
    <text x="181" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Camisa Branca</text>
    <rect x="136" y="117" width="90" height="30" rx="8" fill="#ffffff" stroke="#4f46e5" stroke-width="1.5"/>
    <text x="181" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Camisa Azul</text>
    <rect x="136" y="177" width="90" height="30" rx="8" fill="#ffffff" stroke="#4f46e5" stroke-width="1.5"/>
    <text x="181" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Camisa Cinza</text>
    <!-- Ramificações Calças -->
    <line x1="226" y1="67" x2="294" y2="54" stroke="#059669" stroke-width="1.8"/>
    <line x1="226" y1="75" x2="294" y2="88" stroke="#059669" stroke-width="1.8"/>
    <line x1="226" y1="128" x2="294" y2="117" stroke="#059669" stroke-width="1.8"/>
    <line x1="226" y1="136" x2="294" y2="149" stroke="#059669" stroke-width="1.8"/>
    <line x1="226" y1="188" x2="294" y2="177" stroke="#059669" stroke-width="1.8"/>
    <line x1="226" y1="196" x2="294" y2="210" stroke="#059669" stroke-width="1.8"/>
    <!-- 6 resultados -->
    <rect x="294" y="42" width="166" height="24" rx="6" fill="#d1fae5" stroke="#059669"/>
    <text x="377" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">1. Branca + Calça Preta</text>
    <rect x="294" y="74" width="166" height="24" rx="6" fill="#d1fae5" stroke="#059669"/>
    <text x="377" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">2. Branca + Calça Jeans</text>
    <rect x="294" y="106" width="166" height="24" rx="6" fill="#d1fae5" stroke="#059669"/>
    <text x="377" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">3. Azul + Calça Preta</text>
    <rect x="294" y="138" width="166" height="24" rx="6" fill="#d1fae5" stroke="#059669"/>
    <text x="377" y="154" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">4. Azul + Calça Jeans</text>
    <rect x="294" y="170" width="166" height="24" rx="6" fill="#d1fae5" stroke="#059669"/>
    <text x="377" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">5. Cinza + Calça Preta</text>
    <rect x="294" y="202" width="166" height="24" rx="6" fill="#d1fae5" stroke="#059669"/>
    <text x="377" y="218" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">6. Cinza + Calça Jeans</text>

    <!-- Lado Direito: OU -->
    <rect x="500" y="10" width="250" height="230" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="625" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">ESCOLHA ÚNICA ("OU")</text>
    <text x="625" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">→ SOMA (3 + 2 = 5)</text>
    <rect x="528" y="76" width="194" height="50" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
    <text x="625" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">3 camisas disponíveis</text>
    <text x="625" y="114" text-anchor="middle" font-size="10" fill="#475569">Se escolho camisa, NÃO escolho calça</text>
    <text x="625" y="148" text-anchor="middle" font-size="18" font-weight="800" fill="#d97706">+</text>
    <rect x="528" y="160" width="194" height="50" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
    <text x="625" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">2 calças disponíveis</text>
    <text x="625" y="198" text-anchor="middle" font-size="10" fill="#475569">Total de 1 única peça: 5 opções</text>
  </svg>
</div>

### 1.2. Um Conceito por Vez: Princípio Aditivo (`OU`) vs. Princípio Multiplicativo (`E`)

**1º Conceito — Princípio Aditivo (A Regra do `OU`):**  
Quando duas alternativas **se excluem mutuamente** (você escolhe uma **OU** a outra, mas **nunca as duas ao mesmo tempo** para concluir aquela tarefa), o total de opções é a **soma** delas: $m + n$.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>EXEMPLOS — PRINCÍPIO ADITIVO (SOMA)</span>
    </div>
    <span class="edu-comp-badge">ESCOLHA ÚNICA</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-amber">Conectivo OU</mark></span>
    <span><mark class="hl-emerald">Total somado</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">Para ir ao trabalho, Marcos pode pegar <strong>3 linhas de ônibus</strong> <mark class="hl-amber">OU</mark> <strong>2 linhas de van</strong>.</div>
      <div class="edu-ex-note">Como ele entra em apenas UM veículo por vez, os casos não se combinam: <mark class="hl-emerald">3 + 2 = 5 opções</mark>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">A lanchonete oferece <strong>4 sabores de suco</strong> <mark class="hl-amber">OU</mark> <strong>3 tipos de refrigerante</strong> para acompanhar o prato.</div>
      <div class="edu-ex-note">Escolhendo apenas 1 bebida: <mark class="hl-emerald">4 + 3 = 7 escolhas</mark>.</div>
    </div>
  </div>
</div>

**2º Conceito — Princípio Multiplicativo / PFC (Princípio Fundamental da Contagem — A Regra do `E`):**  
Quando uma tarefa exige **várias decisões em sequência** (você faz a etapa 1 **E** depois a etapa 2 **E** depois a etapa 3...), cada escolha da primeira etapa abre **todas** as escolhas da segunda. Por isso, o total de combinações completas é a **multiplicação** das opções de cada etapa: $n_1 \times n_2 \times n_3 \dots$

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>EXEMPLOS — PRINCÍPIO MULTIPLICATIVO / PFC (MULTIPLICAÇÃO)</span>
    </div>
    <span class="edu-comp-badge">ETAPAS ENCADEADAS</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-indigo">Conectivo E</mark></span>
    <span><mark class="hl-emerald">Total multiplicado</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">Em um almoço executivo, há <strong>3 pratos principais</strong> <mark class="hl-indigo">E</mark> <strong>4 bebidas</strong> <mark class="hl-indigo">E</mark> <strong>2 sobremesas</strong>.</div>
      <div class="edu-ex-note">Você monta uma refeição completa passando pelas 3 etapas: <mark class="hl-emerald">3 × 4 × 2 = 24 refeições diferentes</mark>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">Para protocolar um processo em uma repartição, escolhe-se <strong>1 entre 4 categorias</strong> <mark class="hl-indigo">E</mark> <strong>1 entre 3 níveis de prioridade</strong>.</div>
      <div class="edu-ex-note">Cada categoria combina com todos os 3 níveis: <mark class="hl-emerald">4 × 3 = 12 classificações possíveis</mark>.</div>
    </div>
  </div>
</div>

> [!NOTE]
> 🎯 **Treino Relâmpago 1.2 — Soma (OU) ou Multiplica (E)?**
> Resolva no caderno, sem olhar a resposta. São contas diretas só para fixar a regra:
> 1. Numa sorveteria há **5 sabores de sorvete de massa** e **3 tipos de picolé**. Se você comprar apenas **1 item**, quantas opções tem?
> 2. Para montar um lanche, você escolhe **1 entre 4 pães** e **1 entre 3 recheios**. Quantos lanches diferentes pode montar?
> 3. Um cadeado simples usa **1 letra** (entre `A`, `B` ou `C`) seguida de **1 algarismo** (de `0` a `9`). Quantos códigos existem?
> 4. Para ir da cidade **A** até a cidade **C**, há **3 caminhos** de `A` até `B` e **4 caminhos** de `B` até `C`, **ou** **2 caminhos diretos** de `A` até `C`. Quantas rotas possíveis existem ao todo?

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 1.2</b></summary>

1. Escolha única (**OU**): $5 + 3 =$ **8** *(escolher massa exclui escolher picolé na mesma compra)*.
2. Etapas em sequência (**E**): $4 \times 3 =$ **12** *(cada pão combina com todos os 3 recheios)*.
3. Etapas em sequência (**E**): $3 \times 10 =$ **30** *(são 3 letras e 10 algarismos de `0` a `9`)*.
4. Rota via B (**E**) ou rota direta (**OU**): $(3 \times 4) + 2 = 12 + 2 =$ **14** *(multiplica dentro do caminho `A → B → C`, soma com as rotas diretas)*.

</details>

### 1.3. O Método dos Tracinhos e a "Regra da Casa Chata"

Para resolver problemas de **senhas, placas e números**, você quase nunca precisa de fórmula — basta desenhar **um tracinho para cada posição** e escrever em cima dele **quantas opções ainda cabem naquela casa**:

- **Com repetição permitida:** os números nos tracinhos **não diminuem**, pois um símbolo já usado pode ser digitado de novo!
- **Distintos (sem repetição):** cada tracinho preenchido **gasta 1 opção**, então o próximo tracinho tem **1 opção a menos**!

**Exemplo A — Senha de 4 dígitos (algarismos de `0` a `9`, total de `10` opções):**
```text
COM repetição permitida (ex.: 0000, 1122 valem):
  [ 10 ]  ×  [ 10 ]  ×  [ 10 ]  ×  [ 10 ]  =  10.000 senhas

SEM repetição (algarismos DISTINTOS, ex.: 1234 vale; 1123 não):
  [ 10 ]  ×  [  9 ]  ×  [  8 ]  ×  [  7 ]  =  5.040 senhas
```

**E quando existe uma restrição (chamada de "Casa Chata")?**  
Imagine que o enunciado peça: *"Quantos números de **3 algarismos distintos** podem ser formados com `{0, 1, 2, 3, 4}`?"*.  
Por que não podemos começar simplesmente colocando `5` no primeiro tracinho? Porque **`023` NÃO é um número de 3 algarismos** — o zero à esquerda some e vira `23` (apenas 2 algarismos)!

> [!IMPORTANT]
> **REGRA DA CASA CHATA:** Sempre preencha **PRIMEIRO** a posição que tem alguma **proibição ou exigência** (ex.: "não pode zero", "precisa ser par", "precisa terminar em 5", "vogal no início"). Só depois preencha as casas livres com o que sobrou!

```text
Números de 3 algarismos DISTINTOS com {0, 1, 2, 3, 4} (5 opções ao todo):
  1º passo — Casa da Centena (NÃO pode 0!): sobram {1, 2, 3, 4} → [ 4 ]
  2º passo — Casa da Dezena (agora o 0 pode! Já gastei 1 dígito): → [ 4 ]
  3º passo — Casa da Unidade (já gastei 2 dígitos dos 5):         → [ 3 ]

  Total = 4 × 4 × 3 = 48 números.
```

> [!WARNING]
> **Armadilha clássica: Zero + Par ao mesmo tempo!**  
> Se a pergunta pedir *"números de 3 algarismos distintos que sejam **pares**"*, o `0` briga por duas regras ao mesmo tempo (é par na última casa **E** proibido na primeira!). Nesse caso, **divida em 2 situações separadas e SOME no final (`OU`)**:
> - **Caso 1 — Terminando em `0`:** a 1ª casa fica livre! (todas as demais podem ser usadas).
> - **Caso 2 — Terminando em outro par (`2, 4, ...`):** a 1ª casa **não** pode usar o par escolhido **nem** o `0`!

> [!NOTE]
> 🎯 **Treino Relâmpago 1.3 — Tracinhos e Casa Chata**
> Resolva no caderno, desenhando os tracinhos antes de multiplicar:
> 1. Quantos códigos de **3 letras** podem ser formados usando as **26 letras** do alfabeto, **podendo repetir** letras?
> 2. Quantas senhas de **3 dígitos distintos** existem usando os algarismos de `0` a `9`?
> 3. Quantos números de **3 algarismos** podem ser formados com `{1, 2, 3, 4, 5}`, **podendo repetir** algarismos?
> 4. Quantos números de **3 algarismos distintos** podem ser formados com `{0, 1, 2, 3, 4, 5}`?
> 5. Quantos números **ímpares** de **3 algarismos distintos** podem ser formados com `{1, 2, 3, 4, 5}`?

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 1.3</b></summary>

1. Pode repetir: `[26] × [26] × [26] =` **17.576** *(nenhuma letra é gasta ao usar)*.
2. Sem repetição (10 dígitos): `[10] × [9] × [8] =` **720** *(a cada tracinho sobra 1 opção a menos)*.
3. Pode repetir (5 dígitos, sem o zero): `[5] × [5] × [5] =` **125**.
4. Casa Chata na centena (não pode `0`): `[5] × [5] × [4] =` **100** *(1ª casa: `{1,2,3,4,5}`; 2ª casa: o `0` entra e sai 1 já usado; 3ª casa: sobram 4)*.
5. Casa Chata na unidade (precisa ser ímpar: `{1,3,5}`): unidade `[3]`, depois centena `[4]`, depois dezena `[3]` → $3 \times 4 \times 3 =$ **36** *(preencha a restrição primeiro!)*.

</details>

### 1.4. Fatorial (`n!`): A Fila que Encolhe e Por Que `0! = 1`

Quando você multiplica um número inteiro positivo por todos os antecessores até chegar ao `1`, isso aparece o tempo inteiro em contagem. Para evitar escrever `7 × 6 × 5 × 4 × 3 × 2 × 1` toda vez, a Matemática inventou o ponto de exclamação chamado **fatorial (`n!`)**:

$$n! = n \cdot (n - 1) \cdot (n - 2) \cdots 2 \cdot 1$$

Alguns valores que valem ouro decorar por uso (já economizam segundos preciosos na prova!):

| Fatorial | Conta nos Bastidores | Valor |
| :---: | :---: | :---: |
| `0!` | Por consistência algébrica (veja abaixo!) | **`1`** |
| `1!` | Apenas o próprio `1` | **`1`** |
| `2!` | `2 × 1` | **`2`** |
| `3!` | `3 × 2 × 1` | **`6`** |
| `4!` | `4 × 3 × 2 × 1` | **`24`** |
| `5!` | `5 × 4 × 3 × 2 × 1` | **`120`** |
| `6!` | `6 × 5!` = `6 × 120` | **`720`** |
| `7!` | `7 × 6!` = `7 × 720` | **`5.040`** |

**Mas espera: por que `0! = 1` e não `0`?**  
Olhe a escada descendente de dividir pelo próprio número:
```text
4! = 24  ──(÷ 4)──▶  3! = 6
3! = 6   ──(÷ 3)──▶  2! = 2
2! = 2   ──(÷ 2)──▶  1! = 1
1! = 1   ──(÷ 1)──▶  0! = 1   ← E na vida real: só existe 1 maneira de organizar 0 livros numa estante: deixar ela vazia!
```

**O Truque de Ouro da Simplificação Fatorial:** Nunca calcule `8!` inteiro (`40.320`) para dividir por `6!` (`720`). **Desça o maior fatorial até enxergar o menor e corte!**

$$\frac{8!}{6!} = \frac{8 \cdot 7 \cdot \cancel{6!}}{\cancel{6!}} = 8 \cdot 7 = 56 \qquad\qquad \frac{7!}{5!\,2!} = \frac{7 \cdot 6 \cdot \cancel{5!}}{\cancel{5!} \cdot 2} = \frac{42}{2} = 21$$

> [!NOTE]
> 🎯 **Treino Relâmpago 1.4 — Fatorial e simplificação**
> Resolva no caderno sem expandir fatoriais gigantes:
> 1. Quanto vale $5!$?
> 2. Simplifique $\dfrac{6!}{4!}$.
> 3. Simplifique $\dfrac{10!}{8!}$.
> 4. Simplifique $\dfrac{9!}{7!\,2!}$.
> 5. Quanto vale $0! + 1!$?
> 6. Simplifique $\dfrac{100!}{99!}$.

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 1.4</b></summary>

1. $5 \times 4 \times 3 \times 2 \times 1 =$ **120**.
2. $\dfrac{6 \cdot 5 \cdot \cancel{4!}}{\cancel{4!}} = 6 \times 5 =$ **30** *(desce até cortar o `4!`)*.
3. $\dfrac{10 \cdot 9 \cdot \cancel{8!}}{\cancel{8!}} = 10 \times 9 =$ **90**.
4. $\dfrac{9 \cdot 8 \cdot \cancel{7!}}{\cancel{7!} \cdot 2} = \dfrac{72}{2} =$ **36**.
5. $1 + 1 =$ **2** *(lembre que `0! = 1` e `1! = 1`)*.
6. $\dfrac{100 \cdot \cancel{99!}}{\cancel{99!}} =$ **100** *(todo fatorial dividido pelo seu antecessor dá o próprio número!)*.

</details>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 1**
> 1. **`OU`** (escolhas que se excluem, só uma acontece) **soma**; **`E`** (etapas em sequência, uma após a outra) **multiplica** — na dúvida, rascunhe o começo da árvore.
> 2. No **Método dos Tracinhos**, comece sempre pela **Casa Chata** (restrição); se o **`0`** competir com regra de par/ímpar, separe *"termina em 0"* **OU** *"termina em outro par"* e some no final.
> 3. **Fatorial (`n!`)** é só um atalho para multiplicação decrescente até `1` (com **`0! = 1`**): em frações, **desça o maior até cortar com o menor**.

### 🛑 Checkpoints do Eixo 1 (Fixação Imediata)

### Questão 01
**Banca:** Checkpoint do Eixo 1 — Adaptada Padrão Instituto ACCESS
Para comparecer a uma reunião regional em Araçatuba, Bruno dispõe de **5 horários de ônibus intermunicipal**, **3 opções de van executiva** ou **2 horários de carona solidária**. Sabendo que Bruno utilizará apenas **um único meio de transporte** para a ida, de quantas maneiras distintas ele poderá realizar o trajeto?

(A) 30 maneiras distintas.
(B) 15 maneiras distintas.
(C) 10 maneiras distintas.
(D) 8 maneiras distintas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Os meios são **mutuamente exclusivos** — Bruno vai de ônibus **OU** de van **OU** de carona (não usa os três ao mesmo tempo na mesma ida). Aplicando o **Princípio Aditivo**, somamos: $5 + 3 + 2 = 10$ maneiras distintas.
- **(A) ERRADA:** Multiplicou indevidamente ($5 \times 3 \times 2 = 30$), como se Bruno pegasse um ônibus, depois uma van e depois uma carona na mesma viagem.
- **(B) e (D) ERRADAS:** Somam ou multiplicam parcialmente as opções disponíveis.
</details>

### Questão 02
**Banca:** Checkpoint do Eixo 1 — Adaptada Padrão Instituto ACCESS
Quantos números **pares** de **3 algarismos distintos** podem ser formados utilizando exclusivamente os algarismos do conjunto $\{0, 2, 3, 5, 7\}$?

(A) 21 números pares distintos.
(B) 24 números pares distintos.
(C) 18 números pares distintos.
(D) 12 números pares distintos.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Como o **`0`** é par **e** proibido na primeira casa (centena), separamos em dois casos exclusivos e **somamos**:
  - **Caso 1 — Terminando em `0`:** última casa tem `1` opção (`0`); 1ª casa (centena) tem `4` opções (`2, 3, 5, 7`); casa do meio tem `3` opções restantes → $4 \times 3 \times 1 = 12$.
  - **Caso 2 — Terminando em `2`:** última casa tem `1` opção (`2`); 1ª casa **não** pode usar `2` nem `0`, então sobram `{3, 5, 7}` (`3` opções); casa do meio volta a aceitar o `0`, sobrando `3` opções → $3 \times 3 \times 1 = 9$.
  - Total = $12 + 9 =$ **21 números pares distintos**.
- **(B) ERRADA:** Permite o `0` na primeira casa no Caso 2 ($4 \times 3 + 4 \times 3 = 24$), gerando números inválidos de 2 algarismos (como `032`).
- **(C) e (D) ERRADAS:** Esquecem um dos casos ou erram o desconto da opção já utilizada.
</details>

### Questão 03
**Banca:** Checkpoint do Eixo 1 — Adaptada Padrão Instituto ACCESS
Durante a simplificação de uma fórmula de contagem, Clara precisou calcular o valor exato da expressão:

$$E = \frac{9! - 8!}{7!}$$

Assinale a alternativa que apresenta o resultado **CORRETO** de $E$:

(A) 72.
(B) 56.
(C) 48.
(D) 64.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Desça o maior fatorial até colocar **`8!`** em evidência (ou desça ambos até **`7!`**):
  $$\frac{9! - 8!}{7!} = \frac{9 \cdot 8 \cdot 7! - 8 \cdot 7!}{7!} = \frac{7! \cdot (72 - 8)}{7!} = 72 - 8 = 64$$
  (Ou: $\frac{8!(9 - 1)}{7!} = \frac{8 \cdot \cancel{7!} \cdot 8}{\cancel{7!}} = 8 \times 8 = 64$.)
- **(A) ERRADA:** Calcula apenas $\frac{9!}{7!} = 9 \cdot 8 = 72$, esquecendo de subtrair o $8!$.
- **(B) ERRADA:** Confunde com $\frac{8!}{6!} = 56$.
- **(C) ERRADA:** Erro aritmético na fatoração/subtração.
</details>

---

## EIXO 2: Permutações e Anagramas — Quando Todo Mundo Participa e Só Muda a Ordem

Agora imagine uma cena muito comum: **4 pessoas chegam à fila de um guichê** — Ana, Bruno, Carla e Diego. Repare que **ninguém ficou de fora**: as **4** pessoas vão ocupar as **4** vagas disponíveis. A única coisa que pode variar é **quem vem antes de quem**.

Quando **usamos TODOS os elementos disponíveis** e apenas **trocamos suas posições de lugar**, damos a isso o nome de **Permutação** (de *permutar* = trocar de lugar!).

### 2.1. Permutação Simples ($P_n = n!$)

Pelo mesmo Método dos Tracinhos do Eixo 1, se há $n$ pessoas diferentes para $n$ lugares distintos:
- A 1ª vaga pode receber qualquer uma das $n$ pessoas;
- A 2ª vaga recebe uma das $n - 1$ que sobraram;
- ... até a última vaga, que fica com apenas `1` pessoa!

Logo: **Permutação Simples = fatorial!**

$$P_n = n!$$

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>EXEMPLOS — PERMUTAÇÃO SIMPLES (FILAS E ESCALAS)</span>
    </div>
    <span class="edu-comp-badge">TODOS ENTRAM</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-indigo">Elementos (n)</mark></span>
    <span><mark class="hl-emerald">Cálculo n!</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">De quantas formas <mark class="hl-indigo">4 servidores</mark> podem se sentar em 4 cadeiras alinhadas em uma sala?</div>
      <div class="edu-ex-note">Todos os 4 ocupam os 4 lugares → <mark class="hl-emerald">P₄ = 4! = 4 × 3 × 2 × 1 = 24 ordens diferentes</mark>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">Em uma pasta há <mark class="hl-indigo">5 processos diferentes</mark> que serão lidos um após o outro. Quantas ordens de leitura existem?</div>
      <div class="edu-ex-note">Os 5 processos entram na sequência → <mark class="hl-emerald">P₅ = 5! = 120 sequências possíveis</mark>.</div>
    </div>
  </div>
</div>

### 2.2. Anagramas Sem Repetição (Não Precisa Fazer Sentido!)

Um **anagrama** nada mais é do que **uma permutação das letras de uma palavra** — e atenção: em concurso, o anagrama **NÃO** precisa formar uma palavra existente no dicionário! Basta embaralhar as letras.

- **`MESA`** → `4` letras todas diferentes → $P_4 = 4! =$ **24 anagramas** (valem `MESA`, `SAME`, `EMSA`, `ASEM`...).
- **`CARGO`** → `5` letras todas diferentes → $P_5 = 5! =$ **120 anagramas**.

> [!NOTE]
> 🎯 **Treino Relâmpago 2.2 — Permutação simples e anagramas**
> Resolva no caderno — lembre que todo mundo entra e o anagrama não precisa ter sentido:
> 1. De quantas formas **3 livros diferentes** podem ser alinhados numa prateleira?
> 2. De quantas maneiras **6 pessoas** podem formar uma fila?
> 3. Quantos anagramas tem a palavra **`PATO`**?
> 4. Quantos anagramas tem a palavra **`LIVRO`**?
> 5. Quantos anagramas de **`PATO`** **começam com a letra `P`**?

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 2.2</b></summary>

1. $P_3 = 3! = 3 \times 2 \times 1 =$ **6**.
2. $P_6 = 6! =$ **720**.
3. `PATO` tem 4 letras distintas: $P_4 = 4! =$ **24**.
4. `LIVRO` tem 5 letras distintas: $P_5 = 5! =$ **120**.
5. `P` fica fixo na 1ª posição; sobram `A, T, O` para permutar: $P_3 = 3! =$ **6** *(elemento travado sai da permutação!)*.

</details>

### 2.3. Permutação com Repetição — Por Que Dividimos para Apagar os "Clones"?

Agora olhe para a palavra **`CASA`**. Ela tem `4` letras, então será que tem `4! = 24` anagramas? **NÃO!** Se você trocar o primeiro **`A`** com o segundo **`A`**, continua lendo **`CASA`** — ninguém percebe diferença alguma!

Para enxergar **exatamente** por que dividimos pelos fatoriais das letras repetidas, imagine pintar um `A` de azul (<mark class="hl-sky">**A₁**</mark>) e o outro de rosa (<mark class="hl-rose">**A₂**</mark>). Assim, eles viram "gêmeos com crachá":

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA 2A — POR QUE DIVIDIR EM PERMUTAÇÃO COM REPETIÇÃO (EXEMPLO: "CASA")</span>
    </div>
    <span class="edu-comp-badge">Apagando Clones</span>
  </div>
  <svg viewBox="0 0 760 230" class="w-full h-auto" role="img" aria-label="Comparação visual de CASA com letras A distintas gerando 24 palavras em pares idênticos que se reduzem a 12 anagramas ao dividir por 2 fatorial">
    <rect x="12" y="14" width="230" height="202" rx="14" fill="#eef2ff" stroke="#6366f1" stroke-width="2"/>
    <text x="127" y="42" text-anchor="middle" font-size="12.5" font-weight="800" fill="#312e81">1. Fingindo que são diferentes</text>
    <text x="127" y="76" text-anchor="middle" font-size="22" font-weight="800" fill="#1e293b">C  <tspan fill="#0284c7">A₁</tspan>  S  <tspan fill="#e11d48">A₂</tspan></text>
    <rect x="34" y="96" width="186" height="44" rx="8" fill="#ffffff" stroke="#6366f1"/>
    <text x="127" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">C <tspan fill="#0284c7">A₁</tspan> S <tspan fill="#e11d48">A₂</tspan>  ≠  C <tspan fill="#e11d48">A₂</tspan> S <tspan fill="#0284c7">A₁</tspan></text>
    <text x="127" y="132" text-anchor="middle" font-size="9.5" fill="#475569">Cada par aparece 2! = 2 vezes</text>
    <text x="127" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="#4f46e5">Total inflado: 4! = 24</text>
    <text x="127" y="192" text-anchor="middle" font-size="10" fill="#475569">(tudo contado em dobro!)</text>

    <line x1="252" y1="115" x2="296" y2="115" stroke="#e11d48" stroke-width="3"/>
    <polygon points="296,108 310,115 296,122" fill="#e11d48"/>
    <text x="278" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#e11d48">÷ 2!</text>

    <rect x="318" y="14" width="210" height="202" rx="14" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
    <text x="423" y="42" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">2. Sem cor: clones somem!</text>
    <text x="423" y="78" text-anchor="middle" font-size="22" font-weight="800" fill="#065f46">CASA = CASA</text>
    <rect x="338" y="96" width="170" height="44" rx="8" fill="#ffffff" stroke="#059669"/>
    <text x="423" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Trocar A por A não cria</text>
    <text x="423" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">nenhuma palavra nova!</text>
    <text x="423" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="#065f46">Real: 4! ÷ 2! = 24 ÷ 2</text>
    <text x="423" y="194" text-anchor="middle" font-size="15" font-weight="800" fill="#047857">= 12 anagramas</text>

    <rect x="546" y="14" width="202" height="202" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="647" y="42" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">3. Teste com BIRIGUI</text>
    <text x="647" y="72" text-anchor="middle" font-size="17" font-weight="800" fill="#1e293b">B <tspan fill="#d97706">I</tspan> R <tspan fill="#d97706">I</tspan> G U <tspan fill="#d97706">I</tspan></text>
    <text x="647" y="98" text-anchor="middle" font-size="11" fill="#475569">7 letras no total (7! = 5.040)</text>
    <text x="647" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">A letra "I" repete 3 vezes!</text>
    <text x="647" y="138" text-anchor="middle" font-size="11" fill="#475569">Cada palavra vira 3! = 6 clones</text>
    <rect x="564" y="152" width="166" height="46" rx="8" fill="#ffffff" stroke="#d97706"/>
    <text x="647" y="172" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">7! ÷ 3! = 5.040 ÷ 6</text>
    <text x="647" y="190" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">= 840 anagramas</text>
  </svg>
</div>

E se houver **mais de uma letra repetida**? Basta dividir pelo fatorial de **cada** grupo repetido no denominador:

$$P_n^{a, b, \dots} = \frac{n!}{a!\,b!\cdots}$$

- **Exemplo (`BANANA`):** `6` letras ao todo (`A` aparece **3** vezes; `N` aparece **2** vezes; `B` aparece 1 vez):
  $$P_6^{3, 2} = \frac{6!}{3!\,2!} = \frac{6 \cdot 5 \cdot 4 \cdot \cancel{3!}}{\cancel{3!} \cdot 2} = \frac{120}{2} = \mathbf{60\text{ anagramas}}$$

> [!NOTE]
> 🎯 **Treino Relâmpago 2.3 — Apagando os clones**
> Calcule o número de anagramas de cada palavra dividindo pelos fatoriais das letras repetidas:
> 1. **`OVO`** *(dica extra: depois tente listar todos os casos para conferir!)*
> 2. **`ARARA`**
> 3. **`PAPEL`**
> 4. **`CAPITAL`**
> 5. **`SOSSEGO`**

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 2.3</b></summary>

1. 3 letras, `O` aparece 2×: $\dfrac{3!}{2!} = \dfrac{6}{2} =$ **3** *(lista real: `OVO`, `OOV`, `VOO`)*.
2. 5 letras, `A` aparece 3× e `R` aparece 2×: $\dfrac{5!}{3!\,2!} = \dfrac{120}{6 \cdot 2} = \dfrac{120}{12} =$ **10**.
3. 5 letras, `P` aparece 2×: $\dfrac{5!}{2!} = \dfrac{120}{2} =$ **60**.
4. 7 letras, `A` aparece 2×: $\dfrac{7!}{2!} = \dfrac{5.040}{2} =$ **2.520**.
5. 7 letras, `S` aparece 3× e `O` aparece 2×: $\dfrac{7!}{3!\,2!} = \dfrac{5.040}{6 \cdot 2} = \dfrac{5.040}{12} =$ **420**.

</details>

### 2.4. Dois Casos Especiais Favoritos de Prova

**Caso A — Elementos que Precisam Ficar Juntos ("Truque do Elástico"):**  
Imagine **5 pessoas** numa fila (`Ana, Bruno, Carla, Diego, Elisa`), mas **Ana e Bruno querem ficar sempre juntos**.  
O truque visual é simples: passe um **elástico** em volta de `(Ana + Bruno)` e trate o casal como **1 único bloco gigante**!
1. **Passo 1 — Permutar os blocos:** agora há `4` blocos (`[Ana-Bruno]`, `Carla`, `Diego`, `Elisa`) → **$4! = 24$**.
2. **Passo 2 — Permutar DENTRO do elástico:** `Ana-Bruno` ou `Bruno-Ana` → **$2! = 2$**.
3. **Passo 3 — Multiplique (`E`):** $4! \times 2! = 24 \times 2 =$ **48 filas**!

*(Atenção: se o enunciado disser **"juntos e nessa exata ordem"**, não multiplique pelo `2!` interno — o elástico fica colado!)*

**Caso B — Permutação Circular ($PC_n = (n - 1)!$):**  
Quando `5` diretores sentam em volta de uma **mesa redonda** sem cadeiras numeradas, girar todo mundo uma cadeira para o lado **não muda quem está ao lado de quem**!  
Para impedir que a gente conte a mesma roda $n$ vezes (1 giro para cada assento), **colamos uma pessoa fixa na mesa como âncora** (por exemplo, a Diretora) e só embaralhamos as outras **`n - 1`** pessoas em relação a ela:

$$PC_n = (n - 1)!$$

Para `5` diretores em mesa redonda: $PC_5 = (5 - 1)! = 4! =$ **24 disposições distintas** (e não `5! = 120`!).

> [!NOTE]
> 🎯 **Treino Relâmpago 2.4 — Elástico e mesa redonda**
> Resolva usando o Truque do Elástico (juntos) ou a âncora `(n − 1)!` (mesa redonda):
> 1. **4 amigos** numa fila, sendo que **2 deles** querem ficar **sempre juntos** (em qualquer ordem). Quantas filas?
> 2. **5 pessoas** numa fila, sendo que **3 delas** querem ficar **sempre juntas** (em qualquer ordem). Quantas filas?
> 3. De quantas formas **4 pessoas** podem se sentar em volta de uma **mesa redonda**?
> 4. De quantas formas **7 pessoas** podem se sentar em volta de uma **mesa redonda**?
> 5. Quantos anagramas de **`LIVRO`** têm as letras **`LI` juntas e nessa exata ordem**?

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 2.4</b></summary>

1. 3 blocos (`[AB]`, `C`, `D`) × troca interna do casal: $3! \times 2! = 6 \times 2 =$ **12**.
2. 3 blocos (`[ABC]`, `D`, `E`) × troca interna do trio: $3! \times 3! = 6 \times 6 =$ **36**.
3. Mesa redonda: $PC_4 = (4 - 1)! = 3! =$ **6** *(fixa 1 pessoa como âncora)*.
4. Mesa redonda: $PC_7 = (7 - 1)! = 6! =$ **720**.
5. Bloco `[LI]` colado + `V`, `R`, `O` = 4 blocos: $4! =$ **24** *(não multiplica por `2!` porque a ordem `"LI"` é fixa!)*.

</details>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 2**
> 1. **Permutação** é quando **TODO mundo** entra e só muda a ordem (`Pₙ = n!`) — **anagramas** são permutações de letras, façam sentido ou não.
> 2. Se há **elementos repetidos** (`CASA`, `BIRIGUI`, `BANANA`), **divida** pelos fatoriais das repetições (`n! ÷ (a!·b!)`) para apagar os clones idênticos.
> 3. **Sempre juntos** = **Truque do Elástico** (conte o grupo como 1 bloco e multiplique pela ordem interna); **mesa redonda** = trave 1 âncora e faça **`(n − 1)!`**.

### 🛑 Checkpoints do Eixo 2 (Fixação Imediata)

### Questão 04
**Banca:** Checkpoint do Eixo 2 — Adaptada Padrão Instituto ACCESS
Quantos anagramas distintos (com ou sem sentido na língua portuguesa) podem ser formados utilizando todas as letras da palavra **`OFICIO`** (sem acento)?

(A) 720 anagramas distintos.
(B) 180 anagramas distintos.
(C) 360 anagramas distintos.
(D) 120 anagramas distintos.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** A palavra **`OFICIO`** tem **`6` letras**, sendo **`O` repetido 2 vezes** e **`I` repetido 2 vezes** (`F` e `C` aparecem 1 vez):
  $$P_6^{2,2} = \frac{6!}{2!\,2!} = \frac{720}{2 \cdot 2} = \frac{720}{4} = \mathbf{180\text{ anagramas}}$$
- **(A) ERRADA:** Ignorou todas as repetições ($6! = 720$).
- **(C) ERRADA:** Dividiu apenas por um `2!` ($720 / 2 = 360$), esquecendo a segunda letra repetida.
- **(D) ERRADA:** Calculou $5! = 120$.
</details>

### Questão 05
**Banca:** Checkpoint do Eixo 2 — Adaptada Padrão Instituto ACCESS
Seis servidores municipais — sendo **Ana** e **Beto** dois deles — vão posar lado a lado em uma fila para a foto institucional da Prefeitura. Sabendo que Ana e Beto exigiram ficar **sempre juntos** (em qualquer ordem entre si), de quantas maneiras distintas essa fila pode ser formada?

(A) 720 maneiras distintas.
(B) 120 maneiras distintas.
(C) 240 maneiras distintas.
(D) 480 maneiras distintas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Pelo **Truque do Elástico**, `[Ana-Beto]` conta como **1 bloco**. Somados aos outros 4 servidores, temos **5 blocos** → $5! = 120$. Dentro do bloco, eles podem trocar entre si (`Ana-Beto` ou `Beto-Ana`) → $2! = 2$. Multiplicando: $120 \times 2 =$ **240 maneiras**.
- **(B) ERRADA:** Esqueceu de multiplicar pelo $2!$ interno (serviria apenas se exigisse *"nessa exata ordem"*).
- **(A) ERRADA:** Calculou o total sem restrição ($6! = 720$).
- **(D) ERRADA:** Erro ao aplicar o bloco/multiplicação.
</details>

### Questão 06
**Banca:** Checkpoint do Eixo 2 — Adaptada Padrão Instituto ACCESS
O Conselho Municipal de Educação reuniu **6 representantes** em torno de uma **mesa circular** sem lugares marcados. Considerando que rotações da roda mantêm a mesma disposição relativa entre os vizinhos, quantas disposições distintas são possíveis?

(A) 120 disposições distintas.
(B) 720 disposições distintas.
(C) 60 disposições distintas.
(D) 24 disposições distintas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Em **permutação circular**, fixamos 1 representante como âncora e permutamos os outros $n - 1$: $PC_6 = (6 - 1)! = 5! =$ **120 disposições distintas**.
- **(B) ERRADA:** Aplicou permutação linear simples ($6! = 720$), contando cada roda 6 vezes repetida.
- **(C) ERRADA:** Dividiu indevidamente por 2 (não é um colar/pulseira que vira do avesso!).
- **(D) ERRADA:** Calculou $4! = 24$ (seria para 5 pessoas, não 6).
</details>

---

## EIXO 3: O Duelo Decisivo — Arranjo × Combinação (A Pergunta Única: "A Ordem Importa?")

Esta é, disparado, a maior fonte de confusão em concursos — e também a mais fácil de matar **para sempre** com um único teste mental de 3 segundos!

### 3.1. O Teste da Troca de Lugar (Fluxograma Completo)

Antes de pensar em letra `P`, `A` ou `C`, faça apenas **duas perguntas** ao enunciado:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA 3A — FLUXOGRAMA DE DECISÃO: PERMUTAÇÃO × ARRANJO × COMBINAÇÃO</span>
    </div>
    <span class="edu-comp-badge">Nunca Mais Confunda</span>
  </div>
  <svg viewBox="0 0 760 245" class="w-full h-auto" role="img" aria-label="Fluxograma perguntando se todos os elementos entram para escolher permutação ou se a ordem importa para decidir entre arranjo e combinação">
    <!-- Nó 1 -->
    <rect x="230" y="14" width="300" height="48" rx="12" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
    <text x="380" y="36" text-anchor="middle" font-size="12.5" font-weight="800" fill="#312e81">1ª Pergunta: TODOS os elementos</text>
    <text x="380" y="52" text-anchor="middle" font-size="12.5" font-weight="800" fill="#312e81">disponíveis entram na conta? (n = p)</text>

    <!-- Seta SIM (esq) -->
    <line x1="250" y1="62" x2="135" y2="112" stroke="#059669" stroke-width="2.5"/>
    <polygon points="128,116 142,115 135,105" fill="#059669"/>
    <text x="172" y="83" font-size="11" font-weight="800" fill="#059669">SIM</text>
    <rect x="20" y="118" width="225" height="106" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
    <text x="132" y="144" text-anchor="middle" font-size="14" font-weight="800" fill="#065f46">PERMUTAÇÃO</text>
    <text x="132" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">Pₙ = n!</text>
    <text x="132" y="186" text-anchor="middle" font-size="10.5" fill="#1e293b">Filas, anagramas, escalas</text>
    <text x="132" y="202" text-anchor="middle" font-size="10.5" fill="#1e293b">completas, mesa circular</text>

    <!-- Seta NÃO (dir) -->
    <line x1="510" y1="62" x2="545" y2="92" stroke="#4f46e5" stroke-width="2.5"/>
    <polygon points="552,98 547,85 538,93" fill="#4f46e5"/>
    <text x="546" y="75" font-size="11" font-weight="800" fill="#4f46e5">NÃO (escolho só parte!)</text>

    <!-- Nó 2 -->
    <rect x="345" y="96" width="380" height="48" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="535" y="118" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">2ª Pergunta (TESTE DA TROCA):</text>
    <text x="535" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">Se eu trocar dois escolhidos de lugar, MUDA o resultado?</text>

    <!-- SIM -> ARRANJO -->
    <line x1="440" y1="144" x2="390" y2="168" stroke="#0284c7" stroke-width="2.5"/>
    <text x="388" y="160" font-size="10.5" font-weight="800" fill="#0284c7">SIM</text>
    <rect x="275" y="170" width="225" height="64" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="387" y="192" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0369a1">ARRANJO  (Aₙ,ₚ)</text>
    <text x="387" y="210" text-anchor="middle" font-size="10.5" fill="#1e293b">Ordem IMPORTA (pódio, cargos,</text>
    <text x="387" y="224" text-anchor="middle" font-size="10.5" fill="#1e293b">senhas, placas) → Só Tracinhos!</text>

    <!-- NÃO -> COMBINAÇÃO -->
    <line x1="630" y1="144" x2="640" y2="168" stroke="#9333ea" stroke-width="2.5"/>
    <text x="650" y="160" font-size="10.5" font-weight="800" fill="#9333ea">NÃO</text>
    <rect x="520" y="170" width="225" height="64" rx="12" fill="#f3e8ff" stroke="#9333ea" stroke-width="2"/>
    <text x="632" y="192" text-anchor="middle" font-size="13.5" font-weight="800" fill="#6b21a8">COMBINAÇÃO  (Cₙ,ₚ)</text>
    <text x="632" y="210" text-anchor="middle" font-size="10.5" fill="#1e293b">Ordem NÃO importa (comissão,</text>
    <text x="632" y="224" text-anchor="middle" font-size="10.5" fill="#1e293b">dupla, sorteio junto) → Divide p!</text>
  </svg>
</div>

> [!NOTE]
> 🎯 **Treino Relâmpago 3.1 — Só classifique: Permutação, Arranjo ou Combinação?**
> **Sem fazer nenhuma conta!** Use as duas perguntas do fluxograma e diga apenas o nome da ferramenta:
> 1. Escolher um **representante e um vice** entre **10 alunos**.
> 2. Escolher **3 frutas** entre **7** disponíveis para fazer uma salada de frutas.
> 3. Organizar **5 pessoas** em uma fila.
> 4. Criar uma senha de **4 dígitos distintos**.
> 5. Sortear os **6 números** de um bilhete da Mega-Sena.
> 6. Formar anagramas com todas as letras da palavra **`BOLA`**.

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 3.1</b></summary>

1. **Arranjo** *(só 2 de 10 entram, e trocar representante com vice muda o resultado!)*.
2. **Combinação** *(só 3 de 7 entram, e maçã+banana+uva é a mesma salada que uva+maçã+banana!)*.
3. **Permutação** *(todos os 5 entram na fila, só muda a ordem)*.
4. **Arranjo** *(4 de 10 entram, e `1234` ≠ `4321` — a ordem importa!)*.
5. **Combinação** *(6 de 60 entram, e no bilhete a ordem em que as dezenas saem não importa)*.
6. **Permutação** *(todas as 4 letras entram, só trocam de lugar)*.

</details>

### 3.2. Arranjo Simples ($A_{n,p}$): Quando a Ordem Importa!

Imagine **8 candidatos** disputando **3 cargos diferentes**: **Presidente**, **Secretário** e **Tesoureiro**.  
Faça o Teste da Troca: se **Ana** for Presidente e **Bruno** for Secretário, é a mesma diretoria que **Bruno** Presidente e **Ana** Secretário? **NÃO!** Mudou completamente! Logo, a **ordem importa** → **Arranjo**.

A ótima notícia é que **você nem precisa decorar a fórmula do Arranjo** — ela é literalmente o **Método dos Tracinhos** do Eixo 1:

$$A_{n,p} = \frac{n!}{(n - p)!} = \underbrace{n \cdot (n-1) \cdots}_{p\text{ tracinhos}}$$

```text
8 candidatos para 3 cargos DIFERENTES (Presidente, Secretário, Tesoureiro):
  [ 8 ] × [ 7 ] × [ 6 ]  =  336 chapas diferentes!
```
*(Conferindo pela fórmula: $A_{8,3} = \frac{8!}{5!} = 8 \times 7 \times 6 = 336$. Dá exatamente o mesmo!)*

> [!NOTE]
> 🎯 **Treino Relâmpago 3.2 — Arranjo pelos tracinhos**
> Monte os tracinhos decrescentes e calcule:
> 1. $A_{5,2}$
> 2. $A_{6,3}$
> 3. Pódio de **1º, 2º e 3º lugar** em uma corrida com **10 corredores**.
> 4. Escolher **presidente e vice** entre **7 candidatos**.

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 3.2</b></summary>

1. 2 tracinhos partindo de 5: `[5] × [4] =` **20**.
2. 3 tracinhos partindo de 6: `[6] × [5] × [4] =` **120**.
3. 3 lugares distintos: `[10] × [9] × [8] =` **720** *(pódio muda se trocar 1º com 2º!)*.
4. 2 cargos distintos: `[7] × [6] =` **42**.

</details>

### 3.3. Combinação Simples ($C_{n,p}$): Por Que Dividimos por $p!$?

Agora mude uma única palavra: os mesmos **8 servidores** vão escolher **3 nomes** para formar uma **comissão sem cargos definidos** (todos iguais, só para participar de uma reunião).  
Faça o Teste da Troca: a comissão `{Ana, Bruno, Carla}` é diferente da comissão `{Carla, Ana, Bruno}`? **NÃO!** São exatamente as mesmas três pessoas!

Veja **de onde nasce o `÷ p!`** usando um exemplo pequenininho — escolher **2 pessoas** entre **`{Ana, Bruno, Carla}`**:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA 3B — ARRANJO (6) VS. COMBINAÇÃO (3): OS CLONES QUE SUMIRAM!</span>
    </div>
    <span class="edu-comp-badge">Fórmula Desmontada</span>
  </div>
  <svg viewBox="0 0 760 235" class="w-full h-auto" role="img" aria-label="Arranjo gerando 6 duplas ordenadas com Ana e Bruno separados de Bruno e Ana, contra Combinação dividindo por 2 fatorial e restando 3 duplas únicas">
    <rect x="14" y="14" width="320" height="206" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="174" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">ARRANJO A₃,₂ = 3 × 2 = 6</text>
    <text x="174" y="58" text-anchor="middle" font-size="10.5" fill="#334155">(1º = Chefe, 2º = Vice → ordem importa!)</text>
    <rect x="34" y="74" width="130" height="32" rx="6" fill="#ffffff" stroke="#0284c7"/>
    <text x="99" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0c4a6e">1. Ana → Bruno</text>
    <rect x="184" y="74" width="130" height="32" rx="6" fill="#fef2f2" stroke="#e11d48" stroke-dasharray="4 3"/>
    <text x="249" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">2. Bruno → Ana</text>
    <rect x="34" y="116" width="130" height="32" rx="6" fill="#ffffff" stroke="#0284c7"/>
    <text x="99" y="136" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0c4a6e">3. Ana → Carla</text>
    <rect x="184" y="116" width="130" height="32" rx="6" fill="#fef2f2" stroke="#e11d48" stroke-dasharray="4 3"/>
    <text x="249" y="136" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">4. Carla → Ana</text>
    <rect x="34" y="158" width="130" height="32" rx="6" fill="#ffffff" stroke="#0284c7"/>
    <text x="99" y="178" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0c4a6e">5. Bruno → Carla</text>
    <rect x="184" y="158" width="130" height="32" rx="6" fill="#fef2f2" stroke="#e11d48" stroke-dasharray="4 3"/>
    <text x="249" y="178" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">6. Carla → Bruno</text>

    <line x1="344" y1="117" x2="404" y2="117" stroke="#9333ea" stroke-width="3"/>
    <polygon points="404,110 418,117 404,124" fill="#9333ea"/>
    <text x="376" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#6b21a8">÷ 2!</text>
    <text x="376" y="138" text-anchor="middle" font-size="9.5" fill="#6b21a8">apaga clones</text>

    <rect x="426" y="14" width="320" height="206" rx="14" fill="#f3e8ff" stroke="#9333ea" stroke-width="2"/>
    <text x="586" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#6b21a8">COMBINAÇÃO C₃,₂ = 6 ÷ 2! = 3</text>
    <text x="586" y="58" text-anchor="middle" font-size="10.5" fill="#334155">(Dupla sem cargos → ordem NÃO importa!)</text>
    <rect x="466" y="78" width="240" height="36" rx="8" fill="#ffffff" stroke="#9333ea" stroke-width="1.5"/>
    <text x="586" y="101" text-anchor="middle" font-size="12" font-weight="800" fill="#581c87">{ Ana, Bruno }</text>
    <rect x="466" y="124" width="240" height="36" rx="8" fill="#ffffff" stroke="#9333ea" stroke-width="1.5"/>
    <text x="586" y="147" text-anchor="middle" font-size="12" font-weight="800" fill="#581c87">{ Ana, Carla }</text>
    <rect x="466" y="170" width="240" height="36" rx="8" fill="#ffffff" stroke="#9333ea" stroke-width="1.5"/>
    <text x="586" y="193" text-anchor="middle" font-size="12" font-weight="800" fill="#581c87">{ Bruno, Carla }</text>
  </svg>
</div>

Por isso a fórmula da Combinação é simplesmente **"faça os tracinhos (Arranjo) e divida por `p!`"**:

$$C_{n,p} = \frac{n!}{p!\,(n - p)!} = \frac{\text{tracinhos descendo a partir de } n}{p!}$$

Voltando aos **8 servidores** em uma **comissão de 3 sem cargo**:
$$C_{8,3} = \frac{8 \cdot 7 \cdot 6}{3 \cdot 2 \cdot 1} = \frac{336}{6} = \mathbf{56\text{ comissões}}$$

*(Cada comissão real tinha aparecido `3! = 6` vezes embaralhada no Arranjo — ao dividir por `6`, todos os clones somem!)*

> [!NOTE]
> 🎯 **Treino Relâmpago 3.3 — Combinação: tracinhos ÷ `p!`**
> Faça os tracinhos e divida por `p!` para apagar os clones:
> 1. $C_{5,2}$
> 2. $C_{6,3}$
> 3. Escolher **2 sabores de pizza** (meio a meio) entre **7 sabores** do cardápio.
> 4. Formar uma **comissão de 4 pessoas** (sem cargos) entre **9 pessoas**.

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 3.3</b></summary>

1. $\dfrac{5 \cdot 4}{2!} = \dfrac{20}{2} =$ **10**.
2. $\dfrac{6 \cdot 5 \cdot 4}{3!} = \dfrac{120}{6} =$ **20**.
3. Ordem dos sabores não muda a pizza: $C_{7,2} = \dfrac{7 \cdot 6}{2!} = \dfrac{42}{2} =$ **21**.
4. Comissão sem cargo: $C_{9,4} = \dfrac{9 \cdot 8 \cdot 7 \cdot 6}{4!} = \dfrac{3.024}{24} =$ **126** *(atalho: `4! = 24 = 8 × 3`, corte o `8` e simplifique `9 ÷ 3 = 3`, ficando `3 × 7 × 6 = 126`)*.

</details>

### 3.4. Atalho da Simetria, Combinações com Restrição e Tabela Definitiva

- **Atalho da Simetria ($C_{n,p} = C_{n, n-p}$):** Escolher `8` pessoas para ir ao curso dentre `10` é matematicamente idêntico a escolher **`2` pessoas para ficar fora**!
  $$C_{10,8} = C_{10,2} = \frac{10 \cdot 9}{2} = \mathbf{45}$$
- **Aperte de mão / Jogos em turno único:** Em uma reunião com `6` pessoas, cada aperto junta `2` pessoas sem importar quem estendeu primeiro → $C_{6,2} = \frac{6 \cdot 5}{2} =$ **15 apertos de mão**!
- **Combinações com Restrição:**
  - *"Quero 2 homens **E** 1 mulher"* → **multiplica**: $C_{H,2} \times C_{M,1}$.
  - *"Quero **pelo menos 1** mulher"* → **Total − Nenhum** ($C_{\text{total}} - C_{\text{só homens}}$) — economiza metade da prova!

> [!NOTE]
> 🎯 **Treino Relâmpago 3.4 — Simetria e restrição**
> Resolva usando o atalho mais curto:
> 1. Calcule $C_{12,10}$ usando a simetria.
> 2. Quantos **apertos de mão** trocam **10 pessoas** se cada uma cumprimenta todas as outras uma única vez?
> 3. Num campeonato com **8 times**, cada par joga **1 vez** entre si. Quantas partidas ao todo?
> 4. Entre **5 homens e 4 mulheres**, quantas comissões de **3 pessoas** têm **exatamente 2 homens e 1 mulher**?
> 5. No mesmo grupo (**5 homens e 4 mulheres**), quantas comissões de **3 pessoas** têm **pelo menos 1 mulher**?

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 3.4</b></summary>

1. Simetria: $C_{12,10} = C_{12,2} = \dfrac{12 \cdot 11}{2} =$ **66** *(escolher 10 = deixar 2 de fora!)*.
2. Cada aperto junta 2 pessoas: $C_{10,2} = \dfrac{10 \cdot 9}{2} =$ **45**.
3. Cada jogo junta 2 times: $C_{8,2} = \dfrac{8 \cdot 7}{2} =$ **28**.
4. Regra do **E** (multiplica): $C_{5,2} \times C_{4,1} = \dfrac{5 \cdot 4}{2} \times 4 = 10 \times 4 =$ **40**.
5. **Total − Nenhum** (todas as comissões − só homens): $C_{9,3} - C_{5,3} = \dfrac{9 \cdot 8 \cdot 7}{6} - \dfrac{5 \cdot 4 \cdot 3}{6} = 84 - 10 =$ **74**.

</details>

| Ferramenta | Todos entram? | A ordem importa? | O que fazer na conta? | Exemplo clássico de prova |
| :--- | :---: | :---: | :---: | :--- |
| **Permutação Simples** | **SIM** (`n = p`) | **SIM** | $n!$ | Fila de 5 pessoas; anagrama de `CARGO` |
| **Permutação c/ Repetição** | **SIM** (`n = p`) | **SIM** | $\dfrac{n!}{a!\,b!}$ | Anagramas de `CASA`, `BIRIGUI`, `BANANA` |
| **Permutação Circular** | **SIM** (`n = p`) | **SIM** (relativa) | $(n - 1)!$ | Diretores sentados em mesa redonda |
| **Arranjo Simples** | **NÃO** (`p < n`) | **SIM** | Tracinhos ($\dfrac{n!}{(n-p)!}$) | Presidente/Secretário/Tesoureiro; pódio; senha distinta |
| **Combinação Simples** | **NÃO** (`p < n`) | **NÃO** | $\dfrac{\text{Tracinhos}}{p!}$ | Comissão sem cargo; duplas; apertos de mão; sorteio junto |

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 3**
> 1. **Todos entram?** → **Permutação**. **Só uma parte entra?** → Faça o **Teste da Troca** (*"trocar A e B de lugar muda o resultado?"*).
> 2. **Mudou** (cargos, pódio, senha) = **Arranjo** (só os tracinhos descendo). **Não mudou** (comissão, dupla, sorteio simultâneo) = **Combinação** (tracinhos **divididos por `p!`** para apagar os clones!).
> 3. Em restrições, **`E` multiplica**, **`OU` soma**, e **"pelo menos um"** costuma ser mais rápido por **`Total − Nenhum`**.

### 🛑 Checkpoints do Eixo 3 (Fixação Imediata)

### Questão 07
**Banca:** Checkpoint do Eixo 3 — Adaptada Padrão Instituto ACCESS
Sete candidatos concorrem, em eleição direta da associação de servidores, aos cargos distintos de **Presidente** e **Vice-Presidente**. Desconsiderando empates, quantas chapas diferentes podem ser formadas?

(A) 21 chapas diferentes.
(B) 14 chapas diferentes.
(C) 49 chapas diferentes.
(D) 42 chapas diferentes.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** **Teste da Troca:** *(Ana Presidente, Beto Vice)* **≠** *(Beto Presidente, Ana Vice)*! Logo a **ordem importa** → **Arranjo**:
  $$A_{7,2} = 7 \times 6 = \mathbf{42\text{ chapas diferentes}}$$
- **(A) ERRADA:** Calculou Combinação ($C_{7,2} = 21$), tratando cargos diferentes como se fossem iguais.
- **(B) ERRADA:** Somou $7 + 7 = 14$ em vez de multiplicar.
- **(C) ERRADA:** Permitiu a mesma pessoa acumular Presidente e Vice ($7 \times 7 = 49$).
</details>

### Questão 08
**Banca:** Checkpoint do Eixo 3 — Adaptada Padrão Instituto ACCESS
Entre **9 servidores** disponíveis no setor de arquivo, o diretor precisa sortear uma **comissão de 3 servidores** (sem hierarquia ou funções distintas entre eles) para auxiliar no inventário anual. Quantas comissões distintas podem ser formadas?

(A) 504 comissões distintas.
(B) 84 comissões distintas.
(C) 27 comissões distintas.
(D) 126 comissões distintas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Como **não há cargos distintos**, trocar a ordem dos 3 escolhidos gera a mesma comissão → **Combinação**:
  $$C_{9,3} = \frac{9 \cdot 8 \cdot 7}{3 \cdot 2 \cdot 1} = \frac{504}{6} = \mathbf{84\text{ comissões}}$$
- **(A) ERRADA:** Esqueceu de dividir por $3! = 6$, calculando Arranjo ($A_{9,3} = 504$).
- **(C) ERRADA:** Apenas multiplicou $9 \times 3 = 27$.
- **(D) ERRADA:** Valor de $C_{9,4} = 126$ (para 4 servidores, não 3).
</details>

### Questão 09
**Banca:** Checkpoint do Eixo 3 — Adaptada Padrão Instituto ACCESS
Um departamento conta com **5 analistas** e **4 técnicos**. Deseja-se montar uma equipe de trabalho formada por exatamente **2 analistas E 2 técnicos** (sem cargos diferenciados dentro da equipe). Quantas equipes diferentes podem ser compostas?

(A) 16 equipes diferentes.
(B) 126 equipes diferentes.
(C) 60 equipes diferentes.
(D) 240 equipes diferentes.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Ordem não importa dentro de cada grupo (Combinação) e o conectivo **`E`** **multiplica**:
  - Escolher 2 analistas entre 5: $C_{5,2} = \frac{5 \cdot 4}{2} = 10$.
  - Escolher 2 técnicos entre 4: $C_{4,2} = \frac{4 \cdot 3}{2} = 6$.
  - Total = $10 \times 6 =$ **60 equipes diferentes**.
- **(A) ERRADA:** Somou $10 + 6 = 16$ em vez de multiplicar as escolhas simultâneas.
- **(B) ERRADA:** Ignorou a restrição de grupo e calculou $C_{9,4} = 126$.
- **(D) ERRADA:** Usou Arranjo ($20 \times 12 = 240$), contando ordens internas repetidas.
</details>

---

## EIXO 4: Cálculo de Probabilidades I — Fundamentos, Espaço Amostral e Evento Complementar

Agora subimos para o **2º andar do prédio**! Se na Combinatória perguntamos *"quantas opções existem?"*, na **Probabilidade** perguntamos *"qual é o **tamanho da minha chance** de acertar o que eu quero?"*.

### 4.1. Dicionário Zero (Nenhum Termo Solto!)

Antes da fórmula, conheça os 4 nomes que aparecem nos enunciados:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DICIONÁRIO ZERO — A LINGUAGEM DA PROBABILIDADE</span>
    </div>
    <span class="edu-comp-badge">Exemplos Simples</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">Experimento Aleatório</mark>: Qualquer ação cujo resultado você <strong>não consegue cravar antes</strong>, mesmo sabendo as opções.</div>
      <div class="edu-ex-note">Jogar uma moeda, lançar um dado comum de 6 faces ou sortear um envelope lacrado em uma urna.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-sky">Espaço Amostral (Ω)</mark>: A lista completa com <strong>TODOS</strong> os resultados possíveis do experimento.</div>
      <div class="edu-ex-note">No dado comum: <code>Ω = {1, 2, 3, 4, 5, 6}</code> → logo <code>n(Ω) = 6</code>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-emerald">Evento (E)</mark>: O pedaço de <code>Ω</code> que <strong>interessa ao enunciado</strong> (os "casos favoráveis").</div>
      <div class="edu-ex-note">Tirar número par no dado: <code>E = {2, 4, 6}</code> → logo <code>n(E) = 3</code>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-amber">Equiprovável</mark>: Significa que <strong>todas as opções têm exatamente a mesma chance</strong> (dado honesto, urna bem misturada).</div>
      <div class="edu-ex-note">Sem essa condição, dividir "favoráveis ÷ total" não funcionaria (ex.: um dado viciado!).</div>
    </div>
  </div>
</div>

> [!NOTE]
> 🎯 **Treino Relâmpago 4.1 — Monte Ω e o Evento**
> Antes de calcular frações, treine enxergar o todo (`Ω`) e o pedaço desejado (`E`):
> 1. Ao lançar **1 moeda**, qual é `Ω` e quanto vale `n(Ω)`?
> 2. Ao lançar **1 dado comum**, para o evento *"sair número maior que 4"*, escreva `E`, `n(E)` e `n(Ω)`.
> 3. Ao sortear **1 dia da semana**, para o evento *"ser fim de semana"*, quanto valem `n(Ω)` e `n(E)`?
> 4. Ao lançar **2 moedas**, escreva `Ω` completo e informe `n(Ω)`.

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 4.1</b></summary>

1. `Ω = {cara, coroa}` → **`n(Ω) = 2`**.
2. `E = {5, 6}` → **`n(E) = 2`** e `n(Ω) = 6` *(o `4` não entra porque é "maior que 4")*.
3. `n(Ω) =` **7** *(os 7 dias)*; `E = {sábado, domingo}` → **`n(E) = 2`**.
4. `Ω = {(Ca,Ca), (Ca,Co), (Co,Ca), (Co,Co)}` → **`n(Ω) = 4`** *(`(Ca,Co)` e `(Co,Ca)` são resultados diferentes!)*.

</details>

### 4.2. A Fórmula de Laplace, as 3 Roupas e a Régua da Chance

Com resultados equiprováveis, a probabilidade é apenas a **fração da parte pelo todo** (repare como ela reaproveita diretamente as frações e porcentagens das Semanas 01 e 03!):

$$P(E) = \frac{n(E)}{n(\Omega)} = \frac{\text{Casos FAVORÁVEIS (o que eu quero)}}{\text{Casos POSSÍVEIS (tudo o que pode sair)}}$$

**Atenção às 3 roupas do mesmo número:** A banca ACCESS costuma colocar as opções às vezes em **fração**, às vezes em **decimal**, às vezes em **porcentagem**! Veja como `3` bolas azuis numa urna de `10` bolas vestem as três roupas:

$$P = \frac{3}{10} = 0{,}30 = 30\%$$

E olhe a **Régua da Probabilidade** — ela serve como **alarme automático contra erro de conta**: se sua conta der `1,25` (`125%`) ou `-0,2`, **pare imediatamente**, porque você inverteu numerador/denominador ou errou sinal!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA 4A — A RÉGUA DA PROBABILIDADE (SEMPRE ENTRE 0 E 1 / 0% E 100%)</span>
    </div>
    <span class="edu-comp-badge">Alarme Anti-Erro</span>
  </div>
  <svg viewBox="0 0 760 190" class="w-full h-auto" role="img" aria-label="Régua de probabilidade indo de 0 impossível até 1 evento certo passando por 0,5 igual chance">
    <defs>
      <linearGradient id="probGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#f43f5e"/>
        <stop offset="50%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#10b981"/>
      </linearGradient>
    </defs>
    <rect x="60" y="76" width="640" height="22" rx="11" fill="url(#probGrad)"/>
    <!-- Marcações -->
    <line x1="60" y1="64" x2="60" y2="110" stroke="#9f1239" stroke-width="3"/>
    <text x="60" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#9f1239">0 (0%)</text>
    <text x="60" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">IMPOSSÍVEL</text>
    <text x="60" y="146" text-anchor="middle" font-size="9.5" fill="#475569">Tirar 7 em</text>
    <text x="60" y="159" text-anchor="middle" font-size="9.5" fill="#475569">dado comum</text>

    <line x1="220" y1="68" x2="220" y2="106" stroke="#b45309" stroke-width="2"/>
    <text x="220" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">1/4 = 0,25 (25%)</text>
    <text x="220" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">POUCO PROVÁVEL</text>

    <line x1="380" y1="64" x2="380" y2="110" stroke="#1e293b" stroke-width="3"/>
    <text x="380" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">1/2 = 0,5 (50%)</text>
    <text x="380" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">MEIO A MEIO</text>
    <text x="380" y="146" text-anchor="middle" font-size="9.5" fill="#475569">Cara na moeda</text>

    <line x1="540" y1="68" x2="540" y2="106" stroke="#047857" stroke-width="2"/>
    <text x="540" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">3/4 = 0,75 (75%)</text>
    <text x="540" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">MUITO PROVÁVEL</text>

    <line x1="700" y1="64" x2="700" y2="110" stroke="#065f46" stroke-width="3"/>
    <text x="700" y="54" text-anchor="middle" font-size="13" font-weight="800" fill="#065f46">1 (100%)</text>
    <text x="700" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">EVENTO CERTO</text>
    <text x="700" y="146" text-anchor="middle" font-size="9.5" fill="#475569">Número ≤ 6</text>
    <text x="700" y="159" text-anchor="middle" font-size="9.5" fill="#475569">em dado comum</text>
  </svg>
</div>

> [!NOTE]
> 🎯 **Treino Relâmpago 4.2 — Laplace e as 3 roupas**
> Calcule a probabilidade (simplificando sempre que possível):
> 1. Num dado comum, qual é $P(\text{sair } 3)$?
> 2. Num dado comum, qual é $P(\text{sair número primo})$ em fração, decimal e porcentagem?
> 3. Numa urna com **5 bolas vermelhas e 15 brancas**, qual é $P(\text{vermelha})$ nas 3 roupas?
> 4. Converta: $\dfrac{3}{5}$ para decimal e `%`; e `0,125` para fração simplificada e `%`.
> 5. Num dado comum, qual é $P(\text{sair } 8)$?

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 4.2</b></summary>

1. Apenas 1 face tem `3`: $P = \mathbf{\dfrac{1}{6}}$.
2. Primos de 1 a 6 são `{2, 3, 5}` (3 casos — lembre que `1` não é primo!): $\dfrac{3}{6} =$ **`1/2` = `0,5` = `50%`**.
3. Total = $5 + 15 = 20$ bolas: $\dfrac{5}{20} =$ **`1/4` = `0,25` = `25%`**.
4. $\dfrac{3}{5} =$ **`0,6` = `60%`**; `0,125` $= \dfrac{125}{1000} =$ **`1/8` = `12,5%`**.
5. Nenhuma face tem `8`: $\dfrac{0}{6} =$ **0** *(evento impossível na régua!)*.

</details>

### 4.3. Evento Complementar: O Atalho do `"NÃO"` e do `"PELO MENOS UM"`

Se chover tem `30%` de chance, qual é a chance de **NÃO** chover? Óbvio: `100% − 30% = 70%`!  
A soma de um evento com o seu oposto (**complementar**, escrito $\bar{E}$) fecha sempre o inteiro **`1`** (`100%`):

$$P(\bar{E}) = 1 - P(E)$$

Por que isso vale **ouro puro** em concursos? Porque quando a questão pergunta a chance de **"sair PELO MENOS UM..."**, calcular direto exige listar *exatamente 1*, *exatamente 2*, *exatamente 3*... — um trabalhão! Pelo **complementar**, você calcula **só o caso oposto ("NENHUM")** e subtrai de `1`!

- **Exemplo (3 moedas lançadas juntas — total $2^3 = 8$ resultados):** Qual a probabilidade de sair **pelo menos uma cara**?
  - O oposto de *"pelo menos uma cara"* é **"nenhuma cara"** (todas coroas: `(C, C, C)` → apenas **`1` caso** em `8`!).
  - $P(\text{pelo menos 1 cara}) = 1 - \frac{1}{8} = \frac{7}{8} = 87{,}5\%$!

> [!NOTE]
> 🎯 **Treino Relâmpago 4.3 — O atalho do NÃO / PELO MENOS UM**
> Use $P(\bar{E}) = 1 - P(E)$ em cada item:
> 1. Se a chance de chover amanhã é **`0,35`**, qual a chance de **NÃO** chover?
> 2. Ao lançar **1 dado comum**, qual a probabilidade de **NÃO sair 6**?
> 3. Ao lançar **2 moedas**, qual a probabilidade de sair **pelo menos 1 cara**?
> 4. Ao lançar **5 moedas**, qual a probabilidade de sair **pelo menos 1 coroa**?

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 4.3</b></summary>

1. $1 - 0{,}35 =$ **`0,65` = `65%`**.
2. $1 - \dfrac{1}{6} =$ **$\dfrac{5}{6}$** *(todas as 5 faces restantes)*.
3. Oposto = "nenhuma cara" = `(Co, Co)` ($1$ em $4$): $1 - \dfrac{1}{4} =$ **$\dfrac{3}{4}$** *(75%)*.
4. Total = $2^5 = 32$; oposto = "nenhuma coroa" (5 caras) = $\dfrac{1}{32}$: $1 - \dfrac{1}{32} =$ **$\dfrac{31}{32}$**.

</details>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 4**
> 1. Em experimentos **equiprováveis**, a chance é sempre **$\dfrac{\text{Favoráveis}}{\text{Total}}$**, podendo vestir roupa de **fração, decimal ou porcentagem** (`3/10 = 0,30 = 30%`).
> 2. Toda probabilidade mora entre **`0` (impossível)** e **`1` (certo)** — se deu maior que `1` ou negativa, a conta está errada!
> 3. Ouviu **`"NÃO ocorrer"`** ou **`"PELO MENOS UM"`**? Pense no **Evento Complementar**: **`1 − P(oposto / nenhum)`**!

### 🛑 Checkpoints do Eixo 4 (Fixação Imediata)

### Questão 10
**Banca:** Checkpoint do Eixo 4 — Adaptada Padrão Instituto ACCESS
Dois dados comuns e honestos de 6 faces são lançados simultaneamente. Qual é a probabilidade de que a **soma** dos pontos obtidos nas faces superiores seja exatamente igual a **7**?

(A) 1/6.
(B) 7/36.
(C) 1/12.
(D) 1/3.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Total de pares ordenados no lançamento de 2 dados: $n(\Omega) = 6 \times 6 = 36$. Pares que somam 7: `(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)` → **`6` casos favoráveis**.
  $$P = \frac{6}{36} = \mathbf{\frac{1}{6}}$$
- **(B) ERRADA:** Confunde o valor da soma (`7`) com a quantidade de pares (`6`).
- **(C) ERRADA:** Esqueceu os pares invertidos (ex.: `(1,6)` e `(6,1)` são resultados diferentes!), contando apenas 3/36 = 1/12.
- **(D) ERRADA:** Simplificação incorreta.
</details>

### Questão 11
**Banca:** Checkpoint do Eixo 4 — Adaptada Padrão Instituto ACCESS
Em uma bandeja de protocolo há **25 processos**, dos quais **10 estão carimbados como urgentes** e os demais são comuns. Ao retirar aleatoriamente um único processo, qual é a probabilidade de ele **NÃO** ser urgente?

(A) 40%.
(B) 50%.
(C) 65%.
(D) 60%.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Pelo complementar: $P(\text{urgente}) = \frac{10}{25} = 0{,}40 = 40\%$. Logo $P(\text{não urgente}) = 100\% - 40\% =$ **60%**! (Direto: $\frac{15}{25} = \frac{3}{5} = 60\%$.)
- **(A) ERRADA:** Calculou a probabilidade de **ser** urgente (`40%`), ignorando o comando **`NÃO`**.
- **(B) e (C) ERRADAS:** Valores sem correspondência com a razão `15/25`.
</details>

### Questão 12
**Banca:** Checkpoint do Eixo 4 — Adaptada Padrão Instituto ACCESS
Uma moeda honesta é lançada **4 vezes** consecutivas. Qual é a probabilidade de que saia **pelo menos uma coroa** nos quatro lançamentos?

(A) A probabilidade é de 1/16.
(B) A probabilidade é de 15/16.
(C) A probabilidade é de 3/4.
(D) A probabilidade é de 7/8.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Total de sequências: $2^4 = 16$. O oposto de *"pelo menos uma coroa"* é **"nenhuma coroa"** (sair cara nas 4 vezes: apenas `1` sequência → $\frac{1}{16}$). Logo:
  $$P(\text{pelo menos 1 coroa}) = 1 - \frac{1}{16} = \mathbf{\frac{15}{16}}$$
- **(A) ERRADA:** Respondeu apenas o evento complementar ("nenhuma coroa" = `1/16`).
- **(C) e (D) ERRADAS:** `7/8` seria para apenas **3** lançamentos; `3/4` seria para **2** lançamentos.
</details>

---

## EIXO 5: Cálculo de Probabilidades II — União (`OU`), Sucessivos (`E`), Condicional e Combinatória + Probabilidade

No Eixo 4 você resolveu problemas de **um único evento**. Agora vamos juntar **dois ou mais eventos** usando as mesmas palavras-chave do Eixo 1 (**`OU`** e **`E`**) e aprendendo a ler duas frases campeãs do Instituto ACCESS: **"sem reposição"** e **"sabendo que..."**!

### 5.1. Regra do `OU` (União de Eventos — Ponte com Venn da Semana 02!)

Quando você quer a chance de ocorrer **A `OU` B**, pense nos dois círculos do Diagrama de Venn:
- **Se A e B não têm nada em comum** (**mutuamente exclusivos**, ex.: tirar `2` ou `5` no mesmo dado): basta **somar**: $P(A \cup B) = P(A) + P(B)$.
- **Se existe interseção** (**não exclusivos**, ex.: servidor que usa *Excel* **e** *Word* ao mesmo tempo): se você só somar, **conta o meio duas vezes**! Por isso precisa **subtrair a interseção uma vez**:

$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA 5A — PROBABILIDADE DA UNIÃO ("OU"): POR QUE SUBTRAIR A INTERSEÇÃO?</span>
    </div>
    <span class="edu-comp-badge">Conexão Venn (Sem. 02)</span>
  </div>
  <svg viewBox="0 0 760 215" class="w-full h-auto" role="img" aria-label="Comparação entre eventos mutuamente exclusivos sem sobreposição e eventos não exclusivos com interseção subtraída uma vez">
    <!-- Esquerda: Exclusivos -->
    <rect x="14" y="14" width="335" height="186" rx="14" fill="#d1fae5" stroke="#059669" stroke-width="2"/>
    <text x="181" y="39" text-anchor="middle" font-size="12.5" font-weight="800" fill="#065f46">MUTUAMENTE EXCLUSIVOS (sem meio!)</text>
    <circle cx="116" cy="112" r="46" fill="#ffffff" stroke="#059669" stroke-width="2"/>
    <text x="116" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">A</text>
    <text x="116" y="124" text-anchor="middle" font-size="10" fill="#334155">Ex.: face 2</text>
    <text x="181" y="117" text-anchor="middle" font-size="20" font-weight="800" fill="#059669">+</text>
    <circle cx="246" cy="112" r="46" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <text x="246" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">B</text>
    <text x="246" y="124" text-anchor="middle" font-size="10" fill="#334155">Ex.: face 5</text>
    <text x="181" y="182" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">P(A ∪ B) = P(A) + P(B)</text>

    <!-- Direita: Não exclusivos -->
    <rect x="372" y="14" width="374" height="186" rx="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
    <text x="559" y="39" text-anchor="middle" font-size="12.5" font-weight="800" fill="#312e81">NÃO EXCLUSIVOS (meio contado 2×!)</text>
    <circle cx="515" cy="112" r="48" fill="#6366f1" fill-opacity="0.22" stroke="#4f46e5" stroke-width="2"/>
    <circle cx="585" cy="112" r="48" fill="#e11d48" fill-opacity="0.22" stroke="#e11d48" stroke-width="2"/>
    <text x="488" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#312e81">A</text>
    <text x="614" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#9f1239">B</text>
    <text x="550" y="110" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e293b">A ∩ B</text>
    <text x="550" y="124" text-anchor="middle" font-size="9" fill="#1e293b">(-1 vez!)</text>
    <text x="559" y="182" text-anchor="middle" font-size="11.5" font-weight="800" fill="#312e81">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</text>
  </svg>
</div>

**Exemplo rápido (40 servidores):** `12` falam inglês, `10` falam espanhol e `4` falam **ambos**. Sorteando 1 servidor, qual a chance de falar inglês **OU** espanhol?
$$P(I \cup E) = \frac{12}{40} + \frac{10}{40} - \frac{4}{40} = \frac{18}{40} = \frac{9}{20} = \mathbf{45\%}$$

> [!NOTE]
> 🎯 **Treino Relâmpago 5.1 — União (OU)**
> Verifique primeiro se há sobreposição (`A ∩ B`) antes de somar:
> 1. Num dado comum, qual é $P(\text{sair 2 OU 5})$?
> 2. Num dado comum, qual é $P(\text{sair número par OU maior que 3})$?
> 3. Numa turma de **30 alunos**, **18** gostam de futebol, **12** de vôlei e **6** dos dois. Sorteando 1 aluno, qual é $P(\text{futebol OU vôlei})$?
> 4. Entre fichas numeradas de **1 a 20**, sorteando 1 ficha, qual é $P(\text{múltiplo de 2 OU de 5})$?

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 5.1</b></summary>

1. Mutuamente exclusivos (sem interseção): $\dfrac{1}{6} + \dfrac{1}{6} = \dfrac{2}{6} =$ **$\dfrac{1}{3}$**.
2. Pares `{2,4,6}` (3) + maiores que 3 `{4,5,6}` (3) − repetidos `{4,6}` (2): $\dfrac{3 + 3 - 2}{6} = \dfrac{4}{6} =$ **$\dfrac{2}{3}$** *(conferindo: `{2,4,5,6}` = 4 de 6)*.
3. $\dfrac{18 + 12 - 6}{30} = \dfrac{24}{30} =$ **$\dfrac{4}{5}$ = `80%`**.
4. Múltiplos de 2: `10`; de 5: `4`; de ambos (múltiplos de 10 → `10` e `20`): `2`. Logo $\dfrac{10 + 4 - 2}{20} = \dfrac{12}{20} =$ **$\dfrac{3}{5}$ = `60%`**.

</details>

### 5.2. Regra do `E` (Eventos Sucessivos — Com × Sem Reposição)

Quando acontecem dois sorteios **em sequência** (`1º` **E** `2º`), **multiplique as chances**:
- **Com reposição (independentes):** você olha a bola e **devolve** para a urna. A 2ª retirada começa com a urna intacta!
- **Sem reposição (dependentes):** você **segura** a bola na mão! Tanto o **total (embaixo)** quanto a **cor retirada (em cima)** diminuem em `1`!

**Exemplo (urna com `4` azuis e `6` verdes — total `10`), retirando `2` bolas SEM reposição:**
1. **Ambas azuis (`A` na 1ª `E` `A` na 2ª):**
   $$P(A \text{ e } A) = \frac{4}{10} \times \frac{3}{9} = \frac{12}{90} = \mathbf{\frac{2}{15}}$$
2. **Uma azul e uma verde (em QUALQUER ordem!):**  
   > [!WARNING]
   > **Erro mais comum de prova!** Pode sair **`(Azul, Verde)` OU `(Verde, Azul)`** — são **2 caminhos diferentes**! Multiplique por **`2`** (ou some os dois casos):
   $$P = \left(\frac{4}{10} \times \frac{6}{9}\right) + \left(\frac{6}{10} \times \frac{4}{9}\right) = \frac{24}{90} + \frac{24}{90} = \frac{48}{90} = \mathbf{\frac{8}{15}}$$

> [!NOTE]
> 🎯 **Treino Relâmpago 5.2 — Sucessivos (E): com × sem reposição**
> Multiplique etapa por etapa e fique atento se a bola volta ou fica na mão:
> 1. Ao lançar **2 moedas**, qual é $P(\text{cara E cara})$?
> 2. Ao lançar **1 dado duas vezes**, qual é $P(\text{6 E 6})$?
> 3. Urna com **3 vermelhas e 2 brancas** (total `5`). Em 2 retiradas **COM reposição**, qual é $P(\text{ambas vermelhas})$?
> 4. Na **mesma urna**, em 2 retiradas **SEM reposição**, qual é $P(\text{ambas vermelhas})$?
> 5. Na **mesma urna**, em 2 retiradas **SEM reposição**, qual é $P(\text{1 vermelha e 1 branca, em qualquer ordem})$?

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 5.2</b></summary>

1. Independentes: $\dfrac{1}{2} \times \dfrac{1}{2} =$ **$\dfrac{1}{4}$**.
2. Independentes: $\dfrac{1}{6} \times \dfrac{1}{6} =$ **$\dfrac{1}{36}$**.
3. Com reposição (urna intacta na 2ª): $\dfrac{3}{5} \times \dfrac{3}{5} =$ **$\dfrac{9}{25}$**.
4. Sem reposição (cai em cima e embaixo!): $\dfrac{3}{5} \times \dfrac{2}{4} = \dfrac{6}{20} =$ **$\dfrac{3}{10}$**.
5. Duas ordens — `(V, B) OU (B, V)`: $\left(\dfrac{3}{5} \times \dfrac{2}{4}\right) + \left(\dfrac{2}{5} \times \dfrac{3}{4}\right) = \dfrac{6}{20} + \dfrac{6}{20} = \dfrac{12}{20} =$ **$\dfrac{3}{5}$** *(60%)*.

</details>

### 5.3. Probabilidade Condicional (`"SABENDO QUE..."`) — A Tesoura do Espaço Amostral

Quando uma questão diz **"sabendo que..."**, **"dado que..."** ou **"considerando apenas os que..."**, ela está passando uma **tesoura** e **jogando fora o resto da tabela**! O seu novo denominador **não** é mais o total geral — é apenas o grupo da condição informada:

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{n(A \cap B)}{n(B)}$$

| Setor / Regime | Efetivo | Comissionado | **Total da Linha** |
| :--- | :---: | :---: | :---: |
| **Protocolo** | 12 | 4 | **16** |
| **Arquivo** | 18 | 6 | **24** |
| **Total Geral** | **30** | **10** | **40** |

- Pergunta: *"Sorteando um servidor, **sabendo que ele trabalha no Arquivo**, qual a chance de ser **comissionado**?"*
- Passe a tesoura e olhe **só a linha do Arquivo** (total = **`24`**, não `40`!):
  $$P(\text{Comiss.} \mid \text{Arquivo}) = \frac{6}{24} = \frac{1}{4} = \mathbf{25\%}$$

| Turma | Aprovado | Reprovado | Total |
| :--- | :---: | :---: | :---: |
| Homens | 15 | 5 | 20 |
| Mulheres | 18 | 2 | 20 |
| **Total** | **33** | **7** | **40** |

> [!NOTE]
> 🎯 **Treino Relâmpago 5.3 — Condicional (a tesoura)**
> Use a tabela acima para os itens 1 a 3 — passe a tesoura e corte tudo o que não interessa:
> 1. Sorteando um aluno ao acaso (**sem condição**), qual é $P(\text{aprovado})$?
> 2. **Sabendo que é mulher**, qual é $P(\text{aprovada})$?
> 3. **Sabendo que foi reprovado**, qual é $P(\text{ser homem})$?
> 4. Ao lançar um dado comum, **sabendo que saiu número par**, qual é $P(\text{ser 2})$?

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 5.3</b></summary>

1. Sem condição (total geral = 40): **$\dfrac{33}{40}$**.
2. Tesoura na linha **Mulheres** (novo total = 20): $\dfrac{18}{20} =$ **$\dfrac{9}{10}$ = `90%`**.
3. Tesoura na coluna **Reprovado** (novo total = 7): **$\dfrac{5}{7}$**.
4. Tesoura nos pares `{2, 4, 6}` (novo total = 3): **$\dfrac{1}{3}$** *(não é `1/6`, porque os ímpares foram descartados!)*.

</details>

### 5.4. Combinatória + Probabilidade (Sorteio Simultâneo)

Quando o enunciado manda **"sortear simultaneamente 2 ou mais itens"**, não precisa se preocupar com ordens de saída — use **Combinação (`Cₙ,ₚ`) em cima e embaixo**!

$$P = \frac{\text{Combinações FAVORÁVEIS}}{\text{Combinações TOTAIS}}$$

Voltando à urna de **`4` azuis e `6` verdes** (`10` bolas), sorteando **2 bolas simultaneamente**, qual a chance de **ambas serem azuis**?
$$P = \frac{C_{4,2}}{C_{10,2}} = \frac{\frac{4 \cdot 3}{2}}{\frac{10 \cdot 9}{2}} = \frac{6}{45} = \mathbf{\frac{2}{15}}$$
*(Repare que bateu **exatamente** com o $\frac{4}{10} \times \frac{3}{9} = \frac{2}{15}$ do item 5.2!)*

> [!NOTE]
> 🎯 **Treino Relâmpago 5.4 — Sorteio simultâneo com combinação**
> Monte $P = \dfrac{\text{Combinações favoráveis}}{\text{Combinações totais}}$ em cada item:
> 1. Urna com **3 bolas azuis e 2 verdes** (`5` ao todo). Sorteando **2 simultaneamente**, qual é $P(\text{ambas azuis})$?
> 2. Em um grupo de **4 homens e 3 mulheres** (`7` ao todo), sorteiam-se **2 pessoas simultaneamente**. Qual é $P(\text{duas mulheres})$?
> 3. No mesmo grupo (**4 homens e 3 mulheres**), qual é $P(\text{1 homem e 1 mulher})$?
> 4. No mesmo grupo, qual é $P(\text{pelo menos 1 homem})$? *(Dica: use o item 2!)*

<details><summary><b>🔓 Ver Respostas do Treino Relâmpago 5.4</b></summary>

1. $\dfrac{C_{3,2}}{C_{5,2}} = \dfrac{3}{10} =$ **$\dfrac{3}{10}$** *(conferindo em sequência: $\frac{3}{5} \times \frac{2}{4} = \frac{3}{10}$)*.
2. $\dfrac{C_{3,2}}{C_{7,2}} = \dfrac{3}{21} =$ **$\dfrac{1}{7}$**.
3. $\dfrac{C_{4,1} \times C_{3,1}}{C_{7,2}} = \dfrac{4 \times 3}{21} = \dfrac{12}{21} =$ **$\dfrac{4}{7}$**.
4. Complementar do item 2 (oposto de *"pelo menos 1 homem"* = *"duas mulheres"*): $1 - \dfrac{1}{7} =$ **$\dfrac{6}{7}$**.

</details>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 5**
> 1. **`OU`** (união) = **soma e subtrai o meio (`P(A)+P(B)−P(A∩B)`)** se houver sobreposição.
> 2. **`E`** (sucessivos) = **multiplica**; **sem reposição** diminui **numerador e denominador** (e para cores diferentes *"em qualquer ordem"*, **some todas as ordens possíveis**!).
> 3. **`"Sabendo que..."`** (condicional) = **troca o denominador** só para quem cumpre a condição; **sorteio simultâneo** = **$\dfrac{C_{\text{favoráveis}}}{C_{\text{totais}}}$**.

### 🛑 Checkpoints do Eixo 5 (Fixação Imediata)

### Questão 13
**Banca:** Checkpoint do Eixo 5 — Adaptada Padrão Instituto ACCESS
De um baralho comum de **52 cartas** (4 naipes de 13 cartas: ouros, espadas, copas e paus; 4 reis no total, sendo 1 de copas), retira-se aleatoriamente uma única carta. Qual é a probabilidade de ela ser um **Rei OU uma carta de Copas**?

(A) 17/52.
(B) 1/4.
(C) 4/13.
(D) 16/50.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Eventos **NÃO** exclusivos (existe o *Rei de Copas*!). Subtraímos a interseção uma vez:
  $$P(\text{Rei} \cup \text{Copas}) = \frac{4}{52} + \frac{13}{52} - \frac{1}{52} = \frac{16}{52} = \mathbf{\frac{4}{13}}$$
- **(A) ERRADA:** Esqueceu de subtrair o Rei de Copas (`4 + 13 = 17`), contando-o duas vezes.
- **(B) e (D) ERRADAS:** `1/4` seria apenas Copas (`13/52`); `16/50` usa denominador errado.
</details>

### Questão 14
**Banca:** Checkpoint do Eixo 5 — Adaptada Padrão Instituto ACCESS
Em uma caixa de arquivo há **6 pastas verdes** e **4 pastas amarelas**. Uma servidora retira **duas pastas seguidas, sem reposição**. Qual é a probabilidade de que **ambas sejam verdes**?

(A) 1/3.
(B) 9/25.
(C) 3/5.
(D) 2/5.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Como é **sem reposição**, a 1ª retirada consome 1 pasta verde e reduz o total de `10` para `9`:
  $$P(V \text{ e } V) = \frac{6}{10} \times \frac{5}{9} = \frac{30}{90} = \mathbf{\frac{1}{3}}$$
  *(Conferindo por Combinação: $\frac{C_{6,2}}{C_{10,2}} = \frac{15}{45} = \frac{1}{3}$!)*
- **(B) ERRADA:** Calculou **com** reposição ($\frac{6}{10} \times \frac{6}{10} = \frac{36}{100} = \frac{9}{25}$).
- **(C) e (D) ERRADAS:** `3/5` é apenas a 1ª retirada; `2/5` confunde com amarelas.
</details>

### Questão 15
**Banca:** Checkpoint do Eixo 5 — Adaptada Padrão Instituto ACCESS
Em um levantamento com **40 servidores** de uma Secretaria, verificou-se que **24 utilizam Excel** e **10 utilizam Excel e PowerPoint simultaneamente**. Escolhendo-se ao acaso um servidor **e sabendo que ele utiliza Excel**, qual é a probabilidade de ele **também utilizar PowerPoint**?

(A) 1/4.
(B) 5/12.
(C) 3/5.
(D) 10/40.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Probabilidade **condicional** (`"sabendo que..."`): o novo universo é apenas o grupo dos **`24` que usam Excel**! Dentro desses 24, **`10`** também usam PowerPoint:
  $$P(\text{PP} \mid \text{Excel}) = \frac{10}{24} = \mathbf{\frac{5}{12}}$$
- **(A) e (D) ERRADAS:** Usaram o denominador total (`40`), ignorando a condição *"sabendo que utiliza Excel"* (`10/40 = 1/4`).
- **(C) ERRADA:** Calculou apenas a chance de usar Excel (`24/40 = 3/5`).
</details>

---

## Bateria Final: 10 Questões no Padrão Instituto ACCESS (5 Oficiais + 5 Adaptadas)

> Resolva primeiro **sem abrir o gabarito**, simulando tempo real de prova (~2,5 minutos por questão). As questões **16 a 20** são **100% autênticas do Instituto ACCESS** (gabaritos definitivos conferidos, zero anuladas) e as questões **21 a 25** foram criadas/adaptadas exatamente no padrão municipal da banca (personificadas, 4 opções equilibradas e formatos variados).

### Questão 16
**Banca:** Instituto ACCESS — Pref. Municipal de Contagem/MG (2026) · Assistente Administrativo 40h · Prova 1 · Q14
Em um torneio de perguntas e respostas, cada participante deve escolher uma categoria (entre 4 disponíveis) e um nível de dificuldade (entre 3 opções). Cada combinação gera uma pergunta única. Quantas perguntas diferentes o sistema pode gerar?

(A) 7 perguntas diferentes.
(B) 12 perguntas diferentes.
(C) 9 perguntas diferentes.
(D) 10 perguntas diferentes.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Há duas etapas em sequência — escolher uma categoria **E** um nível de dificuldade. Pelo **Princípio Fundamental da Contagem (PFC)**, multiplicamos: $4 \times 3 =$ **12 perguntas diferentes**.
- **(A) ERRADA:** Somou $4 + 3 = 7$ em vez de multiplicar.
- **(C) e (D) ERRADAS:** Contagens incompatíveis com o produto $4 \times 3$.
</details>

### Questão 17
**Banca:** Instituto ACCESS — Pref. Municipal de Estrela Dalva/MG (2025) · Auxiliar Administrativo · Q18
Para definir os grupos de uma dinâmica realizada com sua equipe de trabalho, Lia colocou 4 bolas vermelhas, 3 bolas azuis e 3 bolas verdes em uma urna, formando os grupos de acordo com a cor da bola sorteada por cada membro da equipe. Se Célia é a primeira a sortear uma bola, qual é a probabilidade de ela fazer parte do grupo azul?

(A) A probabilidade é de 40%.
(B) A probabilidade é de 15%.
(C) A probabilidade é de 50%.
(D) A probabilidade é de 30%.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Total de bolas na urna: $4 + 3 + 3 = 10$ bolas. Bolas azuis (casos favoráveis): $3$.
  $$P(\text{azul}) = \frac{3}{10} = 0{,}30 = \mathbf{30\%}$$
- **(A) ERRADA:** Corresponde às bolas vermelhas ($\frac{4}{10} = 40\%$).
- **(B) e (C) ERRADAS:** Não correspondem à razão favoráveis/total da urna.
</details>

### Questão 18
**Banca:** Instituto ACCESS — Pref. Municipal de Apiaí/SP (2025) · Escriturário Tipo 1 · Q17
Durante uma promoção em uma livraria, foram colocados 20 marcadores de página dentro de envelopes opacos: 8 são azuis, 7 são vermelhos e 5 são dourados. O cliente que tirar um marcador dourado ganha um brinde. Qual é a probabilidade de um cliente **não** ganhar o brinde ao escolher um envelope aleatoriamente?

(A) A probabilidade é de 1/4.
(B) A probabilidade é de 75%.
(C) A probabilidade é de 20%.
(D) A probabilidade é de 2/5.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** **Evento Complementar!** Ganhar o brinde (dourado): $\frac{5}{20} = \frac{1}{4} = 25\%$. Logo, **NÃO** ganhar o brinde (azul ou vermelho = $8 + 7 = 15$):
  $$P(\text{não ganhar}) = 100\% - 25\% = \mathbf{75\%}\quad \left(\frac{15}{20} = \frac{3}{4} = 75\%\right)$$
- **(A) ERRADA:** Calcula a chance de **ganhar** o brinde ($\frac{5}{20} = \frac{1}{4}$), ignorando a palavra **"não"**.
- **(C) ERRADA:** Usa erroneamente `1/5` ou `20%`.
- **(D) ERRADA:** Corresponde apenas aos marcadores azuis ($\frac{8}{20} = \frac{2}{5}$).
</details>

### Questão 19
**Banca:** Instituto ACCESS — Pref. Municipal de Promissão/SP (2026) · Escriturário A · Q18
Sete processos administrativos, numerados de 1 a 7, estão sobre a mesa de um gestor público para análise imediata. Desejando organizar o fluxo de trabalho, o gestor decide sortear simultaneamente dois desses processos para iniciar a leitura. Qual é a probabilidade de que o produto dos números dos dois processos sorteados seja um número **par**?

(A) A probabilidade é de 1/2.
(B) A probabilidade é de 5/42.
(C) A probabilidade é de 13/21.
(D) A probabilidade é de 5/7.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Questão linda unindo **Combinação + Evento Complementar**!
  - Entre os números `{1, 2, 3, 4, 5, 6, 7}`, há **`4` ímpares** (`1, 3, 5, 7`) e **`3` pares** (`2, 4, 6`).
  - O produto de dois números só é **ímpar** quando **ambos são ímpares**!
  - Total de pares possíveis: $C_{7,2} = \frac{7 \cdot 6}{2} = 21$.
  - Pares só de ímpares (produto ímpar): $C_{4,2} = \frac{4 \cdot 3}{2} = 6$.
  - Logo, $P(\text{produto ímpar}) = \frac{6}{21} = \frac{2}{7}$.
  - Pelo complementar: $P(\text{produto par}) = 1 - \frac{2}{7} =$ **$\frac{5}{7}$**!
- **(A), (B) e (C) ERRADAS:** Erros ao contar combinações ordenadas em vez de simultâneas ou ao esquecer o caso *(par × ímpar = par)*.
</details>

### Questão 20
**Banca:** Instituto ACCESS — Pref. Municipal de Rodeiro/MG (2025) · Assistente Administrativo · Prova 1 · Q16
Um laboratório possui um lote com 12 frascos, dos quais 5 estão lacrados com selo azul, 4 com selo verde e 3 com selo amarelo. Serão escolhidos aleatoriamente, sem reposição, quatro frascos para análise.

Analise as assertivas e classifique como verdadeira (**V**) ou falsa (**F**):
(   ) A probabilidade de todos os quatro frascos escolhidos serem azuis é 5/495.
(   ) A probabilidade de escolher exatamente dois frascos verdes é 18/495.
(   ) A chance de sair pelo menos um frasco amarelo é maior que 50%.
(   ) A probabilidade de sair quatro frascos de cores diferentes é igual a zero.

A sequência **CORRETA**, de cima para baixo, é:

(A) F, V, F, V.
(B) V, F, F, V.
(C) V, F, V, F.
(D) V, F, V, V.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- Espaço amostral total (escolher 4 de 12, ordem não importa): $C_{12,4} = \frac{12 \cdot 11 \cdot 10 \cdot 9}{4 \cdot 3 \cdot 2 \cdot 1} = \mathbf{495}$.
- **1º item (V):** Escolher os 4 azuis entre os 5: $C_{5,4} = 5 \Rightarrow \mathbf{\frac{5}{495}}$.
- **2º item (F):** Escolher **exatamente** 2 verdes (entre 4) **E** 2 não-verdes (entre $5 + 3 = 8$):
  $$\frac{C_{4,2} \cdot C_{8,2}}{495} = \frac{6 \cdot 28}{495} = \frac{168}{495} \ne \frac{18}{495}$$
- **3º item (V):** Pelo complementar, **"nenhum amarelo"** escolhe 4 entre os $5 + 4 = 9$ restantes: $C_{9,4} = \frac{9 \cdot 8 \cdot 7 \cdot 6}{24} = 126$. Logo:
  $$P(\ge 1\text{ amarelo}) = 1 - \frac{126}{495} = \frac{369}{495} \approx 74{,}5\% > 50\%$$
- **4º item (V):** Só existem **3 cores** (azul, verde e amarelo) — é **impossível** sortear 4 frascos todos de cores diferentes (**evento impossível → probabilidade `0`**)!
- Portanto: **V, F, V, V** (**D**).
</details>

### Questão 21
**Banca:** Adaptada para o Padrão Instituto ACCESS | Cargo: Oficial Administrativo (Personificada — Permutação)
Durante uma dinâmica de memorização sobre o município de **Birigui**, a instrutora Renata propôs que os novos servidores formassem anagramas com as **7 letras** da palavra **`BIRIGUI`** (sem acento). Analise as afirmativas a seguir:

I. O total de anagramas distintos possíveis (com ou sem sentido) formados com todas as letras de **`BIRIGUI`** é igual a **840**.
II. A quantidade de anagramas em que as três letras **`I`** aparecem **sempre juntas** (formando o bloco único `III`) é igual a **120**.
III. A quantidade de anagramas em que **todas as vogais** (`I, I, I, U`) permanecem juntas em qualquer ordem interna é igual a **96**.

Está **CORRETO** o que se afirma em:

(A) todas as afirmativas (I, II e III).
(B) apenas as afirmativas I e II.
(C) apenas as afirmativas II e III.
(D) apenas as afirmativas I e III.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:**
  - **I (V):** `BIRIGUI` tem `7` letras com `I` repetido `3` vezes → $P_7^3 = \frac{7!}{3!} = \frac{5.040}{6} =$ **840**.
  - **II (V):** Pelo Truque do Elástico, `[III]` vira `1` bloco + `B, R, G, U` (`4` letras) = `5` blocos distintos → $5! = 120$. Como as letras dentro de `[III]` são todas idênticas, não há multiplicação extra ($\frac{3!}{3!} = 1$) → **120**.
  - **III (V):** Bloco `[IIIU]` + `B, R, G` = `4` blocos → $4! = 24$. Ordem interna de `(I, I, I, U)`: $\frac{4!}{3!} = 4$. Multiplicando: $24 \times 4 =$ **96**.
- **(B), (C) e (D) ERRADAS:** Excluem incorretamente uma das afirmações verdadeiras.
</details>

### Questão 22
**Banca:** Adaptada para o Padrão Instituto ACCESS | Cargo: Oficial Administrativo (Personificada — Arranjo × Combinação)
Na Secretaria de Administração, há **10 servidores efetivos** aptos a participar de um projeto. O secretário Lucas pretende comparar dois cenários: no **Cenário X**, ele escolherá 3 servidores para ocupar os cargos distintos de **Coordenador, Relator e Secretário**; no **Cenário Y**, ele escolherá 3 servidores para formar uma **comissão de apoio sem cargos diferenciados**.

A quantidade de formas distintas de compor o **Cenário X** e o **Cenário Y** é, respectivamente:

(A) 120 e 720.
(B) 30 e 10.
(C) 720 e 120.
(D) 1.000 e 120.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:**
  - **Cenário X (cargos distintos → ordem IMPORTA → Arranjo):** $A_{10,3} = 10 \times 9 \times 8 =$ **720**.
  - **Cenário Y (sem cargos → ordem NÃO importa → Combinação):** $C_{10,3} = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = \frac{720}{6} =$ **120**.
- **(A) ERRADA:** Inverteu exatamente os conceitos de Arranjo e Combinação.
- **(B) ERRADA:** Multiplicou/dividiu linearmente (`10 × 3` e `10`).
- **(D) ERRADA:** Permitiu repetição da mesma pessoa nos 3 cargos (`10³ = 1.000`).
</details>

### Questão 23
**Banca:** Adaptada para o Padrão Instituto ACCESS | Cargo: Oficial Administrativo (Personificada — Combinação com Restrição)
Uma equipe de licitação conta com **5 mulheres** e **4 homens** (9 servidores ao todo). A chefe Helena precisa formar uma **comissão de 3 servidores** (sem cargos definidos) que conte com **pelo menos uma mulher**. De quantas maneiras distintas Helena pode montar essa comissão?

(A) 80 maneiras distintas.
(B) 84 maneiras distintas.
(C) 74 maneiras distintas.
(D) 20 maneiras distintas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Use o atalho **`Total − Nenhum`**!
  - Total de comissões de 3 pessoas entre as 9 (sem restrição): $C_{9,3} = \frac{9 \cdot 8 \cdot 7}{6} = 84$.
  - Comissões **SEM nenhuma mulher** (formadas só por homens, escolhendo 3 dos 4): $C_{4,3} = C_{4,1} = 4$.
  - Comissões com **pelo menos 1 mulher**: $84 - 4 =$ **80 maneiras distintas**!
  *(Conferência direta: 1M e 2H = $5 \times 6 = 30$; 2M e 1H = $10 \times 4 = 40$; 3M e 0H = $10 \times 1 = 10$ → $30 + 40 + 10 = 80$!)*
- **(B) ERRADA:** Esqueceu de descontar as 4 comissões formadas apenas por homens.
- **(C) ERRADA:** Descontou as 10 comissões só de mulheres em vez das 4 só de homens.
- **(D) ERRADA:** Resultado parcial incompatível com a restrição.
</details>

### Questão 24
**Banca:** Adaptada para o Padrão Instituto ACCESS | Cargo: Oficial Administrativo (Personificada — União e Condicional)
Em uma capacitação com **50 servidores** da Prefeitura, o instrutor Diego anotou que **30 servidores concluíram o módulo de Word**, **20 concluíram o módulo de Excel** e **10 concluíram ambos os módulos**. Sorteando-se aleatoriamente um participante:
- **p₁:** probabilidade de ter concluído o módulo de **Word OU o módulo de Excel**;
- **p₂:** probabilidade de ter concluído **Excel, sabendo que concluiu Word**.

Os valores de **p₁** e **p₂** são, respectivamente:

(A) 100% e 20%.
(B) 80% e 20%.
(C) 80% e 1/3.
(D) 60% e 1/2.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:**
  - **p₁ (União `OU`):** $P(W \cup E) = \frac{30}{50} + \frac{20}{50} - \frac{10}{50} = \frac{40}{50} =$ **80%**.
  - **p₂ (Condicional `"sabendo que..."`):** o espaço amostral encolhe para os **`30` que concluíram Word**! Dentre eles, **`10`** também concluíram Excel → $\frac{10}{30} =$ **$\frac{1}{3}$** ($\approx 33{,}3\%$).
- **(A) ERRADA:** Esqueceu de subtrair a interseção em p₁ (`50/50 = 100%`) e usou denominador `50` em p₂ (`10/50 = 20%`).
- **(B) ERRADA:** Acertou p₁, mas esqueceu de recortar o espaço amostral para `30` em p₂.
- **(D) ERRADA:** Errou tanto a união quanto a condicional.
</details>

### Questão 25
**Banca:** Adaptada para o Padrão Instituto ACCESS | Cargo: Oficial Administrativo (Associação de Colunas)
Relacione cada situação prática da **Coluna I** com a ferramenta de contagem mais adequada da **Coluna II**:

**Coluna I (Situações da Rotina)**
1. Escolher 1 camisa (entre 4) **e** 1 gravata (entre 3) para montar o uniforme do evento.
2. Organizar todas as letras da palavra **`ASSUNTO`** em fila para criar um código de arquivo.
3. Escolher 3 servidores entre 12 para ocupar os cargos distintos de Presidente, Secretário e Tesoureiro.
4. Sortear simultaneamente 2 processos iguais entre 15 para compor uma amostra de auditoria.

**Coluna II (Ferramentas da Análise Combinatória)**
(   ) **Combinação Simples** (`C₁₅,₂`) — escolhe parte e a ordem não altera o grupo.
(   ) **Permutação com Repetição** (`7! ÷ 2!`) — todos entram e há elemento repetido.
(   ) **Princípio Multiplicativo / PFC** (`4 × 3`) — etapas independentes em sequência.
(   ) **Arranjo Simples** (`A₁₂,₃`) — escolhe parte e a ordem dos cargos altera o resultado.

Assinale a alternativa que apresenta a sequência **CORRETA** da Coluna II, de cima para baixo:

(A) 4, 2, 1, 3.
(B) 3, 2, 1, 4.
(C) 4, 1, 2, 3.
(D) 3, 1, 4, 2.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **1º parêntese → 4 (Combinação):** sortear simultaneamente 2 processos entre 15 — a ordem de escolha não muda a amostra ($C_{15,2}$).
- **2º parêntese → 2 (Permutação com Repetição):** `ASSUNTO` usa todas as `7` letras com `S` repetido `2` vezes ($7! \div 2!$).
- **3º parêntese → 1 (Princípio Multiplicativo / PFC):** duas etapas em sequência (`camisa` **E** `gravata` → $4 \times 3 = 12$).
- **4º parêntese → 3 (Arranjo Simples):** 3 servidores para 3 **cargos distintos** — trocar de lugar altera a chapa ($A_{12,3}$).
- Sequência final: **4, 2, 1, 3** (**A**).
</details>

---

## Checklist de Fixação Ativa para o Caderno

- [ ] Sei decidir na hora entre **somar (`OU` — mutuamente exclusivos)** e **multiplicar (`E` — etapas em sequência)** usando o início da árvore.
- [ ] Resolvo senhas/placas/números pelo **Método dos Tracinhos** começando sempre pela **Casa Chata** (e separo o **`0`** quando há regra de par/ímpar).
- [ ] Simplifico frações fatoriais descendo o maior até cortar com o menor e lembro por que **`0! = 1`**.
- [ ] Aplico **Permutação Simples (`n!`)**, **com Repetição (`n! ÷ a!b!`)**, **Truque do Elástico** (juntos) e **Circular (`(n-1)!`)**.
- [ ] Nunca mais confundo **Arranjo** (ordem importa → só tracinhos) com **Combinação** (ordem não importa → divide por `p!`), além do atalho da simetria (`Cₙ,ₚ = Cₙ,ₙ₋ₚ`).
- [ ] Calculo **Probabilidade** nas 3 roupas (`fração = decimal = %`), checando sempre `0 ≤ P ≤ 1`, e uso **`1 − P(nenhum)`** para *"pelo menos um"*.
- [ ] Resolvo **União (`OU`)** subtraindo a interseção, **Sucessivos (`E`)** com e sem reposição, **Condicional (`"sabendo que..."`)** recortando o denominador e **Sorteio Simultâneo** com $\frac{C_{\text{fav}}}{C_{\text{tot}}}$.
