# Lista de Exercícios de Fixação: Matemática e RLM — Semana 08 (Geometria Plana e Espacial)

> **Concurso:** Oficial Administrativo — Prefeitura Municipal de Birigui/SP (Padrão Instituto ACCESS)  
> **Como usar com o imprimível:** Deixe a **Folha de Fórmulas para Impressão (A4)** aberta ou impressa ao seu lado! Nesta bateria de **25 questões inéditas em ordem mesclada**, a meta é ler o problema, descobrir sozinho se ele pede **1D (borda/fio)**, **2D (superfície/piso)** ou **3D (volume/capacidade)**, localizar o card correspondente na Folha A4 e resolver sem cair nos **5 Alertas Fatais**.  
> **Composição da Bateria:** **1 questão oficial inédita do Instituto ACCESS** + **10 questões reais adaptadas de outras bancas** (exclusivamente de cadernos de treino diário, sem tocar nos simulados reservados `1` a `12`) + **14 questões diretas de fixação** cobrindo todos os cards dos Eixos 1 a 5 (incluindo Terreno em "L", Paralelogramo, Losango, Semicírculo, Coroa Circular, Ternos `8-15-17` e `10-24-26`, Cubo/Escala, Piscina sem tampa, Rótulo de Cilindro e Vazão).

---

## Bateria de 25 Questões de Fixação (Reais + Adaptadas + Diretas — Ordem Mesclada)

### Questão 01
**Banca:** Instituto ACCESS (Prefeitura Municipal de Contagem/MG — 2025 | Assistente Administrativo — Q11)
Na aula de artes, Gabriela projetou um quadro formado por dois retângulos idênticos de 80 cm por 60 cm, parcialmente sobrepostos, formando uma interseção com área igual a 0,12 m², conforme ilustrado na imagem abaixo. Qual é a área total (A) coberta pelo quatro?

<svg viewBox="0 0 420 155" class="w-full max-w-md h-auto mx-auto my-3 block" role="img" aria-label="Dois retângulos idênticos de 80 cm por 60 cm parcialmente sobrepostos com interseção de 0,12 m²">
  <rect x="6" y="6" width="408" height="143" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
  <rect x="44" y="24" width="176" height="90" fill="#dbeafe" fill-opacity="0.78" stroke="#2563eb" stroke-width="2" />
  <rect x="172" y="42" width="176" height="90" fill="#d1fae5" fill-opacity="0.72" stroke="#059669" stroke-width="2" />
  <rect x="172" y="42" width="48" height="72" fill="#fde68a" fill-opacity="0.88" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4,2" />
  <text x="108" y="72" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#1e3a8a">Retângulo 1</text>
  <text x="132" y="18" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#1d4ed8">80 cm (0,8 m)</text>
  <text x="36" y="72" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="700" fill="#1d4ed8" transform="rotate(-90 36 72)">60 cm (0,6 m)</text>
  <text x="284" y="92" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#065f46">Retângulo 2</text>
  <text x="260" y="144" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#047857">80 cm (0,8 m)</text>
  <text x="362" y="88" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="700" fill="#047857" transform="rotate(90 362 88)">60 cm (0,6 m)</text>
  <text x="196" y="74" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="700" fill="#92400e">0,12</text>
  <text x="196" y="86" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="700" fill="#92400e">m²</text>
</svg>

(A) A = 0,72 m²
(B) A = 0,84 m²
(C) A = 0,65 m²
(D) A = 0,96 m²
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B** *(nota: na prova original da banca consta o pequeno erro de digitação "quatro" no lugar de "quadro", mantido aqui pela fidelidade ao caderno oficial.)*
- **Card da Folha A4:** Eixo 1 (conversão cm → m) + Eixo 2 (Card 1 — Retângulo: $A = b \cdot h$).
- **Passo a passo:**
  1. Converta antes de multiplicar: $80\text{ cm} = 0,8\text{ m}$ e $60\text{ cm} = 0,6\text{ m}$.
  2. Área de cada retângulo: $A_1 = A_2 = 0,8 \times 0,6 = 0,48\text{ m}^2$.
  3. Somando os dois e **subtraindo uma vez a área sobreposta** (para não contar a interseção duas vezes): $A = 0,48 + 0,48 - 0,12 = 0,96 - 0,12 = \mathbf{0,84\text{ m}^2}$.
- **(B) CORRETA:** Aplica corretamente a inclusão-exclusão geométrica na mesma unidade ($\text{m}^2$).
- **(D) ERRADA:** Apenas somou os dois retângulos ($0,96\text{ m}^2$) esquecendo de descontar a sobreposição de $0,12\text{ m}^2$.
- **(A) ERRADA:** Descontou a interseção **duas vezes** ($0,96 - 0,24 = 0,72\text{ m}^2$).
- **(C) ERRADA:** Valor incorreto sem correspondência à fórmula da área.
</details>

---

### Questão 02
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Durante a conferência de projetos de reforma de uma escola municipal, o servidor precisou converter três medidas distintas usando a escada métrica nas dimensões **1D**, **2D** e **3D**. Considere o trecho técnico a seguir:

"O comprimento de $2,45\text{ m}$ equivale exatamente a __________; uma área superficial de $1\text{ m}^2$ corresponde exatamente a __________; e um volume interno de $0,05\text{ m}^3$ equivale exatamente a __________."

Assinale a alternativa que preenche, correta e respectivamente, as lacunas do período acima:

(A) `24,5 cm` — `100 cm²` — `5 dm³`
(B) `245 cm` — `1.000 cm²` — `500 dm³`
(C) `245 cm` — `10.000 cm²` — `50 dm³`
(D) `2.450 cm` — `10.000 cm²` — `500 dm³`
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **Card da Folha A4:** Eixo 1 (Escada Métrica Visual + Tabela 1D, 2D e 3D).
- **Passo a passo:**
  1. **1D (`m → cm`):** desce 2 degraus, **1 casa por degrau** ($\times 100$) → $2,45 \times 100 = \mathbf{245\text{ cm}}$.
  2. **2D (`m² → cm²`):** desce 2 degraus, **2 casas por degrau** ($\times 100 \times 100 = \times 10.000$) → $1\text{ m}^2 = \mathbf{10.000\text{ cm}^2}$.
  3. **3D (`m³ → dm³`):** desce 1 degrau, **3 casas por degrau** ($\times 1.000$) → $0,05 \times 1.000 = \mathbf{50\text{ dm}^3}$ (que também equivale a $50\text{ L}$!).
- **(C) CORRETA:** Respeita exatamente 1, 2 e 3 casas decimais por degrau.
- **(A) ERRADA:** Usou fator de 1D ($\times 10$ / $\times 100$) em 2D e 3D — armadilha clássica!
- **(B) ERRADA:** Errou a conversão 2D ($1.000$ em vez de $10.000$) e deslocou 4 casas em 3D.
- **(D) ERRADA:** Deslocou 3 casas em 1D e 4 casas em 3D.
</details>

---

### Questão 03
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em Legalle Concursos — Câmara de Silveira Martins/RS, 2026 | Q15)
Um projeto de reforma municipal prevê a construção de um pátio de convivência comunitária em formato de **trapézio isósceles** (dois lados inclinados iguais). A base maior desse terreno mede $42\text{ m}$ e a base menor mede $26\text{ m}$, enquanto cada um dos dois lados oblíquos mede exatamente $17\text{ m}$. A equipe técnica precisa pavimentar toda a superfície interna do pátio.

Qual é a área total superficial desse pátio, em metros quadrados?

(A) A área total superficial do pátio corresponde a 510 m².
(B) A área total superficial do pátio corresponde a 578 m².
(C) A área total superficial do pátio corresponde a 544 m².
(D) A área total superficial do pátio corresponde a 476 m².
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **Cards da Folha A4:** Eixo 2 (Card 6 — Trapézio) + Eixo 4 (Card 3 — Achar Cateto + Terno `8-15-17`).
- **Passo a passo:**
  1. Como o trapézio é **isósceles**, a diferença entre as bases se divide igualmente entre a ponta esquerda e a ponta direita: $42 - 26 = 16\text{ m} \implies 16 \div 2 = \mathbf{8\text{ m}}$ em cada ponta!
  2. Para achar a **altura reta ($h$)**, formamos um triângulo retângulo de hipotenusa $17\text{ m}$ e cateto $8\text{ m}$. Pelo terno pitagórico **`8-15-17`** (ou conta: $h^2 = 17^2 - 8^2 = 289 - 64 = 225 \implies h = \sqrt{225}$): **$h = 15\text{ m}$**!
  3. Agora aplicamos a área do trapézio: $A = \dfrac{(B + b) \cdot h}{2} = \dfrac{(42 + 26) \times 15}{2} = \dfrac{68 \times 15}{2} = 34 \times 15 = \mathbf{510\text{ m}^2}$.
- **(A) CORRETA:** Descobre corretamente a altura $h = 15\text{ m}$ via Pitágoras antes de calcular a área.
- **(B) ERRADA:** Caiu na pegadinha clássica de usar o lado inclinado ($17\text{ m}$) no lugar da altura ($68 \times 17 \div 2 = 578\text{ m}^2$).
- **(C) ERRADA:** Errou a altura estimando $h = 16\text{ m}$ ($68 \times 16 \div 2 = 544\text{ m}^2$).
- **(D) ERRADA:** Errou a altura usando $h = 14\text{ m}$ ($68 \times 14 \div 2 = 476\text{ m}^2$).
</details>

---

### Questão 04
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em FUNDATEC — Pref. de São João do Polêsine/RS, 2023 | Q33)
A garrafa de água de Ana possui formato de cilindro circular reto, cujo **diâmetro** da base mede exatamente $8\text{ cm}$. Ela deseja personalizar a garrafa enrolando **5 voltas completas** de fita decorativa ao redor da parede externa (sem sobras nem emendas). Considerando toda a extensão da garrafa com o mesmo diâmetro e adotando $\pi = 3,14$, qual é o comprimento total de fita necessário?

(A) Serão necessários exatamente 25,12 cm de fita decorativa.
(B) Serão necessários exatamente 120,50 cm de fita decorativa.
(C) Serão necessários exatamente 251,20 cm de fita decorativa.
(D) Serão necessários exatamente 125,60 cm de fita decorativa.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **Card da Folha A4:** Eixo 3 (Card 2 — Comprimento da Borda: $C = \pi \cdot d = 2 \cdot \pi \cdot r$).
- **Passo a passo:**
  1. Comprimento de **1 volta completa**: $C = \pi \cdot d = 3,14 \times 8 = 25,12\text{ cm}$ *(ou $r = 4 \implies 2 \times 3,14 \times 4 = 25,12\text{ cm}$)*.
  2. Como serão **5 voltas**: $5 \times 25,12 = \mathbf{125,60\text{ cm}}$! *(Truque rápido: multiplicar por 5 é dividir por 2 e multiplicar por 10 → $25,12 \div 2 = 12,56 \implies 125,6$!)*
- **(D) CORRETA:** Calcula a circunferência da volta e multiplica pelas 5 voltas.
- **(A) ERRADA:** É o comprimento de **apenas 1 volta**, esquecendo de multiplicar por 5.
- **(B) ERRADA:** Resultado de aproximação ou multiplicação incorreta.
- **(C) ERRADA:** Usou o diâmetro $8$ como se fosse o raio ($2 \times 3,14 \times 8 \times 5 = 251,20\text{ cm}$), dobrando o valor!
</details>

---

### Questão 05
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em FUNDATEC — Pref. de São Vicente do Sul/RS, 2025 | Q32)
Para o saguão da biblioteca municipal, adquiriu-se um aquário em formato de paralelepípedo retângulo com dimensões internas de $60\text{ cm}$ de comprimento, $30\text{ cm}$ de largura e $50\text{ cm}$ de profundidade. Qual é a capacidade máxima de água desse aquário, expressa em **litros**?

(A) A capacidade máxima do aquário é de 9 litros.
(B) A capacidade máxima do aquário é de 90 litros.
(C) A capacidade máxima do aquário é de 180 litros.
(D) A capacidade máxima do aquário é de 900 litros.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **Cards da Folha A4:** Eixo 1 (Ponte Sagrada: $1\text{ dm}^3 = 1\text{ L}$) + Eixo 5 (Card 2 — Paralelepípedo: $V = c \cdot l \cdot h$).
- **Passo a passo (truque ninja em dm!):**
  1. Converta cada medida de `cm` para `dm` **antes** de multiplicar: $60\text{ cm} = 6\text{ dm}$; $30\text{ cm} = 3\text{ dm}$; $50\text{ cm} = 5\text{ dm}$.
  2. Multiplique: $V = 6 \times 3 \times 5 = \mathbf{90\text{ dm}^3 = 90\text{ litros}}$!
  *(Conferindo em $\text{cm}^3$: $60 \times 30 \times 50 = 90.000\text{ cm}^3 = 90.000\text{ mL} = \mathbf{90\text{ L}}$.)*
- **(B) CORRETA:** Conversão e cálculo de volume exatos.
- **(A) ERRADA:** Dividiu $90.000$ por $10.000$ em vez de $1.000$.
- **(C) ERRADA:** Dobrou o volume sem motivo ($2 \times 90$).
- **(D) ERRADA:** Dividiu $90.000$ por $100$ em vez de $1.000$ (erro clássico de escala 2D em 3D!).
</details>

---

### Questão 06
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
A Prefeitura adquiriu um terreno em formato de **"L"** (apenas cantos retos de $90^\circ$) para construir um posto de atendimento. A base inteira embaixo mede $B = 14\text{ m}$, a altura inteira à esquerda mede $H = 10\text{ m}$, o trecho horizontal do topo mede $8\text{ m}$ e o trecho vertical da direita mede $6\text{ m}$. Os valores corretos do **perímetro** e da **área total** desse terreno são, respectivamente:

(A) Perímetro igual a 38 m e área igual a 140 m².
(B) Perímetro igual a 48 m e área igual a 140 m².
(C) Perímetro igual a 38 m e área igual a 116 m².
(D) Perímetro igual a 48 m e área igual a 116 m².
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **Cards da Folha A4:** Eixo 1 (Terreno em "L": $x = B - \text{topo}$, $y = H - \text{lado}$, $P = 2(B + H)$) + Eixo 2 (Retângulo).
- **Passo a passo:**
  1. **Lados escondidos:** horizontal $x = 14 - 8 = \mathbf{6\text{ m}}$; vertical $y = 10 - 6 = \mathbf{4\text{ m}}$.
  2. **Perímetro:** somando todos os 6 lados: $P = 14 + 10 + 8 + 4 + 6 + 6 = \mathbf{48\text{ m}}$ (ou pelo atalho: $2 \times (14 + 10) = 48\text{ m}$!).
  3. **Área total** (método da caixa cheia menos o recorte vazio!): retângulo inteiro $14 \times 10 = 140\text{ m}^2$; recorte ausente $x \cdot y = 6 \times 4 = 24\text{ m}^2$; logo $A = 140 - 24 = \mathbf{116\text{ m}^2}$! *(Conferindo por soma de 2 retângulos: $(8 \times 10) + (6 \times 6) = 80 + 36 = 116\text{ m}^2$.)*
- **(D) CORRETA:** Calcula perímetro $48\text{ m}$ e área $116\text{ m}^2$ descontando o recorte.
- **(A) e (C) ERRADAS:** Esqueceram de somar os 2 lados escondidos ($x = 6$ e $y = 4$) no perímetro ($14 + 10 + 8 + 6 = 38\text{ m}$).
- **(B) ERRADA:** Acertou o perímetro, mas esqueceu de descontar o recorte ($6 \times 4 = 24\text{ m}^2$) na área.
</details>

---

### Questão 07
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em Legalle Concursos — Câmara de Silveira Martins/RS, 2026 | Q12)
Uma praça circular de atendimento ao ar livre possui raio externo total medindo exatamente $R = 14\text{ m}$. No centro dessa praça será construído um canteiro circular concêntrico menor, de raio $r = 7\text{ m}$, e apenas a faixa restante em formato de anel (**coroa circular**) será calçada com pedras decorativas. Adotando $\pi = 3,14$, qual é a medida aproximada da área destinada ao calçamento?

(A) A área destinada ao calçamento é de aproximadamente 153,86 m².
(B) A área destinada ao calçamento é de aproximadamente 615,44 m².
(C) A área destinada ao calçamento é de aproximadamente 461,58 m².
(D) A área destinada ao calçamento é de aproximadamente 307,72 m².
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **Card da Folha A4:** Eixo 3 (Card 6 — Área da Coroa Circular: $A = \pi \cdot (R^2 - r^2)$).
- **Passo a passo:**
  1. Calcule os quadrados **separadamente**: $R^2 = 14^2 = 196$ e $r^2 = 7^2 = 49$.
  2. Subtraia: $196 - 49 = 147$.
  3. Multiplique por $\pi = 3,14$: $3,14 \times 147 = \mathbf{461,58\text{ m}^2}$ *(nota: usando a fração $\pi \approx \frac{22}{7}$, dá exatamente $462\text{ m}^2$, gabarito da prova original!)*.
- **(C) CORRETA:** Aplica corretamente $\pi(R^2 - r^2)$ sem cair no erro $(R - r)^2$.
- **(A) ERRADA:** Alerta fatal! Calculou $\pi \cdot (14 - 7)^2 = 3,14 \times 49 = 153,86\text{ m}^2$ (que é apenas a área do canteiro central!).
- **(B) ERRADA:** Área total do círculo externo sem descontar o canteiro ($3,14 \times 196 = 615,44\text{ m}^2$).
- **(D) ERRADA:** Corresponde ao dobro da área interna ($2 \times 153,86 = 307,72\text{ m}^2$).
</details>

---

### Questão 08
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em FUNDATEC — Pref. de Arroio do Sal/RS, 2024 | Q33)
O painel de avisos retangular do corredor de protocolo possui **perímetro** igual a $42\text{ cm}$ e **altura** igual a $9\text{ cm}$. Com base nessas informações, qual é a medida da **área** desse painel, em centímetros quadrados?

(A) A área do painel corresponde a 108 cm².
(B) A área do painel corresponde a 120 cm².
(C) A área do painel corresponde a 216 cm².
(D) A área do painel corresponde a 297 cm².
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **Cards da Folha A4:** Eixo 1 (Perímetro do Retângulo: $P = 2(b + h)$) + Eixo 2 (Card 1 — Retângulo: $A = b \cdot h$).
- **Passo a passo:**
  1. Como $P = 2(b + h)$, temos $42 = 2(b + 9) \implies b + 9 = 21 \implies b = 21 - 9 = \mathbf{12\text{ cm}}$.
  2. Agora calcule a área: $A = b \cdot h = 12 \times 9 = \mathbf{108\text{ cm}^2}$.
- **(A) CORRETA:** Isola corretamente a base antes de multiplicar pela altura.
- **(B) ERRADA:** Erro ao calcular a base (usou $b \approx 13,3$).
- **(C) ERRADA:** Usou $b = 24$ esquecendo de dividir o restante ($42 - 18 = 24$) por $2$ lados ($24 \times 9 = 216$).
- **(D) ERRADA:** Subtraiu apenas uma altura ($42 - 9 = 33$) e multiplicou por $9$ ($297\text{ cm}^2$).
</details>

---

### Questão 09
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O setor de patrimônio utiliza uma caixa de arquivo cúbica com aresta medindo exatamente $a = 3\text{ m}$. Um novo projeto propõe construir um galpão cúbico maior cuja aresta seja o **triplo** da original ($k = 3$). Analise as afirmativas a seguir:

I. A **área total** das 6 faces da caixa original de aresta $3\text{ m}$ é igual a $54\text{ m}^2$.  
II. O **volume** da caixa original de aresta $3\text{ m}$ é igual a $27\text{ m}^3$.  
III. Ao triplicar a aresta ($k = 3$), a área total multiplica por $3$ e o volume multiplica por $9$.  

Está(ão) CORRETA(S):

(A) apenas a afirmativa I.
(B) apenas as afirmativas I e II.
(C) apenas as afirmativas II e III.
(D) todas as afirmativas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **Card da Folha A4:** Eixo 5 (Card 1 — Cubo: $V = a^3$, $A_t = 6a^2$, Escala: Área $\times k^2$ e Volume $\times k^3$).
- **Análise item a item:**
  - **I (VERDADEIRA):** $A_t = 6 \cdot a^2 = 6 \times 3^2 = 6 \times 9 = \mathbf{54\text{ m}^2}$.
  - **II (VERDADEIRA):** $V = a^3 = 3 \times 3 \times 3 = \mathbf{27\text{ m}^3}$.
  - **III (FALSA):** Com fator de escala $k = 3$, a **Área** multiplica por $k^2 = 3^2 = \mathbf{9}$ (indo a $486\text{ m}^2$), e o **Volume** multiplica por $k^3 = 3^3 = \mathbf{27}$ (indo a $729\text{ m}^3$)!
- **(B) CORRETA:** Apenas I e II estão corretas.
- **(A), (C) e (D) ERRADAS:** Ou omitem o item II verdadeiro ou validam o item III, que subestima os expoentes $k^2$ e $k^3$.
</details>

---

### Questão 10
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em FUNDATEC — Pref. de Tunas/RS, 2022 | Q31)
No desenho de uma peça triangular retangular de sinalização, a **hipotenusa** mede exatamente $4,5\text{ cm}$ e um dos **catetos** mede $3,5\text{ cm}$. Assinale a alternativa que apresenta a medida exata do outro cateto:

(A) A medida do outro cateto é exatamente igual a $\sqrt{10}\text{ cm}$.
(B) A medida do outro cateto é exatamente igual a $8\text{ cm}$.
(C) A medida do outro cateto é exatamente igual a $\sqrt{8}\text{ cm}$.
(D) A medida do outro cateto é exatamente igual a $1\text{ cm}$.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **Card da Folha A4:** Eixo 4 (Card 3 — Achar Cateto: $b = \sqrt{a^2 - c^2}$).
- **Passo a passo:**
  1. Como procuramos um **cateto**, **subtraímos** da hipotenusa ao quadrado: $b^2 = 4,5^2 - 3,5^2$.
  2. Calculando: $4,5^2 = 20,25$ e $3,5^2 = 12,25$ *(ou diferença de quadrados: $(4,5 + 3,5)(4,5 - 3,5) = 8 \times 1 = 8$!)*.
  3. Logo, $b^2 = 20,25 - 12,25 = 8 \implies b = \mathbf{\sqrt{8}\text{ cm}}$ (aproximadamente $2,83\text{ cm}$, menor que $4,5\text{ cm}$!).
- **(C) CORRETA:** Subtrai corretamente os quadrados e preserva a raiz quadrada.
- **(A) ERRADA:** Erro na subtração dos quadrados ($20,25 - 10,25$).
- **(B) ERRADA:** Esqueceu de tirar a raiz quadrada no final ($8\text{ cm}$ seria até maior que a própria hipotenusa de $4,5\text{ cm}$!).
- **(D) ERRADA:** Subtraiu diretamente $4,5 - 3,5 = 1\text{ cm}$ sem elevar ao quadrado.
</details>

---

### Questão 11
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
A Prefeitura vai cercar um terreno retangular destinado à garagem municipal com medidas de $30\text{ m}$ de comprimento por $18\text{ m}$ de largura. Em uma das laterais será instalado um portão de acesso de $4\text{ m}$ de vão, onde não passará arame. Sabendo que a cerca terá **$5$ fios paralelos**, qual será a metragem total de arame necessária?

(A) Serão necessários exatamente 460 metros de arame.
(B) Serão necessários exatamente 480 metros de arame.
(C) Serão necessários exatamente 476 metros de arame.
(D) Serão necessários exatamente 220 metros de arame.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **Card da Folha A4:** Eixo 1 (Cerca com Portão: $\text{Fio} = (P - \text{vão}) \cdot n$).
- **Passo a passo:**
  1. Perímetro total do retângulo: $P = 2 \cdot (30 + 18) = 2 \times 48 = 96\text{ m}$.
  2. **Desconte o vão ANTES de multiplicar pelos fios:** $96 - 4 = 92\text{ m}$ por fio.
  3. Multiplique pelos $5$ fios: $92 \times 5 = \mathbf{460\text{ m}}$.
- **(A) CORRETA:** Desconta corretamente o portão antes de multiplicar por $5$.
- **(B) ERRADA:** Esqueceu de descontar o portão ($96 \times 5 = 480\text{ m}$).
- **(C) ERRADA:** Descontou o portão apenas **1 vez** no final ($480 - 4 = 476\text{ m}$).
- **(D) ERRADA:** Somou apenas metade do perímetro ($(30 + 18 - 4) \times 5 = 220\text{ m}$).
</details>

---

### Questão 12
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em FUNDATEC — Pref. de São Francisco de Paula/RS, 2024 | Q35)
Thalia vai substituir o carpete antigo que cobria totalmente sua sala retangular de $6\text{ m}$ por $8\text{ m}$ por um tapete circular com **$6\text{ m}$ de diâmetro**. Adotando $\pi = 3$, quantos metros quadrados do piso da sala **NÃO** ficarão cobertos pelo tapete circular?

(A) Ficarão descobertos exatamente 12 m² do piso da sala.
(B) Ficarão descobertos exatamente 27 m² do piso da sala.
(C) Ficarão descobertos exatamente 48 m² do piso da sala.
(D) Ficarão descobertos exatamente 21 m² do piso da sala.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **Cards da Folha A4:** Eixo 2 (Retângulo) + Eixo 3 (Card 1 — $r = d/2$ e Card 3 — Área do Círculo: $A = \pi r^2$).
- **Passo a passo:**
  1. Área da sala retangular: $A_{\text{sala}} = 6 \times 8 = 48\text{ m}^2$.
  2. Como o **diâmetro** do tapete é $6\text{ m}$, o **raio** vale $r = 6 \div 2 = \mathbf{3\text{ m}}$!
  3. Área do tapete (usando $\pi = 3$ como mandou o enunciado!): $A_{\text{tapete}} = 3 \times 3^2 = 3 \times 9 = 27\text{ m}^2$.
  4. Área **descoberta**: $48 - 27 = \mathbf{21\text{ m}^2}$.
- **(D) CORRETA:** Divide o diâmetro por $2$ e subtrai a área do círculo da área da sala.
- **(B) ERRADA:** É a área coberta pelo tapete ($27\text{ m}^2$), não a descoberta!
- **(C) ERRADA:** É a área total da sala sem descontar o tapete ($48\text{ m}^2$).
- **(A) ERRADA:** Erro ao subtrair ou usar raio incorreto.
</details>

---

### Questão 13
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O canteiro central de uma avenida municipal foi construído no formato de **paralelogramo**, apresentando base $b = 15\text{ m}$, lado inclinado medindo $10\text{ m}$ e altura perpendicular (formando $90^\circ$ com a base) medindo $h = 8\text{ m}$. A Prefeitura precisa comprar grama para cobrir exatamente toda a superfície desse canteiro.

Quantos metros quadrados de grama deverão ser adquiridos?

(A) Deverão ser adquiridos exatamente 150 m² de grama.
(B) Deverão ser adquiridos exatamente 120 m² de grama.
(C) Deverão ser adquiridos exatamente 80 m² de grama.
(D) Deverão ser adquiridos exatamente 60 m² de grama.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **Card da Folha A4:** Eixo 2 (Card 3 — Paralelogramo: $A = b \cdot h$, *"Nunca use o lado inclinado!"*).
- **Passo a passo:** A área do paralelogramo usa **sempre a base ($15\text{ m}$) e a altura reta de $90^\circ$ ($8\text{ m}$)**: $A = 15 \times 8 = \mathbf{120\text{ m}^2}$. O lado inclinado ($10\text{ m}$) serve apenas para o perímetro!
- **(B) CORRETA:** Ignora o distrator do lado inclinado e aplica $A = b \cdot h$.
- **(A) ERRADA:** Caiu na armadilha clássica de multiplicar a base pelo lado inclinado ($15 \times 10 = 150\text{ m}^2$).
- **(C) ERRADA:** Multiplicou o lado inclinado pela altura ($10 \times 8 = 80\text{ m}^2$).
- **(D) ERRADA:** Dividiu por $2$ achando que era um triângulo ($120 \div 2 = 60\text{ m}^2$).
</details>

---

### Questão 14
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em FUNDATEC — Pref. de São Francisco de Paula/RS, 2024 | Q38)
Um servidor do setor de obras precisa preencher completamente com concreto uma manilha em formato de cilindro circular reto, cujo comprimento (altura) é $8\text{ m}$ e cujo **diâmetro** interno é $7\text{ m}$. Adotando $\pi = 3$, quantos metros cúbicos de concreto serão necessários para encher essa manilha?

(A) Serão necessários exatamente 294 m³ de concreto.
(B) Serão necessários exatamente 336 m³ de concreto.
(C) Serão necessários exatamente 168 m³ de concreto.
(D) Serão necessários exatamente 1.176 m³ de concreto.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **Card da Folha A4:** Eixo 5 (Card 3 — Cilindro Reto: $V = \pi \cdot r^2 \cdot h$) + Eixo 3 ($r = d/2$).
- **Passo a passo:**
  1. Como o **diâmetro** é $7\text{ m}$, o raio vale $r = 7 \div 2 = \mathbf{3,5\text{ m}}$.
  2. Elevando o raio ao quadrado: $r^2 = 3,5 \times 3,5 = 12,25\text{ m}^2$.
  3. Multiplicando por $\pi = 3$ e pela altura $h = 8$: $V = 3 \times 12,25 \times 8 = 24 \times 12,25 = \mathbf{294\text{ m}^3}$! *(Dica rápida: $12,25 = \frac{49}{4}$; logo $24 \times \frac{49}{4} = 6 \times 49 = 294$!)*
- **(A) CORRETA:** Divide o diâmetro por $2$ antes de elevar ao quadrado e aplica $V = \pi r^2 h$.
- **(B) ERRADA:** Multiplicou $3 \times 7 \times 2 \times 8 = 336$ em vez de usar $r^2 = 12,25$.
- **(C) ERRADA:** Esqueceu de elevar o raio ao quadrado ($3 \times 7 \times 8 = 168$).
- **(D) ERRADA:** Armadilha mortal: jogou o diâmetro $7$ direto como raio ($3 \times 7^2 \times 8 = 1.176\text{ m}^3$, exatamente $4\times$ maior!).
</details>

---

### Questão 15
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O setor de esportes planeja traçar linhas diagonais de marcação em dois espaços municipais: uma quadra **retangular** de $24\text{ m}$ por $10\text{ m}$ e um pátio **quadrado** de lado $12\text{ m}$. Adotando $\sqrt{2} \approx 1,41$, os comprimentos das diagonais da quadra retangular e do pátio quadrado são, respectivamente:

(A) 34,00 m na quadra e 12,00 m no pátio.
(B) 26,00 m na quadra e 24,00 m no pátio.
(C) 26,00 m na quadra e 16,92 m no pátio.
(D) 24,00 m na quadra e 20,76 m no pátio.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **Cards da Folha A4:** Eixo 4 (Card 4 — Diagonal do Retângulo, Card 5 — Diagonal do Quadrado e Terno `5-12-13` × 2 = `10-24-26`).
- **Passo a passo:**
  1. **Quadra retangular ($24 \times 10$):** $d = \sqrt{24^2 + 10^2} = \sqrt{576 + 100} = \sqrt{676} = \mathbf{26\text{ m}}$ *(terno **`5-12-13` dobrado = `10-24-26`**!)*.
  2. **Pátio quadrado ($l = 12$):** $d = l\sqrt{2} = 12 \times 1,41 = \mathbf{16,92\text{ m}}$.
- **(C) CORRETA:** Reconhece corretamente as duas fórmulas de diagonal e o múltiplo do terno `5-12-13`.
- **(A) ERRADA:** Apenas somou os lados do retângulo ($24 + 10 = 34$).
- **(B) ERRADA:** Dobrou o lado do quadrado ($12 \times 2 = 24$) em vez de multiplicar por $\sqrt{2}$.
- **(D) ERRADA:** Multiplicou o lado do quadrado por $\sqrt{3} \approx 1,73$ ($12 \times 1,73 = 20,76$) em vez de $\sqrt{2} \approx 1,41$.
</details>

---

### Questão 16
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em Avança SP — AmeriPrev, 2024 | Q16)
Para estimar o público de um festival cívico em grande área aberta, a equipe de segurança contabilizou uma média constante de $16$ pessoas ocupando cada quadrado de $4\text{ m}^2$. Se o espaço reservado ao evento possui área total de exatamente **$1\text{ km}^2$** inteiramente ocupado nessa mesma densidade, quantas pessoas estão presentes no evento?

(A) Estão presentes no evento exatamente 4.000.000 de pessoas.
(B) Estão presentes no evento exatamente 400.000 pessoas.
(C) Estão presentes no evento exatamente 4.000 pessoas.
(D) Estão presentes no evento exatamente 250.000 pessoas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **Card da Folha A4:** Eixo 1 (Escada 2D: $\times 100$ por degrau → `km² → hm² → dam² → m²`).
- **Passo a passo:**
  1. De `km²` até `m²` são **3 degraus em 2D** (2 casas cada = **6 zeros**!): $1\text{ km}^2 = 1.000\text{ m} \times 1.000\text{ m} = \mathbf{1.000.000\text{ m}^2}$.
  2. Densidade: $16$ pessoas em $4\text{ m}^2$ equivale a $16 \div 4 = \mathbf{4\text{ pessoas por m}^2}$.
  3. Total de pessoas: $1.000.000 \times 4 = \mathbf{4.000.000\text{ pessoas}}$!
- **(A) CORRETA:** Converte corretamente $1\text{ km}^2$ para $1.000.000\text{ m}^2$.
- **(B) ERRADA:** Usou $100.000\text{ m}^2$ (faltou um zero na conversão 2D!).
- **(C) ERRADA:** Usou fator de 1D ($1\text{ km} = 1.000\text{ m}$) em área 2D!
- **(D) ERRADA:** Dividiu $1.000.000$ por $4$ em vez de multiplicar pela densidade de $4$ pessoas/$\text{m}^2$.
</details>

---

### Questão 17
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O palco de uma praça cultural foi desenhado exatamente no formato de um **semicírculo** (metade de um disco) com **raio $r = 4\text{ m}$**. Adotando $\pi = 3,14$, analise as afirmativas a seguir:

I. A **área** do piso semicircular é igual a $25,12\text{ m}^2$.  
II. Apenas a parte **curva** do contorno do palco mede $12,56\text{ m}$.  
III. O **perímetro total** fechado do palco semicircular (curva + borda reta) mede exatamente $12,56\text{ m}$.  

Está(ão) CORRETA(S):

(A) apenas a afirmativa I.
(B) apenas as afirmativas I e III.
(C) apenas as afirmativas II e III.
(D) apenas as afirmativas I e II.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **Cards da Folha A4:** Eixo 3 (Card 4 — Área do Semicírculo e Card 5 — Perímetro do Semicírculo: $P = \pi r + 2r$).
- **Análise item a item:**
  - **I (VERDADEIRA):** $A = \dfrac{\pi r^2}{2} = \dfrac{3,14 \times 4^2}{2} = \dfrac{3,14 \times 16}{2} = \dfrac{50,24}{2} = \mathbf{25,12\text{ m}^2}$.
  - **II (VERDADEIRA):** Metade da circunferência = $\pi r = 3,14 \times 4 = \mathbf{12,56\text{ m}}$.
  - **III (FALSA):** Alerta fatal nº 1 do semicírculo! O perímetro fechado **precisa somar a base reta ($2r = 8\text{ m}$)**! Logo, $P = 12,56 + 8 = \mathbf{20,56\text{ m}}$ (e não apenas $12,56\text{ m}$).
- **(D) CORRETA:** Apenas I e II estão corretas.
- **(A), (B) e (C) ERRADAS:** Ou ignoram o item II ou validam o item III esquecendo o $+ 2r$.
</details>

---

### Questão 18
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em FUNDATEC — Pref. de São Vicente do Sul/RS, 2025 | Q37)
O jardim de um condomínio administrativo possui formato retangular com área total de $96\text{ m}^2$. Sabe-se que o seu comprimento equivale a exatamente **$1,5$ vez** a medida da sua largura. Desse modo, qual é a medida do **comprimento** desse jardim, em metros?

(A) O comprimento do jardim mede exatamente 8 metros.
(B) O comprimento do jardim mede exatamente 12 metros.
(C) O comprimento do jardim mede exatamente 16 metros.
(D) O comprimento do jardim mede exatamente 18 metros.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **Card da Folha A4:** Eixo 2 (Card 1 — Retângulo: $A = b \cdot h$) + Equação de 2º grau simples (Semana 05!).
- **Passo a passo:**
  1. Chamando a largura de $l$, o comprimento é $c = 1,5 \cdot l$.
  2. Pela fórmula da área: $c \cdot l = 96 \implies (1,5 \cdot l) \cdot l = 96 \implies 1,5 l^2 = 96$.
  3. Dividindo: $l^2 = \dfrac{96}{1,5} = 64 \implies l = \sqrt{64} = \mathbf{8\text{ m}}$.
  4. Cuidado! A questão pede o **comprimento** ($c$): $c = 1,5 \times 8 = \mathbf{12\text{ m}}$. *(Conferindo: $12 \times 8 = 96\text{ m}^2$!)*
- **(B) CORRETA:** Resolve a largura $l = 8\text{ m}$ e encontra o comprimento $c = 12\text{ m}$.
- **(A) ERRADA:** É a **largura** ($8\text{ m}$), não o comprimento pedido pelo enunciado!
- **(C) e (D) ERRADAS:** Multiplicadas pela largura errariam a área ($16 \times 8 = 128$ e $18 \times 12 = 216$).
</details>

---

### Questão 19
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O município vai revestir internamente com azulejos uma piscina retangular **sem tampa**, com dimensões de $6\text{ m}$ de comprimento, $4\text{ m}$ de largura e $2\text{ m}$ de profundidade. Considerando que serão revestidos **o fundo e as 4 paredes laterais** (sem cobrir o topo aberto), quantos metros quadrados de azulejos serão necessários?

(A) Serão necessários exatamente 88 m² de azulejos.
(B) Serão necessários exatamente 48 m² de azulejos.
(C) Serão necessários exatamente 64 m² de azulejos.
(D) Serão necessários exatamente 40 m² de azulejos.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **Card da Folha A4:** Eixo 5 (Card 2 — Paralelepípedo: $A_t = 2(cl + ch + lh)$, *"Caixa SEM tampa: tire um $c \cdot l$!"*).
- **Passo a passo:**
  1. **Fundo** (apenas 1 face!): $c \cdot l = 6 \times 4 = 24\text{ m}^2$.
  2. **Paredes frente e trás** (2 faces): $2 \times (6 \times 2) = 24\text{ m}^2$.
  3. **Paredes laterais esquerda e direita** (2 faces): $2 \times (4 \times 2) = 16\text{ m}^2$.
  4. **Total sem tampa:** $24 + 24 + 16 = \mathbf{64\text{ m}^2}$! *(Ou: $A_{\text{total fechada}} = 88$, menos a tampa de $24 = 64\text{ m}^2$.)*
- **(C) CORRETA:** Soma corretamente fundo + 4 paredes, sem incluir a tampa aberta.
- **(A) ERRADA:** Alerta fatal! Calculou a **área total fechada** com tampa ($2 \times 44 = 88\text{ m}^2$).
- **(B) ERRADA:** Calculou o **volume** ($6 \times 4 \times 2 = 48\text{ m}^3$) em vez da área das faces!
- **(D) ERRADA:** Somou apenas as 4 paredes laterais ($24 + 16 = 40\text{ m}^2$), esquecendo o fundo.
</details>

---

### Questão 20
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
No mapa cartesiano de uma planta industrial municipal, um técnico precisa caminhar em linha reta do ponto de inspeção $A(2, 5)$ até o ponto $B(10, 20)$. Considerando que ambas as coordenadas estão em metros, qual é a distância exata percorrida em linha reta entre $A$ e $B$?

(A) A distância percorrida será exatamente igual a 23 metros.
(B) A distância percorrida será exatamente igual a 17 metros.
(C) A distância percorrida será exatamente igual a 13 metros.
(D) A distância percorrida será exatamente igual a 19 metros.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **Card da Folha A4:** Eixo 4 (Card 6 — Distância entre 2 Pontos + Terno `8-15-17`).
- **Passo a passo:**
  1. Diferença horizontal: $\Delta x = |10 - 2| = \mathbf{8\text{ m}}$.
  2. Diferença vertical: $\Delta y = |20 - 5| = \mathbf{15\text{ m}}$.
  3. Distância por Pitágoras: $d = \sqrt{8^2 + 15^2} = \sqrt{64 + 225} = \sqrt{289} = \mathbf{17\text{ m}}$ *(terno **`8-15-17`** direto!)*.
- **(B) CORRETA:** Aplica corretamente $\sqrt{(\Delta x)^2 + (\Delta y)^2}$ e reconhece o terno `8-15-17`.
- **(A) ERRADA:** Apenas somou os deslocamentos ($8 + 15 = 23\text{ m}$ — caminho em "L", não linha reta!).
- **(C) ERRADA:** Confundiu com o terno `5-12-13`.
- **(D) ERRADA:** Valor incorreto que não satisfaz $d^2 = 289$.
</details>

---

### Questão 21
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em FAU-UNICENTRO — Pref. de Nova Laranjeiras/PR, 2024 | Q17)
Um reservatório escolar em formato de paralelepípedo retângulo possui medidas internas de $5,0\text{ m}$ de comprimento, $3,0\text{ m}$ de largura e $1,8\text{ m}$ de altura. Estando inicialmente vazio, ele será abastecido por uma bomba com vazão constante de **$180\text{ litros por minuto}$**.

A capacidade total do reservatório e o tempo exato necessário para enchê-lo completamente são, respectivamente:

(A) 27.000 litros e 150 minutos completos.
(B) 27.000 litros e 120 minutos completos.
(C) 2.700 litros e 15 minutos completos.
(D) 30.000 litros e 166 minutos completos.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **Cards da Folha A4:** Eixo 5 (Regra de Ouro $V = A_b \cdot h$ + Vazão $t = V_L / Q$) + Eixo 1 ($1\text{ m}^3 = 1.000\text{ L}$).
- **Passo a passo:**
  1. Volume em $\text{m}^3$: $V = 5,0 \times 3,0 \times 1,8 = 15 \times 1,8 = \mathbf{27\text{ m}^3}$.
  2. Convertendo para litros ($\times 1.000$): $V_L = \mathbf{27.000\text{ L}}$.
  3. Tempo de enchimento: $t = \dfrac{27.000}{180} = \dfrac{2.700}{18} = \mathbf{150\text{ minutos}}$ (`2h30min`).
- **(A) CORRETA:** Calcula volume, converte para litros e divide corretamente pela vazão.
- **(B) ERRADA:** Errou a divisão final ($27.000 \div 180 = 150$, não $120$).
- **(C) ERRADA:** Multiplicou $27\text{ m}^3$ por $100$ em vez de $1.000$ ($2.700\text{ L}$).
- **(D) ERRADA:** Errou o cálculo inicial do volume ($30\text{ m}^3$ em vez de $27\text{ m}^3$).
</details>

---

### Questão 22
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Para revisar rapidamente as áreas de polígonos antes do simulado, relacione cada problema da **Coluna I** ao respectivo valor numérico correto na **Coluna II**:

**Coluna I**
1. Área de um **losango** de diagonais $D = 10\text{ m}$ e $d = 6\text{ m}$.
2. **Altura ($h$)** de um triângulo cuja área é $72\text{ m}^2$ e cuja base mede $b = 16\text{ m}$.
3. Área de um **quadrado** cujo perímetro mede $P = 36\text{ m}$.
4. Área de um **paralelogramo** de base $b = 9\text{ m}$, altura reta $h = 4\text{ m}$ e lado inclinado $7\text{ m}$.

**Coluna II**  
(   ) $36\text{ m}^2$  
(   ) $9\text{ m}$  
(   ) $81\text{ m}^2$  
(   ) $30\text{ m}^2$

A sequência CORRETA da Coluna II, de cima para baixo, é:

(A) 4 – 2 – 1 – 3.
(B) 1 – 3 – 2 – 4.
(C) 4 – 3 – 2 – 1.
(D) 4 – 2 – 3 – 1.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **Cards da Folha A4:** Eixo 2 (Cards 2, 3, 4 e 5 — Quadrado, Paralelogramo, Triângulo e Losango).
- **Resolução de cada item:**
  - **1 (Losango):** $A = \dfrac{10 \times 6}{2} = \mathbf{30\text{ m}^2}$ → 4ª linha!
  - **2 (Triângulo reverso):** $72 = \dfrac{16 \cdot h}{2} \implies 72 = 8h \implies h = \mathbf{9\text{ m}}$ → 2ª linha!
  - **3 (Quadrado):** $P = 4l = 36 \implies l = 9\text{ m} \implies A = 9^2 = \mathbf{81\text{ m}^2}$ → 3ª linha!
  - **4 (Paralelogramo):** $A = b \cdot h = 9 \times 4 = \mathbf{36\text{ m}^2}$ (ignora o lado inclinado $7\text{ m}$) → 1ª linha!
- **(D) CORRETA (`4 – 2 – 3 – 1`).**
- **(A), (B) e (C) ERRADAS:** Invertem a correspondência entre os quatro polígonos da Coluna I.
</details>

---

### Questão 23
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
A oficina de manutenção municipal recebeu um tambor metálico **cilíndrico fechado** (com tampa superior e fundo inferior) de raio $r = 2\text{ m}$ e altura $h = 5\text{ m}$. Um adesivo institucional vai cobrir **apenas a parede lateral ("rótulo")**, enquanto a pintura anticorrosiva vai cobrir **toda a área total externa** (lateral + fundo + tampa). Adotando $\pi = 3,14$, as áreas do adesivo lateral e da pintura total são, respectivamente:

(A) 31,40 m² de adesivo e 56,52 m² de pintura total.
(B) 62,80 m² de adesivo e 87,92 m² de pintura total.
(C) 62,80 m² de adesivo e 75,36 m² de pintura total.
(D) 125,60 m² de adesivo e 150,72 m² de pintura total.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **Card da Folha A4:** Eixo 5 (Card 3 — Cilindro Reto: $A_l = 2\pi rh$ e $A_t = 2\pi r^2 + 2\pi rh$).
- **Passo a passo:**
  1. **Área Lateral (rótulo desenrolado):** $A_l = 2 \cdot \pi \cdot r \cdot h = 2 \times 3,14 \times 2 \times 5 = 20 \times 3,14 = \mathbf{62,80\text{ m}^2}$.
  2. **Tampa + Fundo (2 círculos):** $2 \cdot \pi \cdot r^2 = 2 \times 3,14 \times 2^2 = 8 \times 3,14 = 25,12\text{ m}^2$.
  3. **Área Total:** $62,80 + 25,12 = \mathbf{87,92\text{ m}^2}$.
- **(B) CORRETA:** Soma corretamente o rótulo lateral com as duas bases circulares.
- **(A) ERRADA:** Esqueceu o fator $2$ na área lateral ($\pi rh = 31,40$).
- **(C) ERRADA:** Somou **apenas 1 base circular** ($62,80 + 12,56 = 75,36$), ignorando que o tambor é **fechado**.
- **(D) ERRADA:** Dobrou a área lateral indevidamente.
</details>

---

### Questão 24
**Banca:** Adaptada para o Padrão Instituto ACCESS (baseada em Instituto CONSULPLAN — Câmara de Caratinga/MG, 2024 | Q14)
No banheiro principal da sede administrativa, há uma bancada de mármore retangular com $60\text{ cm}$ de largura e $120\text{ cm}$ de comprimento. Para um segundo banheiro menor, será instalada uma bancada semelhante cuja **área** deve ser **$36\%$ menor** que a original, reduzindo proporcionalmente ambas as dimensões lineares pelo mesmo fator.

Qual será o **perímetro** da base dessa nova bancada menor, em centímetros?

(A) O perímetro da nova bancada será de 144 cm.
(B) O perímetro da nova bancada será de 230,4 cm.
(C) O perímetro da nova bancada será de 288 cm.
(D) O perímetro da nova bancada será de 312 cm.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **Cards da Folha A4:** Eixo 5 (Efeito de Escala: $\text{Área} \times k^2$ e comprimento $\times k$) + Eixo 1 (Perímetro: $P = 2(b+h)$).
- **Passo a passo:**
  1. Se a área ficou $36\%$ menor, sobrou $100\% - 36\% = \mathbf{64\% = 0,64}$ da área original!
  2. Como **área varia com $k^2$**, temos $k^2 = 0,64 \implies k = \sqrt{0,64} = \mathbf{0,8}$ (cada lado cai para $80\%$!).
  3. Perímetro original: $P_{\text{orig}} = 2 \times (60 + 120) = 360\text{ cm}$.
  4. Novo perímetro (1D varia com $k$!): $P_{\text{novo}} = 360 \times 0,8 = \mathbf{288\text{ cm}}$. *(Conferindo lados: $48\text{ cm}$ e $96\text{ cm} \implies A = 4.608\text{ cm}^2 = 0,64 \times 7.200\text{ cm}^2$!)*
- **(C) CORRETA:** Extrai corretamente a raiz quadrada do fator de área para achar o fator linear $k = 0,8$.
- **(B) ERRADA:** Armadilha clássica! Aplicou $0,64$ direto no perímetro ($360 \times 0,64 = 230,4\text{ cm}$), confundindo 2D com 1D!
- **(A) e (D) ERRADAS:** Valores incorretos sem relação com a escala proporcional de $0,8$.
</details>

---

### Questão 25
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Revisando os **5 Alertas Fatais** da Geometria antes de marcar o gabarito final, avalie as afirmações abaixo e assinale **V** (verdadeiro) ou **F** (falso):

(   ) Na coroa circular de raios $R$ e $r$, a área correta é dada por $\pi \cdot (R^2 - r^2)$, que **NÃO** é igual a $\pi \cdot (R - r)^2$.  
(   ) No triângulo retângulo, a raiz da soma dos quadrados $\sqrt{b^2 + c^2}$ equivale exatamente a $b + c$.  
(   ) Em um paralelepípedo de dimensões $c = 2\text{ m}$, $l = 3\text{ m}$ e $h = 6\text{ m}$, a diagonal espacial mede exatamente $7\text{ m}$.  
(   ) O perímetro total de um semicírculo fechado corresponde apenas à metade do comprimento da circunferência ($\pi \cdot r$), sem incluir a base reta.

A sequência CORRETA, de cima para baixo, é:

(A) V – V – F – F.
(B) F – F – V – V.
(C) V – F – F – V.
(D) V – F – V – F.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **Cards da Folha A4:** Página 3 (5 Alertas Fatais + Diagonal Espacial do Paralelepípedo) + Eixo 3 (Cards 5 e 6).
- **Julgamento item a item:**
  - **1ª (V):** Coroa circular = $\pi R^2 - \pi r^2 = \pi(R^2 - r^2)$, totalmente diferente de $\pi(R - r)^2$!
  - **2ª (F):** O traço da raiz funciona como parêntese: $\sqrt{3^2 + 4^2} = \sqrt{25} = 5 \neq 3 + 4 = 7$!
  - **3ª (V):** Diagonal espacial: $D = \sqrt{2^2 + 3^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = \mathbf{7\text{ m}}$.
  - **4ª (F):** No semicírculo fechado, é obrigatório somar a base reta ($2r$): $P = \pi r + 2r$!
- **(D) CORRETA (`V – F – V – F`).**
- **(A), (B) e (C) ERRADAS:** Caem em pelo menos um dos Alertas Fatais da Página 3 da Folha A4.
</details>
