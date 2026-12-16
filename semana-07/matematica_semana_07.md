# Semana 07: Matemática e Raciocínio Lógico-Matemático (RLM) — Padrões da Lógica Proposicional, Tabelas, Negações e Dedução

> **Cargo-Alvo:** Oficial Administrativo — Concurso Municipal (Prefeitura de Birigui/SP)  
> **Banca Referência:** Instituto ACCESS  
> **Pré-Requisitos na Trilha:** Requer **Semana 02** (Diagramas de Venn — base direta para *Todo / Algum / Nenhum*), **Semana 03** (Conjunções coordenativas e subordinadas — *e, ou, se... então*), **Semana 04** (Estrutura da oração com sujeito e verbo definidos) e **Semana 06** (Raciocínio reverso passo a passo). Prepara diretamente para interpretação rigorosa de normas (LAI/LGPD nas Semanas 10–11) e análise combinatória condicional (Semana 09).  
> **Material de Treino:** 6 Eixos enxutos e visuais focados em **reconhecimento imediato de padrões** + **10 diagramas SVG interativos** + **15 Checkpoints diretos** + Bateria Final de 10 Questões no Padrão Instituto ACCESS (7 oficiais autênticas + 3 adaptadas).

---

## Sumário da Aula
1. [Prólogo: Lógica não é Conta Longa — É Leitura de Padrões](#prólogo-lógica-não-é-conta-longa--é-leitura-de-padrões)
2. [EIXO 1: A Porta de Entrada — Proposições, Princípios e Negação (`~`)](#eixo-1-a-porta-de-entrada--proposições-princípios-e-negação-)
3. [EIXO 2: Os 5 Conectivos como "Interruptores de Padrão" e Disfarces do Condicional](#eixo-2-os-5-conectivos-como-interruptores-de-padrão-e-disfarces-do-condicional)
4. [EIXO 3: Tabela-Verdade Sem Sofrer — Contagem $2^n$, Precedência e Engenharia Reversa Visual](#eixo-3-tabela-verdade-sem-sofrer--contagem-2n-precedência-e-engenharia-reversa-visual)
5. [EIXO 4: Padrões de Reescrita — Negações (`De Morgan`, `MANÉ`, Quantificadores) × Equivalências (`Contrapositiva`, `NEYMAR`)](#eixo-4-padrões-de-reescrita--negações-de-morgan-mané-quantificadores--equivalências-contrapositiva-neymar)
6. [EIXO 5: Argumentação Dedutiva — Regras Válidas, Falácias Clássicas e Efeito Dominó](#eixo-5-argumentação-dedutiva--regras-válidas-falácias-clássicas-e-efeito-dominó)
7. [EIXO 6: Quebra-Cabeças Visuais da ACCESS — Diagramas de Venn, Ordem, Grade `[V]/[X]` e Verdades & Mentiras](#eixo-6-quebra-cabeças-visuais-da-access--diagramas-de-venn-ordem-grade-vx-e-verdades--mentiras)
8. [Bateria Final: 10 Questões no Padrão Instituto ACCESS (Reais + Adaptadas)](#bateria-final-10-questões-no-padrão-instituto-access-reais--adaptadas)
9. [Checklist de Fixação Ativa para o Caderno](#checklist-de-fixação-ativa-para-o-caderno)

---

## Prólogo: Lógica não é Conta Longa — É Leitura de Padrões

Na aritmética e na álgebra que você viu nas Semanas 01 a 06, operamos **números** ($2, 5, x$) com sinais ($+, -, \times, \div$). Na **Lógica Proposicional** (Semana 07), quase não fazemos conta: treinamos os olhos para **bater o olho em uma frase e enxergar o padrão estrutural dela em 5 segundos**, descobrindo:

1. **Essa regra composta dá Verdadeiro ou Falso** num caso concreto do balcão da Prefeitura?
2. **Qual é a forma exata de negar ou reescrever** essa regra sem cair em pegadinha verbal?
3. **Qual conclusão é obrigatória** (ou qual é uma falácia disfarçada) quando juntamos várias pistas?

Para deixar a leitura limpa e sem paredes de texto, dividimos a matéria em **6 Eixos visuais bem separados**:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>MAPA DA SEMANA 07: 6 EIXOS ENXUTOS ORIENTADOS A PADRÕES</span>
    </div>
    <span class="edu-comp-badge">Leitura Visual</span>
  </div>
  <div class="edu-cards-grid grid-3">
    <div class="edu-card card-indigo">
      <div class="edu-card-top">
        <span class="card-icon">🚪</span>
        <span class="card-badge">Eixo 1</span>
      </div>
      <h4 class="card-title">Filtro da Lógica</h4>
      <p class="card-text">Quem entra (<code>V</code> ou <code>F</code>) vs. quem fica barrado, os 3 princípios e o inversor da negação (<code>~</code>).</p>
    </div>
    <div class="edu-card card-amber">
      <div class="edu-card-top">
        <span class="card-icon">🔌</span>
        <span class="card-badge">Eixo 2</span>
      </div>
      <h4 class="card-title">Os 5 Conectivos</h4>
      <p class="card-text">Gatilho único de cada conector, a promessa do <code>Se... então</code>, disfarces e condição suficiente/necessária.</p>
    </div>
    <div class="edu-card card-emerald">
      <div class="edu-card-top">
        <span class="card-icon">🧮</span>
        <span class="card-badge">Eixo 3</span>
      </div>
      <h4 class="card-title">Tabela &amp; Reversão</h4>
      <p class="card-text">Linhas (<code>2ⁿ</code>), precedência, Tautologia/Contradição/Contingência e Árvore de Engenharia Reversa.</p>
    </div>
    <div class="edu-card card-rose">
      <div class="edu-card-top">
        <span class="card-icon">🔄</span>
        <span class="card-badge">Eixo 4</span>
      </div>
      <h4 class="card-title">Negar × Reescrever</h4>
      <p class="card-text">Leis de De Morgan, regra do <code>MANÉ</code>, quantificadores, Contrapositiva e <code>NEYMAR</code>.</p>
    </div>
    <div class="edu-card card-purple">
      <div class="edu-card-top">
        <span class="card-icon">🎯</span>
        <span class="card-badge">Eixo 5</span>
      </div>
      <h4 class="card-title">Argumentação &amp; Dominó</h4>
      <p class="card-text"><i>Modus Ponens/Tollens</i>, as 2 falácias clássicas da ACCESS e validação em cascata visual.</p>
    </div>
    <div class="edu-card card-sky">
      <div class="edu-card-top">
        <span class="card-icon">🧩</span>
        <span class="card-badge">Eixo 6</span>
      </div>
      <h4 class="card-title">Quebra-Cabeças Visuais</h4>
      <p class="card-text">Diagramas desenhados (Todo/Algum/Nenhum), linha de ordem, grade <code>[V]/[X]</code> e Verdades &amp; Mentiras.</p>
    </div>
  </div>
</div>

---

## EIXO 1: A Porta de Entrada — Proposições, Princípios e Negação (`~`)

### 1. O Teste do Juiz (`V` ou `F`): o que ENTRA vs. o que FICA BARRADO

Imagine um **juiz lógico** na porta da matéria com apenas dois carimbos na mão: **VERDADEIRO (`V`)** e **FALSO (`F`)**. Uma frase só passa pela porta como <mark class="hl-indigo">proposição lógica</mark> quando o juiz consegue bater um dos dois carimbos sem precisar perguntar *"quem?"* ou *"qual valor?"*.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>OS 3 INGREDIENTES OBRIGATÓRIOS DA PROPOSIÇÃO</span>
    </div>
    <span class="edu-comp-badge">Porta de Entrada</span>
  </div>
  <div class="edu-cards-grid grid-3">
    <div class="edu-card card-emerald">
      <div class="edu-card-top"><span class="card-badge">Ingrediente 1</span></div>
      <h4 class="card-title">Frase Declarativa</h4>
      <p class="card-text">Afirma ou nega um fato sobre a realidade (nunca pergunta, ordem ou desejo).</p>
    </div>
    <div class="edu-card card-indigo">
      <div class="edu-card-top"><span class="card-badge">Ingrediente 2</span></div>
      <h4 class="card-title">Tem Verbo</h4>
      <p class="card-text">Contém um verbo ligando um sujeito a uma informação verificável.</p>
    </div>
    <div class="edu-card card-sky">
      <div class="edu-card-top"><span class="card-badge">Ingrediente 3</span></div>
      <h4 class="card-title">Sentido Fechado</h4>
      <p class="card-text">Sujeito e valores definidos, sem incógnitas soltas nem paradoxo em loop.</p>
    </div>
  </div>
</div>

Agora veja em blocos visuais os **6 padrões que NÃO são proposições** (barram os dois carimbos do juiz):

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>OS 6 BLOQUEIOS DA LÓGICA (NÃO ACEITAM V NEM F)</span>
    </div>
    <span class="edu-comp-badge">Bateu o Olho, Cortou</span>
  </div>
  <div class="edu-cards-grid grid-3">
    <div class="edu-card card-rose">
      <div class="edu-card-top"><span class="card-badge">1. Pergunta</span></div>
      <h4 class="card-title">Interrogativa</h4>
      <p class="card-text">Ex.: <i>"Qual é o prazo do protocolo?"</i> Pede dado, não afirma nada.</p>
    </div>
    <div class="edu-card card-rose">
      <div class="edu-card-top"><span class="card-badge">2. Ordem / Pedido</span></div>
      <h4 class="card-title">Imperativa</h4>
      <p class="card-text">Ex.: <i>"Assine o ofício agora!"</i> Manda agir; não é verdadeira nem falsa.</p>
    </div>
    <div class="edu-card card-rose">
      <div class="edu-card-top"><span class="card-badge">3. Emoção / Desejo</span></div>
      <h4 class="card-title">Exclamativa / Optativa</h4>
      <p class="card-text">Ex.: <i>"Que ótimo!"</i> ou <i>"Tomara que chova!"</i> Expressa sentimento.</p>
    </div>
    <div class="edu-card card-rose">
      <div class="edu-card-top"><span class="card-badge">4. Sem Verbo</span></div>
      <h4 class="card-title">Frase Nominal</h4>
      <p class="card-text">Ex.: <i>"Protocolo Geral — Piso 1."</i> Etiqueta ou título sem declaração.</p>
    </div>
    <div class="edu-card card-amber">
      <div class="edu-card-top"><span class="card-badge">5. Alvo de Prova!</span></div>
      <h4 class="card-title">Sentença Aberta</h4>
      <p class="card-text">Ex.: <code>x + 5 = 12</code> ou <i>"<u>Ele</u> passou."</i> Falta definir <code>x</code> ou <i>Ele</i>.</p>
    </div>
    <div class="edu-card card-rose">
      <div class="edu-card-top"><span class="card-badge">6. Loop Infinito</span></div>
      <h4 class="card-title">Paradoxo</h4>
      <p class="card-text">Ex.: <i>"Esta frase é falsa."</i> Se for <code>V</code>, vira <code>F</code>; se for <code>F</code>, vira <code>V</code>.</p>
    </div>
  </div>
</div>

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>EXEMPLOS NA PRÁTICA: O CARIMBO DO JUIZ</span>
    </div>
    <span class="edu-comp-badge">Certo × Errado</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-emerald">É Proposição (aceita V ou F)</mark></span>
    <span><mark class="hl-rose">NÃO é Proposição (trava)</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-emerald">A capital do Brasil é Buenos Aires.</mark></div>
      <div class="edu-ex-note">Ser falsa (<code>F</code>) <strong>não impede</strong> de ser proposição! Tem verbo e sentido fechado → <strong>É proposição (<code>F</code>)</strong>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose">x + 5 = 12</mark> &nbsp;vs.&nbsp; <mark class="hl-emerald">Existe um número natural x tal que x + 5 = 12.</mark></div>
      <div class="edu-ex-note">Sozinha, <code>x + 5 = 12</code> é <strong>sentença aberta</strong> (não é proposição). Com o quantificador ("Existe..."), ela fecha o universo e passa a ser <strong>proposição completa (<code>V</code>)</strong>!</div>
    </div>
  </div>
</div>

---

### 2. O Código da Lógica: O que Significam `p`, `q`, `r`, `~` e `≡`?

Antes de ler qualquer regra ou fórmula, pense numa pergunta simples: **por que a Lógica usa letras como `p` e `q` no meio das frases?**

É exatamente o mesmo truque da Matemática quando você usa `x` e `y` para abreviar um número desconhecido. Na Lógica, escrever *"O servidor protocolou o ofício na segunda-feira e enviou a cópia ao gabinete"* dez vezes seguidas cansaria e atrapalharia a visão. Por isso, damos um **apelido de uma letra só** para cada frase simples inteira — começando pela letra **`p`** (de **p**roposição) e seguindo o alfabeto: **`q`**, **`r`**, **`s`**...

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DICIONÁRIO ZERO — TRADUZINDO OS PRIMEIROS SÍMBOLOS</span>
    </div>
    <span class="edu-comp-badge">Leia Antes de Avançar</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Letras minúsculas (<code>p</code>, <code>q</code>, <code>r</code>, <code>s</code>):</strong> São os <em>apelidos</em> das frases declarativas simples (chamadas de <mark class="hl-indigo">proposições simples ou atômicas</mark>).</div>
      <div class="edu-ex-note">Exemplo: <code>p</code> = <em>"Marcos chegou no horário"</em> | <code>q</code> = <em>"Marcos atendeu o cidadão"</em>. Em vez de repetir a frase inteira, escrevemos só <code>p</code> ou <code>q</code>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Proposição Composta (Molecular):</strong> É quando juntamos duas ou mais letras usando palavras de ligação (os conectivos, como <em>"e"</em>, <em>"ou"</em>, <em>"se... então"</em>).</div>
      <div class="edu-ex-note">Exemplo: <em>"Marcos chegou no horário <strong>e</strong> atendeu o cidadão"</em> junta <code>p</code> + conectivo <strong>e</strong> + <code>q</code>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Símbolo <code>~</code> (til) ou <code>¬</code> (cantoneira):</strong> Significa simplesmente <mark class="hl-rose">NEGAÇÃO ("NÃO" / "não é verdade que")</mark>.</div>
      <div class="edu-ex-note">Funciona como um interruptor de luz: coloca <code>~</code> na frente de <code>p</code> e você vira <code>~p</code> ("não p" = <em>"Marcos <strong>não</strong> chegou no horário"</em>). Se <code>p</code> era Verdadeiro (<code>V</code>), <code>~p</code> vira Falso (<code>F</code>); se era <code>F</code>, vira <code>V</code>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Símbolo <code>≡</code> (três traços horizontais):</strong> Significa <mark class="hl-emerald">EQUIVALÊNCIA LÓGICA ("tem exatamente o mesmo valor lógico / o mesmo sentido que")</mark>.</div>
      <div class="edu-ex-note">Na aritmética usamos dois traços (<code>2 + 3 = 5</code>) para números; na Lógica usamos três traços (<code>≡</code>) para frases. Se apertar o interruptor duas vezes — <code>~(~p) ≡ p</code> — a negação da negação volta à frase original: <em>"Não é verdade que o balcão não abriu"</em> <code>≡</code> <em>"O balcão abriu"</em>.</div>
    </div>
  </div>
</div>

---

### 3. Os 3 Princípios Clássicos da Lógica

Agora que você já lê `p`, `~p` e `≡` em português claro, fica fácil entender as **três regras de ferro** em que toda questão da banca ACCESS (como AMARP/MG) se apoia para evitar contradições:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>OS 3 PILARES DA LÓGICA CLÁSSICA</span>
    </div>
    <span class="edu-comp-badge">Regras de Ferro</span>
  </div>
  <div class="edu-cards-grid grid-3">
    <div class="edu-card card-indigo">
      <div class="edu-card-top"><span class="card-badge">1º Princípio</span></div>
      <h4 class="card-title">Identidade (p ≡ p)</h4>
      <p class="card-text">Uma proposição é sempre equivalente a si mesma — o significado definido para a frase <code>p</code> não muda no meio da questão.</p>
    </div>
    <div class="edu-card card-rose">
      <div class="edu-card-top"><span class="card-badge">2º Princípio</span></div>
      <h4 class="card-title">Não Contradição</h4>
      <p class="card-text">Nada pode ser <code>V</code> e <code>F</code> ao mesmo tempo: a afirmação <code>p</code> e sua negação <code>~p</code> jamais são verdadeiras juntas sob o mesmo critério.</p>
    </div>
    <div class="edu-card card-emerald">
      <div class="edu-card-top"><span class="card-badge">3º Princípio</span></div>
      <h4 class="card-title">Terceiro Excluído</h4>
      <p class="card-text">Só há dois valores possíveis (<code>V</code> ou <code>F</code> — bivalência): ou a frase <code>p</code> é verdadeira, ou sua negação <code>~p</code> é verdadeira, sem "meio-termo".</p>
    </div>
  </div>
</div>

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 1: FILTRO DO JUIZ + INTERRUPTOR DA NEGAÇÃO</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 220" class="w-full h-auto" role="img" aria-label="Filtro separando frases bloqueadas das proposições V ou F e interruptor da negação e dupla negação">
    <rect x="0" y="0" width="760" height="220" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Eixo 1: Quem Passa pelo Filtro Lógico e Como Funciona o Inversor (~)</text>

    <!-- Bloco Esquerdo: Filtro -->
    <rect x="20" y="42" width="445" height="160" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="242" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">1. FILTRO DO JUIZ (CARIMBO V OU F)</text>

    <rect x="34" y="78" width="198" height="110" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6" />
    <text x="133" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">BARRADAS (Não julga V/F)</text>
    <text x="46" y="117" font-size="10" fill="#881337">• Perguntas (?) e Ordens (!)</text>
    <text x="46" y="134" font-size="10" fill="#881337">• Exclamações e Sem Verbo</text>
    <text x="46" y="151" font-size="10" font-weight="700" fill="#b45309">• Sentença Aberta (x, "Ele")</text>
    <text x="46" y="168" font-size="10" fill="#881337">• Paradoxos em loop infinito</text>

    <rect x="248" y="78" width="202" height="110" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6" />
    <text x="349" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">APROVADAS (Proposições)</text>
    <text x="260" y="117" font-size="10" fill="#065f46">• Declarativa + Verbo + Fechada</text>
    <text x="260" y="136" font-size="10.5" font-weight="700" fill="#047857">• Aceita V ("2+2=4")</text>
    <text x="260" y="154" font-size="10.5" font-weight="700" fill="#be123c">• Aceita F ("2+2=9")</text>
    <text x="260" y="172" font-size="9.5" fill="#475569">Obs.: Quantificador fecha a aberta!</text>

    <!-- Bloco Direito: Negação e Dupla Negação -->
    <rect x="480" y="42" width="260" height="160" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2" />
    <text x="610" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">2. INVERSOR (~) E DUPLA NEGAÇÃO</text>
    <rect x="504" y="80" width="56" height="36" rx="8" fill="#10b981" />
    <text x="532" y="103" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">p = V</text>
    <path d="M 564 98 L 642 98" stroke="#4f46e5" stroke-width="2.2" /><polygon points="648,98 639,92 639,104" fill="#4f46e5" />
    <text x="606" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#4338ca">aplica ~</text>
    <rect x="652" y="80" width="68" height="36" rx="8" fill="#e11d48" />
    <text x="686" y="103" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">~p = F</text>

    <rect x="498" y="132" width="224" height="54" rx="8" fill="#ffffff" stroke="#6366f1" />
    <text x="610" y="153" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">Dupla Negação: ~(~p) ≡ p</text>
    <text x="610" y="172" text-anchor="middle" font-size="10" fill="#475569">"Não é verdade que não choveu" = Choveu!</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 1**
> 1. Só entra como **proposição lógica** a frase declarativa com verbo e sujeito fechado que aceita `V` ou `F` (perguntas, ordens, exclamações, frases sem verbo, **sentenças abertas** com $x$/"ele" e paradoxos ficam fora).
> 2. Os 3 princípios blindam o sistema: **Identidade** (`p ≡ p`), **Não Contradição** (`p` e `~p` não coexistem) e **Terceiro Excluído** (só existe `V` ou `F`, sem meio-termo).
> 3. A **negação (`~`)** apenas inverte o valor lógico, e a **dupla negação (`~(~p) ≡ p`)** devolve a afirmação original.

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
- **(B) CORRETA:** I (*declarativa fechada*) e IV (*declarativa falsa, `F`, perfeitamente fechada*) aceitam julgamento lógico. Já II é ordem imperativa (não julga `V/F`) e III é sentença aberta (falta definir o valor de $y$).
- **(A), (C) e (D) ERRADAS:** Misturam frase imperativa (II) ou sentença aberta (III) entre as proposições válidas.
</details>

### Questão 02
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Sobre os princípios fundamentais da Lógica Clássica e a operação de negação, avalie as afirmações abaixo e assinale a alternativa CORRETA:

(A) Uma proposição composta falsa não pode ser considerada proposição lógica porque viola o Princípio da Identidade.
(B) Pelo Princípio do Terceiro Excluído, uma afirmação pode ser considerada parcialmente verdadeira quando faltam provas.
(C) A frase "Não é verdade que o arquivo não foi conferido" equivale exatamente à proposição "O arquivo foi conferido".
(D) Pelo Princípio da Não Contradição, toda proposição simples e sua respectiva negação podem ser verdadeiras juntas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Aplica a **Dupla Negação** ($\sim(\sim p) \equiv p$): negar duas vezes seguidas devolve o valor lógico inicial da proposição.
- **(A) ERRADA:** Proposições falsas (`F`) são perfeitamente proposições válidas.
- **(B) ERRADA:** O Terceiro Excluído garante exatamente o contrário: ou é `V` ou é `F`, sem terceira opção "parcial".
- **(D) ERRADA:** A Não Contradição proíbe que $p$ e $\sim p$ sejam verdadeiras simultaneamente.
</details>

---

## EIXO 2: Os 5 Conectivos como "Interruptores de Padrão" e Disfarces do Condicional

Os conectivos lógicos funcionam como **regras de portão** que ligam duas proposições simples (`p` e `q`) no formato `p [símbolo] q`. Cada um tem **UM padrão decisivo** fácil de reconhecer pelo olho. Vamos estudar **um conectivo por vez**, explicando o símbolo do zero, sua mini-tabela e um exemplo imediato:

### 1. Conjunção (`E` — símbolo `∧`): o Cofre de 2 Chaves
- **Como ler o símbolo (`∧`):** Pense num **"A" sem o tracinho do meio** (ou um chapeuzinho apontando para cima). Sempre que vir `p ∧ q`, leia em voz alta: **"`p` E `q`"**.
- **Padrão mental:** Só abre (`V`) se **AS DUAS chaves** forem `V` juntas. Faltou uma? Tudo `F`!
- **Disfarces em prova:** além de **`e`**, a banca usa **`mas`**, **`porém`**, **`contudo`**, **`todavia`**, **`entretanto`** e **`nem`** (*"não estuda nem trabalha"* = *"não estuda **e** não trabalha"*). Na Lógica, `"mas"` vale exatamente como **`e`**!

| $p$ | $q$ | $p \land q$ (`e` / `mas`) | Leitura do Padrão |
| :---: | :---: | :---: | :--- |
| `V` | `V` | <mark class="hl-emerald">V</mark> | **Único caso `V`: tudo `V`!** |
| `V` | `F` | `F` | Falhou uma chave → `F` |
| `F` | `V` | `F` | Falhou uma chave → `F` |
| `F` | `F` | `F` | Falharam as duas → `F` |

<div class="edu-component my-6">
  <div class="edu-comp-header"><div class="edu-comp-title"><span>CONJUNÇÃO NA PRÁTICA: CUIDADO COM O "MAS"</span></div><span class="edu-comp-badge">Gatilho V ∧ V</span></div>
  <div class="edu-ex-list"><div class="edu-ex-item">
    <div class="edu-ex-sentence"><mark class="hl-indigo">2 + 2 = 4</mark> (<code>V</code>), <mark class="hl-purple">mas</mark> <mark class="hl-sky">3 × 3 = 10</mark> (<code>F</code>).</div>
    <div class="edu-ex-note">Na Lógica, <code>mas</code> opera como conjunção (<code>∧</code>). Como a segunda parte é <code>F</code>, a frase inteira dá <code>F</code>!</div>
  </div></div>
</div>

---

### 2. Disjunção Inclusiva (`OU` — símbolo `∨`): Pelo Menos Uma
- **Como ler o símbolo (`∨`):** É o inverso do anterior: uma letra **"V" aberta para cima**. Sempre que vir `p ∨ q`, leia em voz alta: **"`p` OU `q`"**.
- **Padrão mental:** Pense na vaga que pede *"inglês **ou** espanhol"*: basta **pelo menos uma** ser `V` (inclusive se o candidato souber os dois idiomas!). Só reprova (`F`) se **AS DUAS falharem juntas (`F, F`)**.

| $p$ | $q$ | $p \lor q$ (`ou`) | Leitura do Padrão |
| :---: | :---: | :---: | :--- |
| `V` | `V` | `V` | Inclusiva aceita as duas (`V`) |
| `V` | `F` | `V` | Bastou uma `V` |
| `F` | `V` | `V` | Bastou uma `V` |
| `F` | `F` | <mark class="hl-rose">F</mark> | **Único caso `F`: tudo `F`!** |

<div class="edu-component my-6">
  <div class="edu-comp-header"><div class="edu-comp-title"><span>DISJUNÇÃO INCLUSIVA NA PRÁTICA</span></div><span class="edu-comp-badge">Gatilho F ∨ F</span></div>
  <div class="edu-ex-list"><div class="edu-ex-item">
    <div class="edu-ex-sentence"><mark class="hl-indigo">O sol é uma estrela</mark> (<code>V</code>) <mark class="hl-purple">ou</mark> <mark class="hl-sky">a Lua é de queijo</mark> (<code>F</code>). &nbsp;|&nbsp; <mark class="hl-indigo">10 é ímpar</mark> (<code>F</code>) <mark class="hl-purple">ou</mark> <mark class="hl-sky">fevereiro tem 35 dias</mark> (<code>F</code>).</div>
    <div class="edu-ex-note">A 1ª frase é <code>V</code> (bastou uma certa). A 2ª é <code>F</code> (unicamente porque as duas são falsas juntas).</div>
  </div></div>
</div>

---

### 3. Disjunção Exclusiva (`OU... OU...` — símbolo `⊻` ou `∨̲`): Escolha Única
- **Como ler o símbolo (`⊻` ou `∨̲`):** É o mesmo **"V" do OU**, mas com **um traço embaixo** para avisar que existe uma barreira de exclusividade. Sempre que vir `p ⊻ q`, leia: **"OU `p`, OU `q` (mas nunca os dois juntos)"**.
- **Padrão mental:** O edital manda escolher um turno: *"**Ou** faz a prova de manhã, **ou** faz à tarde (não os dois)."* Só é `V` quando as entradas são **DIFERENTES** (`V, F` ou `F, V`). Se der empate (`V, V` ou `F, F`), dá `F`!

| $p$ | $q$ | $p \veebar q$ (`ou... ou...`) | Leitura do Padrão |
| :---: | :---: | :---: | :--- |
| `V` | `V` | `F` | Empate `VV` quebra exclusividade → `F` |
| `V` | `F` | <mark class="hl-emerald">V</mark> | **Valores diferentes → `V`!** |
| `F` | `V` | <mark class="hl-emerald">V</mark> | **Valores diferentes → `V`!** |
| `F` | `F` | `F` | Nenhuma ocorreu → `F` |

<div class="edu-component my-6">
  <div class="edu-comp-header"><div class="edu-comp-title"><span>PEGADINHA DA DISJUNÇÃO EXCLUSIVA: O EMPATE "V com V"</span></div><span class="edu-comp-badge">Diferentes = V</span></div>
  <div class="edu-ex-list"><div class="edu-ex-item">
    <div class="edu-ex-sentence"><mark class="hl-purple">Ou</mark> <mark class="hl-indigo">2 é par</mark> (<code>V</code>), <mark class="hl-purple">ou</mark> <mark class="hl-sky">3 é ímpar</mark> (<code>V</code>).</div>
    <div class="edu-ex-note">Cuidado clássico! Como ambas são verdadeiras ao mesmo tempo, violou a exclusividade ("apenas uma") → resultado <code>F</code>!</div>
  </div></div>
</div>

---

### 4. Condicional (`SE..., ENTÃO...` — símbolo `→`): A Promessa do Chefe (`Vera Fischer`)

- **Como ler o símbolo (`→`):** É uma **seta simples apontando da causa para a consequência**. Sempre que vir `p → q`, leia em voz alta: **"SE `p`, ENTÃO `q`"**.

Imagine seu chefe prometendo: *"**Se** entregar os ofícios até 16h ($p$), **então** libero você 1h mais cedo ($q$)."*
Em qual único cenário o chefe **mentiu (quebrou a promessa = `F`)**? Apenas se você **entregou tudo (`V`)** e ele **não liberou (`F`)** — o famoso caso **`V → F = F` ("Vera Fischer")**! Se você não entregou ($p = F$), a promessa nem foi ativada: ele pode liberar (`F → V = V`) ou não (`F → F = V`) sem mentir!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 2: OS 4 CENÁRIOS DO CONDICIONAL E SINTAXE DA SETA</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 245" class="w-full h-auto" role="img" aria-label="Quatro cenários da promessa no condicional mostrando que somente V implica F resulta em Falso, mais esquema de condição suficiente à esquerda e necessária à direita">
    <rect x="0" y="0" width="760" height="245" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Por que p → q só é Falso em "Vera Fischer" (V → F = F)</text>

    <!-- 4 cenários -->
    <rect x="20" y="42" width="170" height="106" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2" />
    <text x="105" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">V → V = V</text>
    <text x="105" y="84" text-anchor="middle" font-size="10.5" fill="#1e293b">Entregou os ofícios (V)</text>
    <text x="105" y="100" text-anchor="middle" font-size="10.5" fill="#1e293b">e saiu mais cedo (V).</text>
    <text x="105" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">Promessa cumprida!</text>

    <rect x="202" y="42" width="174" height="106" rx="10" fill="#ffe4e6" stroke="#e11d48" stroke-width="2.6" />
    <text x="289" y="64" text-anchor="middle" font-size="13.5" font-weight="700" fill="#9f1239">V → F = F (ÚNICO F!)</text>
    <text x="289" y="84" text-anchor="middle" font-size="10.5" fill="#881337">Entregou os ofícios (V),</text>
    <text x="289" y="100" text-anchor="middle" font-size="10.5" fill="#881337">mas chefe segurou (F).</text>
    <text x="289" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">Promessa QUEBRADA!</text>

    <rect x="388" y="42" width="170" height="106" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8" />
    <text x="473" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">F → V = V</text>
    <text x="473" y="84" text-anchor="middle" font-size="10.5" fill="#1e293b">Não entregou tudo (F),</text>
    <text x="473" y="100" text-anchor="middle" font-size="10.5" fill="#1e293b">chefe liberou por bônus (V).</text>
    <text x="473" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">Sem mentira!</text>

    <rect x="570" y="42" width="170" height="106" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8" />
    <text x="655" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">F → F = V</text>
    <text x="655" y="84" text-anchor="middle" font-size="10.5" fill="#1e293b">Não entregou tudo (F)</text>
    <text x="655" y="100" text-anchor="middle" font-size="10.5" fill="#1e293b">e não saiu cedo (F).</text>
    <text x="655" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">Sem mentira!</text>

    <!-- Barra inferior: Suficiente -> Necessária -->
    <rect x="20" y="164" width="720" height="66" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="1.8" />
    <rect x="44" y="177" width="236" height="40" rx="8" fill="#ffffff" stroke="#4f46e5" stroke-width="1.8" />
    <text x="162" y="195" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">p = Condição SUFICIENTE</text>
    <text x="162" y="210" text-anchor="middle" font-size="9.5" fill="#475569">Basta ocorrer para garantir q (vem após "Se")</text>

    <path d="M 288 197 L 434 197" stroke="#4f46e5" stroke-width="2.6" /><polygon points="442,197 432,191 432,203" fill="#4f46e5" />
    <text x="365" y="189" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">p → q</text>

    <rect x="448" y="177" width="268" height="40" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.8" />
    <text x="582" y="195" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">q = Condição NECESSÁRIA</text>
    <text x="582" y="210" text-anchor="middle" font-size="9.5" fill="#475569">Obrigatória se p ocorrer ("somente se")</text>
  </svg>
</div>

##### Disfarces do Condicional (`p → q`) que a ACCESS Cobra
Não procure apenas `"Se... então"`; sempre pergunte **o que dispara o quê** (`Antecedente → Consequente`):

| Frase na Prova | Seta ($p \to q$) | Dica de Reconhecimento |
| :--- | :--- | :--- |
| **Se** estuda, **então** passa. | $E \to P$ | Forma explícita padrão. |
| Estuda, **logo / portanto** passa. | $E \to P$ | A conclusão após `logo` vai para a ponta direita. |
| **Quando / Como / Toda vez que** chove, fico em casa. | $C \to F$ | Causa/condição fica à esquerda. |
| **Todo** servidor **é** concursado. | $S \to C$ | **Todo A é B** vira sempre `A → B`. |
| Fico em casa **se** chover. *(Invertida!)* | $C \to F$ | O **`se`** gruda no antecedente ($C$), mesmo no meio da frase! |
| Chover **é condição suficiente** para molhar o chão. | $C \to M$ | **Suficiente** = lado esquerdo da seta. |
| Entra na sala **somente se** tiver crachá *(ou crachá é **necessário**)*. | $E \to C$ | **Somente se / Necessária** = lado direito (ponta da seta)! |

---

### 5. Bicondicional (`SE E SOMENTE SE` — símbolo `↔`): Irmãos Gêmeos
- **Como ler o símbolo (`↔`):** É uma **seta dupla apontando para os dois lados** (vai e volta). Sempre que vir `p ↔ q`, leia: **"`p` SE E SOMENTE SE `q`"**.
- **Padrão mental:** Via de mão dupla (`p → q` e `q → p`). Só é **`V`** quando os dois lados são **IGUAIS** (`V ↔ V = V` e `F ↔ F = V`). Lados opostos dão `F`!

<div class="edu-component my-6">
  <div class="edu-comp-header"><div class="edu-comp-title"><span>DUELO CONDICIONAL (→) × BICONDICIONAL (↔)</span></div><span class="edu-comp-badge">F com V vs. F com F</span></div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-amber">Se 2 + 2 = 5 (<code>F</code>), então Brasília é a capital (<code>V</code>).</mark> &nbsp;vs.&nbsp; <mark class="hl-rose">2 + 2 = 5 (<code>F</code>) se e somente se Brasília é a capital (<code>V</code>).</mark></div>
      <div class="edu-ex-note">No <code>→</code>, <code>F → V</code> dá <strong><code>V</code></strong>. Já no <code>↔</code>, lados diferentes (<code>F</code> e <code>V</code>) dão <strong><code>F</code></strong>!</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-emerald">10 é ímpar (<code>F</code>) se e somente se a Lua é um planeta (<code>F</code>).</mark></div>
      <div class="edu-ex-note">Valores <strong>iguais</strong> (ambos <code>F</code>) no bicondicional → resultado <strong><code>V</code></strong>!</div>
    </div>
  </div>
</div>

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 3: PAINEL DOS 5 CONECTIVOS PARA CONSULTA RÁPIDA</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 250" class="w-full h-auto" role="img" aria-label="Mapa comparativo dos cinco conectivos com símbolo e gatilho crítico de decisão">
    <rect x="0" y="0" width="760" height="250" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Mapa de Reconhecimento Rápido: Qual Linha Decide Cada Conectivo?</text>

    <rect x="20" y="42" width="136" height="190" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="2" />
    <text x="88" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">Conjunção</text>
    <text x="88" y="90" text-anchor="middle" font-size="22" font-weight="700" fill="#4f46e5">p ∧ q</text>
    <text x="88" y="110" text-anchor="middle" font-size="11" fill="#4338ca">"e" / "mas" / "nem"</text>
    <rect x="38" y="126" width="100" height="28" rx="6" fill="#10b981" />
    <text x="88" y="145" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">Só V em: V ∧ V</text>
    <text x="88" y="182" text-anchor="middle" font-size="10" fill="#475569">Faltou 1 chave?</text>
    <text x="88" y="198" text-anchor="middle" font-size="10" fill="#475569">Resultado F</text>

    <rect x="166" y="42" width="136" height="190" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2" />
    <text x="234" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">Disj. Inclusiva</text>
    <text x="234" y="90" text-anchor="middle" font-size="22" font-weight="700" fill="#059669">p ∨ q</text>
    <text x="234" y="110" text-anchor="middle" font-size="11" fill="#047857">"ou"</text>
    <rect x="184" y="126" width="100" height="28" rx="6" fill="#e11d48" />
    <text x="234" y="145" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">Só F em: F ∨ F</text>
    <text x="234" y="182" text-anchor="middle" font-size="10" fill="#475569">Basta 1 V (inclusive</text>
    <text x="234" y="198" text-anchor="middle" font-size="10" fill="#475569">ambas V → V)</text>

    <rect x="312" y="42" width="136" height="190" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2" />
    <text x="380" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">Disj. Exclusiva</text>
    <text x="380" y="90" text-anchor="middle" font-size="22" font-weight="700" fill="#d97706">p ⊻ q</text>
    <text x="380" y="110" text-anchor="middle" font-size="11" fill="#b45309">"ou p, ou q"</text>
    <rect x="328" y="126" width="104" height="28" rx="6" fill="#d97706" />
    <text x="380" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">V em: OPOSTOS</text>
    <text x="380" y="182" text-anchor="middle" font-size="10" fill="#475569">V⊻F = V | F⊻V = V</text>
    <text x="380" y="198" text-anchor="middle" font-size="10" fill="#475569">VV ou FF → F</text>

    <rect x="458" y="42" width="136" height="190" rx="10" fill="#fff1f2" stroke="#f43f5e" stroke-width="2" />
    <text x="526" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">Condicional</text>
    <text x="526" y="90" text-anchor="middle" font-size="22" font-weight="700" fill="#e11d48">p → q</text>
    <text x="526" y="110" text-anchor="middle" font-size="11" fill="#be123c">"se p, então q"</text>
    <rect x="476" y="126" width="100" height="28" rx="6" fill="#e11d48" />
    <text x="526" y="145" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">Só F em: V → F</text>
    <text x="526" y="182" text-anchor="middle" font-size="10" fill="#475569">"Vera Fischer"</text>
    <text x="526" y="198" text-anchor="middle" font-size="10" fill="#475569">p=Sufic. | q=Necess.</text>

    <rect x="604" y="42" width="136" height="190" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2" />
    <text x="672" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#075985">Bicondicional</text>
    <text x="672" y="90" text-anchor="middle" font-size="22" font-weight="700" fill="#0284c7">p ↔ q</text>
    <text x="672" y="110" text-anchor="middle" font-size="11" fill="#0369a1">"se e somente se"</text>
    <rect x="622" y="126" width="100" height="28" rx="6" fill="#0284c7" />
    <text x="672" y="145" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">V em: IGUAIS</text>
    <text x="672" y="182" text-anchor="middle" font-size="10" fill="#475569">V↔V = V | F↔F = V</text>
    <text x="672" y="198" text-anchor="middle" font-size="10" fill="#475569">Opostos → F</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 2**
> 1. **E (`∧`, inclusive "mas")** só é `V` em `VV`; **OU (`∨`)** só é `F` em `FF`; **OU...OU (`⊻`)** só é `V` quando as partes são diferentes (`VF`/`FV`).
> 2. **SE... ENTÃO (`→`)** só é `F` no caso único **`V → F` ("Vera Fischer")**; já **SE E SOMENTE SE (`↔`)** só é `V` quando ambos os lados têm o **mesmo valor** (`VV` ou `FF`).
> 3. Na seta $p \to q$, quem vem após **`se`** (ou após *"suficiente"*) fica à **esquerda** ($p$); quem vem após **`somente se`** (ou *"necessária"*) fica na **ponta direita** ($q$).

---

### 🛑 Checkpoints do Eixo 2 (Fixação Imediata)

### Questão 03
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Sejam as proposições simples $p$: *"Brasília é a capital do Brasil"* (Verdadeira) e $q$: *"O mês de abril possui 31 dias"* (Falsa). Um analista formulou quatro proposições compostas em um exercício de triagem:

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
- **(D) CORRETA (F – V – F – V):** Com $p = V$, $q = F$ e $\sim p = F$: (1) $V \land F = \mathbf{F}$; (2) $V \lor F = \mathbf{V}$; (3) $V \to F = \mathbf{F}$ (*Vera Fischer*); (4) $F \leftrightarrow F = \mathbf{V}$ (iguais no bicondicional).
- **(A), (B) e (C) ERRADAS:** Erram a linha única `V → F = F` ou o resultado verdadeiro do bicondicional com dois valores falsos (`F ↔ F`).
</details>

### Questão 04
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Considere verdadeira a regra interna da Secretaria de Administração: *"O servidor recebe a gratificação de atendimento **somente se** concluir o curso de Protocolo Digital"*. Seja $G$ a proposição *"O servidor recebe a gratificação de atendimento"* e $C$ *"O servidor conclui o curso de Protocolo Digital"*.

Traduzindo corretamente essa exigência normativa para a linguagem lógica, assinale a alternativa CORRETA:

(A) A expressão equivale a $G \to C$, sendo concluir o curso condição necessária para receber a gratificação.
(B) A expressão equivale a $C \to G$, sendo concluir o curso condição necessária para receber a gratificação.
(C) A expressão equivale a $G \to C$, sendo concluir o curso condição suficiente para receber a gratificação.
(D) A expressão equivale a $C \to G$, sendo receber a gratificação condição necessária para concluir o curso.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Em *"G somente se C"*, $C$ é pré-requisito obrigatório (**condição necessária**), ficando sempre na ponta direita da seta: $G \to C$.
- **(B) e (D) ERRADAS:** Invertem a seta para $C \to G$.
- **(C) ERRADA:** A seta $G \to C$ está certa, mas chama o lado direito ($C$) de condição suficiente em vez de necessária.
</details>

### Questão 05
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Avaliando os conectivos disfarçados na língua portuguesa, o escrevente leu as duas proposições abaixo envolvendo matemática básica:
- Proposição I: *"Sete é um número ímpar, mas o número dez é primo."*
- Proposição II: *"Ou o número oito é par, ou o número nove é múltiplo de três."*

Os valores lógicos das Proposições I e II são, respectivamente:

(A) Verdadeiro e Verdadeiro.
(B) Verdadeiro e Falso.
(C) Falso e Falso.
(D) Falso e Verdadeiro.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA (Falso e Falso):**
  - **I:** Na Lógica, **`mas`** funciona como conjunção (`E`). Como `10 é primo` é `F`, temos `V ∧ F = F`.
  - **II:** Em `"Ou... ou..."` (disjunção exclusiva), ambas as afirmações são verdadeiras (`8 é par = V` e `9 é múltiplo de 3 = V`); como `V ⊻ V` quebra a exclusividade, resulta em **`F`**!
- **(A), (B) e (D) ERRADAS:** Ignoram que `mas` exige ambas verdadeiras ou tratam `"ou... ou..."` como disjunção inclusiva.
</details>

---

## EIXO 3: Tabela-Verdade Sem Sofrer — Contagem $2^n$, Precedência e Engenharia Reversa Visual

### 1. Para que Serve a Tabela-Verdade e Por que o Total de Linhas é $2^n$?

Imagine duas frases bem simples do dia a dia da Prefeitura (ou da copa do setor):
- **`p`** = *"Tem café"*
- **`q`** = *"Tem açúcar"*

Antes de julgar qualquer frase grande juntando essas duas ideias, precisamos fazer uma coisa bem prática: **listar todos os cenários possíveis no mundo real**, sem esquecer nenhum e sem repetir nenhum. Essa planilha organizada com todos os cenários é o que chamamos de **Tabela-Verdade**.

**Por que o número de linhas é uma potência de 2 ($2^n$), e NÃO $2 \times n$?**
Pense que cada frase é um interruptor com **2 posições** (Verdadeiro `V` ou Falso `F`):
- **Com 1 frase (`p`):** só existem **2 cenários** (`V` ou `F`) $\implies 2^1 = \mathbf{2}$ linhas.
- **Com 2 frases (`p` e `q`):** para cada cenário de `p`, a frase `q` abre mais 2 opções. Ou seja, **dobra** o tamanho: $2 \times 2 = 2^2 = \mathbf{4}$ linhas.
- **Com 3 frases (`p`, `q`, `r`):** dobra tudo outra vez $\implies 2 \times 2 \times 2 = 2^3 = \mathbf{8}$ linhas *(cuidado: muita gente erra fazendo $2 \times 3 = 6$, mas o correto é $2^3 = 8$!)*.
- **Com 4 frases (`p`, `q`, `r`, `s`):** dobra mais uma vez $\implies 2^4 = \mathbf{16}$ linhas.

> [!WARNING]
> **Pegadinha clássica:** Na fórmula `~(p ∧ q) → (~p ∨ p)`, quantas linhas existem? Apesar de `p` aparecer três vezes e com negação, só existem **duas letras diferentes** ($p$ e $q$)! Logo $n = 2 \implies 2^2 = \mathbf{4\text{ linhas}}$ — nunca $2^3$ ou $2^4$!

**Como preencher as colunas iniciais sem esquecer nenhum cenário ("Regra da Metade"):**
1. Na **1ª coluna (`p`)**, coloque **metade `V` e metade `F`**: em 4 linhas, são `V, V, F, F` (em 8 linhas, seriam 4 `V` e 4 `F`).
2. Na **2ª coluna (`q`)**, divida a quantidade pela metade de novo e vá alternando: **`V, F, V, F`**. Pronto — todos os cenários aparecem na ordem certa automaticamente:

| Linha | `p` (*Tem café*) | `q` (*Tem açúcar*) | Tradução do cenário |
| :---: | :---: | :---: | :--- |
| **1** | `V` | `V` | Tem café **e** tem açúcar |
| **2** | `V` | `F` | Tem café, **mas não** tem açúcar |
| **3** | `F` | `V` | **Não** tem café, **mas** tem açúcar |
| **4** | `F` | `F` | **Não** tem café **e não** tem açúcar |

---

### 2. Ordem de Precedência: Qual Símbolo Você Resolve Primeiro?

Na Matemática, quando aparece `2 + 3 × 4`, ninguém faz `2 + 3 = 5` primeiro — existe uma **fila de prioridade** (`×` vem antes de `+`). Na Lógica acontece exatamente a mesma coisa quando a frase mistura vários símbolos:

1º) **`( ... )` Parênteses** *(sempre resolva o que está lá dentro primeiro)*
2º) **`~` Negação** *(inverte a letra antes de juntar com conectivos)*
3º) **`∧` (`E`) e `∨` (`OU`)** *(conjunção e disjunção)*
4º) **`→` Condicional** *(`Se..., então`)*
5º) **`↔` Bicondicional** *(`Se e somente se` — sempre fica por último)*

Vamos enxergar isso em **câmera lenta** usando um único cenário fixo: imagine que **`p = V`** (*"Choveu"*) e **`q = F`** (*"Levei guarda-chuva"*). Veja o que acontece quando mudamos apenas os parênteses:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIFERENÇA NA PRÁTICA (COM <code>p = V</code> E <code>q = F</code>): <code>~p ∧ q</code> vs. <code>~(p ∧ q)</code></span>
    </div>
    <span class="edu-comp-badge">Ordem da Fila</span>
  </div>
  <div class="edu-cards-grid grid-2">
    <div class="edu-card card-indigo">
      <div class="edu-card-top"><span class="card-badge">Sem Parênteses</span></div>
      <h4 class="card-title">Caso 1: <code>~p ∧ q</code></h4>
      <p class="card-text">
        <strong>Passo 1 (troque as letras):</strong> <code>~V ∧ F</code><br/>
        <strong>Passo 2 (<code>~</code> vem antes do <code>∧</code>):</strong> <code>~V</code> vira <code>F</code> → fica <code>F ∧ F</code><br/>
        <strong>Passo 3 (resolva o <code>∧</code>):</strong> <code>F ∧ F</code> = <strong><code>F</code></strong>
      </p>
    </div>
    <div class="edu-card card-emerald">
      <div class="edu-card-top"><span class="card-badge">Com Parênteses</span></div>
      <h4 class="card-title">Caso 2: <code>~(p ∧ q)</code></h4>
      <p class="card-text">
        <strong>Passo 1 (troque as letras):</strong> <code>~(V ∧ F)</code><br/>
        <strong>Passo 2 (parênteses primeiro):</strong> <code>V ∧ F</code> vira <code>F</code> → fica <code>~(F)</code><br/>
        <strong>Passo 3 (<code>~</code> de fora inverte):</strong> <code>~F</code> = <strong><code>V</code></strong>
      </p>
    </div>
  </div>
</div>

Reparou? **Mesmas letras (`p = V`, `q = F`), resultados completamente opostos** (`F` no Caso 1 e `V` no Caso 2) — só porque o parêntese mudou quem age primeiro!

---

### 3. Como Montar uma Tabela e Ler o Resultado Final (Tautologia, Contradição e Contingência)

Depois de preencher todas as contas de uma frase composta, a banca pede para você olhar **só para a última coluna**. Só existem 3 respostas possíveis para ela — deu **sempre verdade**, **sempre mentira**, ou **depende do cenário**? Veja **um caso por vez**, começando com tabelas bem pequenas de 2 linhas:

#### Caso 1 — TAUTOLOGIA (sempre verdadeira: coluna final 100% verde `V`)
Leia esta frase em português: *"Chove (`p`) **ou** não chove (`~p`)."* Tem como essa frase ser mentira em algum dia da história? **Nunca!** Se chover, o primeiro lado salva; se não chover, o segundo lado salva:

| Linha | `p` | `~p` | `p ∨ ~p` (*"Chove ou não chove"*) |
| :---: | :---: | :---: | :---: |
| **1** | `V` | `F` | <mark class="hl-emerald">V</mark> |
| **2** | `F` | `V` | <mark class="hl-emerald">V</mark> |

Deu **tudo `V`** na última coluna $\implies$ chamamos isso de **TAUTOLOGIA**.

#### Caso 2 — CONTRADIÇÃO (sempre falsa: coluna final 100% vermelha `F`)
Agora leia: *"Chove (`p`) **e** não chove (`~p`) ao mesmo tempo."* Pode existir um dia em que está chovendo e não está chovendo no mesmo critério? **Impossível!**

| Linha | `p` | `~p` | `p ∧ ~p` (*"Chove e não chove"*) |
| :---: | :---: | :---: | :---: |
| **1** | `V` | `F` | <mark class="hl-rose">F</mark> |
| **2** | `F` | `V` | <mark class="hl-rose">F</mark> |

Deu **tudo `F`** na última coluna $\implies$ chamamos isso de **CONTRADIÇÃO**.

#### Caso 3 — CONTINGÊNCIA (depende do caso: mistura verde `V` e vermelho `F`)
Por fim, leia: *"Tem café (`p`) **e** tem açúcar (`q`)."* Às vezes isso é verdade (quando há os dois), às vezes é falso (quando falta um deles):

| Linha | `p` | `q` | `p ∧ q` (*"Tem café e açúcar"*) |
| :---: | :---: | :---: | :---: |
| **1** | `V` | `V` | <mark class="hl-emerald">V</mark> |
| **2** | `V` | `F` | <mark class="hl-rose">F</mark> |
| **3** | `F` | `V` | <mark class="hl-rose">F</mark> |
| **4** | `F` | `F` | <mark class="hl-rose">F</mark> |

Misturou pelo menos um `V` e um `F` na última coluna $\implies$ chamamos isso de **CONTINGÊNCIA** (é o caso mais comum).

#### Juntando tudo numa tabela de prova (4 linhas): `(p ∧ q) → p`
Teste esta frase típica de concurso: *"Se João passou em Português (`p`) **e** em Matemática (`q`), **então** João passou em Português (`p`)."* Como há parênteses, criamos primeiro **1 coluna auxiliar** (`Passo 1: p ∧ q`) e depois ligamos esse resultado ao `p` com a seta (`Final: Passo 1 → p`):

| Linha | `p` | `q` | Passo 1: `(p ∧ q)` | Final: `(Passo 1) → p` |
| :---: | :---: | :---: | :---: | :---: |
| **1** | `V` | `V` | `V` | <mark class="hl-emerald">V</mark> |
| **2** | `V` | `F` | `F` | <mark class="hl-emerald">V</mark> |
| **3** | `F` | `V` | `F` | <mark class="hl-emerald">V</mark> |
| **4** | `F` | `F` | `F` | <mark class="hl-emerald">V</mark> |

- **Linha 1:** `Passo 1` deu `V` e `p` vale `V` $\implies$ `V → V = V`.
- **Linhas 2, 3 e 4:** `Passo 1` deu `F`. Lembra da promessa do Eixo 2? Quando o lado esquerdo da seta é `F`, o condicional **nunca falha** (`F → V = V` e `F → F = V`).
- **Resultado:** A coluna final fechou 100% verde (`V, V, V, V`) $\implies$ **`(p ∧ q) → p` é uma TAUTOLOGIA**!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>RESUMO DO SEMÁFORO LÓGICO (OLHE SÓ A ÚLTIMA COLUNA)</span>
    </div>
    <span class="edu-comp-badge">Consulta Rápida</span>
  </div>
  <div class="edu-cards-grid grid-3">
    <div class="edu-card card-emerald">
      <div class="edu-card-top"><span class="card-badge">Tudo V</span></div>
      <h4 class="card-title">Tautologia</h4>
      <p class="card-text">Coluna final 100% <code>V</code> (verdadeira em qualquer cenário). Ex.: <code>p ∨ ~p</code> ou <code>(p ∧ q) → p</code>.</p>
    </div>
    <div class="edu-card card-amber">
      <div class="edu-card-top"><span class="card-badge">Mista</span></div>
      <h4 class="card-title">Contingência</h4>
      <p class="card-text">Mistura pelo menos um <code>V</code> e um <code>F</code> na coluna final. Ex.: <code>p ∧ q</code>, <code>p ∨ q</code> ou <code>p → q</code>.</p>
    </div>
    <div class="edu-card card-rose">
      <div class="edu-card-top"><span class="card-badge">Tudo F</span></div>
      <h4 class="card-title">Contradição</h4>
      <p class="card-text">Coluna final 100% <code>F</code> (impossível acontecer). Ex.: <code>p ∧ ~p</code>.</p>
    </div>
  </div>
</div>

---

### 4. Atalho de Prova: Engenharia Reversa (Descobrindo as Letras de Trás para Frente)

Antes de encarar frases grandes, faça um **aquecimento de 10 segundos com apenas 2 letras**:
> Seu chefe prometeu: *"Se chover (`p`), então fico em casa (`q`)"* (`p → q`). A questão te revela um segredo: **essa promessa inteira é FALSA (`F`)**.

Pergunta direta: **qual é o ÚNICO jeito de uma promessa (`→`) ser falsa?** Você já viu no Eixo 2 — é o caso *"Vera Fischer"* (`V → F = F`)! Sem desenhar tabela nenhuma, você já trava a verdade de cada letra:
- **`p = V`** (*choveu*)
- **`q = F`** (*ele NÃO ficou em casa*)

**Agora por que esse atalho salva sua vida com 4 letras (`p, q, r, s`)?**
Se uma questão der 4 letras diferentes, uma Tabela-Verdade completa teria **$2^4 = 16$ linhas** — perda total de tempo! Quando a banca diz qual é o **resultado final** da frase inteira, repetimos o truque de trás para frente em **2 rodadas** nesta frase:
*"Se Ana entregou o relatório (`p`) e Bruno não revisou (`~q`), então Carlos arquivou (`r`) ou Diana enviou (`s`)"* — sabendo que a frase inteira é **FALSA (`F`)**.

1. **Rodada 1 — Quebre pelo conectivo de fora (a seta `→`):**  
   A estrutura inteira é `(p ∧ ~q)  →  (r ∨ s)  =  F`.  
   Como o único jeito de `→` dar `F` é **`V → F`**, travamos os dois bloquinhos inteiros de uma vez:
   - Bloco da esquerda `(p ∧ ~q)` tem que valer **`V`**.
   - Bloco da direita `(r ∨ s)` tem que valer **`F`**.
2. **Rodada 2 — Quebre cada bloquinho usando as regras do Eixo 2:**  
   - **Na esquerda (`p ∧ ~q = V`):** no `E`, só dá `V` se os **dois** lados forem `V` $\implies$ **`p = V`** (*Ana entregou*) e **`~q = V`**. *(Atenção ao interruptor: se `~q` é verdadeira, então `q` sozinha é **FALSA**, ou seja, **`q = F`** — Bruno não revisou!)*
   - **Na direita (`r ∨ s = F`):** no `OU`, só dá `F` se os **dois** lados forem `F` $\implies$ **`r = F`** (*Carlos não arquivou*) e **`s = F`** (*Diana não enviou*).

Veja esse passo a passo desenhado na árvore abaixo e, em seguida, o painel resumo de todo o Eixo 3:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 4: ÁRVORE DE ENGENHARIA REVERSA (SEM TABELA DE 16 LINHAS!)</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 250" class="w-full h-auto" role="img" aria-label="Árvore visual resolvendo (p e não q) implica (r ou s) igual a Falso de cima para baixo até achar p=V, q=F, r=F, s=F">
    <rect x="0" y="0" width="760" height="250" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Atalho de Prova: Desmontando (p ∧ ~q) → (r ∨ s) = F em 15 Segundos</text>

    <!-- Nível 1: Raiz -->
    <rect x="230" y="40" width="300" height="36" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="2" />
    <text x="380" y="63" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9f1239">(p ∧ ~q)  →  (r ∨ s)  =  F</text>

    <!-- Galhos 1 -->
    <path d="M 310 76 L 195 104" stroke="#059669" stroke-width="2.2" /><polygon points="190,105 198,98 201,108" fill="#059669" />
    <path d="M 450 76 L 565 104" stroke="#e11d48" stroke-width="2.2" /><polygon points="570,105 559,108 562,98" fill="#e11d48" />
    <text x="380" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">Único caso F no →: V → F</text>

    <!-- Nível 2 -->
    <rect x="70" y="106" width="240" height="36" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="2" />
    <text x="190" y="129" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">Esquerda: (p ∧ ~q) = V</text>

    <rect x="450" y="106" width="240" height="36" rx="8" fill="#fff1f2" stroke="#f43f5e" stroke-width="2" />
    <text x="570" y="129" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">Direita: (r ∨ s) = F</text>

    <!-- Galhos 2 -->
    <path d="M 135 142 L 95 170" stroke="#059669" stroke-width="2" />
    <path d="M 245 142 L 285 170" stroke="#059669" stroke-width="2" />
    <path d="M 515 142 L 475 170" stroke="#e11d48" stroke-width="2" />
    <path d="M 625 142 L 665 170" stroke="#e11d48" stroke-width="2" />

    <!-- Nível 3: Folhas -->
    <rect x="24" y="172" width="136" height="44" rx="8" fill="#d1fae5" stroke="#059669" />
    <text x="92" y="199" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">p = V</text>

    <rect x="206" y="172" width="154" height="44" rx="8" fill="#ffe4e6" stroke="#e11d48" />
    <text x="283" y="191" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">~q = V</text>
    <text x="283" y="208" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">Logo: q = F</text>

    <rect x="404" y="172" width="136" height="44" rx="8" fill="#ffe4e6" stroke="#e11d48" />
    <text x="472" y="199" text-anchor="middle" font-size="13" font-weight="700" fill="#9f1239">r = F</text>

    <rect x="596" y="172" width="136" height="44" rx="8" fill="#ffe4e6" stroke="#e11d48" />
    <text x="664" y="199" text-anchor="middle" font-size="13" font-weight="700" fill="#9f1239">s = F</text>

    <text x="380" y="237" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">Resultado travado com 100% de certeza: p = V, q = F, r = F, s = F</text>
  </svg>
</div>

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 5: ENGRENAGEM DA TABELA-VERDADE</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 250" class="w-full h-auto" role="img" aria-label="Resumo visual da tabela-verdade com cálculo 2 elevado a n, ordem de precedência e classificação da última coluna">
    <rect x="0" y="0" width="760" height="250" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Painel do Eixo 3: Linhas, Ordem de Cálculo e Veredicto Final</text>

    <rect x="20" y="38" width="220" height="196" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="2" />
    <text x="130" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">1. Linhas (2ⁿ)</text>
    <rect x="36" y="74" width="188" height="28" rx="6" fill="#ffffff" stroke="#a5b4fc" />
    <text x="130" y="92" text-anchor="middle" font-size="11.5" fill="#1e293b">n = 1 (p) → 2 linhas</text>
    <rect x="36" y="110" width="188" height="28" rx="6" fill="#ffffff" stroke="#a5b4fc" />
    <text x="130" y="128" text-anchor="middle" font-size="11.5" fill="#1e293b">n = 2 (p, q) → 4 linhas</text>
    <rect x="36" y="146" width="188" height="28" rx="6" fill="#ffffff" stroke="#a5b4fc" />
    <text x="130" y="164" text-anchor="middle" font-size="11.5" fill="#1e293b">n = 3 (p, q, r) → 8 linhas</text>
    <text x="130" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Repetir letra ou ~p NÃO</text>
    <text x="130" y="213" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">aumenta o valor de n!</text>

    <rect x="260" y="38" width="236" height="196" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2" />
    <text x="378" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2. Precedência (1º → 5º)</text>
    <rect x="278" y="72" width="200" height="26" rx="5" fill="#fef3c7" stroke="#f59e0b" />
    <text x="378" y="89" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">1º) Parênteses ( ... )</text>
    <rect x="278" y="104" width="200" height="26" rx="5" fill="#ffffff" stroke="#fcd34d" />
    <text x="378" y="121" text-anchor="middle" font-size="11" fill="#1e293b">2º) Negação ( ~ )</text>
    <rect x="278" y="136" width="200" height="26" rx="5" fill="#ffffff" stroke="#fcd34d" />
    <text x="378" y="153" text-anchor="middle" font-size="11" fill="#1e293b">3º) Conjunção (∧) e Disj. (∨)</text>
    <rect x="278" y="168" width="200" height="26" rx="5" fill="#ffffff" stroke="#fcd34d" />
    <text x="378" y="185" text-anchor="middle" font-size="11" fill="#1e293b">4º) Condicional ( → )</text>
    <rect x="278" y="200" width="200" height="26" rx="5" fill="#ffffff" stroke="#fcd34d" />
    <text x="378" y="217" text-anchor="middle" font-size="11" fill="#1e293b">5º) Bicondicional ( ↔ )</text>

    <rect x="516" y="38" width="224" height="196" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2" />
    <text x="628" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">3. Coluna Final</text>
    <rect x="534" y="76" width="188" height="44" rx="7" fill="#d1fae5" stroke="#059669" />
    <text x="628" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">TAUTOLOGIA (Tudo V)</text>
    <text x="628" y="110" text-anchor="middle" font-size="10" fill="#047857">Ex.: p ∨ ~p | (p∧q) → p</text>
    <rect x="534" y="128" width="188" height="44" rx="7" fill="#fef3c7" stroke="#d97706" />
    <text x="628" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">CONTINGÊNCIA (Mista)</text>
    <text x="628" y="162" text-anchor="middle" font-size="10" fill="#b45309">Mistura V e F na coluna</text>
    <rect x="534" y="180" width="188" height="44" rx="7" fill="#ffe4e6" stroke="#e11d48" />
    <text x="628" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">CONTRADIÇÃO (Tudo F)</text>
    <text x="628" y="214" text-anchor="middle" font-size="10" fill="#be123c">Ex.: p ∧ ~p (Impossível)</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 3**
> 1. O total de linhas da Tabela-Verdade é **$2^n$**, contando somente proposições simples **distintas** (letras repetidas ou negadas não somam linhas); preencha com a **Regra da Metade**.
> 2. Resolva na fila **`()` $\to$ `~` $\to$ `∧/∨` $\to$ `→` $\to$ `↔`**. Coluna final toda `V` = **Tautologia**; toda `F` = **Contradição**; mista = **Contingência**.
> 3. Se a questão der o valor final da expressão grande (especialmente `→ = F`, `∧ = V` ou `∨ = F`), abra a **Árvore de Engenharia Reversa** de fora para dentro sem construir tabela gigante.

---

### 🛑 Checkpoints do Eixo 3 (Fixação Imediata)

### Questão 06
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
- **(C) CORRETA:** Há apenas **$n = 3$ proposições simples distintas** ($p$, $q$ e $r$). Logo, $2^3 = \mathbf{8\text{ linhas}}$. Repetir letras ou aplicar negação (`~q`, `~r`) não cria variáveis independentes extras.
- **(A), (B) e (D) ERRADAS:** Correspondem a $2^2 = 4$, erro $2 \times 3 = 6$ ou contagem indevida de letras repetidas ($2^4 = 16$).
</details>

### Questão 07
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
- **(A) CORRETA:** Em I ($p \lor \sim p$), um lado sempre é `V` (**Tautologia**). Em II ($(p \land q) \land \sim p$), exige $p = V$ e $p = F$ simultaneamente (**Contradição**). Em III ($(p \land q) \to p$), se a esquerda der `V`, então $p$ já vale `V`, impedindo `V → F` (**Tautologia**).
- **(B), (C) e (D) ERRADAS:** Classificam incorretamente III ou II.
</details>

### Questão 08
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um sistema automatizado de triagem acusou que a proposição composta abaixo assumiu valor lógico **FALSO**:

> *"Se Ana digitou o ofício e Bruno não revisou a ata, então Carlos arquivou o processo ou Diana enviou o e-mail."*

Utilizando exclusivamente a engenharia reversa sobre a Tabela-Verdade dessa afirmação composta, assinale a alternativa CORRETA:

(A) Ana não digitou o ofício e Carlos arquivou o processo.
(B) Carlos arquivou o processo e Diana enviou o e-mail.
(C) Bruno revisou a ata e Diana não enviou o e-mail.
(D) Ana digitou o ofício e Carlos não arquivou o processo.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Pela árvore $(A \land \sim B) \to (C \lor D) = F$, temos obrigatoriamente `V → F`. Logo: esquerda $(A \land \sim B) = V \implies A = V$ (*Ana digitou*) e $B = F$ (*Bruno não revisou*); direita $(C \lor D) = F \implies C = F$ (*Carlos não arquivou*) e $D = F$ (*Diana não enviou*).
- **(A), (B) e (C) ERRADAS:** Contrariam os valores forçados por `V → F = F`.
</details>

---

## EIXO 4: Padrões de Reescrita — Negações (`De Morgan`, `MANÉ`, Quantificadores) × Equivalências (`Contrapositiva`, `NEYMAR`)

### 1. Divisor de Águas: Inverter a Frase (`~`) × Trocar só a Roupa (`≡`)

Na prova da banca ACCESS, quase toda questão de reescrita pede uma de **duas coisas completamente diferentes**: **negar** uma afirmação ou encontrar outra **equivalente** a ela. Misturar essas duas operações é o erro número 1 de quem estuda na pressa.

- **Quando o enunciado pede NEGAÇÃO** (*"A negação lógica de..."*, *"É falso afirmar que..."*): o seu trabalho é **desmentir** a frase original — ela precisa virar exatamente o **oposto** (`V` vira `F` e `F` vira `V`).
- **Quando o enunciado pede EQUIVALÊNCIA** (*"É logicamente equivalente a..."*, *"Diz a mesma coisa que..."*): o seu trabalho é apenas **trocar a roupa** da frase. Pense na analogia do copo: dizer *"O copo está meio cheio"* e *"O copo está meio vazio"* usa palavras diferentes, mas **descreve exatamente a mesma realidade** (100% mesma Tabela-Verdade)!

Antes de olhar qualquer fórmula, bata o olho no comando da questão para nunca confundir as duas operações:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>NEGAÇÃO × EQUIVALÊNCIA: NÃO CONFUNDA OS COMANDOS</span>
    </div>
    <span class="edu-comp-badge">Oposto vs. Espelho</span>
  </div>
  <div class="edu-cards-grid grid-2">
    <div class="edu-card card-rose">
      <div class="edu-card-top"><span class="card-badge">Inverter (~P)</span></div>
      <h4 class="card-title">NEGAÇÃO</h4>
      <p class="card-text">Cria o <strong>oposto exato</strong>: onde a original era <code>V</code>, vira <code>F</code>; onde era <code>F</code>, vira <code>V</code>. Muda o veredicto!</p>
    </div>
    <div class="edu-card card-emerald">
      <div class="edu-card-top"><span class="card-badge">Reescrever (P ≡ Q)</span></div>
      <h4 class="card-title">EQUIVALÊNCIA</h4>
      <p class="card-text">Apenas <strong>troca a roupa</strong> da frase: a coluna final da Tabela-Verdade continua <strong>100% idêntica</strong>!</p>
    </div>
  </div>
</div>

---

### 2. Padrões de Negação — Um por Vez (O Porquê de Cada Regra)

Muita gente acha que para negar *"Estudo **e** trabalho"* basta colocar um `"não"` na frente dos dois verbos (*"Não estudo **e** não trabalho"*). Isso **dá errado** — e entender o **porquê** de cada regra impede você de decorar no escuro:

#### Padrão 1 — Negar o `E` (1ª Lei de De Morgan): `~(p ∧ q) ≡ ~p ∨ ~q`
**Por que troca `E` por `OU`?** Imagine que um edital municipal exige do candidato: *"Ter Ensino Médio **e** CNH"*. Em que situação alguém é desclassificado dessa regra? Não precisa faltar os dois documentos ao mesmo tempo — basta faltar **pelo menos um** (*"Não tem Ensino Médio **ou** não tem CNH"*). Por isso, para derrubar uma exigência com **`E`**, a regra é: **nega a 1ª, troca `E` por `OU`, e nega a 2ª**.

<div class="edu-component my-6">
  <div class="edu-comp-header"><div class="edu-comp-title"><span>1ª LEI DE DE MORGAN: NEGAR O "E"</span></div><span class="edu-comp-badge">Troca E → OU</span></div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Original:</strong> <mark class="hl-indigo">Bruno é alto</mark> <mark class="hl-purple">e</mark> <mark class="hl-sky">Carlos não é careca</mark>.</div>
      <div class="edu-ex-note"><mark class="hl-emerald"><strong>CERTO:</strong></mark> Bruno <strong>não</strong> é alto <strong>ou</strong> Carlos <strong>é</strong> careca. (Negou ambas e trocou <code>E</code> por <code>OU</code>!).</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose"><strong>ERRADO:</strong></mark> Bruno não é alto <strong>e</strong> Carlos é careca. (Esqueceu de trocar <code>E</code> por <code>OU</code>!).</div>
      <div class="edu-ex-note">Sem trocar o conectivo, se só Bruno falhar você não nega corretamente a exigência conjunta.</div>
    </div>
  </div>
</div>

#### Padrão 2 — Negar o `OU` (2ª Lei de De Morgan): `~(p ∨ q) ≡ ~p ∧ ~q`
**Por que troca `OU` por `E`?** Agora imagine uma vaga que aceita *"Inglês **ou** Espanhol"*. Para provar que o candidato **não** atende à vaga, dizer que ele não sabe inglês não basta (ele ainda pode saber espanhol!). Você precisa derrubar as **duas possibilidades juntas**: **nega a 1ª, troca `OU` por `E`, e nega a 2ª**.

<div class="edu-component my-6">
  <div class="edu-comp-header"><div class="edu-comp-title"><span>2ª LEI DE DE MORGAN: NEGAR O "OU"</span></div><span class="edu-comp-badge">Troca OU → E</span></div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Original:</strong> <mark class="hl-indigo">A portaria vigora hoje</mark> <mark class="hl-purple">ou</mark> <mark class="hl-sky">o edital será adiado</mark>.</div>
      <div class="edu-ex-note"><mark class="hl-emerald"><strong>CERTO:</strong></mark> A portaria <strong>não</strong> vigora hoje <strong>e</strong> o edital <strong>não</strong> será adiado.</div>
    </div>
  </div>
</div>

#### Padrão 3 — Negar o `Se..., então...` (Regra do `MANÉ`): `~(p → q) ≡ p ∧ ~q`
**Por que vira `E` e perde o `"Se..."`?** Lembra da promessa do chefe no Eixo 2 (*"Se entregar o relatório (`p`), então sai mais cedo (`q`)"*)? Qual é o **único** cenário em que você vai ao RH provar que o chefe **mentiu**? É mostrar o caso `V → F`: você **entregou o relatório (`p`) E ele não te liberou (`~q`)**! Por isso, negar o condicional é aplicar o **`MANÉ`**: **MA**ntém a 1ª + coloca **`E`** + **NE**ga a 2ª!

> [!CAUTION]
> **Regra de corte instantâneo:** **NEGAR** um *"Se..., então..."* **JAMAIS** mantém *"Se..."*! Sempre vira **`E`** (`MANÉ`). Riscou toda opção com *"Se..."*, você já elimina metade dos distratores em 2 segundos!

<div class="edu-component my-6">
  <div class="edu-comp-header"><div class="edu-comp-title"><span>REGRA DO MANÉ: NEGAR O CONDICIONAL</span></div><span class="edu-comp-badge">Mantém 1ª + E + Nega 2ª</span></div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Original:</strong> Se <mark class="hl-indigo">o protocolo abrir</mark>, então <mark class="hl-sky">o documento não atrasa</mark>.</div>
      <div class="edu-ex-note"><mark class="hl-emerald"><strong>CERTO (<code>p ∧ ~q</code>):</strong></mark> O protocolo abriu <strong>e</strong> o documento atrasou. &nbsp;|&nbsp; <mark class="hl-rose"><strong>ERRADO:</strong></mark> <i>"Se não abrir, então atrasa."</i></div>
    </div>
  </div>
</div>

#### Padrão 4 — Negar `↔` e `⊻` (Espelhos Opostos)
Por que esses dois conectivos se negam um ao outro? Lembra do Eixo 2: o bicondicional (`↔`, *"se e somente se"*) só é verdadeiro quando os dois lados são **IGUAIS** (`V/V` ou `F/F`), enquanto a disjunção exclusiva (`⊻`, *"ou... ou..."*) só é verdadeira quando os dois lados são **DIFERENTES** (`V/F` ou `F/V`). Ou seja, exatamente onde um dá `V`, o outro dá `F`!
- **`~(p ↔ q) ≡ p ⊻ q`** (ou `(p ∧ ~q) ∨ (~p ∧ q)`): nega *"Vou se e somente se chover"* virando *"**Ou** vou **ou** chove"*.
- **`~(p ⊻ q) ≡ p ↔ q`**: nega *"Ou estudo ou trabalho"* virando *"Estudo **se e somente se** trabalho"*.

#### Padrão 5 — Negação dos Quantificadores (`TODO`, `ALGUM`, `NENHUM`)

Chamamos de **quantificadores** as palavras que dizem **quantos** elementos de um grupo cumprem uma regra:
- **Universais (100% ou 0%):** `todo / qualquer / cada` e `nenhum / ninguém`.
- **Existenciais (pelo menos 1):** `algum / existe / pelo menos um / há quem`.

**Por que `TODO` e `NENHUM` NUNCA negam um ao outro?** Imagine uma sala com 10 candidatos onde **5 passaram e 5 reprovaram**:
- A frase *"Todos os candidatos passaram"* é **FALSA (`F`)**.
- A frase *"Nenhum candidato passou"* também é **FALSA (`F`)**!

Como uma negação real precisa virar **VERDADEIRA (`V`)** quando a original falha, desmentir *"Todos passaram"* não exige provar que *"Nenhum passou"* — basta apontar **um único candidato reprovado** (um contraexemplo)! E para desmentir *"Nenhum atrasou"*, basta apontar **um único atraso**:
- *"Todo servidor foi vacinado"* $\implies$ negação: **"Pelo menos um servidor não foi vacinado"** (ou *"Algum servidor não foi vacinado"*).
- *"Nenhum protocolo atrasou"* $\implies$ negação: **"Algum protocolo atrasou"** (ou *"Existe pelo menos um protocolo que atrasou"*).

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 6: O QUADRADO DE NEGAÇÃO DOS QUANTIFICADORES</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 220" class="w-full h-auto" role="img" aria-label="Pares exatos de negação entre quantificadores: Todo nega com Algum não e Nenhum nega com Algum é, proibindo trocar Todo por Nenhum">
    <rect x="0" y="0" width="760" height="220" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Como Negar Quantificadores sem Cair na Troca "Todo ↔ Nenhum"</text>

    <!-- Diagonal 1 -->
    <rect x="24" y="46" width="210" height="58" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2" />
    <text x="129" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#312e81">TODO A é B</text>
    <text x="129" y="90" text-anchor="middle" font-size="10.5" fill="#4338ca">(Ex.: Todos passaram)</text>

    <path d="M 238 75 L 496 75" stroke="#059669" stroke-width="2.5" stroke-dasharray="5 4" />
    <polygon points="502,75 492,69 492,81" fill="#059669" />
    <polygon points="234,75 244,69 244,81" fill="#059669" />
    <text x="368" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">NEGAÇÃO EXATA (Mútua)</text>

    <rect x="506" y="46" width="230" height="58" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2" />
    <text x="621" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">ALGUM / PELO MENOS UM A NÃO é B</text>
    <text x="621" y="90" text-anchor="middle" font-size="10.5" fill="#047857">(Ex.: Pelo menos um não passou)</text>

    <!-- Diagonal 2 -->
    <rect x="24" y="120" width="210" height="58" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2" />
    <text x="129" y="144" text-anchor="middle" font-size="13" font-weight="700" fill="#9f1239">NENHUM A é B</text>
    <text x="129" y="164" text-anchor="middle" font-size="10.5" fill="#be123c">(Ex.: Ninguém faltou)</text>

    <path d="M 238 149 L 496 149" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="5 4" />
    <polygon points="502,149 492,143 492,155" fill="#0284c7" />
    <polygon points="234,149 244,143 244,155" fill="#0284c7" />
    <text x="368" y="139" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">NEGAÇÃO EXATA (Mútua)</text>

    <rect x="506" y="120" width="230" height="58" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2" />
    <text x="621" y="144" text-anchor="middle" font-size="12.5" font-weight="700" fill="#075985">ALGUM / EXISTE A que É B</text>
    <text x="621" y="164" text-anchor="middle" font-size="10.5" fill="#0369a1">(Ex.: Pelo menos um faltou)</text>

    <!-- Proibição na base -->
    <rect x="24" y="188" width="712" height="24" rx="6" fill="#ffe4e6" stroke="#e11d48" />
    <text x="380" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">PROIBIDO: TODO ✕ NENHUM nunca negam um ao outro! (Se metade passar, ambos ficam F ao mesmo tempo!)</text>
  </svg>
</div>

---

### 3. As 2 Equivalências Campeãs de `p → q` (Contrapositiva e `NEYMAR`)

Agora mudamos de comando: não queremos mais desmentir a frase, queremos **dizer exatamente a mesma coisa com outras palavras**. Quando a questão pedir uma frase **EQUIVALENTE** a `Se p, então q`, só existem **duas reescritas campeãs** que preservam 100% da Tabela-Verdade:

1. **Equivalência 1 — Contrapositiva (`p → q ≡ ~q → ~p`) — "Volta Negando":**  
   - **Por que funciona?** Pense na frase: *"Se nasci em Birigui (`p`), então sou paulista (`q`)."* Quem nasce em Birigui é obrigado a ser paulista. Então, se alguém **NÃO** é paulista (`~q`), temos certeza absoluta de que **NÃO** nasceu em Birigui (`~p`)!
   - **A regra:** mantém o `Se... então`, **INVERTE** as posições e **NEGA as duas**.
   - **Por que as 2 armadilhas falham?** Apenas inverter sem negar (*"Se sou paulista, nasci em Birigui"* = `q → p`, chamada de *recíproca*) ou apenas negar sem inverter (*"Se não nasci em Birigui, não sou paulista"* = `~p → ~q`, chamada de *inversa*) **ESTÃO ERRADAS**, pois quem nasce em Campinas é paulista e não nasceu em Birigui!
2. **Equivalência 2 — Disjunção Equivalente (`p → q ≡ ~p ∨ q`) — Regra do `NEYMAR`:**  
   - **Por que funciona?** Dizer *"Se o sistema cair (`p`), então o balcão usa papel (`q`)"* significa que só há dois cenários aceitáveis no atendimento: **ou** o sistema **não** cai (`~p`), **ou** o balcão usa papel (`q`). O único caso proibido era o sistema cair sem usar papel!
   - **A regra:** **NE**ga a 1ª parte, troca o `Se... então` por **`OU`**, e **MA**ntém a 2ª parte!
   - **Caminho de volta (`OU` $\to$ `Se... então`):** se a questão der `p ∨ q` e pedir um equivalente com `Se... então`, aplique o raciocínio inverso: **nega a 1ª**, troca `OU` por `Se... então`, e **mantém a 2ª** $\implies$ `~p → q`!

<div class="edu-component my-6">
  <div class="edu-comp-header"><div class="edu-comp-title"><span>EQUIVALÊNCIAS DE "Se o sistema cair, então o balcão usa papel"</span></div><span class="edu-comp-badge">Contrapositiva &amp; NEYMAR</span></div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-emerald"><strong>CONTRAPOSITIVA (<code>~q → ~p</code>):</strong></mark> Se o balcão <strong>não</strong> usar papel, então o sistema <strong>não</strong> caiu.</div>
      <div class="edu-ex-note">Inverteu a ordem e negou as duas! Mantém a Tabela-Verdade 100% idêntica.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-emerald"><strong>NEYMAR (<code>~p ∨ q</code>):</strong></mark> O sistema <strong>não</strong> cai <mark class="hl-purple"><strong>ou</strong></mark> o balcão usa papel.</div>
      <div class="edu-ex-note">Negou a 1ª, trocou para <code>OU</code> e manteve a 2ª!</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose"><strong>ARMADILHAS FALSAS:</strong></mark> <i>"Se usar papel, então caiu"</i> (só inverteu) &nbsp;|&nbsp; <i>"Se não cair, então não usa papel"</i> (só negou).</div>
      <div class="edu-ex-note">Ambas alteram o valor lógico da linha <code>F → V</code>!</div>
    </div>
  </div>
</div>

**Outras equivalências rápidas que ajudam a limpar frases na prova:**
- **Ordem livre no `E`, `OU`, `⊻` e `↔` (Propriedade Comutativa):** dizer *"Café **e** açúcar"* vale o mesmo que *"Açúcar **e** café"* (`p ∧ q ≡ q ∧ p`). **Atenção:** o único conectivo onde você **NÃO** pode trocar a ordem livremente é a seta simples (`→`)!
- **Repetir a mesma frase não muda nada (Propriedade da Idempotência):** dizer *"Chove **e** chove"* (ou *"Chove **ou** chove"*) equivale simplesmente a dizer *"Chove"* (`p ∧ p ≡ p` e `p ∨ p ≡ p`).
- **Seta dupla = duas setas simples juntas:** dizer *"Passo se e somente se estudar"* (`p ↔ q`) equivale a dizer que vale a ida **e** vale a volta ao mesmo tempo: `(p → q) ∧ (q → p)`.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 7: PAINEL MESTRE NEGAÇÃO (OPOSTO) × EQUIVALÊNCIA (ESPELHO)</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 285" class="w-full h-auto" role="img" aria-label="Comparação lado a lado entre todas as regras de Negação e todas as regras de Equivalência Lógica">
    <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Divisor de Águas: Inverter (Negação) × Trocar a Roupa (Equivalência)</text>

    <rect x="20" y="40" width="350" height="230" rx="10" fill="#fff1f2" stroke="#f43f5e" stroke-width="2" />
    <text x="195" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#9f1239">NEGAÇÃO (~): Inverte V ↔ F</text>
    <rect x="34" y="74" width="322" height="40" rx="7" fill="#ffffff" stroke="#fecdd3" />
    <text x="195" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">1ª De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q</text>
    <text x="195" y="107" text-anchor="middle" font-size="10" fill="#475569">Nega as duas e troca E → OU</text>
    <rect x="34" y="122" width="322" height="40" rx="7" fill="#ffffff" stroke="#fecdd3" />
    <text x="195" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">2ª De Morgan: ~(p ∨ q) ≡ ~p ∧ ~q</text>
    <text x="195" y="155" text-anchor="middle" font-size="10" fill="#475569">Nega as duas e troca OU → E</text>
    <rect x="34" y="170" width="322" height="44" rx="7" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5" />
    <text x="195" y="189" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">MANÉ (Condicional): ~(p → q) ≡ p ∧ ~q</text>
    <text x="195" y="205" text-anchor="middle" font-size="10" fill="#881337">MAntém 1ª + E + NEga 2ª (sem "Se")</text>
    <rect x="34" y="222" width="322" height="36" rx="7" fill="#ffffff" stroke="#fecdd3" />
    <text x="195" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9f1239">Quantif.: TODO ↔ ALGUM NÃO | NENHUM ↔ ALGUM É</text>

    <rect x="390" y="40" width="350" height="230" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2" />
    <text x="565" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">EQUIVALÊNCIA (≡): Tabela Idêntica</text>
    <rect x="404" y="74" width="322" height="58" rx="7" fill="#d1fae5" stroke="#059669" stroke-width="1.5" />
    <text x="565" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">1. Contrapositiva: (p → q) ≡ (~q → ~p)</text>
    <text x="565" y="111" text-anchor="middle" font-size="10.5" fill="#047857">INVERTE posições e NEGA ambas</text>
    <text x="565" y="125" text-anchor="middle" font-size="9.5" fill="#9f1239">(Falsas: q → p ou ~p → ~q)</text>
    <rect x="404" y="142" width="322" height="58" rx="7" fill="#d1fae5" stroke="#059669" stroke-width="1.5" />
    <text x="565" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">2. Disjuntiva (NEYMAR): (p → q) ≡ (~p ∨ q)</text>
    <text x="565" y="179" text-anchor="middle" font-size="10.5" fill="#047857">NEga 1ª + OU + MAntém 2ª</text>
    <text x="565" y="193" text-anchor="middle" font-size="10" fill="#047857">Volta: (p ∨ q) ≡ (~p → q) ≡ (~q → p)</text>
    <rect x="404" y="210" width="322" height="48" rx="7" fill="#ffffff" stroke="#a7f3d0" />
    <text x="565" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Opostos: ~(p ↔ q) ≡ p ⊻ q   |   ~(p ⊻ q) ≡ p ↔ q</text>
    <text x="565" y="246" text-anchor="middle" font-size="10" fill="#475569">p ↔ q ≡ (p → q) ∧ (q → p)</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 4**
> 1. **Negação** inverte `V/F`: em **De Morgan**, negue os dois lados e troque **`E` ↔ `OU`**; no **`Se... então`**, aplique **`MANÉ`** (`p ∧ ~q`: mantém 1ª, põe `E`, nega 2ª).
> 2. **Quantificadores:** `TODO` nega com `ALGUM/PELO MENOS UM NÃO`, e `NENHUM` nega com `ALGUM/EXISTE É` — nunca troque `TODO` por `NENHUM`.
> 3. **Equivalência** de `p → q` mantém a verdade: **Contrapositiva** (`~q → ~p`, volta negando) ou **NEYMAR** (`~p ∨ q`, nega 1ª + `OU` + mantém 2ª).

---

### 🛑 Checkpoints do Eixo 4 (Fixação Imediata)

### Questão 09
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um edital municipal publicou a regra: *"O cadastro será cancelado **ou** a inscrição não terá validade técnica"*. Assinale a alternativa que apresenta corretamente a **NEGAÇÃO lógica** dessa afirmação:

(A) O cadastro será cancelado e a inscrição não terá validade técnica.
(B) O cadastro não será cancelado e a inscrição terá validade técnica.
(C) O cadastro não será cancelado ou a inscrição terá validade técnica.
(D) Se o cadastro não for cancelado, então a inscrição terá validade técnica.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Pela **2ª Lei de De Morgan**, para negar `p ∨ ~q`, negamos ambas as partes e trocamos `OU` por `E`: `~p ∧ q` (*"não será cancelado e terá validade técnica"*).
- **(A), (C) e (D) ERRADAS:** Esquecem de negar as proposições, mantêm `OU` ou usam condicional de equivalência.
</details>

### Questão 10
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
O diretor afirmou ao estagiário Tiago: *"Se o fornecedor entregar as notas fiscais no prazo, então o pagamento será liberado na sexta-feira"*. Para demonstrar que a promessa do diretor é **FALSA** (apresentar sua **NEGAÇÃO lógica**), assinale a alternativa CORRETA:

(A) Se o fornecedor não entregar as notas fiscais no prazo, então o pagamento não será liberado na sexta-feira.
(B) O fornecedor não entregou as notas fiscais no prazo e o pagamento foi liberado na sexta-feira.
(C) O fornecedor entregou as notas fiscais no prazo e o pagamento não foi liberado na sexta-feira.
(D) O fornecedor não entregou as notas fiscais no prazo ou o pagamento foi liberado na sexta-feira.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Aplica a **Regra do MANÉ** ($\sim(p \to q) \equiv p \land \sim q$): mantém a 1ª (*entregou no prazo*), coloca **`e`**, e nega a 2ª (*não foi liberado*).
- **(A) ERRADA:** Manteve `Se... então...` (erro ao tentar negar condicional).
- **(B) ERRADA:** Negou a 1ª parte em vez da 2ª.
- **(D) ERRADA:** Apresentou a equivalência `NEYMAR` ($\sim p \lor q$), e não a negação.
</details>

### Questão 11
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Leia a norma: *"Se o usuário apresentar a guia autenticada, então o atendimento será concluído no mesmo dia"*. Assinale a alternativa **logicamente EQUIVALENTE** a essa norma:

(A) O usuário não apresenta a guia autenticada ou o atendimento é concluído no mesmo dia.
(B) O usuário apresenta a guia autenticada e o atendimento não é concluído no mesmo dia.
(C) Se o atendimento for concluído no mesmo dia, então o usuário apresentou a guia autenticada.
(D) Se o usuário não apresentar a guia autenticada, então o atendimento não será concluído no mesmo dia.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Aplica a equivalência **NEYMAR** ($p \to q \equiv \sim p \lor q$): nega a 1ª (*não apresenta a guia*), troca para **`ou`**, e mantém a 2ª (*atendimento concluído no mesmo dia*).
- **(B) ERRADA:** É a negação (`MANÉ`), não equivalência.
- **(C) e (D) ERRADAS:** São as duas falsas equivalências (*recíproca* e *inversa*).
</details>

---

## EIXO 5: Argumentação Dedutiva — Regras Válidas, Falácias Clássicas e Efeito Dominó

### 1. O que é um Argumento? Dedução × Indução e Verdade × Validade

Na prática, um **argumento** nada mais é do que juntar algumas <mark class="hl-sky">Premissas</mark> (regras ou pistas que o enunciado manda você aceitar como verdadeiras) para ver se elas obrigam uma <mark class="hl-emerald">Conclusão</mark>. Veja um exemplo simples da Prefeitura:
- **Premissa 1 (pista aceita):** *"Todo servidor efetivo de Birigui cumpre estágio probatório."*
- **Premissa 2 (pista aceita):** *"Ana é servidora efetiva de Birigui."*
- **Conclusão:** *"Logo, Ana cumpre estágio probatório."*

Na prova, a banca gosta de testar **dois contrastes essenciais** antes mesmo de qualquer fórmula:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DOIS CONTRASTES ESSENCIAIS DA ARGUMENTAÇÃO</span>
    </div>
    <span class="edu-comp-badge">Dedução &amp; Validade</span>
  </div>
  <div class="edu-cards-grid grid-2">
    <div class="edu-card card-indigo">
      <div class="edu-card-top"><span class="card-badge">Tipo de Raciocínio</span></div>
      <h4 class="card-title">Dedução × Indução</h4>
      <p class="card-text"><strong>Dedução:</strong> parte de uma regra geral e garante uma conclusão 100% obrigatória. <strong>Indução:</strong> observa casos particulares repetidos (<i>"Choveu nos últimos 5 sábados → vai chover no próximo"</i>) e gera conclusão apenas provável.</p>
    </div>
    <div class="edu-card card-emerald">
      <div class="edu-card-top"><span class="card-badge">Pegadinha da Banca</span></div>
      <h4 class="card-title">Verdade Real × Validade</h4>
      <p class="card-text">A Lógica Formal confere apenas o <strong>encaixe da estrutura</strong>, sem discutir biologia ou geografia! Se as premissas forem aceitas — mesmo absurdas (<i>"Todo peixe voa; baleia é peixe → baleia voa"</i>) —, o argumento é <strong>100% VÁLIDO</strong>!</p>
    </div>
  </div>
</div>

---

### 2. Os 4 Moldes Válidos × As 2 Falácias Clássicas da ACCESS

Antes de decorar os nomes em latim abaixo, traduza dois detalhes em português claro:
- **Lembrete da seta (`p → q`):** o lado esquerdo (`p`) é o **Antecedente** (o gatilho / causa) e o lado direito (`q`) é o **Consequente** (o resultado).
- **Tradução do símbolo `⊢` ("catraca"):** lê-se **"logo, conclui-se obrigatoriamente que"** (à esquerda ficam as pistas aceitas; à direita vem a conclusão garantida).
- **Sem susto com os nomes em latim:** *Modus Ponens* só quer dizer **"ir para frente confirmando"**; *Modus Tollens* só quer dizer **"voltar negando"** (igual à Contrapositiva do Eixo 4!); *Silogismo Hipotético* é **"emendar duas setas em fila"**; e *Silogismo Disjuntivo* é **"no `OU` verdadeiro, se eliminou uma opção, sobra a outra"**.

Bata o olho nos **4 moldes válidos** de prova:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>AS 4 REGRAS VÁLIDAS DE INFERÊNCIA</span>
    </div>
    <span class="edu-comp-badge">Conclusão Obrigatória</span>
  </div>
  <div class="edu-cards-grid grid-4">
    <div class="edu-card card-emerald">
      <div class="edu-card-top"><span class="card-badge">1. Modus Ponens</span></div>
      <h4 class="card-title">Afirma Antecedente</h4>
      <p class="card-text"><code>p → q</code> e <code>p</code> ⊢ <strong><code>q</code></strong>. Se choveu, garante o chão molhado.</p>
    </div>
    <div class="edu-card card-indigo">
      <div class="edu-card-top"><span class="card-badge">2. Modus Tollens</span></div>
      <h4 class="card-title">Nega Consequente</h4>
      <p class="card-text"><code>p → q</code> e <code>~q</code> ⊢ <strong><code>~p</code></strong>. Volta negando: chão seco garante que não choveu.</p>
    </div>
    <div class="edu-card card-sky">
      <div class="edu-card-top"><span class="card-badge">3. Sil. Hipotético</span></div>
      <h4 class="card-title">Efeito Dominó</h4>
      <p class="card-text"><code>p → q</code> e <code>q → r</code> ⊢ <strong><code>p → r</code></strong>. Liga a 1ª ponta direto na última.</p>
    </div>
    <div class="edu-card card-amber">
      <div class="edu-card-top"><span class="card-badge">4. Sil. Disjuntivo</span></div>
      <h4 class="card-title">Eliminação do OU</h4>
      <p class="card-text"><code>p ∨ q</code> e <code>~p</code> ⊢ <strong><code>q</code></strong>. No <code>OU</code> verdadeiro, derrubou um lado, sobra o outro.</p>
    </div>
  </div>
</div>

Agora compare lado a lado com as **2 FALÁCIAS FORMAIS** (argumentos inválidos que derrubam muita gente) usando a regra *"Se choveu (`p`), então o pátio está molhado (`q`)"*:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>AS 2 FALÁCIAS CLÁSSICAS NA CONDICIONAL ("SE CHOVEU, PÁTIO MOLHADO")</span>
    </div>
    <span class="edu-comp-badge">Sempre Inválidas</span>
  </div>
  <div class="edu-cards-grid grid-2">
    <div class="edu-card card-rose">
      <div class="edu-card-top"><span class="card-badge">Falácia 1 — INVÁLIDA</span></div>
      <h4 class="card-title">Afirmação do Consequente (p → q, q ⊢ p)</h4>
      <p class="card-text"><i>"O pátio está molhado → Logo, choveu."</i> <strong>Por que falha?</strong> Alguém pode ter lavado o pátio com uma mangueira! (<code>F → V = V</code>).</p>
    </div>
    <div class="edu-card card-rose">
      <div class="edu-card-top"><span class="card-badge">Falácia 2 — INVÁLIDA</span></div>
      <h4 class="card-title">Negação do Antecedente (p → q, ~p ⊢ ~q)</h4>
      <p class="card-text"><i>"NÃO choveu → Logo, o pátio NÃO está molhado."</i> <strong>Por que falha?</strong> Mesmo sem chuva, o pátio pode estar molhado pela mangueira!</p>
    </div>
  </div>
</div>

---

### 3. O Método do Efeito Dominó em Cascata

Quando a prova entregar **3 ou 4 premissas verdadeiras**, nunca comece de cima para baixo (`P1`) tentando adivinhar — uma seta solta (`L → C`) tem **3 jeitos** de ser verdadeira, então você trava! Em vez disso:
1. Assuma **TODAS as premissas como `V`**.
2. Procure a **Âncora** — uma **proposição simples solta** (como `~H`) ou uma **conjunção `E`** (como `~M ∧ F`), porque no `E = V` os dois lados são obrigados a ser `V`!
3. Propague os valores como **pedras de dominó** derrubando uma premissa após a outra!

Veja na prática para estas 4 premissas sobre servidores da Prefeitura (`L` = Lucas promovido, `C` = Carla ganhou aumento, `O` = Orçamento subiu, `M` = Marcos assumiu, `F` = Paulo tirou férias):
- **P1:** *"Se Lucas for promovido, então Carla ganha aumento."* ($L \to C$)
- **P2:** *"Se Carla ganhar aumento, então o orçamento sobe."* ($C \to O$)
- **P3:** *"O orçamento não sobe **ou** Marcos assume o setor."* ($\sim O \lor M$)
- **P4 (ÂNCORA):** *"Marcos **não** assumiu **e** Paulo tirou férias."* ($\sim M \land F$)

**Passo a passo em cascata (de baixo para cima):**
- **Passo 1 (P4 — Âncora `E`):** Para `~M ∧ F` ser `V`, os dois lados valem `V` $\implies$ **`M = F`** (*Marcos não assumiu*) e **`F = V`** (*Paulo tirou férias*).
- **Passo 2 (P3 — Eliminação do `OU`):** Em `~O ∨ M = V`, já sabemos que `M = F`. Para o `OU` continuar `V`, o outro lado (`~O`) tem que ser `V` $\implies$ **`O = F`** (*o orçamento não subiu*).
- **Passo 3 (P2 — Volta negando):** Em `C → O = V`, já sabemos que `O = F`. Para evitar `V → F = F`, **`C = F`** (*Carla não ganhou aumento*).
- **Passo 4 (P1 — Volta negando):** Em `L → C = V`, como `C = F`, fechamos **`L = F`** (*Lucas não foi promovido*).

Veja exatamente essa cascata no diagrama abaixo:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 8: VALIDAÇÃO EM CASCATA (EFEITO DOMINÓ)</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 215" class="w-full h-auto" role="img" aria-label="Sequência em cascata de quatro passos partindo da âncora E verdadeira (~M e F) até travar L=F por Modus Tollens">
    <rect x="0" y="0" width="760" height="215" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Propagação dos Valores: Comece Sempre pela Âncora (Simples ou E)</text>

    <rect x="18" y="44" width="168" height="122" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2" />
    <text x="102" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">1. ÂNCORA (P4: ∧ = V)</text>
    <text x="102" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">~M ∧ F = V</text>
    <text x="102" y="112" text-anchor="middle" font-size="10.5" fill="#475569">No "E" = V, ambos são V:</text>
    <rect x="34" y="124" width="136" height="28" rx="6" fill="#4f46e5" />
    <text x="102" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">M = F  e  F = V</text>

    <path d="M 188 105 L 204 105" stroke="#475569" stroke-width="2.2" /><polygon points="208,105 200,100 200,110" fill="#475569" />

    <rect x="210" y="44" width="168" height="122" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2" />
    <text x="294" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">2. SIL. DISJUNTIVO (P3)</text>
    <text x="294" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">~O ∨ M = V</text>
    <text x="294" y="112" text-anchor="middle" font-size="10.5" fill="#475569">Como M = F, exige ~O = V:</text>
    <rect x="226" y="124" width="136" height="28" rx="6" fill="#d97706" />
    <text x="294" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">O = F (não subiu)</text>

    <path d="M 380 105 L 396 105" stroke="#475569" stroke-width="2.2" /><polygon points="400,105 392,100 392,110" fill="#475569" />

    <rect x="402" y="44" width="168" height="122" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2" />
    <text x="486" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">3. MODUS TOLLENS (P2)</text>
    <text x="486" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">C → O = V</text>
    <text x="486" y="112" text-anchor="middle" font-size="10.5" fill="#475569">Se O = F, evita V → F:</text>
    <rect x="418" y="124" width="136" height="28" rx="6" fill="#059669" />
    <text x="486" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">C = F (sem aumento)</text>

    <path d="M 572 105 L 588 105" stroke="#475569" stroke-width="2.2" /><polygon points="592,105 584,100 584,110" fill="#475569" />

    <rect x="594" y="44" width="148" height="122" rx="10" fill="#fff1f2" stroke="#e11d48" stroke-width="2" />
    <text x="668" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">4. TOLLENS (P1)</text>
    <text x="668" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">L → C = V</text>
    <text x="668" y="112" text-anchor="middle" font-size="10.5" fill="#475569">Se C = F, fecha L:</text>
    <rect x="608" y="124" width="120" height="28" rx="6" fill="#e11d48" />
    <text x="668" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">L = F (não prom.)</text>

    <rect x="18" y="176" width="724" height="26" rx="6" fill="#e0f2fe" stroke="#38bdf8" />
    <text x="380" y="193" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Dica de ouro: se alguma letra ficar livre entre V e F no final, nunca afirme certeza sobre ela!</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 5**
> 1. **Validade lógica** depende apenas da estrutura (mesmo com premissas irreais): confie no *Modus Ponens* (`p→q, p ⊢ q`), *Modus Tollens* (`p→q, ~q ⊢ ~p`), *Silogismo Hipotético* e *Silogismo Disjuntivo*.
> 2. Nunca caia nas **2 falácias formais**: confirmar o consequente (`p→q, q`) ou negar o antecedente (`p→q, ~p`) **não** garante conclusão nenhuma!
> 3. Em cadeias de várias premissas, assuma todas como `V`, ache a **âncora** (proposição simples ou `E`) e derrube os valores em dominó.

---

### 🛑 Checkpoints do Eixo 5 (Fixação Imediata)

### Questão 12
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
No setor de licitações da Prefeitura, considere verdadeiras as quatro afirmações a seguir:

- Se o edital for republicado, então o pregão atrasará.
- Se o pregão atrasar, então o contrato atual será prorrogado.
- O contrato atual **não** foi prorrogado ou a equipe de compras fará hora extra.
- A equipe de compras **não** fez hora extra.

Assinale a conclusão logicamente NECESSÁRIA:

(A) O edital foi republicado, mas o pregão não sofreu atraso.
(B) O pregão atrasou e o contrato atual foi devidamente prorrogado.
(C) O contrato atual foi prorrogado e o edital não foi republicado.
(D) O contrato atual não foi prorrogado e o edital não foi republicado.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Pela âncora *"equipe não fez hora extra"* (`H = F`): no `OU` verdadeiro (`~P ∨ H`), exige `P = F` (*contrato não prorrogado*); por *Modus Tollens* em `A → P`, `A = F` (*não atrasou*); por *Modus Tollens* em `E → A`, `E = F` (*edital não republicado*).
- **(A), (B) e (C) ERRADAS:** Contradizem a cadeia de *Modus Tollens* disparada por `H = F`.
</details>

### Questão 13
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Durante uma auditoria interna de processos administrativos, um servidor defendeu a seguinte argumentação:

*"Se o processo contiver erro formal no protocolo de entrada, então o sistema emitirá alerta vermelho. O sistema emitiu alerta vermelho agora mesmo nesta tela. Logo, conclui-se obrigatoriamente que o processo contém erro formal no protocolo de entrada."*

Avaliando rigorosamente a estrutura lógica desse raciocínio, assinale a alternativa CORRETA:

(A) O argumento é válido por Modus Ponens, pois confirmou a condição suficiente.
(B) O argumento é inválido, pois comete a falácia da afirmação do consequente.
(C) O argumento é válido por Modus Tollens, pois aplicou a equivalência contrapositiva.
(D) O argumento é inválido, pois comete a falácia da negação do antecedente.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Diante de $E \to A$, o argumento confirmou o **consequente** $A$ (*emitiu alerta*) tentando concluir o antecedente $E$ — é a clássica **falácia da afirmação do consequente** (o alerta pode ter outra causa!).
- **(A), (C) e (D) ERRADAS:** *Modus Ponens* afirma o antecedente; *Modus Tollens* nega o consequente; e a negação do antecedente parte de $\sim E$.
</details>

---

## EIXO 6: Quebra-Cabeças Visuais da ACCESS — Diagramas de Venn, Ordem, Grade `[V]/[X]` e Verdades & Mentiras

### 1. Diagramas Lógicos (`TODO`, `NENHUM`, `ALGUM`) — Conectando com a Semana 02

Quando as premissas usarem **quantificadores**, não tente resolver de cabeça pelo "som" da frase — **desenhe os círculos** *(lembrando os 3 símbolos de conjuntos da Semana 02: **`⊂`** = "está inteiro dentro de", **`∩`** = "parte em comum / interseção", e **`∅`** = "conjunto vazio / nada em comum")*:
- **`Todo A é B`:** círculo $A$ inteiro **dentro** de $B$ ($A \subset B$). *Ex.: "Todo morador de Birigui (`A`) é paulista (`B`)."* **Por que não pode inverter?** Porque o círculo maior (`B`) tem espaço sobrando fora de `A` (quem mora em Campinas é paulista e não é de Birigui!).
- **`Nenhum A é B`:** círculos **100% separados** ($A \cap B = \emptyset$). *Ex.: "Nenhuma tarefa confidencial vai para estagiários."* Aqui inverter funciona (*"Nenhum estagiário recebe tarefa confidencial"*), pois os dois círculos não se tocam.
- **`Algum A é B`:** círculos cruzando com um ponto sólido **`•`** bem na interseção. **Atenção à maior pegadinha da língua portuguesa:** na Lógica, `"algum"` significa apenas **"pelo menos um"** — ele **NÃO** proíbe que todos sejam, e **NÃO** garante que "algum não é"!

Veja na prática o **Exemplo Guiado de 3 Premissas (Estilo Rodeiro/MG)** desenhado ao lado dos três modelos base:
- **P1:** *Toda tarefa urgente (`U`) deve ser revisada (`R`).* $\implies$ `U` dentro de `R`.
- **P2:** *Algumas tarefas urgentes são confidenciais (`C`).* $\implies$ marque **`•`** na interseção `U ∩ C`.
- **P3:** *Nenhuma tarefa confidencial vai para estagiários (`E`).* $\implies$ `C` totalmente longe de `E`.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 9: DIAGRAMAS BASE E O CASO RODEIRO/MG RESOLVIDO</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 255" class="w-full h-auto" role="img" aria-label="Diagramas de Venn para Todo, Nenhum e Algum à esquerda e resolução visual completa das três premissas sobre tarefas urgentes, revisadas, confidenciais e estagiários à direita">
    <rect x="0" y="0" width="760" height="255" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Desenhando Quantificadores: Os 3 Moldes Base + Exemplo Aplicado</text>

    <!-- 3 moldes pequenos à esquerda -->
    <rect x="18" y="40" width="138" height="196" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="1.8" />
    <text x="87" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">1. TODO A é B</text>
    <circle cx="87" cy="126" r="44" fill="#c7d2fe" stroke="#4f46e5" stroke-width="1.8" />
    <text x="87" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">B</text>
    <circle cx="87" cy="134" r="22" fill="#6366f1" />
    <text x="87" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">A</text>
    <text x="87" y="196" text-anchor="middle" font-size="9.5" fill="#1e293b">A dentro de B</text>
    <text x="87" y="212" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9f1239">Todo B é A? FALSO!</text>

    <rect x="164" y="40" width="138" height="196" rx="10" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.8" />
    <text x="233" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">2. NENHUM A é B</text>
    <circle cx="204" cy="126" r="24" fill="#fda4af" stroke="#e11d48" stroke-width="1.8" />
    <text x="204" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">A</text>
    <circle cx="262" cy="126" r="24" fill="#fecdd3" stroke="#e11d48" stroke-width="1.8" />
    <text x="262" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">B</text>
    <text x="233" y="196" text-anchor="middle" font-size="9.5" fill="#1e293b">100% separados</text>
    <text x="233" y="212" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">Nenhum B é A: V!</text>

    <rect x="310" y="40" width="138" height="196" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8" />
    <text x="379" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">3. ALGUM A é B</text>
    <circle cx="362" cy="126" r="28" fill="rgba(16,185,129,0.22)" stroke="#059669" stroke-width="1.8" />
    <text x="344" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">A</text>
    <circle cx="396" cy="126" r="28" fill="rgba(14,165,233,0.22)" stroke="#0284c7" stroke-width="1.8" />
    <text x="414" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">B</text>
    <circle cx="379" cy="126" r="5" fill="#d97706" stroke="#ffffff" stroke-width="1.5" />
    <text x="379" y="196" text-anchor="middle" font-size="9.5" fill="#1e293b">Ponto • = pelo menos 1</text>
    <text x="379" y="212" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">Algum B é A: V!</text>

    <!-- Caso Rodeiro Resolvido à direita -->
    <rect x="462" y="40" width="280" height="196" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
    <text x="602" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">CASO RODEIRO/MG RESOLVIDO</text>

    <!-- Revisada (R) contendo Urgente (U) -->
    <circle cx="536" cy="128" r="52" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8" />
    <text x="518" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#312e81">Revisada</text>
    <circle cx="536" cy="134" r="32" fill="#c7d2fe" stroke="#4338ca" stroke-width="1.8" />
    <text x="516" y="136" text-anchor="middle" font-size="9.5" font-weight="700" fill="#312e81">Urgente</text>

    <!-- Confidencial (C) cruzando U com ponto -->
    <circle cx="598" cy="134" r="36" fill="rgba(217,119,6,0.20)" stroke="#d97706" stroke-width="1.8" />
    <text x="615" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Confid.</text>
    <circle cx="564" cy="134" r="4.5" fill="#d97706" stroke="#ffffff" stroke-width="1.5" />

    <!-- Estagiários (E) longe de C -->
    <circle cx="696" cy="134" r="30" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.8" />
    <text x="696" y="137" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9f1239">Estag.</text>
    <line x1="636" y1="134" x2="664" y2="134" stroke="#e11d48" stroke-width="2" stroke-dasharray="3 2" />
    <text x="650" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">✕</text>

    <text x="602" y="200" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">• Urgente &amp; Confid. está dentro de Revisada</text>
    <text x="602" y="216" text-anchor="middle" font-size="9.5" font-weight="700" fill="#be123c">e 100% proibida para Estagiários (0 repasses)!</text>
  </svg>
</div>

**Como ler a resposta direto no desenho:**
- O ponto laranja **`•`** está dentro de `Urgente` e de `Confidencial`. Como `Urgente` fica inteiro dentro de `Revisada`, esse ponto obrigatoriamente está dentro de **`Revisada`**.
- Como `Confidencial` é totalmente proibido de encostar em `Estagiários`, o ponto nunca vai para `Estagiários` $\implies$ conclusão 100% obrigatória: **"Pelo menos uma tarefa revisada não vai para estagiários."**

---

### 2. Ordem de Chegada / Fila e Grade Lógica de Associação `[V]/[X]`

- **Ordem de Chegada / Fila:** Traduza as pistas com o sinal `>` (*"A chegou antes de B"* $\to A > B$) e empilhe em linha. Se duas pistas dizem `Elaine > Aline > Diana` e `Beatriz > Carla > Aline`, sabemos com 100% de certeza que Elaine, Beatriz e Carla chegaram antes de Aline e que **Diana é a última**, mas as pistas **não dizem** quem chegou primeiro entre Elaine e Beatriz — isso é um **empate aberto** (na prova, nunca marque alternativa que chute quem venceu um empate aberto!).
- **Grade Lógica de Associação (`[V]` / `[X]`):** Em problemas de combinar pessoas, setores e cores, nunca faça de cabeça — desenhe a grade! Veja as pistas que montam exatamente a grade do gráfico abaixo (*Ana, Bruno e Carla trabalham cada um em um setor diferente: Protocolo, Compras e Arquivo*):
  - **Pista 1:** *"Ana trabalha no Protocolo."* $\implies$ marque **`V`** em Ana/Protocolo e risque com **`X`** toda a linha de Ana e toda a coluna de Protocolo.
  - **Pista 2:** *"Carla não trabalha em Compras."* $\implies$ marque **`X`** em Carla/Compras. Como Protocolo e Compras já têm `X` para Carla, só sobra **`V` em Arquivo para Carla** (riscando Arquivo para Bruno).
  - **Fechamento automático:** Só sobrou a casa vazia de **Bruno em Compras** $\implies$ **`V`**!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 10: LINHA DE ORDEM E GRADE DE ASSOCIAÇÃO [V] / [X]</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 225" class="w-full h-auto" role="img" aria-label="Linha visual de ordem com empates abertos garantindo Diana em último lugar à esquerda e matriz de associação lógica passo a passo à direita">
    <rect x="0" y="0" width="760" height="225" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Nunca Resolva de Cabeça: Linha de Ordem &amp; Grade Lógica</text>

    <!-- Lado Esquerdo: Ordem -->
    <rect x="20" y="40" width="380" height="168" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="1.8" />
    <text x="210" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">1. LINHA DE ORDEM (EMPATE ABERTO)</text>
    <text x="210" y="79" text-anchor="middle" font-size="10" fill="#4338ca">Pistas: E &gt; A &gt; D   e   B &gt; C &gt; A</text>

    <rect x="34" y="94" width="144" height="58" rx="8" fill="#ffffff" stroke="#6366f1" stroke-dasharray="4 3" />
    <text x="106" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">Antes de Aline:</text>
    <text x="106" y="131" text-anchor="middle" font-size="10" fill="#475569">Elaine e (Beatriz &gt; Carla)</text>
    <text x="106" y="145" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">(ordem entre E e B/C aberta)</text>

    <path d="M 182 123 L 200 123" stroke="#4f46e5" stroke-width="2" /><polygon points="205,123 197,118 197,128" fill="#4f46e5" />

    <rect x="208" y="102" width="70" height="42" rx="8" fill="#4f46e5" />
    <text x="243" y="127" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">Aline</text>

    <path d="M 282 123 L 300 123" stroke="#e11d48" stroke-width="2" /><polygon points="305,123 297,118 297,128" fill="#e11d48" />

    <rect x="308" y="102" width="78" height="42" rx="8" fill="#e11d48" />
    <text x="347" y="121" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Diana</text>
    <text x="347" y="136" text-anchor="middle" font-size="9.5" fill="#ffe4e6">(Última!)</text>

    <text x="210" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">Só cravamos certeza onde NÃO há empate: Diana é a última!</text>

    <!-- Lado Direito: Grade [V]/[X] -->
    <rect x="416" y="40" width="324" height="168" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.8" />
    <text x="578" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2. GRADE LÓGICA [V] / [X]</text>

    <rect x="444" y="74" width="268" height="100" rx="6" fill="#ffffff" stroke="#fcd34d" />
    <line x1="514" y1="74" x2="514" y2="174" stroke="#cbd5e1" />
    <line x1="580" y1="74" x2="580" y2="174" stroke="#cbd5e1" />
    <line x1="646" y1="74" x2="646" y2="174" stroke="#cbd5e1" />
    <line x1="444" y1="99" x2="712" y2="99" stroke="#cbd5e1" />
    <line x1="444" y1="124" x2="712" y2="124" stroke="#cbd5e1" />
    <line x1="444" y1="149" x2="712" y2="149" stroke="#cbd5e1" />

    <text x="547" y="91" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Protocolo</text>
    <text x="613" y="91" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Compras</text>
    <text x="679" y="91" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Arquivo</text>

    <text x="479" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Ana</text>
    <text x="547" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">V</text>
    <text x="613" y="116" text-anchor="middle" font-size="11" fill="#e11d48">X</text>
    <text x="679" y="116" text-anchor="middle" font-size="11" fill="#e11d48">X</text>

    <text x="479" y="141" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Bruno</text>
    <text x="547" y="141" text-anchor="middle" font-size="11" fill="#e11d48">X</text>
    <text x="613" y="141" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">V</text>
    <text x="679" y="141" text-anchor="middle" font-size="11" fill="#e11d48">X</text>

    <text x="479" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Carla</text>
    <text x="547" y="166" text-anchor="middle" font-size="11" fill="#e11d48">X</text>
    <text x="613" y="166" text-anchor="middle" font-size="11" fill="#e11d48">X</text>
    <text x="679" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">V</text>

    <text x="578" y="194" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">1 V fecha linha e coluna inteira com X!</text>
  </svg>
</div>

---

### 3. Verdades & Mentiras: O Protocolo da Dupla Contraditória (com Exemplo Resolvido)

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>PROTOCOLO RELÂMPAGO PARA VERDADES &amp; MENTIRAS</span>
    </div>
    <span class="edu-comp-badge">Dupla Contraditória</span>
  </div>
  <div class="edu-cards-grid grid-3">
    <div class="edu-card card-indigo">
      <div class="edu-card-top"><span class="card-badge">Passo 1</span></div>
      <h4 class="card-title">Ache a Contradição</h4>
      <p class="card-text">Duas falas opostas (<i>"Foi Pedro"</i> × <i>"Não fui eu"</i>): uma é <code>V</code> e a outra é <code>F</code>!</p>
    </div>
    <div class="edu-card card-amber">
      <div class="edu-card-top"><span class="card-badge">Passo 2</span></div>
      <h4 class="card-title">Trave Quem Sobrou</h4>
      <p class="card-text">Se só há 1 sincero e ele já está na dupla oposta, todos de fora estão mentindo!</p>
    </div>
    <div class="edu-card card-emerald">
      <div class="edu-card-top"><span class="card-badge">Passo 3</span></div>
      <h4 class="card-title">Teste Sem Chutar</h4>
      <p class="card-text">Se não houver dupla oposta, suponha 1 sincero por vez e veja se a contagem fecha.</p>
    </div>
  </div>
</div>

Veja esse protocolo funcionando na hora em **30 segundos**:

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>EXEMPLO RESOLVIDO: QUEM SUMIU COM O PROCESSO?</span>
    </div>
    <span class="edu-comp-badge">1 Sincero &amp; 2 Mentirosos</span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Falas:</strong> Ana: <em>"Foi o Bruno."</em> &nbsp;|&nbsp; Bruno: <em>"Não fui eu."</em> &nbsp;|&nbsp; Carla: <em>"Não fui eu."</em> &nbsp;(Apenas <strong>1</strong> fala a verdade!)</div>
      <div class="edu-ex-note">
        <strong>Passo 1 (Dupla oposta):</strong> Ana (<em>"Foi o Bruno"</em>) e Bruno (<em>"Não fui eu"</em>) se contradizem diretamente — logo, o único sincero (<code>V</code>) está obrigatoriamente entre Ana e Bruno.<br/>
        <strong>Passo 2 (Trave quem sobrou):</strong> Como só há 1 sincero e ele já está na dupla, <mark class="hl-rose">Carla está 100% MENTINDO (<code>F</code>)</mark>!<br/>
        <strong>Passo 3 (Inverta a mentira):</strong> Se Carla mentiu ao dizer <em>"Não fui eu"</em>, então <mark class="hl-emerald"><strong>FOI A CARLA</strong></mark>! <em>(Conferência: Ana = F, Bruno = V, Carla = F → bate exato 1 V e 2 F!)</em>
      </div>
    </div>
  </div>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 6**
> 1. Em quantificadores, desenhe os **Diagramas de Venn**: **`Todo`** (círculo dentro), **`Nenhum`** (separados) e **`Algum`** (cruzando com ponto **`•`** na interseção = pelo menos um).
> 2. Em **Ordem**, empilhe `A > B` e respeite empates abertos; em **Associação**, monte a grade `[V]/[X]` onde cada `V` risca sua linha e coluna inteira.
> 3. Em **Verdades &amp; Mentiras**, caçe imediatamente **duas falas opostas** (uma é `V`, outra é `F`) para descobrir o valor de todo o restante do grupo!

---

### 🛑 Checkpoints do Eixo 6 (Fixação Imediata)

### Questão 14
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Três servidoras concursadas — Beatriz, Fernanda e Gabriela — atuam exclusivamente em um destes três setores municipais: Protocolo, Arquivo e Almoxarifado, e utilizam pastas de cores distintas: amarela, azul e verde. Sabe-se que:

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
- **(C) CORRETA:** Pela grade: Almoxarifado só pode ser **Fernanda** (pasta amarela). Gabriela não é Arquivo nem Almoxarifado $\implies$ **Gabriela = Protocolo** (pasta azul). Sobra **Beatriz = Arquivo** (pasta verde).
- **(A), (B) e (D) ERRADAS:** Trocam os setores e cores das três servidoras.
</details>

### Questão 15
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um processo sigiloso desapareceu do guichê e três estagiários — Lucas, Marcos e Natan — deram as declarações abaixo diante da chefia, sabendo-se que **exatamente um deles diz a verdade** e os outros dois mentem:

- **Lucas:** *"Foi o Marcos quem levou a pasta."*
- **Marcos:** *"Eu não levei a pasta."*
- **Natan:** *"Eu não levei a pasta."*

Com base exclusiva nessas informações, quem disse a verdade e quem levou a pasta, respectivamente?

(A) Marcos disse a verdade e Natan levou a pasta.
(B) Lucas disse a verdade e Marcos levou a pasta.
(C) Natan disse a verdade e Lucas levou a pasta.
(D) Marcos disse a verdade e Lucas levou a pasta.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Lucas (*"Foi Marcos"*) e Marcos (*"Não fui eu"*) formam uma **dupla contraditória** — exatamente um deles fala a verdade! Como só existe **1 sincero** no trio, ele está entre Lucas e Marcos; logo, **Natan obrigatoriamente mente** (*"Eu não levei"* é falsa $\implies$ **Natan levou a pasta**!). Se Natan levou, então Marcos falou a verdade!
- **(B), (C) e (D) ERRADAS:** Ignoram a contradição entre Lucas e Marcos ou atribuem a única verdade a Natan (o que faria Marcos também verdadeiro — contradição!).
</details>

---

## Bateria Final: 10 Questões no Padrão Instituto ACCESS (Reais + Adaptadas)

### Questão 16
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

### Questão 17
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

### Questão 18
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

### Questão 19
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

### Questão 20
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

### Questão 21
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
- **(A) CORRETA:** Desenhando os diagramas de conjuntos (Eixo 6):
  - `Urgente ⊂ Revisada imediatamente`.
  - `Urgente ∩ Confidencial ≠ ∅` (existem tarefas na interseção das duas).
  - `Confidencial` e `Estagiários` são totalmente separados (`Nenhum confidencial → estagiário`).
  Portanto, toda tarefa que esteja na interseção (**urgente e confidencial**) pertence ao conjunto das confidenciais e **não pode**, em nenhuma hipótese, ser repassada a estagiários ($0$ repasses permitidos).
- **(B) ERRADA:** As premissas não garantem que existam tarefas urgentes não confidenciais aptas a ir para estagiários (nem quantificam 3 envios).
- **(C) ERRADA:** Nada nas regras afirma que tarefas confidenciais podem ser revisadas por "qualquer membro".
- **(D) ERRADA:** Contraria frontalmente a restrição das tarefas urgentes que também são confidenciais.
</details>

### Questão 22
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

### Questão 23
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

### Questão 24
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

### Questão 25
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
- [ ] Consigo aplicar o **Teste do Juiz (`V`/`F`)** em 5 segundos separando proposições fechadas de perguntas, ordens, sentenças abertas e paradoxos?
- [ ] Bato o olho nos **5 conectivos** e reconheço o único caso decisivo de cada um (`V∧V=V`, `F∨F=F`, `Opostos=V` no `⊻`, `V→F=F`, `Iguais=V` no `↔`), além de posicionar **Suficiente** $\to$ **Necessária** (`somente se`)?
- [ ] Conto $2^n$ linhas apenas com letras distintas, sigo a precedência (`() → ~ → ∧/∨ → → → ↔`) e desmonto expressões grandes com a **Árvore de Engenharia Reversa**?
- [ ] Aplico instantaneamente **De Morgan** (`∧ ↔ ∨`), **`MANÉ`** (`~(p→q) ≡ p∧~q`), **Quantificadores** (`Todo ↔ Algum não`, `Nenhum ↔ Algum é`), **Contrapositiva** (`~q→~p`) e **`NEYMAR`** (`~p∨q`)?
- [ ] Distingo **Modus Ponens / Tollens** das **2 falácias formais** e resolvo argumentos longos pelo **Efeito Dominó** começando pela âncora?
- [ ] Desenho **Diagramas de Venn** (`Todo`, `Nenhum`, `Algum`), **Linha de Ordem**, **Grade `[V]/[X]`** e **Dupla Contraditória** em Verdades & Mentiras sem tentar resolver tudo de cabeça?
