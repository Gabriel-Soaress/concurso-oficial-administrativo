# Semana 08: Matemática e Raciocínio Lógico-Matemático (RLM) — Geometria Plana e Espacial

> **Cargo-Alvo:** Oficial Administrativo — Concurso Municipal (Prefeitura de Birigui/SP)  
> **Banca Referência:** Instituto ACCESS  
> **Pré-Requisitos na Trilha (RLM):** Conecta diretamente a **Semana 01** (potências $x^2$, $x^3$ e raízes quadradas $\sqrt{\phantom{x}}$), a **Semana 03** (regra de três e porcentagem — muito cobrada em aumentos e reduções de reservatórios) e a **Semana 04** (equações de 1º grau para isolar um lado ou cateto desconhecido). *(Nota: se o seu prompt automático citou "Regência/Artigos", ignore — aquela linha veio do molde de Língua Portuguesa; aqui a base real é aritmética, porcentagem e equações!)*  
> **Material de Treino:** 5 Eixos visuais passo a passo + **11 diagramas SVG responsivos** + **15 Checkpoints diretos** + Bateria Final de 10 Questões no Padrão Instituto ACCESS (6 oficiais conferidas + 4 adaptadas) = **25 Questões comentadas**.

---

## Sumário da Aula
1. [Prólogo: Geometria não é Decoreba — É Enxergar Medidas no Mundo Real](#prólogo-geometria-não-é-decoreba--é-enxergar-medidas-no-mundo-real)
2. [EIXO 1: Unidades de Medida (1D, 2D, 3D + Litros) e Perímetro (Contorno × Interior)](#eixo-1-unidades-de-medida-1d-2d-3d--litros-e-perímetro-contorno--interior)
3. [EIXO 2: Áreas de Polígonos — De Onde Vem Cada Fórmula Sem Decoreba](#eixo-2-áreas-de-polígonos--de-onde-vem-cada-fórmula-sem-decoreba)
4. [EIXO 3: Círculo e Circunferência — O Significado Real do π, Comprimento e Área](#eixo-3-círculo-e-circunferência--o-significado-real-do--comprimento-e-área)
5. [EIXO 4: Teorema de Pitágoras — Os Quadrados nos Lados, Ternos Mágicos e Diagonais](#eixo-4-teorema-de-pitágoras--os-quadrados-nos-lados-ternos-mágicos-e-diagonais)
6. [EIXO 5: Geometria Espacial — Volumes, Área Total e Capacidade (Cubo, Paralelepípedo e Cilindro)](#eixo-5-geometria-espacial--volumes-área-total-e-capacidade-cubo-paralelepípedo-e-cilindro)
7. [Bateria Final: 10 Questões no Padrão Instituto ACCESS (6 Oficiais + 4 Adaptadas)](#bateria-final-10-questões-no-padrão-instituto-access-6-oficiais--4-adaptadas)
8. [Checklist de Fixação Ativa para o Caderno](#checklist-de-fixação-ativa-para-o-caderno)

---

## Prólogo: Geometria não é Decoreba — É Enxergar Medidas no Mundo Real

Muita gente trava em Geometria porque tenta decorar uma lista enorme de letras soltas (`b`, `h`, `D`, `d`, `r`, `π`, `a³`) sem nunca entender **o que a conta está fazendo na realidade**.

A verdade é muito mais simples: quando a Prefeitura compra **arame para cercar um terreno**, **grama para cobrir uma praça**, **pisos para revestir uma sala** ou **uma caixa d'água para abastecer uma escola**, ela precisa responder a apenas **três perguntas físicas**:

1. **Qual é o tamanho da linha/borda?** (Comprimento ou Perímetro — **1 dimensão**: `m`, `cm`).
2. **Quanto espaço plano preciso cobrir/pintar?** (Área — **2 dimensões**: `m²`, `cm²`).
3. **Quanto espaço interno existe para guardar água/ar/caixas?** (Volume e Capacidade — **3 dimensões**: `m³`, `dm³`, `L`).

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>MAPA DA SEMANA 08: OS 5 EIXOS DA GEOMETRIA</span>
    </div>
    <span class="edu-comp-badge">Do Zero à Prova</span>
  </div>
  <div class="edu-cards-grid grid-3">
    <div class="edu-card card-indigo">
      <div class="edu-card-top">
        <span class="card-icon">📏</span>
        <span class="card-badge">Eixo 1</span>
      </div>
      <h4 class="card-title">Unidades &amp; Perímetro</h4>
      <p class="card-text">Por que a vírgula pula 1, 2 ou 3 casas (<code>1D</code>, <code>2D</code>, <code>3D</code>), a ponte para <strong>litros</strong> (<code>1 dm³ = 1 L</code>) e como cercar figuras.</p>
    </div>
    <div class="edu-card card-emerald">
      <div class="edu-card-top">
        <span class="card-icon">📐</span>
        <span class="card-badge">Eixo 2</span>
      </div>
      <h4 class="card-title">Áreas de Polígonos</h4>
      <p class="card-text">Retângulo, quadrado, paralelogramo, triângulo, losango e trapézio — todos nascendo do mesmo desenho.</p>
    </div>
    <div class="edu-card card-sky">
      <div class="edu-card-top">
        <span class="card-icon">⭕</span>
        <span class="card-badge">Eixo 3</span>
      </div>
      <h4 class="card-title">Círculo &amp; Pi (π)</h4>
      <p class="card-text">O que <code>π ≈ 3,14</code> significa na fita métrica, raio vs. diâmetro, comprimento, área, semicírculo e coroa circular.</p>
    </div>
    <div class="edu-card card-amber">
      <div class="edu-card-top">
        <span class="card-icon">🔺</span>
        <span class="card-badge">Eixo 4</span>
      </div>
      <h4 class="card-title">Pitágoras &amp; Diagonais</h4>
      <p class="card-text">Os quadrados nos lados do triângulo retângulo, ternos rápidos (<code>3-4-5</code>, <code>5-12-13</code>) e distância entre pontos.</p>
    </div>
    <div class="edu-card card-purple">
      <div class="edu-card-top">
        <span class="card-icon">📦</span>
        <span class="card-badge">Eixo 5</span>
      </div>
      <h4 class="card-title">Volumes &amp; Capacidade</h4>
      <p class="card-text">A regra única <code>V = A<sub>b</sub> × h</code> aplicada a cubo, paralelepípedo e cilindro, com área total e litros.</p>
    </div>
  </div>
</div>

---

## EIXO 1: Unidades de Medida (1D, 2D, 3D + Litros) e Perímetro (Contorno × Interior)

Antes de multiplicar qualquer base por altura, precisamos falar a **mesma língua de unidades**. Somar metros com centímetros é como somar notas de R\$ 100 com moedas de R\$ 1 dizendo que deu "2": o número final fica completamente errado!

### 1. Dicionário Zero: O que significa 1D, 2D e 3D?

As siglas `1D`, `2D` e `3D` dizem **quantas direções independentes** você está medindo ao mesmo tempo:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DICIONÁRIO ZERO — COMPRIMENTO, ÁREA E VOLUME</span>
    </div>
    <span class="edu-comp-badge">Leia Antes da Fórmula</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">1D — Comprimento (m)</mark>: É só uma <strong>linha</strong> esticada (fita métrica, fio, muro, distância).</div>
      <div class="edu-ex-note">Em 1 metro (<code>1 m</code>) cabem <strong>10 decímetros</strong> (<code>10 dm</code>) ou <strong>100 centímetros</strong> (<code>100 cm</code>). Cada degrau da escada multiplica ou divide por <strong>10</strong> (a vírgula anda <strong>1 casa</strong> por degrau).</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-emerald">2D — Área (m²)</mark>: É uma <strong>superfície plana</strong> (um piso coberto de ladrilhos quadrados).</div>
      <div class="edu-ex-note">Por que o degrau vira <strong>100</strong>? Imagine um quadrado de <code>1 m × 1 m</code>. Trocando metro por decímetro, cada lado vira <code>10 dm</code>. Quantos quadradinhos de <code>1 dm × 1 dm</code> cabem lá dentro? <code>10 × 10 = 100 dm²</code>! Por isso a vírgula anda <strong>2 casas</strong> por degrau.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-purple">3D — Volume (m³)</mark>: É um <strong>espaço fechado</strong> (uma caixa cheia de cubinhos / água).</div>
      <div class="edu-ex-note">Por que o degrau vira <strong>1.000</strong>? Imagine um cubo de <code>1 m × 1 m × 1 m</code>. Trocando cada lado por <code>10 dm</code>, temos <code>10 × 10 × 10 = 1.000 dm³</code>! Por isso a vírgula anda <strong>3 casas</strong> por degrau.</div>
    </div>
  </div>
</div>

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 1A: POR QUE 1 m² = 100 dm² E 1 m³ = 1.000 dm³ (NO DESENHO!)</span>
    </div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 220" class="w-full h-auto" role="img" aria-label="Comparação visual entre 1D linha dividida em 10 partes, 2D grade 10 por 10 com 100 quadradinhos e 3D cubo fatiado em 10 por 10 por 10 com 1000 cubinhos">
    <rect x="0" y="0" width="760" height="220" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Por Que o Degrau Muda de 10 para 100 e para 1.000?</text>

    <!-- Painel 1: 1D -->
    <rect x="20" y="42" width="228" height="162" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="134" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">1D — LINHA (COMPRIMENTO)</text>
    <rect x="38" y="102" width="190" height="18" rx="3" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8" />
    <line x1="57" y1="102" x2="57" y2="120" stroke="#4f46e5" stroke-width="1" />
    <line x1="76" y1="102" x2="76" y2="120" stroke="#4f46e5" stroke-width="1" />
    <line x1="95" y1="102" x2="95" y2="120" stroke="#4f46e5" stroke-width="1" />
    <line x1="114" y1="102" x2="114" y2="120" stroke="#4f46e5" stroke-width="1" />
    <line x1="133" y1="102" x2="133" y2="120" stroke="#4f46e5" stroke-width="1" />
    <line x1="152" y1="102" x2="152" y2="120" stroke="#4f46e5" stroke-width="1" />
    <line x1="171" y1="102" x2="171" y2="120" stroke="#4f46e5" stroke-width="1" />
    <line x1="190" y1="102" x2="190" y2="120" stroke="#4f46e5" stroke-width="1" />
    <line x1="209" y1="102" x2="209" y2="120" stroke="#4f46e5" stroke-width="1" />
    <text x="133" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#312e81">1 m = 10 pedaços de 1 dm</text>
    <text x="47" y="134" text-anchor="middle" font-size="8.5" fill="#4338ca">1</text>
    <text x="133" y="134" text-anchor="middle" font-size="8.5" fill="#4338ca">...</text>
    <text x="218" y="134" text-anchor="middle" font-size="8.5" fill="#4338ca">10</text>
    <rect x="48" y="150" width="172" height="40" rx="7" fill="#eef2ff" stroke="#6366f1" />
    <text x="134" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">1 m = 10 dm</text>
    <text x="134" y="183" text-anchor="middle" font-size="9.5" fill="#4338ca">degrau: ×10 (1 casa)</text>

    <!-- Painel 2: 2D Grade 10x10 -->
    <rect x="264" y="42" width="232" height="162" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="380" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">2D — GRADE 10 × 10 (ÁREA)</text>
    <rect x="342" y="72" width="70" height="70" fill="#d1fae5" stroke="#059669" stroke-width="1.8" />
    <line x1="349" y1="72" x2="349" y2="142" stroke="#10b981" stroke-width="0.6" />
    <line x1="356" y1="72" x2="356" y2="142" stroke="#10b981" stroke-width="0.6" />
    <line x1="363" y1="72" x2="363" y2="142" stroke="#10b981" stroke-width="0.6" />
    <line x1="370" y1="72" x2="370" y2="142" stroke="#10b981" stroke-width="0.6" />
    <line x1="377" y1="72" x2="377" y2="142" stroke="#10b981" stroke-width="0.6" />
    <line x1="384" y1="72" x2="384" y2="142" stroke="#10b981" stroke-width="0.6" />
    <line x1="391" y1="72" x2="391" y2="142" stroke="#10b981" stroke-width="0.6" />
    <line x1="398" y1="72" x2="398" y2="142" stroke="#10b981" stroke-width="0.6" />
    <line x1="405" y1="72" x2="405" y2="142" stroke="#10b981" stroke-width="0.6" />
    <line x1="342" y1="79" x2="412" y2="79" stroke="#10b981" stroke-width="0.6" />
    <line x1="342" y1="86" x2="412" y2="86" stroke="#10b981" stroke-width="0.6" />
    <line x1="342" y1="93" x2="412" y2="93" stroke="#10b981" stroke-width="0.6" />
    <line x1="342" y1="100" x2="412" y2="100" stroke="#10b981" stroke-width="0.6" />
    <line x1="342" y1="107" x2="412" y2="107" stroke="#10b981" stroke-width="0.6" />
    <line x1="342" y1="114" x2="412" y2="114" stroke="#10b981" stroke-width="0.6" />
    <line x1="342" y1="121" x2="412" y2="121" stroke="#10b981" stroke-width="0.6" />
    <line x1="342" y1="128" x2="412" y2="128" stroke="#10b981" stroke-width="0.6" />
    <line x1="342" y1="135" x2="412" y2="135" stroke="#10b981" stroke-width="0.6" />
    <rect x="342" y="72" width="7" height="7" fill="#047857" />
    <text x="319" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">10 dm</text>
    <text x="377" y="153" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">10 dm</text>
    <text x="453" y="102" text-anchor="middle" font-size="9" font-weight="700" fill="#047857">100</text>
    <text x="453" y="114" text-anchor="middle" font-size="8.2" fill="#047857">quadrados</text>
    <rect x="284" y="160" width="192" height="34" rx="7" fill="#ecfdf5" stroke="#10b981" />
    <text x="380" y="175" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">1 m² = 10 × 10 = 100 dm²</text>
    <text x="380" y="188" text-anchor="middle" font-size="9.2" fill="#047857">degrau: ×100 (2 casas)</text>

    <!-- Painel 3: 3D Cubo Fatiado -->
    <rect x="512" y="42" width="228" height="162" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="626" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#6b21a8">3D — CUBO FATIADO (VOLUME)</text>
    <!-- Topo -->
    <polygon points="576,92 630,92 652,74 598,74" fill="#e9d5ff" stroke="#7e22ce" stroke-width="1.5" />
    <line x1="587" y1="92" x2="609" y2="74" stroke="#a855f7" stroke-width="0.8" />
    <line x1="598" y1="92" x2="620" y2="74" stroke="#a855f7" stroke-width="0.8" />
    <line x1="609" y1="92" x2="631" y2="74" stroke="#a855f7" stroke-width="0.8" />
    <line x1="620" y1="92" x2="642" y2="74" stroke="#a855f7" stroke-width="0.8" />
    <line x1="587" y1="83" x2="641" y2="83" stroke="#a855f7" stroke-width="0.8" />
    <!-- Frente -->
    <rect x="576" y="92" width="54" height="50" fill="#c084fc" stroke="#7e22ce" stroke-width="1.5" />
    <line x1="587" y1="92" x2="587" y2="142" stroke="#7e22ce" stroke-width="0.7" />
    <line x1="598" y1="92" x2="598" y2="142" stroke="#7e22ce" stroke-width="0.7" />
    <line x1="609" y1="92" x2="609" y2="142" stroke="#7e22ce" stroke-width="0.7" />
    <line x1="620" y1="92" x2="620" y2="142" stroke="#7e22ce" stroke-width="0.7" />
    <line x1="576" y1="102" x2="630" y2="102" stroke="#7e22ce" stroke-width="0.7" />
    <line x1="576" y1="112" x2="630" y2="112" stroke="#7e22ce" stroke-width="0.7" />
    <line x1="576" y1="122" x2="630" y2="122" stroke="#7e22ce" stroke-width="0.7" />
    <line x1="576" y1="132" x2="630" y2="132" stroke="#7e22ce" stroke-width="0.7" />
    <!-- Lateral -->
    <polygon points="630,92 652,74 652,124 630,142" fill="#9333ea" stroke="#6b21a8" stroke-width="1.5" />
    <line x1="630" y1="102" x2="652" y2="84" stroke="#e9d5ff" stroke-width="0.8" />
    <line x1="630" y1="112" x2="652" y2="94" stroke="#e9d5ff" stroke-width="0.8" />
    <line x1="630" y1="122" x2="652" y2="104" stroke="#e9d5ff" stroke-width="0.8" />
    <line x1="630" y1="132" x2="652" y2="114" stroke="#e9d5ff" stroke-width="0.8" />
    <text x="554" y="121" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6b21a8">10 dm</text>
    <text x="603" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6b21a8">10 dm</text>
    <text x="676" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#6b21a8">10 dm</text>
    <text x="694" y="96" text-anchor="middle" font-size="8.5" font-weight="700" fill="#7e22ce">10 camadas</text>
    <text x="694" y="108" text-anchor="middle" font-size="8.5" fill="#7e22ce">de 100</text>
    <rect x="524" y="160" width="204" height="34" rx="7" fill="#f3e8ff" stroke="#9333ea" />
    <text x="626" y="175" text-anchor="middle" font-size="10.2" font-weight="700" fill="#6b21a8">1 m³ = 10×10×10 = 1.000 dm³</text>
    <text x="626" y="188" text-anchor="middle" font-size="9.2" fill="#7e22ce">degrau: ×1.000 (3 casas)</text>
  </svg>
</div>

A escada oficial do Sistema Métrico tem sempre a mesma ordem, da maior para a menor unidade:

$$\text{km} \;\longrightarrow\; \text{hm} \;\longrightarrow\; \text{dam} \;\longrightarrow\; \mathbf{m} \;\longrightarrow\; \text{dm} \;\longrightarrow\; \text{cm} \;\longrightarrow\; \text{mm}$$

> **Tradução rápida dos prefixos:** **k** (quilo) = $1.000\text{ m}$; **h** (hecto) = $100\text{ m}$; **da** (deca) = $10\text{ m}$; **m** (metro) = base; **d** (deci) = décimo ($0,1\text{ m}$); **c** (centi) = centésimo ($0,01\text{ m}$); **m** (mili) = milésimo ($0,001\text{ m}$).

- **Descer a escada** (de unidade **maior** para **menor**, ex.: $\text{m} \to \text{cm}$): o número **aumenta** → **multiplica**.
- **Subir a escada** (de unidade **menor** para **maior**, ex.: $\text{cm} \to \text{m}$): o número **diminui** → **divide**.

Veja os **3 exemplos guiados passo a passo** (um para cada dimensão):

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>EXEMPLOS PASSO A PASSO: A VÍRGULA ANDANDO 1, 2 OU 3 CASAS</span>
    </div>
    <span class="edu-comp-badge">Prática Direta</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>1D:</strong> Converter <mark class="hl-indigo">2,45 m para cm</mark> (descemos 2 degraus: m → dm → cm).</div>
      <div class="edu-ex-note">Em 1D, cada degrau = 1 casa (×10). Em 2 degraus, a vírgula anda <code>2 × 1 = 2 casas</code> para a direita: <strong>245 cm</strong>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>2D:</strong> Converter <mark class="hl-emerald">3,2 m² para cm²</mark> (descemos 2 degraus: m² → dm² → cm²).</div>
      <div class="edu-ex-note">Em 2D, cada degrau = 2 casas (×100). Em 2 degraus, a vírgula anda <code>2 × 2 = 4 casas</code> para a direita: 3,2 → 32 → 320 → 3.200 → <strong>32.000 cm²</strong>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>3D:</strong> Converter <mark class="hl-purple">450.000 cm³ para m³</mark> (subimos 2 degraus: cm³ → dm³ → m³).</div>
      <div class="edu-ex-note">Em 3D, cada degrau = 3 casas (÷1.000). Em 2 degraus, a vírgula anda <code>2 × 3 = 6 casas</code> para a esquerda: <strong>0,45 m³</strong>.</div>
    </div>
  </div>
</div>

---

### 2. A Ponte Sagrada: Volume (`m³`, `dm³`, `cm³`) ↔ Capacidade (`L`, `mL`)

O Instituto ACCESS **ama** dar as medidas de um reservatório em metros ou centímetros e pedir a resposta em **litros (`L`)**! A regra inteira nasce de uma única imagem real:

- Pegue uma **caixa de leite comum de 1 litro** e imagine ela como um cubo perfeito: ela tem exatamente **10 cm de largura × 10 cm de comprimento × 10 cm de altura**.
- Como $10\text{ cm} = 1\text{ dm}$, o volume desse cubo é $1\text{ dm} \times 1\text{ dm} \times 1\text{ dm} = \mathbf{1\text{ dm}^3}$.
- Conclusão física que nunca falha: **$\mathbf{1\text{ dm}^3 = 1\text{ L}}$**.

A partir dessa única ponte, todas as outras nascem por lógica pura:
- **$1\text{ m}^3$:** como $1\text{ m}^3 = 1.000\text{ dm}^3$, então **$\mathbf{1\text{ m}^3 = 1.000\text{ L}}$** (pense naquela caixa d'água azul de casa: um cubo de $1\text{ m}$ de cada lado comporta exatamente $1.000$ litros!).
- **$1\text{ cm}^3$:** como $1\text{ dm}^3 = 1.000\text{ cm}^3$ e $1\text{ L} = 1.000\text{ mL}$, dividimos os dois lados por $1.000$ → **$\mathbf{1\text{ cm}^3 = 1\text{ mL}}$** (um dadinho de açúcar de $1\text{ cm}$ de lado comporta $1$ mililitro!).

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 1B: ESCADA 1D / 2D / 3D E A PONTE DO LITRO</span>
    </div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 250" class="w-full h-auto" role="img" aria-label="Escada comparativa de unidades 1D, 2D e 3D e equivalência física entre 1 dm³, 1 litro e 1 m³">
    <rect x="0" y="0" width="760" height="250" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Eixo 1: Por Que a Vírgula Anda 1, 2 ou 3 Casas — e a Ponte para Litros</text>

    <!-- Painel Esquerdo: Escadas -->
    <rect x="20" y="42" width="415" height="190" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4" />
    <text x="227" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">1. ESCADA DE CONVERSÃO (POR DEGRAU VIZINHO)</text>

    <!-- 1D -->
    <rect x="34" y="76" width="387" height="42" rx="7" fill="#eef2ff" stroke="#6366f1" stroke-width="1.4" />
    <text x="46" y="94" font-size="11" font-weight="700" fill="#3730a3">1D — Linha (comprimento)</text>
    <text x="46" y="109" font-size="10.5" fill="#334155">km   →   hm   →   dam   →   m   →   dm   →   cm   →   mm</text>
    <rect x="330" y="83" width="82" height="28" rx="6" fill="#4f46e5" />
    <text x="371" y="101" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">×10 / ÷10</text>

    <!-- 2D -->
    <rect x="34" y="128" width="387" height="42" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.4" />
    <text x="46" y="146" font-size="11" font-weight="700" fill="#065f46">2D — Piso (área)</text>
    <text x="46" y="161" font-size="10.5" fill="#334155">km²  →  hm²  →  dam²  →  m²  →  dm²  →  cm²  →  mm²</text>
    <rect x="322" y="135" width="90" height="28" rx="6" fill="#059669" />
    <text x="367" y="153" text-anchor="middle" font-size="10.2" font-weight="700" fill="#ffffff">×100 / ÷100</text>

    <!-- 3D -->
    <rect x="34" y="180" width="387" height="42" rx="7" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.4" />
    <text x="46" y="198" font-size="11" font-weight="700" fill="#6b21a8">3D — Caixa (volume)</text>
    <text x="46" y="213" font-size="10.5" fill="#334155">km³  →  hm³  →  dam³  →  m³  →  dm³  →  cm³  →  mm³</text>
    <rect x="314" y="187" width="98" height="28" rx="6" fill="#7e22ce" />
    <text x="363" y="205" text-anchor="middle" font-size="9.8" font-weight="700" fill="#ffffff">×1000 / ÷1000</text>

    <!-- Painel Direito: Ponte para Litros -->
    <rect x="450" y="42" width="290" height="190" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4" />
    <text x="595" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">2. PONTE SAGRADA: VOLUME ↔ LITRO</text>

    <!-- Cubo 1 m³ -->
    <polygon points="476,112 522,112 542,96 496,96" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5" />
    <rect x="476" y="112" width="46" height="46" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5" />
    <polygon points="522,112 542,96 542,142 522,158" fill="#0ea5e9" stroke="#0284c7" stroke-width="1.5" />
    <text x="499" y="139" text-anchor="middle" font-size="10.2" font-weight="700" fill="#ffffff">1 m³</text>
    <text x="506" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">= 1.000 L</text>
    <text x="506" y="191" text-anchor="middle" font-size="8.6" fill="#475569">1×1×1 m</text>

    <!-- Cubo 1 dm³ -->
    <polygon points="579,122 615,122 629,110 593,110" fill="#a7f3d0" stroke="#059669" stroke-width="1.5" />
    <rect x="579" y="122" width="36" height="36" fill="#34d399" stroke="#059669" stroke-width="1.5" />
    <polygon points="615,122 629,110 629,146 615,158" fill="#10b981" stroke="#059669" stroke-width="1.5" />
    <text x="597" y="143" text-anchor="middle" font-size="8.5" font-weight="700" fill="#064e3b">1 dm³</text>
    <text x="602" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">= 1 L</text>
    <text x="602" y="191" text-anchor="middle" font-size="8.6" fill="#475569">10×10×10 cm</text>

    <!-- Cubo 1 cm³ -->
    <polygon points="676,138 694,138 703,130 685,130" fill="#fde68a" stroke="#d97706" stroke-width="1.4" />
    <rect x="676" y="138" width="18" height="18" fill="#fbbf24" stroke="#d97706" stroke-width="1.4" />
    <polygon points="694,138 703,130 703,148 694,156" fill="#f59e0b" stroke="#d97706" stroke-width="1.4" />
    <text x="690" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">= 1 mL</text>
    <text x="690" y="191" text-anchor="middle" font-size="8.6" fill="#475569">1×1×1 cm</text>

    <rect x="466" y="203" width="258" height="20" rx="5" fill="#fef3c7" stroke="#f59e0b" />
    <text x="595" y="217" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Dica: converta arestas para dm → sai direto em L!</text>
  </svg>
</div>

---

### 3. Perímetro (`P`) × Área (`A`): Cercar o Terreno × Gramar o Terreno

- **Perímetro (`P`):** vem do grego *peri* (em volta) + *metron* (medida). É simplesmente **andar por toda a borda externa** da figura com uma fita métrica e **somar todos os lados**. Como é comprimento, a unidade é **1D** (`m`, `cm`, `km`).
  - *Palavras-chave de prova:* "cercar", "muro", "rodapé", "grade", "fita de LED na borda", "voltas de arame", "caminhada ao redor da praça".
- **Área (`A`):** é **todo o preenchimento interno**. A unidade é **2D** (`m²`, `cm²`).
  - *Palavras-chave de prova:* "gramado", "pintar", "ladrilhar", "revestir", "lona cobrindo", "carpete".

**Caso clássico de prova — Terreno em "L" (lados escondidos):**
Se a Prefeitura tem um salão em formato de "L" e a planta omite duas medidas internas, você **nunca chuta**:
- Os trechos **horizontais** de cima (somados) têm que dar exatamente a base horizontal inteira de baixo.
- Os trechos **verticais** da direita (somados) têm que dar exatamente a altura vertical inteira da esquerda.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 1C: PÁTIO COM PORTÃO E TERRENO EM "L" COM MEDIDAS REAIS</span>
    </div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 280" class="w-full h-auto" role="img" aria-label="Pátio retangular 20 por 12 metros com portão de 3 metros descontado e terreno em L de base 10 e altura 8 mostrando como achar os lados escondidos 4 e 3 metros">
    <rect x="0" y="0" width="760" height="280" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Desenhando os Exemplos: Pátio com Portão × Terreno em "L" (Lados Escondidos)</text>

    <!-- Painel Esquerdo: Pátio com Portão -->
    <rect x="20" y="42" width="340" height="222" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4" />
    <text x="190" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">1. PÁTIO COM PORTÃO (PERÍMETRO × ÁREA)</text>

    <!-- Retângulo preenchido -->
    <rect x="74" y="92" width="230" height="106" fill="#ecfdf5" stroke="none" />
    <!-- Bordas de arame (índigo) -->
    <line x1="74" y1="92" x2="304" y2="92" stroke="#4f46e5" stroke-width="4" />
    <line x1="74" y1="92" x2="74" y2="198" stroke="#4f46e5" stroke-width="4" />
    <line x1="304" y1="92" x2="304" y2="198" stroke="#4f46e5" stroke-width="4" />
    <line x1="74" y1="198" x2="164" y2="198" stroke="#4f46e5" stroke-width="4" />
    <line x1="214" y1="198" x2="304" y2="198" stroke="#4f46e5" stroke-width="4" />
    <!-- Abertura do Portão -->
    <line x1="164" y1="198" x2="214" y2="198" stroke="#e11d48" stroke-width="4.5" stroke-dasharray="6,4" />
    <text x="189" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">Portão = 3 m (sem arame!)</text>

    <!-- Cotas (limpas e sem sobreposição!) -->
    <text x="189" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">20 m (largura total)</text>
    <text x="52" y="149" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">12 m</text>
    <text x="326" y="149" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">12 m</text>
    <text x="119" y="191" text-anchor="middle" font-size="8.6" font-weight="700" fill="#4338ca">arame</text>
    <text x="259" y="191" text-anchor="middle" font-size="8.6" font-weight="700" fill="#4338ca">arame</text>

    <!-- Miolo (Área) -->
    <text x="189" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">INTERIOR = ÁREA (2D)</text>
    <text x="189" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">20 × 12 = 240 m²</text>
    <text x="189" y="172" text-anchor="middle" font-size="9.2" fill="#059669">(se fosse gramar o chão)</text>

    <!-- Rodapé de cálculo -->
    <rect x="34" y="226" width="312" height="29" rx="6" fill="#eef2ff" stroke="#6366f1" />
    <text x="190" y="244" text-anchor="middle" font-size="9.7" font-weight="700" fill="#312e81">1 fio: 64 − 3 = 61 m  →  4 fios: 61 × 4 = 244 m</text>

    <!-- Painel Direito: Terreno em L -->
    <rect x="376" y="42" width="364" height="222" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4" />
    <text x="558" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">2. TERRENO EM "L" (ACHANDO LADOS ESCONDIDOS)</text>

    <!-- Polígono L proporcional: escala 1m = 13px, origem inferior esquerda (422, 198) -->
    <!-- Pontos: (422,198) -> (552,198) -> (552,133) -> (500,133) -> (500,94) -> (422,94) -->
    <!-- Fundo dividido em 2 retângulos para Área -->
    <rect x="422" y="94" width="78" height="104" fill="#e0f2fe" stroke="none" />
    <rect x="500" y="133" width="52" height="65" fill="#fef3c7" stroke="none" />

    <!-- Canto ausente pontilhado (retângulo cheio 10x8) -->
    <polyline points="500,94 552,94 552,133" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5,4" />
    <!-- Mini setas indicando que o degrau empurra para fora sem texto atravessado -->
    <path d="M 526 128 L 526 101" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3,2" />
    <polygon points="526,97 522,104 530,104" fill="#d97706" />
    <path d="M 505 113 L 545 113" fill="none" stroke="#e11d48" stroke-width="1.4" stroke-dasharray="3,2" />
    <polygon points="549,113 542,109 542,117" fill="#e11d48" />

    <!-- Lados conhecidos -->
    <line x1="422" y1="198" x2="552" y2="198" stroke="#4f46e5" stroke-width="3.6" />
    <line x1="422" y1="94" x2="422" y2="198" stroke="#059669" stroke-width="3.6" />
    <line x1="422" y1="94" x2="500" y2="94" stroke="#4f46e5" stroke-width="3.6" />
    <line x1="552" y1="133" x2="552" y2="198" stroke="#059669" stroke-width="3.6" />

    <!-- Lados ESCONDIDOS em destaque -->
    <line x1="500" y1="94" x2="500" y2="133" stroke="#e11d48" stroke-width="4" />
    <line x1="500" y1="133" x2="552" y2="133" stroke="#d97706" stroke-width="4" />

    <!-- Rótulos conhecidos -->
    <text x="487" y="215" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">10 m (base inteira)</text>
    <text x="401" y="150" text-anchor="middle" font-size="10.8" font-weight="700" fill="#065f46">8 m</text>
    <text x="461" y="85" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">6 m</text>
    <text x="570" y="169" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">5 m</text>

    <!-- Chamadas limpas à direita (zero texto cortado!) -->
    <rect x="594" y="86" width="132" height="36" rx="6" fill="#fff1f2" stroke="#e11d48" stroke-width="1.2" />
    <text x="660" y="101" text-anchor="middle" font-size="9.2" font-weight="700" fill="#be123c">Vertical escondido:</text>
    <text x="660" y="115" text-anchor="middle" font-size="10.2" font-weight="700" fill="#881337">? = 8 − 5 = 3 m</text>
    <line x1="594" y1="104" x2="557" y2="104" stroke="#e11d48" stroke-width="1.3" stroke-dasharray="3,2" />

    <rect x="594" y="130" width="132" height="36" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="1.2" />
    <text x="660" y="145" text-anchor="middle" font-size="9.2" font-weight="700" fill="#b45309">Horizontal escondido:</text>
    <text x="660" y="159" text-anchor="middle" font-size="10.2" font-weight="700" fill="#92400e">? = 10 − 6 = 4 m</text>
    <line x1="594" y1="148" x2="557" y2="133" stroke="#d97706" stroke-width="1.3" stroke-dasharray="3,2" />

    <!-- Legenda discreta do truque -->
    <text x="660" y="182" text-anchor="middle" font-size="8.4" fill="#475569">empurrando os 2 lados</text>
    <text x="660" y="193" text-anchor="middle" font-size="8.4" fill="#475569">fecha o retângulo 10×8!</text>

    <!-- Rótulos internos de Área -->
    <text x="461" y="144" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">6 × 8</text>
    <text x="461" y="157" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">= 48 m²</text>
    <text x="526" y="167" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">4 × 5</text>
    <text x="526" y="180" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">= 20 m²</text>

    <!-- Rodapé de cálculo -->
    <rect x="390" y="226" width="336" height="29" rx="6" fill="#fff1f2" stroke="#e11d48" />
    <text x="558" y="244" text-anchor="middle" font-size="9" font-weight="700" fill="#881337">P = 10+8+6+3+4+5 = 36 m  |  Área = 48 + 20 = 68 m²</text>
  </svg>
</div>

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>EXEMPLOS GUIADOS: PERÍMETRO COM PORTÃO E FIGURA EM "L"</span>
    </div>
    <span class="edu-comp-badge">Passo a Passo</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Cerca com portão:</strong> Um pátio retangular mede <mark class="hl-indigo">20 m × 12 m</mark>, terá um <mark class="hl-rose">portão de 3 m</mark> e receberá <mark class="hl-amber">4 voltas de arame</mark>.</div>
      <div class="edu-ex-note">1º Perímetro total = <code>20 + 20 + 12 + 12 = 64 m</code>. 2º Desconta o portão = <code>64 - 3 = 61 m</code>. 3º Multiplica pelas 4 voltas = <code>61 × 4 = 244 m</code> de arame.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Figura em "L" (achar lados que faltam):</strong> Largura total embaixo = <code>10 m</code>; pedaço de cima = <code>6 m</code>. Altura total à esquerda = <code>8 m</code>; pedaço à direita = <code>5 m</code>.</div>
      <div class="edu-ex-note">O degrau horizontal escondido mede <code>10 - 6 = 4 m</code>. O degrau vertical escondido mede <code>8 - 5 = 3 m</code>. Perímetro = <code>10 + 8 + 6 + 3 + 4 + 5 = 36 m</code> (truque ninja: em todo "L" sem recorte para dentro, o perímetro é igual ao do retângulo cheio: <code>2 × (10 + 8) = 36 m</code>!).</div>
    </div>
  </div>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 1**
> 1. Cada degrau da escada métrica anda **1 casa em 1D** ($\times 10$), **2 casas em 2D** ($\times 100$) e **3 casas em 3D** ($\times 1.000$) porque multiplicamos comprimento em 1, 2 ou 3 direções.
> 2. A ponte sagrada para capacidade é **$1\text{ dm}^3 = 1\text{ L}$** (caixinha de $10\text{ cm}$ de lado), de onde nascem **$1\text{ m}^3 = 1.000\text{ L}$** e **$1\text{ cm}^3 = 1\text{ mL}$**.
> 3. **Perímetro (`P`)** é dar a volta na borda (soma dos lados, 1D), enquanto **Área (`A`)** é preencher o interior (2D).

---

### 🛑 Checkpoints do Eixo 1 (Fixação Imediata)

### Questão 01
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O setor de limpeza de uma unidade escolar em Birigui recebeu dois recipientes para abastecimento de água potável: um reservatório principal com volume interno de $1,5\text{ m}^3$ e um tanque auxiliar com capacidade de $250\text{ dm}^3$. Considerando ambos os recipientes completamente cheios, qual é o volume total de água armazenado, em litros?

(A) Os dois recipientes juntos armazenam exatamente 400 litros de água.
(B) Os dois recipientes juntos armazenam exatamente 1.525 litros de água.
(C) Os dois recipientes juntos armazenam exatamente 1.750 litros de água.
(D) Os dois recipientes juntos armazenam exatamente 2.650 litros de água.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **Passo a passo:** Como $1\text{ m}^3 = 1.000\text{ L}$, temos $1,5\text{ m}^3 = 1,5 \times 1.000 = 1.500\text{ L}$. Como $1\text{ dm}^3 = 1\text{ L}$, temos $250\text{ dm}^3 = 250\text{ L}$. Somando: $1.500 + 250 = \mathbf{1.750\text{ L}}$.
- **(C) CORRETA:** Aplica corretamente as duas equivalências ($1\text{ m}^3 = 1.000\text{ L}$ e $1\text{ dm}^3 = 1\text{ L}$).
- **(A) ERRADA:** Erro grave de multiplicar $1,5$ por $100$ em vez de $1.000$ ($150 + 250 = 400$).
- **(B) ERRADA:** Trata $250\text{ dm}^3$ como se fossem $25\text{ L}$ ($1.500 + 25 = 1.525$).
- **(D) ERRADA:** Multiplica $1,5$ por $1.000$ e erra na adição/conversão do segundo tanque ($1.500 + 1.150$).
</details>

### Questão 02
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
A Prefeitura decidiu cercar um terreno retangular destinado à horta comunitária, que mede $25\text{ m}$ de comprimento por $15\text{ m}$ de largura. Em um dos lados será instalado um portão de acesso com $4\text{ m}$ de largura, onde não passará arame. Sabendo que a cerca terá $3$ fios paralelos de arame farpado, qual é a metragem total de arame necessária para concluir o serviço?

(A) Serão necessários exatamente 228 metros de arame para cercar o terreno.
(B) Serão necessários exatamente 240 metros de arame para cercar o terreno.
(C) Serão necessários exatamente 108 metros de arame para cercar o terreno.
(D) Serão necessários exatamente 236 metros de arame para cercar o terreno.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **Passo a passo:** 1º Perímetro do retângulo: $P = 25 + 25 + 15 + 15 = 80\text{ m}$. 2º Desconta-se o portão: $80 - 4 = 76\text{ m}$ de cerca por fio. 3º Como são $3$ fios: $76 \times 3 = \mathbf{228\text{ m}}$.
- **(A) CORRETA:** Desconta o portão **antes** de multiplicar pelas $3$ voltas de arame.
- **(B) ERRADA:** Esquece de descontar o portão ($80 \times 3 = 240\text{ m}$).
- **(C) ERRADA:** Esquece de somar os quatro lados ($25 + 15 = 40$; $(40 - 4) \times 3 = 108\text{ m}$).
- **(D) ERRADA:** Desconta o portão apenas **uma vez** depois de multiplicar pelos $3$ fios ($240 - 4 = 236\text{ m}$).
</details>

### Questão 03
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Uma sala administrativa retangular de $6\text{ m}$ de comprimento por $4\text{ m}$ de largura será inteiramente revestida com placas cerâmicas quadradas de $40\text{ cm}$ de lado, sem cortes nem perdas. Quantas placas cerâmicas serão necessárias para cobrir exatamente todo o piso dessa sala?

(A) Serão necessárias exatamente 60 placas cerâmicas para revestir o piso.
(B) Serão necessárias exatamente 120 placas cerâmicas para revestir o piso.
(C) Serão necessárias exatamente 240 placas cerâmicas para revestir o piso.
(D) Serão necessárias exatamente 150 placas cerâmicas para revestir o piso.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **Passo a passo:** Área da sala: $6\text{ m} \times 4\text{ m} = 24\text{ m}^2$. Convertendo de $\text{m}^2$ para $\text{cm}^2$ (2 degraus em 2D → 4 casas): $24\text{ m}^2 = 240.000\text{ cm}^2$. Área de 1 placa: $40 \times 40 = 1.600\text{ cm}^2$. Dividindo: $240.000 \div 1.600 = 2.400 \div 16 = \mathbf{150\text{ placas}}$.
- *(Atalho ainda mais limpo em 1D!)* $6\text{ m} = 600\text{ cm}$ → $600 \div 40 = 15$ placas por fileira; $4\text{ m} = 400\text{ cm}$ → $400 \div 40 = 10$ fileiras; total $= 15 \times 10 = \mathbf{150\text{ placas}}$!
- **(D) CORRETA:** Conversão 2D exata (ou divisão exata por fileiras em cm).
- **(A) ERRADA:** Resultado obtido ao dividir $24$ por $0,4$ esquecendo que a placa tem duas dimensões ($0,4 \times 0,4$).
- **(B) e (C) ERRADAS:** Erros de conversão ou contagem de área.
</details>

---

## EIXO 2: Áreas de Polígonos — De Onde Vem Cada Fórmula Sem Decoreba

Um **polígono** é apenas uma figura plana fechada formada por segmentos retos (lados). A grande notícia é que **você NÃO precisa decorar cinco fórmulas soltas**: quase todas nascem recortando e encaixando peças no **Retângulo**!

Vamos avançar **um conceito de cada vez**, mostrando a letra, o desenho mental e um exemplo resolvido passo a passo.

### 1. Retângulo e Quadrado (Os Tijolos Fundamentais)

- **Siglas:** **`A`** = Área | **`b`** = base (largura/comprimento horizontal) | **`h`** = altura (sempre em pé, formando $90^\circ$ com a base; vem do latim/inglês *height*) | **`l`** = lado do quadrado.
- **Intuição:** Um retângulo de $5\text{ m}$ por $3\text{ m}$ tem $3$ fileiras com $5$ quadradinhos de $1\text{ m}^2$ em cada → $5 \times 3 = 15\text{ m}^2$. Por isso:
  $$A_{\text{retângulo}} = b \cdot h$$
- **Quadrado:** É apenas um retângulo especial onde todos os lados têm a mesma medida ($b = h = l$):
  $$A_{\text{quadrado}} = l \cdot l = l^2$$
- **Cuidado mortal:** Nunca confunda $l^2$ com $2l$! Em um quadrado de lado $5\text{ m}$, a área é $5 \times 5 = 25\text{ m}^2$ (e **não** $10\text{ m}^2$).

### 2. Paralelogramo (O Retângulo "Empurrado")

Imagine uma pilha retangular de folhas que levou um empurrão de lado: os lados opostos continuam paralelos, mas as paredes ficaram inclinadas.
- Se você **cortar com a tesoura o triângulo** que sobra na ponta esquerda e **encaixar na ponta direita**, a figura vira **exatamente um retângulo** de mesma base `b` e mesma altura `h`!
- Por isso a fórmula é idêntica:
  $$A_{\text{paralelogramo}} = b \cdot h$$
- **Pegadinha clássica:** Use **sempre a altura reta** ($h$, perpendicular à base — $90^\circ$), **NUNCA** o lado inclinado!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 2A: RETÂNGULO (5×3), QUADRADO (5×5) E CORTE DO PARALELOGRAMO</span>
    </div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 225" class="w-full h-auto" role="img" aria-label="Grade real 5 por 3 do retângulo, quadrado 5 por 5 igual a 25 metros quadrados e paralelogramo de base 8 e altura 5 mostrando o triângulo cortado e encaixado à direita">
    <rect x="0" y="0" width="760" height="225" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Eixo 2 (Parte 1): Contando Quadradinhos e Cortando o Paralelogramo</text>

    <!-- Painel Esquerdo: Retângulo e Quadrado -->
    <rect x="20" y="42" width="328" height="166" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="184" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">1. RETÂNGULO E QUADRADO (NO PISO)</text>

    <!-- Retângulo 5x3 (120x72) -->
    <rect x="52" y="80" width="120" height="72" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8" />
    <line x1="76" y1="80" x2="76" y2="152" stroke="#818cf8" />
    <line x1="100" y1="80" x2="100" y2="152" stroke="#818cf8" />
    <line x1="124" y1="80" x2="124" y2="152" stroke="#818cf8" />
    <line x1="148" y1="80" x2="148" y2="152" stroke="#818cf8" />
    <line x1="52" y1="104" x2="172" y2="104" stroke="#818cf8" />
    <line x1="52" y1="128" x2="172" y2="128" stroke="#818cf8" />
    <text x="112" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#312e81">5 m (5 col.)</text>
    <text x="38" y="120" text-anchor="middle" font-size="9.5" font-weight="700" fill="#312e81">3 m</text>
    <text x="112" y="185" text-anchor="middle" font-size="10.2" font-weight="700" fill="#312e81">5 × 3 = 15 m²</text>
    <text x="112" y="198" text-anchor="middle" font-size="8.6" fill="#475569">15 quadrados de 1 m²</text>

    <!-- Quadrado 5x5 (80x80) -->
    <rect x="220" y="76" width="80" height="80" fill="#d1fae5" stroke="#059669" stroke-width="1.8" />
    <line x1="236" y1="76" x2="236" y2="156" stroke="#6ee7b7" />
    <line x1="252" y1="76" x2="252" y2="156" stroke="#6ee7b7" />
    <line x1="268" y1="76" x2="268" y2="156" stroke="#6ee7b7" />
    <line x1="284" y1="76" x2="284" y2="156" stroke="#6ee7b7" />
    <line x1="220" y1="92" x2="300" y2="92" stroke="#6ee7b7" />
    <line x1="220" y1="108" x2="300" y2="108" stroke="#6ee7b7" />
    <line x1="220" y1="124" x2="300" y2="124" stroke="#6ee7b7" />
    <line x1="220" y1="140" x2="300" y2="140" stroke="#6ee7b7" />
    <text x="260" y="169" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">5 m × 5 m</text>
    <text x="260" y="185" text-anchor="middle" font-size="10.2" font-weight="700" fill="#065f46">A = 5² = 25 m²</text>
    <text x="260" y="198" text-anchor="middle" font-size="8.6" fill="#be123c">(≠ 2 × 5 = 10!)</text>

    <!-- Painel Direito: Paralelogramo -->
    <rect x="364" y="42" width="376" height="166" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="552" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">2. PARALELOGRAMO: CORTA O TRIÂNGULO E ENCAIXA</text>

    <!-- Paralelogramo base 8m (160px), altura 5m (80px), inclinação 36px -->
    <polygon points="418,162 454,82 614,82 578,162" fill="#d1fae5" stroke="#059669" stroke-width="2" />
    <!-- Triângulo esquerdo cortado -->
    <polygon points="418,162 454,82 454,162" fill="#fde68a" stroke="#d97706" stroke-width="1.6" />
    <!-- Lado inclinado em vermelho (NÃO USE) -->
    <line x1="418" y1="162" x2="454" y2="82" stroke="#e11d48" stroke-width="3.2" />
    <text x="394" y="114" text-anchor="middle" font-size="9.2" font-weight="700" fill="#be123c">6 m</text>
    <text x="394" y="126" text-anchor="middle" font-size="8" font-weight="700" fill="#be123c">✕ NÃO!</text>
    <!-- Altura reta em verde -->
    <line x1="454" y1="82" x2="454" y2="162" stroke="#047857" stroke-width="2.4" stroke-dasharray="4,2" />
    <rect x="454" y="153" width="9" height="9" fill="none" stroke="#047857" stroke-width="1.3" />
    <text x="478" y="126" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">h = 5 m</text>
    <text x="478" y="138" text-anchor="middle" font-size="8" fill="#047857">(90° ✓)</text>

    <!-- Triângulo encaixado à direita -->
    <polygon points="578,162 614,82 614,162" fill="#fef3c7" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4,3" />
    <text x="646" y="128" text-anchor="middle" font-size="8.8" font-weight="700" fill="#b45309">← cola aqui!</text>

    <!-- Seta curva limpa abaixo do título -->
    <path d="M 442 81 Q 530 66 598 81" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4,2" />
    <polygon points="602,82 594,75 592,84" fill="#d97706" />

    <!-- Base e resultado -->
    <text x="534" y="176" text-anchor="middle" font-size="9.8" font-weight="700" fill="#065f46">base b = 8 m (mesma largura após o corte!)</text>
    <rect x="430" y="182" width="244" height="22" rx="5" fill="#ecfdf5" stroke="#059669" />
    <text x="552" y="197" text-anchor="middle" font-size="9.8" font-weight="700" fill="#065f46">Vira retângulo 8 × 5 = 40 m²  (A = b · h)</text>
  </svg>
</div>

### 3. Triângulo (Exatamente a Metade de um Retângulo ou Paralelogramo)

Pegue qualquer retângulo (ou paralelogramo) de base `b` e altura `h` e trace uma **diagonal** de um canto ao outro: ele se parte em **dois triângulos exatamente iguais**!
- Logo, a área de **um** triângulo é sempre a **metade**:
  $$A_{\text{triângulo}} = \frac{b \cdot h}{2}$$
- **Exemplo guiado:** Placa triangular com base $b = 12\text{ m}$ e altura $h = 5\text{ m}$ → primeiro multiplica ($12 \times 5 = 60$), depois divide por $2$ → $60 \div 2 = \mathbf{30\text{ m}^2}$.

### 4. Losango (A "Pipa" Dentro do Retângulo)

O **losango** tem os 4 lados iguais, mas com ângulos abertos e fechados (como o diamante da bandeira do Brasil ou uma pipa). Em vez da base, ele é medido pelas duas linhas internas que cruzam de uma ponta à outra, chamadas de **diagonais**:
- **`D`** (maiúsculo) = **Diagonal maior** (ponta a ponta mais longa).
- **`d`** (minúsculo) = **Diagonal menor** (ponta a ponta mais curta).
- **Por que divide por 2?** Se você desenhar um retângulo "abraçando" o losango por fora, esse retângulo terá base `D` e altura `d` (área $= D \cdot d$). Olhando para os quatro cantos, o losango ocupa **exatamente a metade** (cada pontinho branco de fora é igual ao pedaço pintado de dentro!):
  $$A_{\text{losango}} = \frac{D \cdot d}{2}$$

### 5. Trapézio (Juntar Uma Cópia de Cabeça para Baixo!)

O **trapézio** tem apenas **um par de lados paralelos**, de tamanhos diferentes (uma saia ou telhado de lado):
- **`B`** (maiúsculo) = **Base maior** (o lado paralelo mais comprido).
- **`b`** (minúsculo) = **Base menor** (o lado paralelo mais curto).
- **`h`** = **Altura** (distância reta, formando $90^\circ$, entre as duas bases paralelas).
- **Por que somar $(B + b)$ e dividir por 2?** Pegue uma cópia idêntica do trapézio, vire **de cabeça para baixo** e cole ao lado do original. Os dois juntos formam um **paralelogramo perfeito** com base $(B + b)$ e altura $h$! Como usamos dois trapézios, dividimos por $2$ para ficar com apenas um:
  $$A_{\text{trapézio}} = \frac{(B + b) \cdot h}{2}$$
- **Ordem sagrada:** **Primeiro** some as bases dentro dos parênteses, depois multiplique pela altura, e só então divida por $2$!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 2B: TRIÂNGULO, LOSANGO E TRAPÉZIO COM MEDIDAS REAIS</span>
    </div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 235" class="w-full h-auto" role="img" aria-label="Provas visuais com medidas reais para triângulo 12 por 5, losango de diagonais 12 e 8 e trapézio de bases 10 e 6 e altura 4">
    <rect x="0" y="0" width="760" height="235" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Eixo 2 (Parte 2): Por Que Triângulo, Losango e Trapézio Dividem por 2?</text>

    <!-- Painel 1: Triângulo -->
    <rect x="20" y="42" width="228" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="134" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">1. TRIÂNGULO (12 m × 5 m)</text>
    <rect x="48" y="78" width="172" height="72" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3" />
    <polygon points="48,150 220,150 112,78" fill="#bae6fd" stroke="#0284c7" stroke-width="2.2" />
    <line x1="112" y1="78" x2="112" y2="150" stroke="#0369a1" stroke-width="1.8" stroke-dasharray="3,2" />
    <rect x="112" y="141" width="9" height="9" fill="none" stroke="#0369a1" stroke-width="1.2" />
    <text x="128" y="122" font-size="10" font-weight="700" fill="#0369a1">h = 5 m</text>
    <text x="134" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">base b = 12 m</text>
    <text x="180" y="96" text-anchor="middle" font-size="8.6" fill="#64748b">caixa = 60 m²</text>
    <rect x="34" y="176" width="200" height="32" rx="6" fill="#e0f2fe" stroke="#0284c7" />
    <text x="134" y="191" text-anchor="middle" font-size="10.2" font-weight="700" fill="#075985">A = (12 × 5) ÷ 2 = 30 m²</text>
    <text x="134" y="203" text-anchor="middle" font-size="8.6" fill="#0369a1">exatamente metade do retângulo!</text>

    <!-- Painel 2: Losango -->
    <rect x="264" y="42" width="232" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="380" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">2. LOSANGO (D = 12 m, d = 8 m)</text>
    <rect x="296" y="76" width="168" height="74" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3" />
    <polygon points="380,76 464,113 380,150 296,113" fill="#fde68a" stroke="#d97706" stroke-width="2.2" />
    <line x1="296" y1="113" x2="464" y2="113" stroke="#92400e" stroke-width="1.6" stroke-dasharray="4,2" />
    <line x1="380" y1="76" x2="380" y2="150" stroke="#92400e" stroke-width="1.6" stroke-dasharray="4,2" />
    <rect x="310" y="96" width="52" height="14" rx="3" fill="#fde68a" />
    <text x="336" y="106" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">D = 12 m</text>
    <rect x="385" y="121" width="46" height="14" rx="3" fill="#fde68a" />
    <text x="408" y="131" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">d = 8 m</text>
    <text x="315" y="90" font-size="8" fill="#64748b">fora</text>
    <text x="441" y="90" font-size="8" fill="#64748b">fora</text>
    <text x="380" y="165" text-anchor="middle" font-size="9.2" fill="#475569">4 triângulos de dentro = 4 de fora</text>
    <rect x="280" y="176" width="200" height="32" rx="6" fill="#fef3c7" stroke="#d97706" />
    <text x="380" y="191" text-anchor="middle" font-size="10.2" font-weight="700" fill="#92400e">A = (12 × 8) ÷ 2 = 48 m²</text>
    <text x="380" y="203" text-anchor="middle" font-size="8.6" fill="#b45309">metade da caixa 12 × 8 = 96 m²</text>

    <!-- Painel 3: Trapézio -->
    <rect x="512" y="42" width="228" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="626" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">3. TRAPÉZIO (B=10, b=6, h=4)</text>
    <!-- Trapézio original -->
    <polygon points="530,148 630,148 610,84 550,84" fill="#fecdd3" stroke="#e11d48" stroke-width="2" />
    <!-- Cópia invertida -->
    <polygon points="630,148 690,148 710,84 610,84" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3" />
    <line x1="550" y1="84" x2="550" y2="148" stroke="#be123c" stroke-width="1.5" stroke-dasharray="3,2" />
    <text x="580" y="79" text-anchor="middle" font-size="9" font-weight="700" fill="#9f1239">b = 6</text>
    <text x="660" y="79" text-anchor="middle" font-size="8.8" fill="#64748b">B = 10 (cópia)</text>
    <text x="580" y="162" text-anchor="middle" font-size="9" font-weight="700" fill="#9f1239">B = 10</text>
    <text x="660" y="162" text-anchor="middle" font-size="8.8" fill="#64748b">b = 6 (cópia)</text>
    <text x="564" y="120" font-size="9" font-weight="700" fill="#be123c">h=4</text>
    <text x="662" y="120" text-anchor="middle" font-size="8.5" fill="#64748b">invertida</text>
    <rect x="526" y="176" width="200" height="32" rx="6" fill="#fff1f2" stroke="#e11d48" />
    <text x="626" y="191" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">A = (10 + 6)×4 ÷ 2 = 32 m²</text>
    <text x="626" y="203" text-anchor="middle" font-size="8.6" fill="#be123c">metade do paralelogramo 16 × 4</text>
  </svg>
</div>

| Figura Plana | O que você precisa saber | Fórmula da Área | Armadilha Mais Comum |
| :--- | :--- | :---: | :--- |
| **Retângulo** | base ($b$) e altura ($h$) | $b \cdot h$ | Misturar $\text{m}$ com $\text{cm}$ |
| **Quadrado** | lado ($l$) | $l^2$ | Fazer $2 \cdot l$ em vez de $l \cdot l$ |
| **Paralelogramo** | base ($b$) e altura reta ($h$) | $b \cdot h$ | Usar o lado inclinado no lugar de $h$ |
| **Triângulo** | base ($b$) e altura reta ($h$) | $\dfrac{b \cdot h}{2}$ | Esquecer de dividir por $2$ |
| **Losango** | diagonal maior ($D$) e menor ($d$) | $\dfrac{D \cdot d}{2}$ | Multiplicar pelo lado achando que é quadrado |
| **Trapézio** | base maior ($B$), menor ($b$) e altura ($h$) | $\dfrac{(B + b) \cdot h}{2}$ | Multiplicar antes de somar $B + b$ |

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 2**
> 1. Quase toda área nasce do **retângulo ($b \cdot h$)** — quadrado é $l^2$, e paralelogramo vira retângulo se você cortar o bico e colar do outro lado.
> 2. **Triângulo** ($\frac{b\cdot h}{2}$) e **Losango** ($\frac{D\cdot d}{2}$) são sempre **metade** da caixa retangular que os abraça.
> 3. No **Trapézio**, **primeiro** some as duas bases paralelas, multiplique pela altura reta ($90^\circ$) e divida por $2$: $\frac{(B+b)\cdot h}{2}$.

---

### 🛑 Checkpoints do Eixo 2 (Fixação Imediata)

### Questão 04
**Banca:** Instituto ACCESS (Prefeitura Municipal de Apiaí/SP — 2025 | Escriturário — Q18)
Uma praça retangular será revitalizada. O projeto prevê a instalação de um gramado com 30 metros de comprimento e 20 metros de largura. Qual será a área total (A) coberta por grama?

(A) A = 900 m².
(B) A = 1.000 m².
(C) A = 1.200 m².
(D) A = 600 m².
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **Passo a passo:** Como a praça é retangular e ambas as medidas já estão em metros, basta multiplicar base pela altura: $A = b \cdot h = 30 \times 20 = \mathbf{600\text{ m}^2}$.
- **(D) CORRETA:** Aplicação direta da área do retângulo.
- **(A) ERRADA:** Corresponde ao quadrado de $30$ ($30 \times 30 = 900$).
- **(B) ERRADA:** Corresponde ao perímetro multiplicado por $10$ ($100 \times 10$).
- **(C) ERRADA:** Dobro da área correta ($2 \times 600 = 1.200$), erro típico de quem duplica sem motivo.
</details>

### Questão 05
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O estacionamento de um prédio municipal possui formato de trapézio, com base maior medindo $22\text{ m}$, base menor medindo $14\text{ m}$ e distância perpendicular (altura) entre essas bases igual a $10\text{ m}$. Desprezando obstáculos internos, qual é a área total desse estacionamento?

(A) A área total do estacionamento corresponde a 140 metros quadrados.
(B) A área total do estacionamento corresponde a 180 metros quadrados.
(C) A área total do estacionamento corresponde a 360 metros quadrados.
(D) A área total do estacionamento corresponde a 154 metros quadrados.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **Passo a passo:** 1º Soma das bases: $B + b = 22 + 14 = 36\text{ m}$. 2º Multiplica pela altura: $36 \times 10 = 360$. 3º Divide por $2$: $360 \div 2 = \mathbf{180\text{ m}^2}$.
- **(B) CORRETA:** Soma as bases primeiro e divide o resultado por $2$.
- **(A) ERRADA:** Corresponde apenas a $14 \times 10 = 140$ (ignorou a base maior).
- **(C) ERRADA:** Esqueceu de dividir por $2$ ($(22 + 14) \times 10 = 360$).
- **(D) ERRADA:** Corresponde a $(22 \times 14) \div 2 = 154$ (multiplicou as bases em vez de somar).
</details>

### Questão 06
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Para o aniversário do município, a equipe de eventos vai pintar um painel em formato de losango no centro da quadra coberta. Se a diagonal maior do losango mede $12\text{ m}$ e a diagonal menor mede $8\text{ m}$, qual é a área exata que será pintada?

(A) A área pintada no painel será exatamente de 48 metros quadrados.
(B) A área pintada no painel será exatamente de 96 metros quadrados.
(C) A área pintada no painel será exatamente de 40 metros quadrados.
(D) A área pintada no painel será exatamente de 20 metros quadrados.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **Passo a passo:** $A_{\text{losango}} = \dfrac{D \cdot d}{2} = \dfrac{12 \times 8}{2} = \dfrac{96}{2} = \mathbf{48\text{ m}^2}$.
- **(A) CORRETA:** Aplica corretamente o produto das diagonais dividido por $2$.
- **(B) ERRADA:** Esqueceu de dividir por $2$ ($12 \times 8 = 96$, que é a área do retângulo que abraça o losango).
- **(C) ERRADA:** Corresponde ao dobro da soma das diagonais ($2 \times (12 + 8) = 40$).
- **(D) ERRADA:** Apenas somou as diagonais ($12 + 8 = 20$), confundindo com soma linear.
</details>

---

## EIXO 3: Círculo e Circunferência — O Significado Real do π, Comprimento e Área

Figuras redondas aparecem em praças, rotatórias, fontes, pistas de caminhada e tampas de reservatório. Quase todo erro aqui acontece por dois motivos banais: **confundir diâmetro com raio** ou **não saber o que o símbolo $\pi$ significa**.

### 1. Dicionário Zero: Borda × Disco e Raio × Diâmetro

- **Circunferência (1D):** é **apenas a borda/anel/arame** em volta (como um bambolê). Tem **comprimento (`C`)**.
- **Círculo (2D):** é **o disco inteiro preenchido** (como uma moeda ou pizza). Tem **área (`A`)**.
- **Raio (`r`):** distância do **centro exato até a borda**.
- **Diâmetro (`d`):** distância de **borda a borda passando pelo centro**. Logo, um diâmetro equivale sempre a **dois raios**:
  $$d = 2r \qquad \Longleftrightarrow \qquad r = \frac{d}{2}$$

> **ALERTA N° 1 DO INSTITUTO ACCESS:** Se o enunciado disser *"uma praça circular tem **diâmetro** de 20 m"*, sua primeira ação no rascunho é escrever bem grande: **$r = 10\text{ m}$**! A maioria dos erros de prova acontece porque o aluno joga o `20` direto no lugar do `r`.

### 2. O Que é o `π ≈ 3,14` na Realidade? (Comprimento da Circunferência)

Faça o teste mental: pegue um barbante, dê uma volta completa ao redor de um copo, de uma moeda ou de uma rotatória de trânsito e depois estique esse barbante no chão ao lado do **diâmetro** do mesmo objeto.
- Não importa se é uma moeda minúscula ou a roda gigante: **o contorno inteiro sempre mede cerca de $3$ diâmetros e mais um pedacinho ($3,14159...$)**.
- Os gregos batizaram esse número constante de **$\pi$** (lê-se "pi"). Em concursos municipais, a banca manda usar **$\pi = 3,14$** (ou às vezes $3$ ou $\frac{22}{7}$ — obedeça sempre o que o enunciado mandar!).
- Portanto, o comprimento da borda (`C`) é:
  $$C = \pi \cdot d \qquad \text{ou, trocando } d \text{ por } 2r: \qquad C = 2 \cdot \pi \cdot r$$

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 3A: ESTICANDO O BARBANTE DO π (3,14 DIÂMETROS) E O SEMICÍRCULO</span>
    </div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 225" class="w-full h-auto" role="img" aria-label="Barbante de comprimento 31,4 cm desenrolado ao redor de um círculo de diâmetro 10 cm formando 3,14 diâmetros e pegadinha do perímetro do semicírculo somando o diâmetro reto">
    <rect x="0" y="0" width="760" height="225" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Eixo 3 (Parte 1): Enxergando o π no Barbante e a Pegadinha do Semicírculo</text>

    <!-- Painel Esquerdo: Barbante do Pi -->
    <rect x="20" y="42" width="420" height="166" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="230" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">1. DESENROLANDO A BORDA (EXEMPLO: d = 10 cm)</text>

    <!-- Círculo -->
    <circle cx="98" cy="108" r="30" fill="#e0f2fe" stroke="#4f46e5" stroke-width="3.2" />
    <line x1="68" y1="108" x2="128" y2="108" stroke="#e11d48" stroke-width="2.2" />
    <text x="98" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#be123c">d = 10 cm</text>
    <path d="M 136 108 L 166 108" stroke="#475569" stroke-width="2" />
    <polygon points="171,108 163,103 163,113" fill="#475569" />
    <text x="152" y="100" text-anchor="middle" font-size="8.4" fill="#475569">estica</text>

    <!-- Barbante esticado em 3,14 diâmetros (cada d = 74px, 0,14d = 11px) -->
    <rect x="180" y="99" width="74" height="18" fill="#4f46e5" stroke="#ffffff" stroke-width="1" />
    <text x="217" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">1d (10)</text>
    <rect x="254" y="99" width="74" height="18" fill="#059669" stroke="#ffffff" stroke-width="1" />
    <text x="291" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">2d (10)</text>
    <rect x="328" y="99" width="74" height="18" fill="#0284c7" stroke="#ffffff" stroke-width="1" />
    <text x="365" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">3d (10)</text>
    <rect x="402" y="99" width="14" height="18" fill="#d97706" stroke="#ffffff" stroke-width="1" />
    <text x="409" y="93" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b45309">0,14d</text>
    <text x="409" y="130" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b45309">(1,4)</text>

    <line x1="180" y1="145" x2="416" y2="145" stroke="#334155" stroke-width="1.4" />
    <line x1="180" y1="140" x2="180" y2="150" stroke="#334155" stroke-width="1.4" />
    <line x1="416" y1="140" x2="416" y2="150" stroke="#334155" stroke-width="1.4" />
    <text x="298" y="160" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1e293b">10 + 10 + 10 + 1,4 = 31,4 cm</text>

    <rect x="40" y="170" width="380" height="27" rx="6" fill="#eef2ff" stroke="#6366f1" />
    <text x="230" y="187" text-anchor="middle" font-size="10" font-weight="700" fill="#312e81">Em QUALQUER círculo: borda = 3,14 × diâmetro  (C = π · d = 2πr)</text>

    <!-- Painel Direito: Semicírculo -->
    <rect x="456" y="42" width="284" height="166" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="598" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">2. PEGADINHA DO SEMICÍRCULO (r = 5 m)</text>

    <!-- Meia-lua -->
    <path d="M 526 146 A 72 58 0 0 1 670 146 Z" fill="#e0f2fe" stroke="none" />
    <path d="M 526 146 A 72 58 0 0 1 670 146" fill="none" stroke="#4f46e5" stroke-width="4" />
    <line x1="526" y1="146" x2="670" y2="146" stroke="#e11d48" stroke-width="4.2" />
    <circle cx="598" cy="146" r="3" fill="#1e293b" />
    <text x="598" y="79" text-anchor="middle" font-size="9.5" font-weight="700" fill="#3730a3">curva = π·r = 15,7 m</text>
    <text x="598" y="120" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">Área = (π·r²) ÷ 2</text>
    <text x="598" y="133" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">= 39,25 m²</text>
    <text x="598" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#be123c">base reta = 2r = 10 m (NÃO ESQUEÇA!)</text>

    <rect x="472" y="170" width="252" height="27" rx="6" fill="#fff1f2" stroke="#e11d48" />
    <text x="598" y="187" text-anchor="middle" font-size="10" font-weight="700" fill="#881337">Perímetro = 15,7 + 10 = 25,7 m</text>
  </svg>
</div>

### 3. De Onde Vem `A = π · r²`? (O Truque da Pizza)

Corte uma pizza em **muitas fatias bem finas** e organize-as lado a lado **alternando ponta para cima e ponta para baixo**. O formato que surge encaixa cada vez mais perfeitamente em um **retângulo**:
- **Altura do retângulo:** é o comprimento de uma fatia, ou seja, o próprio **raio (`r`)**.
- **Base do retângulo:** metade das cascas da pizza ficou em cima e a outra metade embaixo. Como a volta inteira mede $2\pi r$, metade dela mede **$\pi r$**.
- Logo, a área da pizza inteira é:
  $$A_{\text{círculo}} = \text{base} \times \text{altura} = (\pi r) \cdot r = \pi \cdot r^2$$

### 4. Dois Casos Que Caem Demais: Semicírculo e Coroa Circular

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DUAS VARIAÇÕES CLÁSSICAS DE PROVA</span>
    </div>
    <span class="edu-comp-badge">Olho Vivo</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-sky">Semicírculo (metade de um disco)</mark>: Área é metade, mas o perímetro tem uma <strong>pegadinha</strong>!</div>
      <div class="edu-ex-note"><strong>Área:</strong> <code>A = (π · r²) / 2</code>. <strong>Perímetro:</strong> metade da curva (<code>π · r</code>) <strong>MAIS</strong> o corte reto do diâmetro (<code>2r</code>) → <code>P = π·r + 2r</code>! (Quem esquece o <code>+ 2r</code> perde a questão!)</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-amber">Coroa Circular ("rosquinha" / calçada ao redor de lago)</mark>: círculo grande de raio <code>R</code> menos o buraco de raio <code>r</code>.</div>
      <div class="edu-ex-note">Subtraia os quadrados, <strong>NÃO</strong> os raios! <code>A = π · R² − π · r² = π · (R² − r²)</code>. Cuidado mortal: <code>(R − r)²</code> dá resultado completamente errado!</div>
    </div>
  </div>
</div>

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 3B: ANATOMIA, PROVA DA PIZZA E COROA CIRCULAR</span>
    </div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 225" class="w-full h-auto" role="img" aria-label="Anatomia do círculo com raio e diâmetro, prova visual da pizza virando retângulo de base pi vezes r e coroa circular">
    <rect x="0" y="0" width="760" height="225" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Eixo 3: Entendendo Raio, Diâmetro, π ≈ 3,14 e a Área do Círculo</text>

    <!-- Painel 1: Anatomia -->
    <rect x="20" y="42" width="218" height="165" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="129" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">1. RAIO (r) vs. DIÂMETRO (d)</text>
    <circle cx="129" cy="118" r="46" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5" />
    <line x1="83" y1="118" x2="175" y2="118" stroke="#e11d48" stroke-width="2" stroke-dasharray="4,2" />
    <line x1="129" y1="118" x2="161" y2="85" stroke="#059669" stroke-width="2.4" />
    <circle cx="129" cy="118" r="3.5" fill="#1e293b" />
    <text x="142" y="95" font-size="10.5" font-weight="700" fill="#047857">r</text>
    <text x="129" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">d = 2r</text>
    <text x="129" y="182" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0c4a6e">Borda: C = 2πr = πd</text>
    <text x="129" y="197" text-anchor="middle" font-size="9.2" fill="#475569">π = C ÷ d ≈ 3,14</text>

    <!-- Painel 2: Pizza virando Retângulo -->
    <rect x="253" y="42" width="265" height="165" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="385" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">2. PROVA DA PIZZA (A = π · r²)</text>
    <!-- Fatias alternadas -->
    <polygon points="292,140 318,140 305,94" fill="#fde68a" stroke="#d97706" stroke-width="1.3" />
    <polygon points="318,140 331,94 305,94" fill="#fbbf24" stroke="#d97706" stroke-width="1.3" />
    <polygon points="318,140 344,140 331,94" fill="#fde68a" stroke="#d97706" stroke-width="1.3" />
    <polygon points="344,140 357,94 331,94" fill="#fbbf24" stroke="#d97706" stroke-width="1.3" />
    <polygon points="344,140 370,140 357,94" fill="#fde68a" stroke="#d97706" stroke-width="1.3" />
    <polygon points="370,140 383,94 357,94" fill="#fbbf24" stroke="#d97706" stroke-width="1.3" />
    <polygon points="370,140 396,140 383,94" fill="#fde68a" stroke="#d97706" stroke-width="1.3" />
    <polygon points="396,140 409,94 383,94" fill="#fbbf24" stroke="#d97706" stroke-width="1.3" />
    <polygon points="396,140 422,140 409,94" fill="#fde68a" stroke="#d97706" stroke-width="1.3" />
    <polygon points="422,140 435,94 409,94" fill="#fbbf24" stroke="#d97706" stroke-width="1.3" />
    <polygon points="422,140 448,140 435,94" fill="#fde68a" stroke="#d97706" stroke-width="1.3" />
    <polygon points="448,140 461,94 435,94" fill="#fbbf24" stroke="#d97706" stroke-width="1.3" />
    <!-- Cotas -->
    <text x="376" y="86" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">metade da casca = π·r</text>
    <text x="376" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">outra metade = π·r</text>
    <text x="476" y="121" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">h = r</text>
    <text x="385" y="182" text-anchor="middle" font-size="10.8" font-weight="700" fill="#312e81">Base × Altura = (π·r) × r = π·r²</text>
    <text x="385" y="197" text-anchor="middle" font-size="9.2" fill="#475569">fatias finas formam um retângulo</text>

    <!-- Painel 3: Coroa Circular -->
    <rect x="533" y="42" width="207" height="165" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="636" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">3. COROA CIRCULAR</text>
    <circle cx="636" cy="118" r="46" fill="#fde68a" stroke="#d97706" stroke-width="2" />
    <circle cx="636" cy="118" r="24" fill="#f8fafc" stroke="#0284c7" stroke-width="2" />
    <line x1="636" y1="118" x2="660" y2="118" stroke="#0284c7" stroke-width="1.8" />
    <line x1="636" y1="118" x2="668" y2="85" stroke="#b45309" stroke-width="1.8" />
    <text x="647" y="131" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0369a1">r</text>
    <text x="665" y="102" font-size="9.5" font-weight="700" fill="#92400e">R</text>
    <text x="636" y="182" text-anchor="middle" font-size="10.8" font-weight="700" fill="#92400e">A = π · (R² − r²)</text>
    <text x="636" y="197" text-anchor="middle" font-size="9" fill="#be123c">R=10, r=6 → 3,14×64 = 200,96</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 3**
> 1. **$\pi \approx 3,14$** é apenas quantas vezes o diâmetro cabe na borda da roda: **$C = \pi d = 2\pi r$**.
> 2. O disco fatiado vira um retângulo de base $\pi r$ e altura $r$, dando **$A = \pi r^2$** — **divida o diâmetro por 2** antes de jogar na fórmula!
> 3. No **semicírculo**, o perímetro soma a base reta ($\pi r + 2r$); na **coroa circular**, subtraia os **quadrados** ($\pi(R^2 - r^2)$).

---

### 🛑 Checkpoints do Eixo 3 (Fixação Imediata)

### Questão 07
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Uma rotatória municipal de formato perfeitamente circular possui **diâmetro** de $20\text{ m}$. A Prefeitura vai instalar uma fita refletiva contínua ao longo de toda a guia externa da rotatória. Adotando $\pi = 3,14$, qual é o comprimento aproximado de fita refletiva necessário para dar uma volta completa?

(A) Serão necessários exatamente 31,4 metros de fita refletiva.
(B) Serão necessários exatamente 125,6 metros de fita refletiva.
(C) Serão necessários exatamente 62,8 metros de fita refletiva.
(D) Serão necessários exatamente 314,0 metros de fita refletiva.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **Passo a passo:** Como o diâmetro é $d = 20\text{ m}$, usamos $C = \pi \cdot d = 3,14 \times 20 = \mathbf{62,8\text{ m}}$ (ou $r = 10\text{ m} \implies 2 \times 3,14 \times 10 = 62,8\text{ m}$).
- **(C) CORRETA:** Calcula corretamente o comprimento da circunferência.
- **(A) ERRADA:** Multiplicou $\pi$ pelo raio apenas ($3,14 \times 10 = 31,4$), dando apenas meia volta.
- **(B) ERRADA:** Jogou o diâmetro $20$ como se fosse o raio ($2 \times 3,14 \times 20 = 125,6$).
- **(D) ERRADA:** Calculou a **área** ($3,14 \times 10^2 = 314\text{ m}^2$) em vez do comprimento.
</details>

### Questão 08
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Uma fonte luminosa circular será construída no centro de um jardim público com **diâmetro** de $12\text{ m}$. Considerando $\pi = 3,14$, qual será a área ocupada pelo espelho d'água dessa fonte?

(A) A área da fonte será de 37,68 metros quadrados.
(B) A área da fonte será de 113,04 metros quadrados.
(C) A área da fonte será de 452,16 metros quadrados.
(D) A área da fonte será de 18,84 metros quadrados.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **Passo a passo:** 1º Como o diâmetro é $12\text{ m}$, o raio vale $r = 12 \div 2 = 6\text{ m}$. 2º Área: $A = \pi \cdot r^2 = 3,14 \times 6^2 = 3,14 \times 36 = \mathbf{113,04\text{ m}^2}$.
- **(B) CORRETA:** Divide o diâmetro por $2$ antes de elevar ao quadrado.
- **(A) ERRADA:** Calculou o comprimento da borda ($2 \times 3,14 \times 6 = 37,68\text{ m}$).
- **(C) ERRADA:** Armadilha clássica: usou $d = 12$ como raio ($3,14 \times 144 = 452,16$).
- **(D) ERRADA:** Calculou apenas $\pi \cdot r = 3,14 \times 6 = 18,84$ (esqueceu o expoente $2$).
</details>

### Questão 09
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Ao redor de um canteiro circular de raio $r = 6\text{ m}$ será feita uma pista de caminhada circular concêntrica, cujo raio externo total é $R = 10\text{ m}$. Usando $\pi = 3,14$, qual é a área exclusiva da pista de caminhada (coroa circular)?

(A) A área exclusiva da pista corresponde a 200,96 metros quadrados.
(B) A área exclusiva da pista corresponde a 50,24 metros quadrados.
(C) A área exclusiva da pista corresponde a 113,04 metros quadrados.
(D) A área exclusiva da pista corresponde a 314,00 metros quadrados.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **Passo a passo:** $A_{\text{coroa}} = \pi \cdot (R^2 - r^2) = 3,14 \times (10^2 - 6^2) = 3,14 \times (100 - 36) = 3,14 \times 64 = \mathbf{200,96\text{ m}^2}$.
- **(A) CORRETA:** Subtrai as áreas (ou os quadrados dos raios) corretamente.
- **(B) ERRADA:** Caiu na pegadinha clássica de subtrair os raios antes de elevar ao quadrado: $3,14 \times (10 - 6)^2 = 3,14 \times 16 = 50,24$.
- **(C) ERRADA:** É apenas a área do canteiro interno ($3,14 \times 36 = 113,04$).
- **(D) ERRADA:** É a área do círculo externo inteiro, sem descontar o canteiro ($3,14 \times 100 = 314$).
</details>

---

## EIXO 4: Teorema de Pitágoras — Os Quadrados nos Lados, Ternos Mágicos e Diagonais

Sempre que uma figura tiver um **canto reto** ($90^\circ$, como o encontro de uma parede com o chão ou o canto de uma folha de papel) e formar um triângulo, nasce a ferramenta mais famosa da Geometria: o **Teorema de Pitágoras**.

### 1. Dicionário Zero: Quem é Quem no Triângulo Retângulo?

Um **triângulo retângulo** é qualquer triângulo que possui um **ângulo reto ($90^\circ$)**, sempre marcado com um quadradinho com um ponto no meio. Os lados recebem nomes específicos:

- **Catetos (`b` e `c`):** são os **dois lados menores** que encostam no quadradinho de $90^\circ$ (eles formam a letra **"L"** do canto da parede!).
- **Hipotenusa (`a`):** é sempre o **maior lado** do triângulo, que fica **em frente (oposto)** ao ângulo de $90^\circ$ — pense numa escada inclinada encostada na parede.

### 2. O Que a Fórmula `a² = b² + c²` Faz na Realidade?

Não é um truque mágico abstrato! Se você construir um **quadrado físico encostado em cada um dos três lados** de um triângulo retângulo de lados `3`, `4` e `5`:
- O quadrado no cateto menor tem área $3 \times 3 = \mathbf{9}$ quadradinhos.
- O quadrado no cateto maior tem área $4 \times 4 = \mathbf{16}$ quadradinhos.
- O quadrado na hipotenusa tem área $5 \times 5 = \mathbf{25}$ quadradinhos.
- **E repare:** $\mathbf{9 + 16 = 25}$! Exatamente os dois quadrados pequenos juntos enchem o quadrado grande!

$$a^2 = b^2 + c^2 \qquad \text{(Hipotenusa}^2 = \text{Cateto}^2 + \text{Cateto}^2\text{)}$$

**Regra prática de sinal (para não errar na hora H):**
- **Falta a Hipotenusa (lado maior)?** **SOMA** os quadrados e tira a raiz: $a = \sqrt{b^2 + c^2}$.
- **Falta um Cateto (um dos lados do "L")?** **SUBTRAI** do quadrado da hipotenusa e tira a raiz: $b = \sqrt{a^2 - c^2}$.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 4A: QUANDO SOMAR (RAMPA) × QUANDO SUBTRAIR (ESCADA NA PAREDE)</span>
    </div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 225" class="w-full h-auto" role="img" aria-label="Comparação visual entre encontrar a hipotenusa de uma rampa somando os quadrados de 9 e 12 e encontrar o cateto altura de uma escada de 10 metros afastada 6 metros da parede subtraindo os quadrados">
    <rect x="0" y="0" width="760" height="225" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Eixo 4 (Parte 1): Sinal de MAIS (+) × Sinal de MENOS (−) na Prática</text>

    <!-- Painel Esquerdo: Rampa (SOMA) -->
    <rect x="20" y="42" width="352" height="166" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="196" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">1. FALTA A HIPOTENUSA (MAIOR LADO) → SOMA!</text>

    <!-- Triângulo rampa -->
    <polygon points="84,158 274,158 84,84" fill="#ecfdf5" stroke="none" />
    <line x1="84" y1="84" x2="84" y2="158" stroke="#059669" stroke-width="3.6" />
    <line x1="84" y1="158" x2="274" y2="158" stroke="#4f46e5" stroke-width="3.6" />
    <line x1="84" y1="84" x2="274" y2="158" stroke="#e11d48" stroke-width="4" />
    <rect x="84" y="148" width="10" height="10" fill="none" stroke="#1e293b" stroke-width="1.4" />

    <text x="58" y="124" text-anchor="middle" font-size="10.2" font-weight="700" fill="#065f46">9 m</text>
    <text x="179" y="173" text-anchor="middle" font-size="10.2" font-weight="700" fill="#312e81">12 m (projeção no chão)</text>
    <text x="202" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c" transform="rotate(21 202 110)">rampa a = ? (15 m)</text>

    <rect x="38" y="180" width="316" height="22" rx="5" fill="#ecfdf5" stroke="#059669" />
    <text x="196" y="195" text-anchor="middle" font-size="9.8" font-weight="700" fill="#065f46">a = √(9² + 12²) = √(81 + 144) = √225 = 15 m</text>

    <!-- Painel Direito: Escada (SUBTRAI) -->
    <rect x="388" y="42" width="352" height="166" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="564" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">2. FALTA UM CATETO (LADO DO "L") → SUBTRAI!</text>

    <!-- Parede e chão -->
    <rect x="444" y="74" width="10" height="84" fill="#cbd5e1" />
    <line x1="454" y1="158" x2="646" y2="158" stroke="#059669" stroke-width="3.6" />
    <line x1="454" y1="78" x2="454" y2="158" stroke="#4f46e5" stroke-width="4" />
    <line x1="454" y1="78" x2="594" y2="158" stroke="#e11d48" stroke-width="4" />
    <rect x="454" y="148" width="10" height="10" fill="none" stroke="#1e293b" stroke-width="1.4" />
    <!-- Degraus da escada -->
    <circle cx="482" cy="94" r="2.2" fill="#ffffff" />
    <circle cx="510" cy="110" r="2.2" fill="#ffffff" />
    <circle cx="538" cy="126" r="2.2" fill="#ffffff" />
    <circle cx="566" cy="142" r="2.2" fill="#ffffff" />

    <text x="424" y="114" text-anchor="middle" font-size="9.6" font-weight="700" fill="#312e81">h = ?</text>
    <text x="424" y="127" text-anchor="middle" font-size="9.2" font-weight="700" fill="#312e81">(8 m)</text>
    <text x="524" y="173" text-anchor="middle" font-size="10.2" font-weight="700" fill="#065f46">6 m (afastada da parede)</text>
    <text x="556" y="106" text-anchor="middle" font-size="10.2" font-weight="700" fill="#be123c" transform="rotate(29 556 106)">escada = 10 m</text>

    <rect x="406" y="180" width="316" height="22" rx="5" fill="#fff1f2" stroke="#e11d48" />
    <text x="564" y="195" text-anchor="middle" font-size="9.8" font-weight="700" fill="#881337">h = √(10² − 6²) = √(100 − 36) = √64 = 8 m</text>
  </svg>
</div>

### 3. Atalho de Alta Velocidade: Ternos Pitagóricos

O Instituto ACCESS quase nunca obriga você a tirar raiz feia na mão — em 90% das provas aparecem **trincas inteiras famosas** (e seus múltiplos!):

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>TERNOS PITAGÓRICOS PARA BATER O OLHO E ACERTAR EM 5 SEGUNDOS</span>
    </div>
    <span class="edu-comp-badge">Atalho de Prova</span>
  </div>
  <div class="edu-cards-grid grid-3">
    <div class="edu-card card-emerald">
      <div class="edu-card-top"><span class="card-badge">Família 1 (A Rainha!)</span></div>
      <h4 class="card-title">3 — 4 — 5</h4>
      <p class="card-text">Múltiplos que mais caem: <strong>6-8-10</strong> (×2), <strong>9-12-15</strong> (×3), <strong>12-16-20</strong> (×4), <strong>15-20-25</strong> (×5) e <strong>30-40-50</strong> (×10).</p>
    </div>
    <div class="edu-card card-indigo">
      <div class="edu-card-top"><span class="card-badge">Família 2 (ACCESS!)</span></div>
      <h4 class="card-title">5 — 12 — 13</h4>
      <p class="card-text">Muito cobrada em provas recentes (como Promissão/SP)! Múltiplo famoso: <strong>10-24-26</strong> (×2).</p>
    </div>
    <div class="edu-card card-amber">
      <div class="edu-card-top"><span class="card-badge">Família 3</span></div>
      <h4 class="card-title">8 — 15 — 17</h4>
      <p class="card-text">Confira: <code>8² + 15² = 64 + 225 = 289 = 17²</code>. Aparece para testar quem só decorou o 3-4-5.</p>
    </div>
  </div>
</div>

### 4. Três Aplicações Diretas Que Caem em Concurso

1. **Diagonal do Retângulo:** A diagonal corta o retângulo em dois triângulos retângulos de catetos `b` e `h` → $d^2 = b^2 + h^2$.
2. **Diagonal do Quadrado (`d = l · √2`):** De onde vem essa fórmula? Aplicando Pitágoras com os dois catetos iguais a `l`:
   $$d^2 = l^2 + l^2 = 2l^2 \implies d = \sqrt{2l^2} = l\sqrt{2}$$
   *(Valores aproximados úteis se a prova pedir decimal: $\sqrt{2} \approx 1,41$ e $\sqrt{3} \approx 1,73$.)*
3. **Distância entre dois pontos no Plano Cartesiano:** Dados o Ponto $A(x_A, y_A)$ e o Ponto $B(x_B, y_B)$, o quanto andamos na horizontal é o cateto $\Delta x = |x_B - x_A|$ (a letra grega $\Delta$ "delta" significa apenas *diferença*), e o quanto subimos na vertical é o cateto $\Delta y = |y_B - y_A|$. Depois, basta aplicar Pitágoras:
   $$d_{AB} = \sqrt{(\Delta x)^2 + (\Delta y)^2}$$

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 4B: OS QUADRADOS DO 3-4-5, DIAGONAL E PLANO CARTESIANO</span>
    </div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 245" class="w-full h-auto" role="img" aria-label="Triângulo retângulo 3-4-5 com quadrados sobre cada lado mostrando 9 mais 16 igual a 25, e diagonal do quadrado e escada na parede">
    <rect x="0" y="0" width="760" height="245" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Eixo 4: Por Que a² = b² + c² Funciona e Suas Aplicações de Prova</text>

    <!-- Painel Esquerdo: 3-4-5 com quadrados -->
    <rect x="20" y="42" width="350" height="186" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="195" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">1. PROVA VISUAL: 9 + 16 = 25 (3-4-5)</text>

    <!-- Quadrado cateto vertical (3x3 -> 54x54) -->
    <rect x="64" y="92" width="54" height="54" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.6" />
    <line x1="82" y1="92" x2="82" y2="146" stroke="#a5b4fc" />
    <line x1="100" y1="92" x2="100" y2="146" stroke="#a5b4fc" />
    <line x1="64" y1="110" x2="118" y2="110" stroke="#a5b4fc" />
    <line x1="64" y1="128" x2="118" y2="128" stroke="#a5b4fc" />
    <text x="91" y="123" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">3²=9</text>

    <!-- Quadrado cateto horizontal (4x4 -> 72x72) -->
    <rect x="118" y="146" width="72" height="72" fill="#d1fae5" stroke="#059669" stroke-width="1.6" />
    <line x1="136" y1="146" x2="136" y2="218" stroke="#6ee7b7" />
    <line x1="154" y1="146" x2="154" y2="218" stroke="#6ee7b7" />
    <line x1="172" y1="146" x2="172" y2="218" stroke="#6ee7b7" />
    <line x1="118" y1="164" x2="190" y2="164" stroke="#6ee7b7" />
    <line x1="118" y1="182" x2="190" y2="182" stroke="#6ee7b7" />
    <line x1="118" y1="200" x2="190" y2="200" stroke="#6ee7b7" />
    <text x="154" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">4²=16</text>

    <!-- Triângulo central -->
    <polygon points="118,92 118,146 190,146" fill="#fef3c7" stroke="#1e293b" stroke-width="2" />
    <rect x="118" y="137" width="9" height="9" fill="none" stroke="#1e293b" stroke-width="1.2" />

    <!-- Caixa resumo da hipotenusa -->
    <rect x="210" y="92" width="142" height="126" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.8" />
    <text x="281" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">Hipotenusa = a</text>
    <text x="281" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="#be123c">a² = 9 + 16 = 25</text>
    <text x="281" y="162" text-anchor="middle" font-size="13" font-weight="700" fill="#881337">a = √25 = 5</text>
    <text x="281" y="188" text-anchor="middle" font-size="9.5" fill="#475569">Falta cateto? Subtraia!</text>
    <text x="281" y="203" text-anchor="middle" font-size="9.5" fill="#475569">Ex.: b = √(5² − 3²) = 4</text>

    <!-- Painel Direito: Aplicações -->
    <rect x="386" y="42" width="354" height="186" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="563" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">2. ONDE A BANCA ESCONDE O TRIÂNGULO</text>

    <!-- Quadrado com diagonal -->
    <rect x="412" y="88" width="90" height="90" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" />
    <line x1="412" y1="178" x2="502" y2="88" stroke="#e11d48" stroke-width="2.4" />
    <rect x="492" y="168" width="10" height="10" fill="none" stroke="#0284c7" stroke-width="1.2" />
    <text x="457" y="194" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">l</text>
    <text x="511" y="137" font-size="10.5" font-weight="700" fill="#0369a1">l</text>
    <text x="448" y="128" font-size="10.5" font-weight="700" fill="#be123c" transform="rotate(-45 448 128)">d = l√2</text>
    <text x="457" y="213" text-anchor="middle" font-size="9.5" fill="#475569">Diagonal do quadrado</text>

    <!-- Plano cartesiano -->
    <line x1="564" y1="178" x2="710" y2="178" stroke="#64748b" stroke-width="1.5" />
    <line x1="576" y1="190" x2="576" y2="84" stroke="#64748b" stroke-width="1.5" />
    <line x1="598" y1="160" x2="684" y2="160" stroke="#059669" stroke-width="1.8" stroke-dasharray="4,2" />
    <line x1="684" y1="160" x2="684" y2="98" stroke="#4f46e5" stroke-width="1.8" stroke-dasharray="4,2" />
    <line x1="598" y1="160" x2="684" y2="98" stroke="#e11d48" stroke-width="2.4" />
    <circle cx="598" cy="160" r="4" fill="#1e293b" />
    <circle cx="684" cy="98" r="4" fill="#1e293b" />
    <text x="594" y="172" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1e293b">A(1,2)</text>
    <text x="692" y="92" text-anchor="middle" font-size="8.6" font-weight="700" fill="#1e293b">B(6,14)</text>
    <text x="641" y="155" text-anchor="middle" font-size="9" font-weight="700" fill="#047857">Δx = 5</text>
    <text x="706" y="132" text-anchor="middle" font-size="9" font-weight="700" fill="#4338ca">Δy = 12</text>
    <text x="626" y="121" text-anchor="middle" font-size="9.5" font-weight="700" fill="#be123c">d = 13</text>
    <text x="644" y="213" text-anchor="middle" font-size="9.2" fill="#475569">Distância A → B (5-12-13)</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 4**
> 1. Os dois **catetos** formam o "L" de $90^\circ$ e a **hipotenusa** é sempre o maior lado (em frente ao $90^\circ$): **$a^2 = b^2 + c^2$**.
> 2. Procurando a **hipotenusa**, **some** os quadrados; procurando um **cateto**, **subtraia** da hipotenusa ao quadrado.
> 3. Decore os ternos **3-4-5** (e múltiplos), **5-12-13** e **8-15-17**, além da diagonal do quadrado **$d = l\sqrt{2}$**.

---

### 🛑 Checkpoints do Eixo 4 (Fixação Imediata)

### Questão 10
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Para garantir acessibilidade na entrada de um prédio público, a equipe de engenharia projetou uma rampa reta que vence uma altura vertical de $9\text{ m}$ (cateto) ao longo de uma projeção horizontal de $12\text{ m}$ (cateto). Qual será o comprimento exato da superfície inclinada dessa rampa?

(A) A rampa inclinada terá exatamente 21 metros de comprimento.
(B) A rampa inclinada terá exatamente 15 metros de comprimento.
(C) A rampa inclinada terá exatamente 18 metros de comprimento.
(D) A rampa inclinada terá exatamente 14 metros de comprimento.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **Passo a passo:** A rampa é a hipotenusa ($a$). Pelo terno `3-4-5` multiplicado por $3$: `9-12-15` → $a = \mathbf{15\text{ m}}$. Conferindo na conta: $a^2 = 9^2 + 12^2 = 81 + 144 = 225 \implies a = \sqrt{225} = 15\text{ m}$.
- **(B) CORRETA:** Aplicação exata de Pitágoras e do terno `9-12-15`.
- **(A) ERRADA:** Apenas somou os catetos diretamente ($9 + 12 = 21$), ignorando a diagonal.
- **(C) e (D) ERRADAS:** Valores incorretos que não satisfazem $a^2 = 225$.
</details>

### Questão 11
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um eletricista municipal apoiou uma escada de $10\text{ m}$ de comprimento em uma parede perfeitamente vertical, mantendo a base da escada afastada $6\text{ m}$ do rodapé da parede. Em qual altura da parede a ponta superior da escada está apoiada?

(A) A ponta da escada atinge exatamente 12 metros de altura.
(B) A ponta da escada atinge exatamente 4 metros de altura.
(C) A ponta da escada atinge exatamente 7 metros de altura.
(D) A ponta da escada atinge exatamente 8 metros de altura.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **Passo a passo:** Atenção! A escada ($10\text{ m}$) é a **hipotenusa**, e queremos um **cateto** ($h$). Portanto, **subtraímos**: $h^2 = 10^2 - 6^2 = 100 - 36 = 64 \implies h = \sqrt{64} = \mathbf{8\text{ m}}$ (terno `6-8-10`, dobro de `3-4-5`).
- **(D) CORRETA:** Identifica corretamente que falta um cateto e aplica subtração.
- **(A) ERRADA:** A altura na parede jamais pode ser maior que a própria escada de $10\text{ m}$!
- **(B) ERRADA:** Apenas subtraiu $10 - 6 = 4$ sem elevar ao quadrado.
- **(C) ERRADA:** Estimativa incorreta ($7^2 + 6^2 = 85 \neq 100$).
</details>

### Questão 12
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um pátio interno quadrado possui lado medindo $10\text{ m}$. Um servidor caminha em linha reta de um canto ao canto exatamente oposto (diagonal do quadrado). Adotando $\sqrt{2} \approx 1,41$, qual é a distância percorrida nessa travessia diagonal?

(A) A travessia diagonal corresponde a aproximadamente 10,0 metros.
(B) A travessia diagonal corresponde a aproximadamente 20,0 metros.
(C) A travessia diagonal corresponde a aproximadamente 14,1 metros.
(D) A travessia diagonal corresponde a aproximadamente 17,3 metros.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **Passo a passo:** Diagonal do quadrado: $d = l\sqrt{2} = 10 \times 1,41 = \mathbf{14,1\text{ m}}$. Conferindo por Pitágoras: $d^2 = 10^2 + 10^2 = 200 \implies d = \sqrt{200} = 10\sqrt{2} \approx 14,1\text{ m}$.
- **(C) CORRETA:** Aplica corretamente $d = l\sqrt{2}$.
- **(A) ERRADA:** É a medida do lado, não da diagonal.
- **(B) ERRADA:** É o caminho pelos dois lados do quadrado ($10 + 10 = 20\text{ m}$), maior que a diagonal.
- **(D) ERRADA:** Confundiu $\sqrt{2} \approx 1,41$ com $\sqrt{3} \approx 1,73$.
</details>

---

## EIXO 5: Geometria Espacial — Volumes, Área Total e Capacidade (Cubo, Paralelepípedo e Cilindro)

Agora subimos da folha plana (`2D`) para o mundo real dos objetos com profundidade (`3D`). A melhor notícia da Matemática inteira cabe em uma única linha:

### A Regra de Ouro Unificadora: Empilhar Folhas de Papel!

Imagine que você coloca uma folha retangular no chão (essa é a **Área da Base, $A_b$**) e começa a empilhar centenas de folhas idênticas até atingir uma altura **`h`**. Todo sólido reto (com paredes verticais e tampa igual ao fundo) obedece exatamente à mesma lógica:

$$V = A_{\text{base}} \times h$$

Agora vamos olhar os **3 sólidos campeões do Instituto ACCESS**, um por vez:

### 1. Cubo (A Caixa Totalmente Igual)

O cubo é um dado de tabuleiro: tem **6 faces quadradas idênticas** e **12 arestas** (bordas), todas com a mesma medida **`a`** (aresta).
- **Volume (`V`):** Base é um quadrado ($A_b = a^2$) vezes altura $a$:
  $$V_{\text{cubo}} = a \cdot a \cdot a = a^3$$
- **Área Total (`A_t`):** Soma das 6 faces quadradas iguais (útil quando a questão pede papel de embrulho ou tinta):
  $$A_{\text{total}} = 6 \cdot a^2$$
- **Efeito de Escala (pegadinha famosa!):** Se você **dobrar** a aresta de um cubo (de $a$ para $2a$), a **área** multiplica por $2^2 = \mathbf{4}$, e o **volume** multiplica por $2^3 = \mathbf{8}$! (Nunca diga que "dobra o volume"!)

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 5A: PILHA DE ANDARES (V = A<sub>b</sub> × h) E POR QUE DOBRAR A ARESTA MULTIPLICA POR 8</span>
    </div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 230" class="w-full h-auto" role="img" aria-label="Pilha de 5 andares de 12 metros quadrados formando 60 metros cúbicos e comparação entre cubo 1 por 1 por 1 e cubo 2 por 2 por 2 formado por 8 cubinhos">
    <rect x="0" y="0" width="760" height="230" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Eixo 5 (Parte 1): Volume é Empilhar Camadas — e Dobrar a Aresta Vira 8×!</text>

    <!-- Painel Esquerdo: Pilha de Andares -->
    <rect x="20" y="42" width="336" height="172" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="188" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">1. PILHA DE ANDARES (EX.: 4 m × 3 m × 5 m)</text>

    <!-- Bloco com 5 fatias horizontais -->
    <polygon points="88,92 208,92 242,72 122,72" fill="#a7f3d0" stroke="#059669" stroke-width="1.6" />
    <rect x="88" y="92" width="120" height="75" fill="#34d399" stroke="#059669" stroke-width="1.6" />
    <polygon points="208,92 242,72 242,147 208,167" fill="#10b981" stroke="#059669" stroke-width="1.6" />
    <!-- 4 linhas horizontais dividindo em 5 camadas -->
    <line x1="88" y1="107" x2="208" y2="107" stroke="#065f46" stroke-width="1.2" />
    <line x1="88" y1="122" x2="208" y2="122" stroke="#065f46" stroke-width="1.2" />
    <line x1="88" y1="137" x2="208" y2="137" stroke="#065f46" stroke-width="1.2" />
    <line x1="88" y1="152" x2="208" y2="152" stroke="#065f46" stroke-width="1.2" />
    <line x1="208" y1="107" x2="242" y2="87" stroke="#065f46" stroke-width="1" />
    <line x1="208" y1="122" x2="242" y2="102" stroke="#065f46" stroke-width="1" />
    <line x1="208" y1="137" x2="242" y2="117" stroke="#065f46" stroke-width="1" />
    <line x1="208" y1="152" x2="242" y2="132" stroke="#065f46" stroke-width="1" />

    <text x="165" y="85" text-anchor="middle" font-size="9.2" font-weight="700" fill="#064e3b">A base = 12 m²</text>
    <text x="58" y="133" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">h = 5 m</text>
    <text x="58" y="145" text-anchor="middle" font-size="8.2" fill="#047857">(5 andares)</text>
    <text x="148" y="180" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">4 m × 3 m = 12 m² por andar</text>
    <rect x="38" y="186" width="300" height="22" rx="5" fill="#ecfdf5" stroke="#059669" />
    <text x="188" y="201" text-anchor="middle" font-size="9.6" font-weight="700" fill="#065f46">V = 12 × 5 = 60 m³ = 60.000 litros</text>

    <!-- Painel Direito: Dobrar aresta multiplica por 8 -->
    <rect x="372" y="42" width="368" height="172" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="556" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">2. DOBRAR A ARESTA MULTIPLICA O VOLUME POR 8 (2³)</text>

    <!-- Cubo 1x1x1 -->
    <polygon points="416,128 456,128 474,112 434,112" fill="#c7d2fe" stroke="#4f46e5" stroke-width="1.6" />
    <rect x="416" y="128" width="40" height="40" fill="#818cf8" stroke="#4f46e5" stroke-width="1.6" />
    <polygon points="456,128 474,112 474,152 456,168" fill="#6366f1" stroke="#4f46e5" stroke-width="1.6" />
    <text x="436" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">1 m³</text>
    <text x="436" y="180" text-anchor="middle" font-size="9" font-weight="700" fill="#312e81">aresta = 1 m</text>

    <!-- Seta ×2 -->
    <path d="M 484 134 L 538 134" stroke="#e11d48" stroke-width="2.6" />
    <polygon points="544,134 534,128 534,140" fill="#e11d48" />
    <text x="511" y="124" text-anchor="middle" font-size="9.2" font-weight="700" fill="#be123c">dobra (×2)</text>

    <!-- Cubo 2x2x2 fatiado em 8 cubinhos -->
    <polygon points="558,94 638,94 674,68 594,68" fill="#fde68a" stroke="#d97706" stroke-width="1.6" />
    <rect x="558" y="94" width="80" height="74" fill="#fbbf24" stroke="#d97706" stroke-width="1.6" />
    <polygon points="638,94 674,68 674,142 638,168" fill="#f59e0b" stroke="#d97706" stroke-width="1.6" />
    <!-- Divisórias 2x2x2 -->
    <line x1="598" y1="94" x2="598" y2="168" stroke="#92400e" stroke-width="1.5" />
    <line x1="558" y1="131" x2="638" y2="131" stroke="#92400e" stroke-width="1.5" />
    <line x1="598" y1="94" x2="634" y2="68" stroke="#92400e" stroke-width="1.5" />
    <line x1="576" y1="81" x2="656" y2="81" stroke="#92400e" stroke-width="1.5" />
    <line x1="656" y1="81" x2="656" y2="155" stroke="#92400e" stroke-width="1.5" />
    <line x1="638" y1="131" x2="674" y2="105" stroke="#92400e" stroke-width="1.5" />
    <text x="578" y="117" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">1</text>
    <text x="618" y="117" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">2</text>
    <text x="578" y="153" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">3</text>
    <text x="618" y="153" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">4</text>
    <text x="706" y="112" text-anchor="middle" font-size="8.6" font-weight="700" fill="#92400e">+ 4 atrás</text>
    <text x="706" y="124" text-anchor="middle" font-size="8.6" font-weight="700" fill="#92400e">= 8 cubos!</text>
    <text x="610" y="180" text-anchor="middle" font-size="9" font-weight="700" fill="#92400e">aresta = 2 m</text>

    <rect x="392" y="186" width="328" height="22" rx="5" fill="#fff1f2" stroke="#e11d48" />
    <text x="556" y="201" text-anchor="middle" font-size="9.5" font-weight="700" fill="#881337">Área × 2² (= 4×)  |  Volume × 2³ (= 8×) — NÃO dobra!</text>
  </svg>
</div>

### 2. Paralelepípedo Retângulo (Caixa de Arquivo / Reservatório Retangular)

É a forma de um tijolo, de uma sala ou de uma piscina retangular, com três medidas: **comprimento (`c`)**, **largura (`l`)** e **altura/profundidade (`h`)**.
- **Volume (`V`):** Base é um retângulo ($c \cdot l$) vezes a altura ($h$):
  $$V_{\text{paralelepípedo}} = c \cdot l \cdot h$$
- **Área Total (`A_t`):** São **3 pares de faces iguais** (fundo e tampa: $cl$; frente e trás: $ch$; lateral esquerda e direita: $lh$):
  $$A_{\text{total}} = 2 \cdot (c\cdot l + c\cdot h + l\cdot h)$$
  *(Atenção: se a caixa for **sem tampa**, como uma piscina ou caixa aberta, tire um $c\cdot l$!)*
- **Diagonal Espacial (`D` — linha reta de um canto de baixo ao canto oposto lá em cima):** $D = \sqrt{c^2 + l^2 + h^2}$.
- **Quando a questão altera as dimensões em `%` ou fração:** Não chute! Calcule **cada nova medida separadamente** (ex.: aumentar $8\text{ m}$ em $20\%$ → $8 \times 1,2 = 9,6\text{ m}$; reduzir $3\text{ m}$ em um terço → $3 - 1 = 2\text{ m}$) e só então multiplique as três novas dimensões!

### 3. Cilindro Circular Reto (Lata / Tambor / Caixa d'Água Redonda)

O cilindro é uma pilha de moedas idênticas de raio **`r`** até a altura **`h`**.
- **Volume (`V`):** A base é um círculo ($A_b = \pi r^2$), então basta multiplicar pela altura:
  $$V_{\text{cilindro}} = \pi \cdot r^2 \cdot h$$
- **Área Lateral (`A_l` — o rótulo da lata!):** Se você rasgar o rótulo de papel de uma lata de ervilha verticalmente e abrir na mesa, ele vira um **retângulo perfeito**! A base desse retângulo é a volta da tampa ($2\pi r$) e a altura é $h$:
  $$A_{\text{lateral}} = 2 \cdot \pi \cdot r \cdot h$$
- **Área Total (`A_t`):** Rótulo lateral + fundo circular + tampa circular:
  $$A_{\text{total}} = 2\pi r^2 + 2\pi r h$$

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 5B: OS 3 SÓLIDOS (V = A<sub>b</sub> × h) + RÓTULO DO CILINDRO</span>
    </div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 235" class="w-full h-auto" role="img" aria-label="Cubo, paralelepípedo e cilindro com suas fórmulas de volume e a planificação retangular do rótulo do cilindro">
    <rect x="0" y="0" width="760" height="235" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Eixo 5: Regra Única para Todos os Sólidos Retos — Volume = Área da Base × Altura</text>

    <!-- 1. Cubo -->
    <rect x="18" y="42" width="166" height="175" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="101" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">1. CUBO</text>
    <polygon points="62,98 118,98 142,78 86,78" fill="#c7d2fe" stroke="#4f46e5" stroke-width="1.6" />
    <rect x="62" y="98" width="56" height="56" fill="#818cf8" stroke="#4f46e5" stroke-width="1.6" />
    <polygon points="118,98 142,78 142,134 118,154" fill="#6366f1" stroke="#4f46e5" stroke-width="1.6" />
    <text x="90" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#312e81">a</text>
    <text x="53" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#312e81">a</text>
    <text x="136" y="152" font-size="10" font-weight="700" fill="#312e81">a</text>
    <text x="101" y="191" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">V = a³</text>
    <text x="101" y="207" text-anchor="middle" font-size="9.2" fill="#475569">Área total = 6a²</text>

    <!-- 2. Paralelepípedo -->
    <rect x="198" y="42" width="194" height="175" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="295" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">2. PARALELEPÍPEDO</text>
    <polygon points="228,108 326,108 356,84 258,84" fill="#a7f3d0" stroke="#059669" stroke-width="1.6" />
    <rect x="228" y="108" width="98" height="46" fill="#34d399" stroke="#059669" stroke-width="1.6" />
    <polygon points="326,108 356,84 356,130 326,154" fill="#10b981" stroke="#059669" stroke-width="1.6" />
    <text x="277" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">c (comprimento)</text>
    <text x="219" y="135" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">h</text>
    <text x="349" y="148" font-size="10" font-weight="700" fill="#065f46">l</text>
    <text x="295" y="191" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">V = c · l · h</text>
    <text x="295" y="207" text-anchor="middle" font-size="9.2" fill="#475569">A total = 2(cl + ch + lh)</text>

    <!-- 3. Cilindro + Planificação -->
    <rect x="406" y="42" width="336" height="175" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="574" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">3. CILINDRO + RÓTULO PLANIFICADO</text>

    <!-- Cilindro -->
    <path d="M 432 94 L 432 146 A 36 12 0 0 0 504 146 L 504 94 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.6" />
    <ellipse cx="468" cy="94" rx="36" ry="12" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6" />
    <line x1="468" y1="94" x2="504" y2="94" stroke="#e11d48" stroke-width="1.8" />
    <text x="486" y="104" text-anchor="middle" font-size="9.5" font-weight="700" fill="#be123c">r</text>
    <text x="422" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">h</text>

    <!-- Seta de planificação -->
    <path d="M 515 120 L 548 120" stroke="#64748b" stroke-width="2" />
    <polygon points="554,120 545,115 545,125" fill="#64748b" />
    <text x="533" y="112" text-anchor="middle" font-size="8.2" fill="#475569">abre</text>

    <!-- Rótulo aberto -->
    <rect x="562" y="94" width="144" height="52" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6" />
    <text x="634" y="123" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0369a1">A lateral = 2πrh</text>
    <text x="634" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="#be123c">base = 2πr</text>
    <text x="720" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">h</text>

    <text x="574" y="191" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">V = π · r² · h</text>
    <text x="574" y="207" text-anchor="middle" font-size="9.2" fill="#475569">A total = 2πr² + 2πrh (tampa + fundo + rótulo)</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 5**
> 1. Todo sólido reto segue **$V = A_{\text{base}} \times h$**: cubo (**$a^3$**), paralelepípedo (**$c \cdot l \cdot h$**) e cilindro (**$\pi r^2 h$**).
> 2. O rótulo lateral do cilindro desenrolado é um retângulo de base $2\pi r$ e altura $h$ (**$A_l = 2\pi r h$**).
> 3. Ao **dobrar** as arestas de um sólido, a área multiplica por **$4$** ($2^2$) e o volume multiplica por **$8$** ($2^3$) — e lembre: **$1\text{ m}^3 = 1.000\text{ L}$** e **$1\text{ dm}^3 = 1\text{ L}$**!

---

### 🛑 Checkpoints do Eixo 5 (Fixação Imediata)

### Questão 13
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O almoxarifado de uma secretaria municipal utiliza recipientes cúbicos com aresta interna de $30\text{ cm}$ para armazenar solução de limpeza. Qual é a capacidade máxima, em litros, de um desses recipientes?

(A) Cada recipiente comporta exatamente 27 litros de solução.
(B) Cada recipiente comporta exatamente 90 litros de solução.
(C) Cada recipiente comporta exatamente 9 litros de solução.
(D) Cada recipiente comporta exatamente 54 litros de solução.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **Passo a passo (truque de ouro em dm!):** Converta a aresta **antes** de elevar ao cubo: $30\text{ cm} = 3\text{ dm}$. Agora eleve ao cubo: $V = 3^3 = 3 \times 3 \times 3 = 27\text{ dm}^3 = \mathbf{27\text{ litros}}$! *(Se fizesse em cm: $30^3 = 27.000\text{ cm}^3 = 27.000\text{ mL} = 27\text{ L}$.)*
- **(A) CORRETA:** Conversão e potenciação exatas.
- **(B) ERRADA:** Calculou $30 \times 3 = 90$ (erro clássico de multiplicar pelo expoente em vez de elevar ao cubo).
- **(C) ERRADA:** Calculou $3^2 = 9$ (área de uma face em $\text{dm}^2$, não o volume!).
- **(D) ERRADA:** Calculou a **área total** das 6 faces em $\text{dm}^2$ ($6 \times 3^2 = 54$).
</details>

### Questão 14
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um reservatório em formato de paralelepípedo retângulo de um ginásio municipal mede $5\text{ m}$ de comprimento, $4\text{ m}$ de largura e $1,2\text{ m}$ de altura. Se o reservatório está preenchido com exatamente $75\%$ de sua capacidade total, quantos litros de água ele contém nesse momento?

(A) O reservatório contém exatamente 24.000 litros de água.
(B) O reservatório contém exatamente 12.000 litros de água.
(C) O reservatório contém exatamente 18.000 litros de água.
(D) O reservatório contém exatamente 15.000 litros de água.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **Passo a passo:** 1º Volume total: $V = 5 \times 4 \times 1,2 = 20 \times 1,2 = 24\text{ m}^3$. 2º Convertendo para litros: $24 \times 1.000 = 24.000\text{ L}$. 3º Calculando $75\%$ (que é $\frac{3}{4}$): $24.000 \times 0,75 = \mathbf{18.000\text{ L}}$.
- **(C) CORRETA:** Calcula o volume total, converte para litros e aplica corretamente os $75\%$.
- **(A) ERRADA:** É a capacidade total ($100\%$), esquecendo de aplicar os $75\%$.
- **(B) ERRADA:** Corresponde à metade ($50\%$), e não a $75\%$.
- **(D) ERRADA:** Erro no cálculo percentual ou na multiplicação da altura.
</details>

### Questão 15
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Uma caixa d'água cilíndrica de uma escola rural tem raio interno da base igual a $1\text{ m}$ e altura interna de $2\text{ m}$. Adotando $\pi = 3,14$, qual é a capacidade total máxima dessa caixa d'água, em litros?

(A) A caixa d'água comporta exatamente 3.140 litros.
(B) A caixa d'água comporta exatamente 12.560 litros.
(C) A caixa d'água comporta exatamente 2.000 litros.
(D) A caixa d'água comporta exatamente 6.280 litros.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **Passo a passo:** 1º Volume do cilindro: $V = \pi \cdot r^2 \cdot h = 3,14 \times 1^2 \times 2 = 3,14 \times 1 \times 2 = 6,28\text{ m}^3$. 2º Convertendo para litros ($\times 1.000$): $6,28 \times 1.000 = \mathbf{6.280\text{ litros}}$.
- **(D) CORRETA:** Aplica corretamente $V = \pi r^2 h$ e converte de $\text{m}^3$ para litros.
- **(A) ERRADA:** Esqueceu de multiplicar pela altura $h = 2$ ($3,14 \times 1.000$).
- **(B) ERRADA:** Dobrou o raio por engano ($3,14 \times 2^2 \times 2$ dividido erroneamente ou $4 \times 3,14 \times 1.000$).
- **(C) ERRADA:** Ignorou completamente o fator $\pi = 3,14$.
</details>

---

## Bateria Final: 10 Questões no Padrão Instituto ACCESS (6 Oficiais + 4 Adaptadas)

Chegou a hora da prova real! As **6 questões oficiais** do Instituto ACCESS abaixo estão **100% fiéis aos cadernos originais** (conferidas no gabarito definitivo), mescladas com **4 questões adaptadas** em formatos variados (Múltipla Escolha, Afirmativas Romanas e V ou F) para cobrir absolutamente todo o edital de Geometria da Semana 08.

### Questão 16
**Banca:** Instituto ACCESS (Prefeitura Municipal de Promissão/SP — 2026 | Escriturário A — Q13)
Para realizar a manutenção preventiva de dois servidores em um galpão industrial, um técnico precisa se deslocar do Ponto A, de coordenadas (1, 2), até o Ponto B, de coordenadas (6, 14), conforme o plano cartesiano da planta baixa do local. Considerando que o deslocamento será feito em linha reta e que as unidades estão na mesma escala, qual é a distância exata entre esses dois servidores?

(A) A distância é de 13 unidades.
(B) A distância é de 7 unidades.
(C) A distância é de 15 unidades.
(D) A distância é de 17 unidades.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **Passo a passo:** 1º Deslocamento horizontal (cateto): $\Delta x = 6 - 1 = 5$. 2º Deslocamento vertical (cateto): $\Delta y = 14 - 2 = 12$. 3º Teorema de Pitágoras: $d^2 = 5^2 + 12^2 = 25 + 144 = 169 \implies d = \sqrt{169} = \mathbf{13\text{ unidades}}$ *(lembrou do terno pitagórico **`5-12-13`** do Eixo 4? Matava em 3 segundos!)*.
- **(A) CORRETA:** Aplicação exata da distância entre pontos / Pitágoras.
- **(B) ERRADA:** Resultado obtido ao subtrair os catetos ($12 - 5 = 7$).
- **(C) ERRADA:** Terno `9-12-15`, não se aplica a `5` e `12`.
- **(D) ERRADA:** Resultado obtido ao somar os catetos ($5 + 12 = 17$) — andar em "L", não em linha reta!
</details>

### Questão 17
**Banca:** Instituto ACCESS (Prefeitura Municipal de Rodeiro/MG — 2025 | Assistente Administrativo — Q11)
Uma lona retangular será instalada para cobrir parcialmente um pátio aberto. A lona possui 12,5 m de comprimento e 8,4 m de largura. Determine a área total coberta, desconsiderando margens e dobras.

(A) A área total coberta é de 105 m².
(B) A área total coberta é de 112 m².
(C) A área total coberta é de 98 m².
(D) A área total coberta é de 120 m².
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **Passo a passo:** Área do retângulo: $A = 12,5 \times 8,4$. Truque mental super fácil para multiplicar por $12,5$ (que é $\frac{100}{8}$!): divida $8,4$ por $8$ → $1,05$, e multiplique por $100$ → $\mathbf{105\text{ m}^2}$! Conferindo pela conta tradicional: $12,5 \times 8 = 100$ e $12,5 \times 0,4 = 5$; logo $100 + 5 = \mathbf{105\text{ m}^2}$.
- **(A) CORRETA:** Cálculo exato de $12,5 \times 8,4 = 105\text{ m}^2$.
- **(B), (C) e (D) ERRADAS:** Valores obtidos por arredondamento indevido ou erro na multiplicação decimal.
</details>

### Questão 18
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
A servidora Carla precisa orçar o revestimento do piso e a pintura da mureta de contorno de um jardim em formato de **trapézio retângulo**. O projeto informa base maior $B = 20\text{ m}$, base menor $b = 12\text{ m}$, altura perpendicular $h = 6\text{ m}$ e lado inclinado medindo $10\text{ m}$. Os valores corretos da **área** e do **perímetro** desse jardim são, respectivamente:

(A) Área igual a 192 m² e perímetro igual a 48 m.
(B) Área igual a 96 m² e perímetro igual a 48 m.
(C) Área igual a 96 m² e perímetro igual a 42 m.
(D) Área igual a 120 m² e perímetro igual a 44 m.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **Passo a passo:** 1º **Área:** $A = \dfrac{(B + b) \cdot h}{2} = \dfrac{(20 + 12) \times 6}{2} = \dfrac{32 \times 6}{2} = \dfrac{192}{2} = \mathbf{96\text{ m}^2}$. 2º **Perímetro** (soma dos 4 lados externos — como é trapézio retângulo, a altura $h = 6\text{ m}$ é um dos lados!): $P = 20 + 12 + 6 + 10 = \mathbf{48\text{ m}}$.
- **(B) CORRETA:** Área $96\text{ m}^2$ e perímetro $48\text{ m}$.
- **(A) ERRADA:** Esqueceu de dividir a área do trapézio por $2$ ($192\text{ m}^2$).
- **(C) ERRADA:** Esqueceu de somar a lateral reta ($6\text{ m}$) no perímetro ($20 + 12 + 10 = 42\text{ m}$).
- **(D) ERRADA:** Multiplicou base maior pela altura ($20 \times 6 = 120\text{ m}^2$) e errou o perímetro.
</details>

### Questão 19
**Banca:** Instituto ACCESS (Prefeitura Municipal de Estrela Dalva/MG — 2025 | Auxiliar Administrativo — Q17)
Para indicar a entrada e informar algumas regras de um parque ecológico, foi feita uma placa triangular, que se assemelha a uma seta. Se a placa tem 60 cm de base e 80 cm de altura, qual é a sua área?

(A) A área da placa é de 3600 cm².
(B) A área da placa é de 2800 cm².
(C) A área da placa é de 3200 cm².
(D) A área da placa é de 2400 cm².
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **Passo a passo:** $A_{\text{triângulo}} = \dfrac{b \cdot h}{2} = \dfrac{60 \times 80}{2} = \dfrac{4.800}{2} = \mathbf{2.400\text{ cm}^2}$.
- **(D) CORRETA:** Aplicação direta da área do triângulo (ambas as medidas já estão em centímetros).
- **(A) ERRADA:** Corresponde a $60^2 = 3.600$ (ignora a base/altura distintas e o divisor $2$).
- **(B) e (C) ERRADAS:** Valores que não correspondem à metade do produto $60 \times 80$.
</details>

### Questão 20
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O setor de obras projetou uma plataforma circular para apresentações culturais com **diâmetro** igual a $10\text{ m}$. Adotando $\pi = 3,14$, analise as afirmativas abaixo:

I. O raio da plataforma circular mede exatamente $5\text{ m}$.  
II. O comprimento total da borda externa (circunferência) da plataforma mede $31,4\text{ m}$.  
III. A área total do piso circular da plataforma corresponde a $314,0\text{ m}^2$.  

Assinale a alternativa CORRETA:

(A) Apenas as afirmativas I e III estão corretas.
(B) Apenas as afirmativas I e II estão corretas.
(C) Apenas as afirmativas II e III estão corretas.
(D) Todas as afirmativas I, II e III estão corretas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **I (VERDADEIRA):** O raio é sempre metade do diâmetro: $r = 10 \div 2 = 5\text{ m}$.
- **II (VERDADEIRA):** $C = \pi \cdot d = 3,14 \times 10 = 31,4\text{ m}$.
- **III (FALSA):** Armadilha clássica de usar o diâmetro como raio! O correto é $A = \pi \cdot r^2 = 3,14 \times 5^2 = 3,14 \times 25 = \mathbf{78,5\text{ m}^2}$ (e não $3,14 \times 10^2 = 314\text{ m}^2$).
- **(B) CORRETA:** Apenas I e II procedem.
- **(A), (C) e (D) ERRADAS:** Todas incluem a afirmativa III, que confundiu diâmetro com raio.
</details>

### Questão 21
**Banca:** Instituto ACCESS (Prefeitura Municipal de Apiaí/SP — 2025 | Escriturário — Q13)
Uma empresa de bebidas enche garrafões cúbicos com suco para transporte. Cada garrafão tem aresta de 0,5 metros. Qual o volume (V) de suco em litros que cabe em um desses garrafões?

(A) V = 100 litros.
(B) V = 50 litros.
(C) V = 75 litros.
(D) V = 125 litros.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **Passo a passo (usando a ponte sagrada do Eixo 1!):** $0,5\text{ m} = 5\text{ dm}$. Elevando ao cubo: $V = 5^3 = 5 \times 5 \times 5 = 125\text{ dm}^3 = \mathbf{125\text{ litros}}$. *(Conferindo em $\text{m}^3$: $0,5 \times 0,5 \times 0,5 = 0,125\text{ m}^3$; vezes $1.000 = \mathbf{125\text{ L}}$!)*
- **(D) CORRETA:** Cálculo exato do volume cúbico e conversão para litros.
- **(A), (B) e (C) ERRADAS:** Valores que ignoram o efeito cúbico ($0,5^3 = 0,125$, e não $0,10$, $0,05$ ou $0,075$).
</details>

### Questão 22
**Banca:** Instituto ACCESS (Prefeitura Municipal de Estrela Dalva/MG — 2025 | Auxiliar Administrativo — Q20)
Pedro foi contratado para construir um reservatório cúbico com aresta de 2 metros, mas observou que o terreno permitia e sugeriu fazê-lo em formato de paralelepípedo, com 2 metros de largura, 2 metros de profundidade e 3 metros de comprimento. Se a sugestão de Pedro for aceita, qual será o volume (V) a mais de água que o reservatório vai comportar, em relação ao projeto inicial?

(A) V = 9000 litros.
(B) V = 6000 litros.
(C) V = 4000 litros.
(D) V = 2000 litros.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **Passo a passo:** 1º Projeto inicial (cubo de aresta $2\text{ m}$): $V_1 = 2^3 = 8\text{ m}^3 = 8.000\text{ L}$. 2º Sugestão de Pedro (paralelepípedo $2 \times 2 \times 3$): $V_2 = 12\text{ m}^3 = 12.000\text{ L}$. 3º Volume **a mais**: $12.000 - 8.000 = \mathbf{4.000\text{ litros}}$.
- **(C) CORRETA:** Compara corretamente os dois reservatórios e converte a diferença para litros.
- **(A), (B) e (D) ERRADAS:** Não correspondem à diferença exata de $4\text{ m}^3 = 4.000\text{ L}$.
</details>

### Questão 23
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O servidor Henrique precisa encher completamente um reservatório **cilíndrico** vazio com raio interno da base de $2\text{ m}$ e altura interna de $2,5\text{ m}$, utilizando uma bomba com vazão constante de $200\text{ litros por minuto}$. Adotando $\pi = 3,14$, quanto tempo exato será necessário para encher todo o reservatório?

(A) O enchimento levará exatamente 125 minutos completos.
(B) O enchimento levará exatamente 157 minutos completos.
(C) O enchimento levará exatamente 314 minutos completos.
(D) O enchimento levará exatamente 78 minutos completos.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **Passo a passo:** 1º Volume do cilindro: $V = \pi \cdot r^2 \cdot h = 3,14 \times 2^2 \times 2,5 = 3,14 \times 4 \times 2,5 = 3,14 \times 10 = 31,4\text{ m}^3$. 2º Convertendo para litros ($\times 1.000$): $31,4 \times 1.000 = 31.400\text{ L}$. 3º Dividindo pela vazão: $31.400 \div 200 = 314 \div 2 = \mathbf{157\text{ minutos}}$.
- **(B) CORRETA:** Integra volume do cilindro, conversão para litros e razão de vazão.
- **(A) ERRADA:** Resultado incorreto sem considerar $\pi$ corretamente.
- **(C) ERRADA:** Dividiu por $100$ em vez de $200$ ($31.400 \div 100 = 314$).
- **(D) ERRADA:** Esqueceu de elevar o raio ao quadrado (usou $r = 2$ em vez de $r^2 = 4$, obtendo metade do tempo).
</details>

### Questão 24
**Banca:** Instituto ACCESS (Prefeitura Municipal de Promissão/SP — 2026 | Escriturário A — Q15)
Um engenheiro civil projeta um reservatório de água em formato de paralelepípedo retângulo com 8 metros de comprimento, 6 metros de largura e 3 metros de profundidade. Por questões estruturais, decide-se aumentar o comprimento em 20%, dobrar a largura e reduzir a profundidade em um terço da medida original. Com base nas novas dimensões, calcule a capacidade final de armazenamento desse reservatório após as alterações.

(A) O volume do novo reservatório é de 115,2 m³.
(B) O volume do novo reservatório é de 192,0 m³.
(C) O volume do novo reservatório é de 460,8 m³.
(D) O volume do novo reservatório é de 230,4 m³.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **Passo a passo (uma dimensão por vez!):**
  - Novo comprimento ($+20\%$): $8 \times 1,2 = 9,6\text{ m}$.
  - Nova largura (dobrar): $6 \times 2 = 12\text{ m}$.
  - Nova profundidade (reduzir em $\frac{1}{3}$ de $3\text{ m}$, ou seja, tirar $1\text{ m}$): $3 - 1 = 2\text{ m}$.
  - Novo volume: $V = 9,6 \times 12 \times 2 = 9,6 \times 24 = \mathbf{230,4\text{ m}^3}$. *(Conferindo: $24 \times 9 = 216$ e $24 \times 0,6 = 14,4 \implies 216 + 14,4 = 230,4$!)*
- **(D) CORRETA:** Calcula corretamente cada alteração percentual/fracionária e multiplica as três novas dimensões.
- **(A) ERRADA:** Esqueceu de multiplicar pelo fator $2$ da profundidade (ou dividiu o resultado final por $2$).
- **(B) ERRADA:** Não aplicou o aumento de $20\%$ no comprimento ($8 \times 12 \times 2 = 192,0$).
- **(C) ERRADA:** Dobrou também o resultado final ($2 \times 230,4 = 460,8$).
</details>

### Questão 25
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Com base nas regras fundamentais de Geometria Plana, Espacial e conversão de unidades, julgue as afirmações a seguir como Verdadeiras (**V**) ou Falsas (**F**):

( ) Um quadrado com área de $1\text{ m}^2$ equivale exatamente a $100\text{ cm}^2$.  
( ) Em medidas de capacidade, $1\text{ dm}^3$ corresponde a $1\text{ litro}$ e $1\text{ m}^3$ corresponde a $1.000\text{ litros}$.  
( ) Em um triângulo retângulo cujos catetos medem $6\text{ cm}$ e $8\text{ cm}$, a hipotenusa mede exatamente $10\text{ cm}$.  
( ) Ao dobrar todas as arestas de um cubo, o seu volume interno também apenas dobra de tamanho.  

Assinale a alternativa que apresenta a sequência CORRETA, de cima para baixo:

(A) A sequência correta é V – V – F – F.
(B) A sequência correta é F – F – V – V.
(C) A sequência correta é F – V – V – F.
(D) A sequência correta é V – F – V – F.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **1ª (FALSA):** Em 2D (`m² → dm² → cm²`), descemos 2 degraus de **2 casas cada** ($100 \times 100 = 10.000$). Logo, $1\text{ m}^2 = \mathbf{10.000\text{ cm}^2}$ (e não $100\text{ cm}^2$).
- **2ª (VERDADEIRA):** Regra sagrada da capacidade: $1\text{ dm}^3 = 1\text{ L}$ e $1\text{ m}^3 = 1.000\text{ L}$.
- **3ª (VERDADEIRA):** Terno pitagórico `6-8-10` ($6^2 + 8^2 = 36 + 64 = 100 = 10^2$).
- **4ª (FALSA):** Volume é 3D! Dobrar a aresta multiplica o volume por $2^3 = \mathbf{8}$ vezes (e não apenas dobra).
- **(C) CORRETA:** Sequência exata **F – V – V – F**.
- **(A), (B) e (D) ERRADAS:** Invertem um ou mais julgamentos sobre conversão 2D, capacidade ou efeito cúbico.
</details>

---

## Checklist de Fixação Ativa para o Caderno

Antes de avançar para o próximo estudo ou para o Simulado de Sábado, tente responder **sem olhar o texto**:

- [ ] Consigo explicar **por que** a vírgula pula **1 casa** em 1D, **2 casas** em 2D e **3 casas** em 3D?
- [ ] Sei de cor (e pela imagem física da caixa de leite) que **$1\text{ dm}^3 = 1\text{ L}$**, **$1\text{ m}^3 = 1.000\text{ L}$** e **$1\text{ cm}^3 = 1\text{ mL}$**?
- [ ] Consigo desenhar e justificar **de onde vêm** as áreas do retângulo, paralelogramo, triângulo, losango e trapézio (sem decoreba)?
- [ ] No círculo, lembro de **sempre** dividir o diâmetro por $2$ antes de calcular $A = \pi r^2$, somar $+2r$ no perímetro do semicírculo e fazer $R^2 - r^2$ na coroa circular?
- [ ] Sei identificar **catetos** (o "L" de $90^\circ$) e **hipotenusa** (lado maior) e reconheço de cabeça os ternos **3-4-5** (e múltiplos), **5-12-13** e **8-15-17**?
- [ ] Consigo calcular volumes usando **$V = A_{\text{base}} \times h$** no cubo, paralelepípedo e cilindro — e lembrar que dobrar a aresta multiplica a área por **$4$** e o volume por **$8$**?
