# Semana 08: Conhecimentos Gerais — Tecnologia, Inovação e Sustentabilidade (Inteligência Artificial, 5G, Desenvolvimento Sustentável, Mudanças Climáticas e COP30)

> **Cargo:** Oficial Administrativo (Prefeitura Municipal de Birigui/SP)  
> **Nível de Escolaridade:** Ensino Médio  
> **Foco:** Didática Passo a Passo (Zero Termos Soltos), Método Causa → Fato → Consequência nas Três Escalas Territoriais (Brasil/Mundo ↔ Estado de SP ↔ Birigui e Noroeste Paulista), Quadros em CSS, Diagramas em SVG e Bateria de 10 Questões no Padrão Instituto ACCESS (4 oficiais autênticas + 6 adaptadas)

---

## Sumário da Aula
1. [Eixo 1: Inteligência Artificial (IA), Transformação Digital e Governo Digital](#eixo-1-inteligência-artificial-ia-transformação-digital-e-governo-digital)
   - O que é IA na Realidade (Algoritmo, *Machine Learning* e IA Generativa — Um por Vez)
   - Os 4 Riscos da IA na Sociedade e no Serviço Público
   - Regulação × Fomento no Brasil e no Mundo (*AI Act*, PL nº 2.338/2023 e PBIA 2024–2028)
   - Transformação Digital do Estado (Lei do Governo Digital — Lei nº 14.129/2021)
   - Diagrama SVG 1 + Síntese Feynman de 3 Linhas + 🛑 Checkpoints 01 a 03
2. [Eixo 2: Conectividade 5G, Internet das Coisas (IoT), Indústria 4.0 e Cidades Inteligentes](#eixo-2-conectividade-5g-internet-das-coisas-iot-indústria-40-e-cidades-inteligentes)
   - O que Realmente Muda do 4G para o 5G (Velocidade, Latência e Densidade — Um por Vez)
   - 5G *Standalone* (SA) × *Non-Standalone* (NSA), Faixa 3,5 GHz e Lei Municipal de Antenas
   - O Ecossistema Destravado pelo 5G (IoT, Indústria 4.0, Agro 4.0, Cidades Inteligentes e Exclusão Digital)
   - Diagrama SVG 2 + Síntese Feynman de 3 Linhas + 🛑 Checkpoints 04 a 06
3. [Eixo 3: Desenvolvimento Sustentável, Agenda 2030 (ODS) e Economia Circular](#eixo-3-desenvolvimento-sustentável-agenda-2030-ods-e-economia-circular)
   - Evolução Histórica do Conceito (Estocolmo 1972, Brundtland 1987, Rio-92 e Rio+20)
   - O Tripé da Sustentabilidade (*Triple Bottom Line*), ESG e a Armadilha do *Greenwashing*
   - Agenda 2030 e os 17 Objetivos de Desenvolvimento Sustentável (ODS) da ONU
   - Economia Linear × Economia Circular, PNRS/Logística Reversa, Compras Sustentáveis e Município VerdeAzul
   - Diagrama SVG 3 + Síntese Feynman de 3 Linhas + 🛑 Checkpoints 07 a 09
4. [Eixo 4: Mudanças Climáticas, Acordo de Paris e a COP30 em Belém/PA (2025)](#eixo-4-mudanças-climáticas-acordo-de-paris-e-a-cop30-em-belémpa-2025)
   - Efeito Estufa Natural × Aquecimento Global Antrópico, Principais GEE e Papel do IPCC
   - Mitigação × Adaptação × Justiça Climática / Transição Justa
   - Do Protocolo de Kyoto (1997) ao Acordo de Paris (COP21, 2015) e suas NDCs
   - A COP30 em Belém/PA (Novembro de 2025): Pacote de Belém, TFFF e Limites Fósseis
   - Clima em São Paulo e Birigui (PAC Net Zero 2050, PEARC, SP Sem Fogo e Resiliência Local)
   - Diagrama SVG 4 + Síntese Feynman de 3 Linhas + 🛑 Checkpoints 10 a 12
5. [Bateria Final: 10 Questões no Padrão Instituto ACCESS (Reais + Adaptadas)](#bateria-final-10-questões-no-padrão-instituto-access-reais--adaptadas)
6. [Checklist de Fixação Ativa para o Caderno](#checklist-de-fixação-ativa-para-o-caderno)

---

## EIXO 1: Inteligência Artificial (IA), Transformação Digital e Governo Digital

> [!ESCALAS] MÉTODO DIDÁTICO: CAUSA ➔ FATO ➔ CONSEQUÊNCIA (3 ESCALAS)
> • **CAUSA GLOBAL:** O barateamento da capacidade computacional, a explosão de dados digitais na internet (textos, imagens, processos e cadastros) e o avanço de redes neurais criaram sistemas capazes de reconhecer padrões e gerar textos, códigos e áudios em segundos, exigindo novas leis para evitar abusos.
> • **FATO INSTITUCIONAL (MUNDO E BRASIL):** A União Europeia aprovou em 2024 o ***AI Act*** (primeira grande regulação abrangente baseada em níveis de risco); no Brasil, o Senado aprovou em dezembro de 2024 o **PL nº 2.338/2023** (Marco Legal da IA, em tramitação prioritária na Câmara em 2025–2026), em paralelo ao investimento de **23 bilhões de reais** do **PBIA (2024–2028)** e às diretrizes da **Lei do Governo Digital (Lei nº 14.129/2021)**.
> • **CONSEQUÊNCIA MUNICIPAL (SÃO PAULO E BIRIGUI):** Estados e municípios paulistas passaram a integrar protocolos digitais sem papel, triagem automatizada de demandas, laboratórios de inovação e canais eletrônicos ao cidadão — mas o **Oficial Administrativo** continua sendo peça insubstituível para garantir **linguagem clara**, **supervisão humana**, **atendimento presencial a quem precisa** e **proteção de dados pessoais** (LGPD).

### 1. O que é Inteligência Artificial na Realidade (Um Conceito por Vez)

Para entender a Inteligência Artificial sem cair em mitos de cinema (robôs com consciência própria), vamos construir a escada técnica do começo ao fim, um degrau por vez.

#### Conceito A: Algoritmo e Dados (A Receita e os Ingredientes)
Um <mark class="hl-indigo">**algoritmo**</mark> não é nenhum bicho de sete cabeças: é apenas uma **sequência exata de instruções passo a passo** para resolver um problema — exatamente igual a uma receita de bolo (*"1. quebre 3 ovos; 2. misture a farinha; 3. asse por 40 minutos"*). Na computação tradicional, o programador escrevia **todas** as regras fixas no código (*"Se a idade for menor que 18, imprima X"*). Já os **dados** são a matéria-prima bruta (números, cadastros, datas, fotos) que alimenta o sistema.

#### Conceito B: *Machine Learning* (Aprendizado de Máquina)
E quando há milhões de detalhes que um humano não consegue listar em regras fixas — como diferenciar milhares de modelos de assinatura falsa ou reconhecer se uma folha de planta está doente em mil fotos?
Nasce o <mark class="hl-emerald">***Machine Learning* (Aprendizado de Máquina)**</mark>: em vez de digitar mil regras rígidas, o programador entrega ao computador **milhões de exemplos passados** e pede para o programa descobrir **sozinho os padrões estatísticos** que conectam entrada e saída. Quanto mais dados limpos ele vê, mais preciso fica para prever casos novos.

#### Conceito C: IA Generativa, LLMs e o Perigo das "Alucinações"
Até alguns anos atrás, a maioria das IAs só **classificava ou previa** coisas existentes (*"Esse e-mail é spam ou não?"*, *"Qual a chance de chover amanhã?"*). A grande virada recente veio com a <mark class="hl-sky">**IA Generativa**</mark> — sistemas treinados em quantidades gigantescas de textos e imagens (como os **LLMs — Grandes Modelos de Linguagem**, a exemplo do ChatGPT e do Gemini) que **criam conteúdo inédito** (textos, resumos, códigos de computador, planilhas, imagens e áudios) prevendo estatisticamente qual palavra ou pixel faz mais sentido na sequência.

**Por que a IA Generativa comete "alucinações"?**
Porque um modelo de linguagem **não "sabe" a verdade como um ser humano e não consulta sua consciência**: ele calcula a **palavra estatisticamente mais provável** para soar convincente! Quando não tem um dado exato, ele pode inventar com extrema naturalidade uma lei que não existe, um número de decreto falso ou uma citação inexistente. Esse erro confiante chama-se <mark class="hl-rose">**alucinação algorítmica**</mark> — e explica por que a revisão por servidor humano continua obrigatória!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIFERENCIANDO NA PRÁTICA: ALGORITMO CLÁSSICO × MACHINE LEARNING × IA GENERATIVA</span>
    </div>
    <span class="edu-comp-badge">Evolução Passo a Passo</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-indigo">Regra Fixa</mark></span>
    <span><mark class="hl-emerald">Padrão/Classificação</mark></span>
    <span><mark class="hl-sky">Criação + Risco de Alucinação</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">Um sistema municipal aplica <mark class="hl-indigo">cálculo de multa de 2% após o vencimento</mark> programado linha por linha pelo técnico.</div>
      <div class="edu-ex-note"><strong>Algoritmo tradicional baseado em regras fixas:</strong> não aprende sozinho; apenas executa a fórmula pré-programada sempre igual.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">O sistema da Secretaria analisa 50 mil fotos antigas do trânsito e <mark class="hl-emerald">identifica automaticamente placas e infrações</mark> por semelhança estatística.</div>
      <div class="edu-ex-note"><strong>Machine Learning (classificação/reconhecimento):</strong> aprendeu padrões visuais treinando com milhares de exemplos reais.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">Um assistente de IA redige um rascunho de resposta ao cidadão, mas <mark class="hl-sky">inventa uma portaria municipal inexistente</mark> com numeração realista.</div>
      <div class="edu-ex-note"><strong>IA Generativa + Alucinação:</strong> criou texto inédito fluente, porém inventou fato falso — exige conferência obrigatória pelo Oficial Administrativo!</div>
    </div>
  </div>
</div>

---

### 2. Os 4 Riscos da IA na Sociedade e no Serviço Público

Toda ferramenta poderosa cria riscos novos quando entra na rotina de escolas, hospitais, tribunais e prefeituras. Na prova do Instituto ACCESS, os quatro riscos mais cobrados são:

1. **<mark class="hl-rose">Viés Algorítmico (Discriminação Automatizada):</mark>** A IA aprende com os dados históricos que os humanos produziram. Se uma base antiga de contratações ou empréstimos tinha preconceito contra mulheres, moradores de certos bairros ou pessoas negras, o algoritmo vai **automatizar e multiplicar aquele preconceito** como se fosse "matemática neutra".
2. **<mark class="hl-amber">*Deepfakes* e Desinformação:</mark>** *Deepfakes* (junção de *deep learning* com *fake*) são vídeos, fotos ou vozes sintéticas ultrarrealistas geradas por IA que simulam uma pessoa real falando ou fazendo algo que nunca aconteceu — ameaçando eleições, segurança bancária e reputação de autoridades públicas.
3. **Impacto no Mercado de Trabalho e Requalificação:** Tarefas repetitivas de digitação, triagem simples, transcrição de atas e atendimento básico podem ser automatizadas, reduzindo postos operacionais mecânicos e exigindo **qualificação contínua** dos trabalhadores para funções analíticas, atendimento humanizado e supervisão tecnológica.
4. **Opacidade ("Caixa-Preta") e Privacidade de Dados:** Muitos modelos complexos tomam decisões sem mostrar claramente *por quê* negaram um benefício social ou um crédito, ferindo o direito de defesa do cidadão e exigindo compatibilidade estrita com a **LGPD (Lei Geral de Proteção de Dados)**.

---

### 3. Regulação × Fomento: Como o Mundo e o Brasil Estão Respondendo

Não basta temer a tecnologia ou deixá-la solta: os governos atuam em **duas frentes opostas que se completam** — **regular os riscos** (freio e proteção de direitos) e **financiar a pesquisa e infraestrutura** (acelerador de soberania).

#### Frente 1: O Modelo Europeu (*AI Act*, 2024) e o Marco Legal Brasileiro (PL nº 2.338/2023)
A União Europeia aprovou em 2024 o ***AI Act***, primeira lei ampla de Inteligência Artificial do mundo, organizada por **pirâmide de níveis de risco** (quanto maior o risco ao cidadão, mais pesada a exigência legal).

Inspirado em parte nesse modelo, o Senado brasileiro aprovou por unanimidade em dezembro de 2024 o **Projeto de Lei nº 2.338/2023**, remetido à Câmara dos Deputados em 2025 (onde tramita em Comissão Especial com fortes debates envolvendo setor produtivo, direitos autorais e governança). Anote o que a banca ACCESS cobra sobre esse debate legislativo:

* **Classificação por Níveis de Risco:**
  - **Risco Excessivo (PROIBIDO):** sistemas que exploram vulnerabilidades humanas ou fazem vigilância biométrica em massa indiscriminada/ranqueamento social estatal (*social scoring*).
  - **Alto Risco (PERMITIDO COM REGRAS RÍGIDAS):** sistemas usados em áreas sensíveis — como **saúde, educação, recrutamento, justiça e concessão de benefícios públicos**. Atenção à pegadinha famosa de prova (cobrada na íntegra em Apiaí/SP 2025!): **o Brasil NÃO pretende banir a IA da saúde e da educação!** Pelo contrário: permite seu uso desde que haja **auditoria, avaliação de impacto algorítmico, transparência e supervisão humana**.
* **Direitos do Cidadão e Responsabilização Civil:** garante o direito de **ser informado** quando interage com uma IA, o direito à **explicação e contestação humana** de decisões automatizadas, a prevenção contra discriminação e a definição clara de **responsabilidade civil por danos** causados por sistemas autônomos.
* **Governança Regulatória:** no texto aprovado pelo Senado, desenhou-se um arranjo coordenado em torno da **ANPD (Autoridade Nacional de Proteção de Dados)** em articulação com órgãos setoriais (ponto que seguiu em intenso debate na Câmara quanto ao papel das agências setoriais).

#### Frente 2: O Plano Brasileiro de Inteligência Artificial (PBIA 2024–2028)
Enquanto o PL nº 2.338/2023 cuida das *regras de segurança*, o governo federal lançou em 2024 o **PBIA — Plano Brasileiro de Inteligência Artificial ("IA para o Bem de Todos", 2024–2028)**, coordenado pelo **MCTI** (Ministério da Ciência, Tecnologia e Inovação) e pelo CGEE, prevendo **23 bilhões de reais** ao longo de 4 anos para evitar que o Brasil fique apenas importando tecnologia estrangeira:

1. **Infraestrutura e Supercomputação Nacional:** ampliar capacidade de processamento de alto desempenho no Brasil para desenvolver modelos em português brasileiro com soberania de dados.
2. **Inovação Empresarial (maior fatia — quase 60% dos recursos):** ajudar empresas e indústrias brasileiras a incorporar IA em suas linhas produtivas.
3. **IA para Melhoria dos Serviços Públicos:** agilizar filas no SUS, apoiar diagnósticos, combater fraudes fiscais e acelerar atendimento cidadão e formulação de políticas baseadas em evidências.
4. **Formação, Capacitação e Apoio Regulatório:** formar milhares de profissionais e apoiar governança ética.

---

### 4. Transformação Digital do Estado (Lei do Governo Digital — Lei nº 14.129/2021)

De nada adianta ter servidores usando IA se a Prefeitura continua obrigando o cidadão a tirar 15 cópias em cartório e carregar pastas de papel entre secretarias. Para modernizar toda a União, Estados e Municípios (que aderirem ou adotarem suas regras), foi criada a **Lei do Governo Digital (Lei Federal nº 14.129/2021)**, muito cobrada em provas recentes do Instituto ACCESS (como UNIPAMPA 2026!).

Entenda os **dois pilares práticos** dessa lei que caem direto em concurso:

1. **Princípios e Diretrizes do Governo Digital (Art. 3º):**
   - **Desburocratização e Modernização:** digitalização de serviços e processos com **transparência**, acompanhamento/monitoramento da qualidade pelo usuário e **uso de linguagem clara e compreensível ao cidadão** (proibido dificultar o serviço público com "juridiquês" impenetrável nos aplicativos!).
   - **Prestação Digital + Atendimento Presencial Preservado:** os serviços devem estar disponíveis em meio digital (como plataforma única estilo Gov.br), **mas SEM proibir o atendimento presencial quando indispensável** (lembre-se dos idosos e pessoas sem acesso à internet — inclusão digital não pode virar exclusão social!).
   - **Compartilhamento de Dados e Interoperabilidade:** os órgãos públicos devem conversar entre si de forma segura (respeitando a LGPD e restrições legais de sigilo) para não ficar pedindo ao cidadão um documento que o próprio Estado já emitiu.
2. **Laboratórios de Inovação no Setor Público:**
   - Segundo a lei, os entes públicos podem instituir **laboratórios de inovação**: **espaços colaborativos abertos à participação da sociedade**, voltados ao foco no cidadão, à transparência, ao **uso de tecnologias abertas**, a **práticas ágeis** e à criação de **políticas públicas baseadas em dados e evidências** (nunca fechados dentro do gabinete com softwares proprietários rígidos!).

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 1: ECOSSISTEMA DE IA E GOVERNO DIGITAL NO BRASIL</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 295" class="w-full h-auto" role="img" aria-label="Diagrama mostrando a evolução da IA, a pirâmide de níveis de risco do PL 2338 inspirada no AI Act, os 23 bilhões do PBIA e os pilares da Lei 14.129/2021 de Governo Digital">
    <rect x="0" y="0" width="760" height="295" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Inteligência Artificial no Brasil: Regulação (Freio) + PBIA (Acelerador) + Governo Digital</text>

    <!-- Bloco 1: Pirâmide Riscos -->
    <rect x="20" y="44" width="242" height="232" rx="10" fill="#fff1f2" stroke="#f43f5e" stroke-width="2" />
    <text x="141" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9f1239">Regulação por Risco (PL 2.338)</text>
    <text x="141" y="84" text-anchor="middle" font-size="10.5" fill="#be123c">Inspirada no AI Act europeu (2024)</text>

    <polygon points="141,96 196,144 86,144" fill="#e11d48" />
    <text x="141" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Risco Excessivo</text>
    <polygon points="81,150 201,150 226,198 56,198" fill="#f59e0b" />
    <text x="141" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Alto Risco (Saúde, Educação)</text>
    <text x="141" y="188" text-anchor="middle" font-size="10" fill="#78350f">Permitido c/ Auditoria + Humano</text>
    <polygon points="51,204 231,204 248,248 34,248" fill="#10b981" />
    <text x="141" y="224" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Demais Usos (Baixo Risco)</text>
    <text x="141" y="240" text-anchor="middle" font-size="9.5" fill="#ecfdf5">Transparência e Direitos (LGPD)</text>
    <text x="141" y="266" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">Topo = Proibido | Meio = Regra Rígida</text>

    <!-- Bloco 2: PBIA -->
    <rect x="278" y="44" width="222" height="232" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="2" />
    <text x="389" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="#3730a3">Fomento: PBIA (2024–2028)</text>
    <text x="389" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#4f46e5">R$ 23 bilhões (MCTI / CGEE)</text>
    <rect x="294" y="98" width="190" height="32" rx="6" fill="#ffffff" stroke="#a5b4fc" />
    <text x="389" y="118" text-anchor="middle" font-size="11" fill="#1e293b">1. Supercomputadores no Brasil</text>
    <rect x="294" y="138" width="190" height="32" rx="6" fill="#ffffff" stroke="#a5b4fc" />
    <text x="389" y="158" text-anchor="middle" font-size="11" fill="#1e293b">2. Inovação nas Empresas (~60%)</text>
    <rect x="294" y="178" width="190" height="32" rx="6" fill="#ffffff" stroke="#a5b4fc" />
    <text x="389" y="198" text-anchor="middle" font-size="11" fill="#1e293b">3. IA nos Serviços Públicos (SUS)</text>
    <rect x="294" y="218" width="190" height="38" rx="6" fill="#e0e7ff" stroke="#6366f1" />
    <text x="389" y="235" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">4. Capacitação + Soberania</text>
    <text x="389" y="249" text-anchor="middle" font-size="10" fill="#3730a3">Modelos em Português (PT-BR)</text>

    <!-- Bloco 3: Governo Digital -->
    <rect x="516" y="44" width="224" height="232" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2" />
    <text x="628" y="66" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">Governo Digital (Lei 14.129)</text>
    <text x="628" y="84" text-anchor="middle" font-size="10.5" fill="#047857">Modernização no Serviço Público</text>
    <rect x="532" y="98" width="192" height="38" rx="6" fill="#ffffff" stroke="#a7f3d0" />
    <text x="628" y="115" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Linguagem Clara + Transparência</text>
    <text x="628" y="129" text-anchor="middle" font-size="10" fill="#475569">Desburocratizar sem jargão técnico</text>
    <rect x="532" y="144" width="192" height="38" rx="6" fill="#ffffff" stroke="#a7f3d0" />
    <text x="628" y="161" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Presencial NÃO é Extinto</text>
    <text x="628" y="175" text-anchor="middle" font-size="10" fill="#475569">Mantido quando indispensável</text>
    <rect x="532" y="190" width="192" height="66" rx="6" fill="#d1fae5" stroke="#059669" />
    <text x="628" y="209" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Laboratórios de Inovação</text>
    <text x="628" y="225" text-anchor="middle" font-size="10" fill="#047857">Abertos à sociedade + dados/evidências</text>
    <text x="628" y="241" text-anchor="middle" font-size="10" fill="#047857">Tecnologias abertas + práticas ágeis</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 1**
> 1. Um **algoritmo** é uma receita passo a passo; o ***Machine Learning*** descobre padrões estatísticos em grandes bases de dados; e a **IA Generativa** cria textos e imagens inéditos prevendo padrões prováveis — podendo sofrer **alucinações** e reproduzir **vieses**, o que torna obrigatória a revisão humana.
> 2. No Brasil, a IA avança em duas vias complementares: a **regulação por níveis de risco** (**PL nº 2.338/2023**, inspirado no *AI Act* europeu, proibindo risco excessivo e auditando alto risco sem banir saúde/educação) e o **fomento** (**PBIA 2024–2028**, de 23 bilhões de reais).
> 3. A **Lei do Governo Digital (Lei nº 14.129/2021)** orienta os serviços públicos à desburocratização, linguagem clara e **Laboratórios de Inovação** abertos e guiados por evidências — preservando o atendimento presencial quando indispensável e o sigilo legal.

---

### 🛑 Checkpoints do Eixo 1 (Fixação Imediata)

### Questão 01
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Durante a implantação de uma ferramenta de Inteligência Artificial Generativa para auxiliar na redação de minutas e triagem de solicitações em uma Prefeitura paulista, um servidor notou que o sistema criou uma citação convincente a um decreto municipal inexistente. Considerando o funcionamento técnico desses sistemas e os princípios administrativos vigentes, assinale a alternativa **CORRETA**:

(A) A falha decorre do fenômeno de alucinação algorítmica, exigindo supervisão e conferência humana antes da publicação oficial.
(B) Os modelos de linguagem de IA generativa consultam automaticamente todos os diários oficiais vigentes e nunca produzem informações falsas.
(C) A presença de um algoritmo baseado em Machine Learning dispensa integralmente o controle da LGPD sobre os dados pessoais inseridos.
(D) O simples uso de inteligência artificial garante a eliminação de qualquer viés histórico presente nos cadastros administrativos antigos.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Modelos de IA Generativa calculam sequências estatisticamente prováveis de palavras; por isso podem gerar fatos, normas ou referências inventadas com aparência verossímil (**alucinação algorítmica**), tornando indispensável a conferência pelo servidor público.
- **(B) INCORRETA:** Os LLMs não possuem garantia nativa de veracidade fática nem validam automaticamente cada diário oficial local sem ferramentas acopladas e revisão.
- **(C) INCORRETA:** Todo tratamento de dados pessoais no setor público continua submetido integralmente à LGPD (Lei nº 13.709/2018).
- **(D) INCORRETA:** Quando treinados com bases históricas discriminatórias ou incompletas, algoritmos de aprendizado de máquina tendem a reproduzir e amplificar **vieses algorítmicos**.
</details>

### Questão 02
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
No Brasil, a estratégia contemporânea para lidar com o avanço da Inteligência Artificial articula propostas legislativas de proteção ao cidadão e programas públicos de investimento tecnológico. A respeito do **Plano Brasileiro de Inteligência Artificial (PBIA 2024–2028)** e do debate do **Marco Legal da IA (PL nº 2.338/2023)**, assinale a alternativa **INCORRETA**:

(A) O PBIA prevê investimentos de 23 bilhões de reais em áreas como supercomputação nacional, serviços públicos e inovação empresarial.
(B) O debate regulatório brasileiro prevê o direito à explicação e contestação humana frente a decisões automatizadas de impacto relevante.
(C) A classificação baseada em riscos proíbe sistemas de risco excessivo e estabelece regras de governança e auditoria para aplicações de alto risco.
(D) A tramitação do Marco Legal proíbe totalmente o emprego de inteligência artificial nos serviços públicos de saúde, educação e assistência social.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) INCORRETA (Gabarito):** Saúde, educação e assistência social são áreas classificadas como de **alto risco**, mas **NÃO são proibidas** — elas continuam permitidas desde que cumpram requisitos rígidos de transparência, auditoria de impacto, não discriminação e supervisão humana.
- **(A) CORRETA:** Descreve corretamente os eixos e o montante de 23 bilhões de reais do PBIA (2024–2028), coordenado pelo MCTI.
- **(B) e (C) CORRETAS:** Refletem os pilares da abordagem baseada em riscos (inspirada no *AI Act* europeu) e dos direitos de explicação e contestação presentes no PL nº 2.338/2023.
</details>

### Questão 03
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Com foco na modernização do atendimento ao público, a Prefeitura de Birigui avalia a ampliação de seus canais digitais alinhada aos preceitos da **Lei do Governo Digital (Lei nº 14.129/2021)**. Considerando as diretrizes dessa norma para a transformação digital do Estado, é **CORRETO** afirmar que a Administração Pública deve:

(A) Priorizar linguagem clara e compreensível ao cidadão nos serviços digitais, mantendo o atendimento presencial quando indispensável.
(B) Substituir imediatamente todos os balcões presenciais por plataformas eletrônicas únicas, vedando exceções ao atendimento físico.
(C) Exigir que o cidadão apresente novamente certidões já produzidas pelo próprio órgão público para assegurar duplicidade de registros.
(D) Adotar exclusivamente softwares fechados em laboratórios internos, vedando a participação social na formulação de políticas digitais.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** O art. 3º da Lei nº 14.129/2021 consagra a desburocratização, transparência, acompanhamento da qualidade e **linguagem clara e compreensível**, sem abolir o atendimento presencial onde for necessário para garantir acesso universal.
- **(B) INCORRETA:** O Governo Digital não proíbe a prestação presencial quando indispensável ao usuário.
- **(C) INCORRETA:** A interoperabilidade busca justamente evitar pedir repetidamente ao cidadão dados e documentos que já estão em poder da própria Administração.
- **(D) INCORRETA:** Os **Laboratórios de Inovação** da Lei nº 14.129/2021 são espaços **colaborativos abertos à sociedade**, com uso de tecnologias abertas e práticas ágeis.
</details>

---

## EIXO 2: Conectividade 5G, Internet das Coisas (IoT), Indústria 4.0 e Cidades Inteligentes

> [!ESCALAS] MÉTODO DIDÁTICO: CAUSA ➔ FATO ➔ CONSEQUÊNCIA (3 ESCALAS)
> • **CAUSA GLOBAL:** A multiplicação de celulares, sensores industriais, câmeras urbanas, telemedicina e máquinas automatizadas saturava a capacidade das redes 4G, que não respondiam em tempo real nem suportavam milhares de objetos conectados por quarteirão.
> • **FATO INSTITUCIONAL (BRASIL E SÃO PAULO):** Após o **Leilão do 5G realizado pela Anatel em 2021**, o Brasil iniciou a limpeza da faixa de **3,5 GHz** — migrando antenas parabólicas antigas da **banda C para a banda Ku** via entidade **Gaispi / Siga Antenado** — para ativar o sinal 5G em capitais e cidades médias paulistas.
> • **CONSEQUÊNCIA MUNICIPAL (BIRIGUI E NOROESTE PAULISTA):** **Birigui** foi uma das primeiras cidades da Região Administrativa de Araçatuba a atualizar sua **Lei Municipal de Antenas** conforme as diretrizes da Anatel, abrindo caminho para o **5G** impulsionar a **Indústria 4.0 no Polo Calçadista Infantil** (automação de linhas, robótica e *e-commerce*), o **Agronegócio 4.0** no entorno rural e sistemas de **Cidade Inteligente** (semáforos, iluminação eficiente e monitoramento integrado ao **Muralha Connect**).

### 1. O que Muda de Verdade do 4G para o 5G (Um Pilar por Vez)

Para muita gente, "5G" parece apenas "internet mais rápida no celular para baixar vídeo". Na prática econômica e administrativa, essa é apenas uma terça parte da história. Pense no 5G como **três melhorias simultâneas** em uma avenida urbana:

1. **Velocidade de Dados muito Maior (Pista Expressa Ampla):**
   O 5G permite taxas de transmissão dezenas de vezes superiores às do 4G (chegando à casa dos gigabits por segundo em condições ideais). Isso facilita videoconferências pesadas, telemedicina em alta definição entre hospitais do interior e grandes centros médicos de São Paulo e o comércio digital pesado das indústrias.
2. **<mark class="hl-indigo">Latência Ultrabaixa</mark> (Tempo de Reação Instantâneo):**
   **O que é latência?** É o **atraso** (em milissegundos) entre você dar um clique ou um comando e o equipamento lá do outro lado responder. Imagine dirigir um carro por controle remoto olhando numa câmera com atraso de 1 segundo: quando você vê o poste e vira o volante, já bateu! No 4G a latência costuma ficar na casa de dezenas de milissegundos (ex.: 30–60 ms); no 5G puro ela cai para **cerca de 1 a poucos milissegundos**. É essa resposta quase instantânea que torna seguras cirurgias remotas, robôs sincronizados de fábrica e cruzamentos rodoviários inteligentes.
3. **<mark class="hl-emerald">Alta Densidade de Conexões</mark> (Capacidade de Estádio Lotado + Sensores):**
   Quem já foi a um grande evento ou show com 4G percebeu o celular "cair" mesmo com sinal cheio: a antena 4G suporta poucas dezenas de milhares de conexões por quilômetro quadrado e congestiona rápido. O 5G foi projetado para conectar **até cerca de 1 milhão de dispositivos por km²** ao mesmo tempo — permitindo não só celulares de pessoas, mas milhares de sensores minúsculos de água, energia, trânsito e máquinas conversando continuamente sem derrubar a rede.

---

### 2. 5G *Standalone* (SA) × *Non-Standalone* (NSA), Faixa 3,5 GHz e Lei de Antenas

Na prova de Atualidades/Conhecimentos Gerais, dois detalhes técnicos explicam por que a expansão do 5G dependeu de reformas em leis municipais como a de **Birigui**:

#### Detalhe 1: 5G NSA × 5G SA ("5G Puro")
- **5G NSA (*Non-Standalone* — Não Autônomo):** A operadora coloca novas antenas de rádio 5G, **mas ainda usa o "cérebro" (núcleo/core) antigo da rede 4G** por baixo. Melhora a velocidade, mas **não entrega** toda a latência ultrabaixa nem o controle avançado para fábricas e cirurgias.
- **5G SA (*Standalone* — Autônomo ou "5G Puro"):** Opera em faixa dedicada (especialmente **3,5 GHz** no Brasil) com **núcleo 100% 5G novo**. É aqui que entram a latência mínima, o fatiamento de rede (*network slicing*, reservando "faixa VIP" garantida para hospitais, defesa civil ou fábricas) e a IoT em escala massiva.

#### Detalhe 2: Por que limpar a faixa de 3,5 GHz (Banda C → Banda Ku)?
Antes do Leilão de 2021 da **Anatel**, a faixa de frequência de **3,5 GHz** (ideal para o 5G SA equilibrar velocidade e alcance) estava parcialmente ocupada por sinais antigos de TV aberta via **antenas parabólicas tradicionais (Banda C)**. Se o 5G ligasse nessa frequência, daria interferência na TV dessas famílias!
A solução imposta no edital da Anatel obrigou as operadoras vencedoras a financiar a **Gaispi** (Grupo de Acompanhamento da Implantação das Soluções para os Problemas de Interferência) e o programa **Siga Antenado**, substituindo gratuitamente parabólicas antigas de famílias inscritas no **CadÚnico** por kits digitais modernos na **Banda Ku** (outra faixa sem conflito), liberando o caminho para o 5G no interior paulista.

#### Detalhe 3: Por que o 5G precisa de MUITO mais Antenas (e de uma nova Lei Municipal)?
Na física das ondas de rádio, existe uma troca básica:
- **Frequências baixas** (ex.: 700 MHz no 4G) viajam longe e atravessam paredes facilmente, mas carregam menos dados.
- **Frequências altas** (como **3,5 GHz** no 5G) carregam uma avalanche de dados em altíssima velocidade, **mas têm alcance bem menor e perdem força em prédios e árvores**.

Consequência inevitável para as Prefeituras: para cobrir toda a cidade com 5G real, é preciso instalar **de 4 a 5 vezes mais antenas (muitas delas compactas, em postes ou topos de prédios)**. Leis municipais antigas dos anos 2000 impunham prazos lentos e exigências incompatíveis com antenas pequenas — por isso a atualização da **Lei Municipal de Antenas** em cidades como **Birigui** (seguindo a Lei Federal nº 13.116/2015 — Lei Geral das Antenas — e o modelo da Anatel) foi decisiva para destravar a chegada do sinal!

---

### 3. O Ecossistema Destravado pelo 5G (Um Conceito por Vez)

Agora ligamos a infraestrutura ao mundo real — especialmente ao que transforma a região de Birigui:

#### Aplicação A: Internet das Coisas (*IoT — Internet of Things*)
**O que é?** É a rede formada não por computadores ou celulares com pessoas digitando, mas por **objetos físicos do cotidiano equipados com sensores e chips** que medem dados e se comunicam pela internet sem intervenção manual constante.
*Exemplo:* um hidrômetro inteligente que detecta vazamento na rede do SAEB em tempo real ou sensores de temperatura dentro de uma câmara fria enviando alertas automáticos ao celular do técnico.

#### Aplicação B: Indústria 4.0 e Agronegócio 4.0 (Impacto Direto em Birigui e Noroeste Paulista)
Chama-se **4ª Revolução Industrial (Indústria 4.0)** a fusão entre máquinas industriais tradicionais e tecnologias digitais avançadas (**5G + IoT + Robótica + Inteligência Artificial + Computação em Nuvem**).
- Em **Birigui ("Capital Brasileira do Calçado Infantil"):** o 5G e a IoT permitem fábricas conectadas com monitoramento de linhas de corte/injeção em tempo real, redução de desperdício de matéria-prima (SOLA, EVA, tecidos), logística automatizada de estoque e integração instantânea com grandes plataformas de **e-commerce** nacional e exportação.
- No **Noroeste Paulista (entorno rural de Birigui e Araçatuba):** o **Agro 4.0** usa drones de mapeamento, tratores guiados por GPS de alta precisão, coleiras inteligentes na pecuária leiteira/de corte e sensores de umidade do solo para economizar água na irrigação e otimizar a colheita da cana-de-açúcar e biocombustíveis.

#### Aplicação C: Cidades Inteligentes (*Smart Cities*) × Risco de Exclusão Digital
Uma <mark class="hl-sky">**Cidade Inteligente (*Smart City*)**</mark> usa tecnologia e conectividade para **melhorar a gestão pública, economizar recursos e reduzir impactos ambientais** para os moradores:
- **Iluminação pública inteligente (LED telegestionado):** reduz automaticamente o brilho em ruas vazias de madrugada, diminuindo a conta de luz da Prefeitura.
- **Semáforos inteligentes e videomonitoramento integrado:** adaptam o tempo do sinal verde ao fluxo real de carros (reduzindo congestionamentos e fumaça no centro) e reforçam sistemas de segurança urbana já vistos na Semana 06 (como a adesão de Birigui ao *Muralha Paulista / Muralha Connect* e câmeras 360° em pontos estratégicos).
- **Telemetria ambiental e hídrica:** sensores monitoram nível de reservatórios, vazamentos e focos de calor.

> [!WARNING]
> **O outro lado da moeda: Exclusão Digital!**
> A transição tecnológica nunca é neutra por si só. Sem pontos públicos de Wi-Fi gratuito, capacitação de cidadãos idosos/de baixa renda e acesso acessível à banda larga nas periferias e bairros rurais, o 5G e o Governo Digital podem **aprofundar a desigualdade socioespacial**, criando "ilhas de alta tecnologia" ao lado de famílias excluídas dos serviços básicos.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 2: COMO O 5G CONECTA INDÚSTRIA, CAMPO E CIDADE EM BIRIGUI</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 285" class="w-full h-auto" role="img" aria-label="Diagrama da infraestrutura 5G mostrando os 3 pilares técnicos, a limpeza da faixa 3,5 GHz e Lei de Antenas, e os impactos em Indústria 4.0 em Birigui, Agro 4.0 e Smart Cities">
    <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Arquitetura do 5G: Da Infraestrutura Física às Transformações no Interior Paulista</text>

    <!-- Coluna 1: Pilares -->
    <rect x="20" y="46" width="214" height="220" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="2" />
    <text x="127" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#3730a3">1. Os 3 Saltos do 5G</text>
    <rect x="34" y="82" width="186" height="50" rx="6" fill="#ffffff" stroke="#a5b4fc" />
    <text x="127" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#4f46e5">Velocidade Extrema</text>
    <text x="127" y="120" text-anchor="middle" font-size="10" fill="#475569">Dados pesados sem engasgos</text>
    <rect x="34" y="142" width="186" height="50" rx="6" fill="#ffffff" stroke="#a5b4fc" />
    <text x="127" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#4f46e5">Latência Ultrabaixa</text>
    <text x="127" y="180" text-anchor="middle" font-size="10" fill="#475569">Atraso de ~1 ms (tempo real)</text>
    <rect x="34" y="202" width="186" height="50" rx="6" fill="#ffffff" stroke="#a5b4fc" />
    <text x="127" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="#4f46e5">Alta Densidade (IoT)</text>
    <text x="127" y="240" text-anchor="middle" font-size="10" fill="#475569">Até 1 milhão dispositivos/km²</text>

    <!-- Seta 1->2 -->
    <path d="M 239 156 L 263 156" stroke="#64748b" stroke-width="2.5" />
    <polygon points="270,156 261,151 261,161" fill="#64748b" />

    <!-- Coluna 2: Viabilização -->
    <rect x="273" y="46" width="214" height="220" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="2" />
    <text x="380" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">2. Como Chega às Cidades</text>
    <rect x="287" y="84" width="186" height="52" rx="6" fill="#ffffff" stroke="#fcd34d" />
    <text x="380" y="103" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">Limpeza do 3,5 GHz</text>
    <text x="380" y="121" text-anchor="middle" font-size="10" fill="#475569">Parabólica Banda C → Banda Ku</text>
    <rect x="287" y="144" width="186" height="52" rx="6" fill="#ffffff" stroke="#fcd34d" />
    <text x="380" y="163" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">5G SA ("Puro") × NSA</text>
    <text x="380" y="181" text-anchor="middle" font-size="10" fill="#475569">Núcleo próprio = rede crítica</text>
    <rect x="287" y="204" width="186" height="50" rx="6" fill="#fef3c7" stroke="#f59e0b" />
    <text x="380" y="223" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Lei Municipal de Antenas</text>
    <text x="380" y="241" text-anchor="middle" font-size="10" fill="#78350f">Birigui pioneira na região!</text>

    <!-- Seta 2->3 -->
    <path d="M 492 156 L 516 156" stroke="#64748b" stroke-width="2.5" />
    <polygon points="523,156 514,151 514,161" fill="#64748b" />

    <!-- Coluna 3: Aplicações -->
    <rect x="526" y="46" width="214" height="220" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2" />
    <text x="633" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">3. Transformação Regional</text>
    <rect x="540" y="82" width="186" height="54" rx="6" fill="#d1fae5" stroke="#059669" />
    <text x="633" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Indústria 4.0 (Birigui)</text>
    <text x="633" y="120" text-anchor="middle" font-size="10" fill="#047857">Calçados c/ IoT, robótica e vendas</text>
    <rect x="540" y="144" width="186" height="52" rx="6" fill="#ffffff" stroke="#a7f3d0" />
    <text x="633" y="163" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Agro 4.0 (Noroeste SP)</text>
    <text x="633" y="181" text-anchor="middle" font-size="10" fill="#475569">Drones, irrigação e manejo preciso</text>
    <rect x="540" y="204" width="186" height="50" rx="6" fill="#ffffff" stroke="#a7f3d0" />
    <text x="633" y="223" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Smart Cities + Inclusão</text>
    <text x="633" y="241" text-anchor="middle" font-size="10" fill="#475569">Luz LED, trânsito e telemetria</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 2**
> 1. O **5G** supera o 4G em **3 pilares**: velocidade altíssima, **latência ultrabaixa** (atraso próximo de 1 ms para resposta em tempo real) e **alta densidade** (até ~1 milhão de dispositivos por km², viabilizando a **IoT**).
> 2. O **5G puro (SA)** usa faixa dedicada (**3,5 GHz**) e núcleo próprio, exigindo migrar parabólicas da **banda C para a banda Ku** (Siga Antenado/Anatel) e instalar **mais antenas**, tornando decisiva a atualização da **Lei Municipal de Antenas** (como fez Birigui).
> 3. Na prática regional, o 5G habilita a **Indústria 4.0** no polo calçadista biriguiense, o **Agro 4.0** e **Cidades Inteligentes** (iluminação, trânsito e segurança) — exigindo políticas de inclusão digital para não ampliar desigualdades.

---

### 🛑 Checkpoints do Eixo 2 (Fixação Imediata)

### Questão 04
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Para preparar a infraestrutura urbana à ativação da rede 5G na faixa de 3,5 GHz, municípios do interior paulista precisaram adequar suas legislações locais de instalação de antenas de telecomunicações. A razão física e operacional que explica a necessidade de ampliar a quantidade de estações transmissoras em comparação com o 4G tradicional é que:

(A) As frequências mais altas utilizadas no 5G transportam grande volume de dados, porém possuem menor alcance e sofrem maior atenuação por obstáculos.
(B) As ondas eletromagnéticas da rede 5G percorrem distâncias continentais com uma única torre central, dispensando equipamentos em postes urbanos.
(C) A tecnologia 5G funciona exclusivamente em áreas rurais desabitadas, pois os edifícios urbanos absorvem e amplificam o sinal automaticamente.
(D) O compartilhamento da banda C entre antenas parabólicas antigas e transmissores de celulares aumenta o alcance do sinal 5G sem necessidade de ajustes.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Frequências maiores (como os **3,5 GHz** do 5G) permitem altíssima taxa de transmissão de dados, mas têm menor penetração e menor raio de cobertura diante de paredes e árvores — exigindo uma malha bem mais densa de pequenas antenas e leis municipais ágeis.
- **(B) INCORRETA:** É exatamente o oposto: uma única torre longe não cobre a cidade em 3,5 GHz; são necessárias 4 a 5 vezes mais antenas menores.
- **(C) INCORRETA:** O 5G atua fortemente em centros urbanos densos justamente pela alta densidade de conexões (até ~1 milhão/km²), embora precise de mais antenas para contornar obstáculos físicos.
- **(D) INCORRETA:** A ocupação da banda C por parabólicas causava **interferência** no 3,5 GHz, motivo pelo qual a Gaispi/Siga Antenado promoveu a migração para a **banda Ku**.
</details>

### Questão 05
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Em um projeto de modernização fabril e urbana em Birigui, uma empresa do setor de calçados infantis pretende interligar robôs de corte automatizado em tempo real com sensores de estoque e câmeras de inspeção, exigindo resposta instantânea sem falhas de sincronização. Considerando os parâmetros técnicos das redes móveis atuais, essa aplicação depende criticamente de:

(A) Latência ultrabaixa e alta densidade de dispositivos conectáveis típicas do 5G Standalone (SA).
(B) Latência elevada e dependência exclusiva de antenas parabólicas analógicas na banda C de satélite.
(C) Rede 5G Non-Standalone (NSA) limitada a uma conexão por quarteirão e operada apenas em núcleo 3G.
(D) Substituição completa de sistemas conectados por fichas manuais de papel para reduzir consumo elétrico.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Robôs sincronizados e dezenas de sensores em uma fábrica de **Indústria 4.0** dependem de **latência ultrabaixa** (atraso mínimo entre comando e execução) e **alta densidade de conexões (IoT)**, entregues plenamente pelo **5G puro / Standalone (SA)** com núcleo próprio 5G.
- **(B) INCORRETA:** Latência *elevada* significa atraso grande (que comprometeria robôs em tempo real), e banda C era o sistema antigo de parabólicas desocupado para o 5G.
- **(C) INCORRETA:** O 5G NSA apoia-se em núcleo **4G**, não 3G, e não se limita a uma conexão por quarteirão — além de não entregar toda a capacidade do SA.
- **(D) INCORRETA:** Contradiz a própria lógica da automação e da Indústria 4.0.
</details>

### Questão 06
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um programa municipal de **Cidades Inteligentes (*Smart Cities*)** apoiado por conectividade de alta velocidade e Internet das Coisas (IoT) permite à gestão pública executar ações sustentáveis e eficientes. Assinale a alternativa que apresenta uma aplicação **INCOMPATÍVEL** com o conceito autêntico de Cidade Inteligente:

(A) Instalação de luminárias LED com sensores capazes de regular o consumo conforme o movimento nas vias públicas.
(B) Uso de semáforos inteligentes que ajustam ciclos de acordo com o volume de tráfego para reduzir congestionamentos.
(C) Monitoramento remoto por telemetria da rede de abastecimento de água para detectar vazamentos rapidamente.
(D) Digitalização obrigatória de serviços essenciais com fechamento de canais presenciais para cidadãos sem internet.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) INCOMPATÍVEL (Gabarito):** Uma verdadeira Cidade Inteligente coloca o cidadão no centro e reduz desigualdades; excluir populações sem internet ou sem letramento digital fechando todo atendimento presencial gera **exclusão digital** e viola os princípios do Governo Digital (Lei nº 14.129/2021).
- **(A), (B) e (C) CORRETAS / COMPATÍVEIS:** São exemplos clássicos de *Smart Cities* integrando IoT, eficiência energética, mobilidade urbana e saneamento inteligente.
</details>

---

## EIXO 3: Desenvolvimento Sustentável, Agenda 2030 (ODS) e Economia Circular

> [!ESCALAS] MÉTODO DIDÁTICO: CAUSA ➔ FATO ➔ CONSEQUÊNCIA (3 ESCALAS)
> • **CAUSA GLOBAL:** Durante quase dois séculos desde a Revolução Industrial, o modelo econômico tratou os recursos da natureza como infinitos (*extrair → produzir → usar → jogar fora*), gerando escassez hídrica, perda de biodiversidade, montanhas de lixo e degradação dos ecossistemas.
> • **FATO INSTITUCIONAL (MUNDO E BRASIL):** A ONU consolidou o conceito de **Desenvolvimento Sustentável** (Relatório Brundtland, **1987**, e **Rio-92**), lançou em 2015 a **Agenda 2030 com 17 ODS**, enquanto o Brasil instituiu a **Política Nacional de Resíduos Sólidos (Lei nº 12.305/2010)** com **logística reversa** e inseriu o desenvolvimento nacional sustentável como objetivo expresso nas licitações (**Lei nº 14.133/2021**).
> • **CONSEQUÊNCIA MUNICIPAL (SÃO PAULO E BIRIGUI):** O Estado de São Paulo estimula as prefeituras pelo programa **Município VerdeAzul (PMVA)**, e cidades industriais médias como **Birigui** combinam **gestão de resíduos sólidos, reciclagem de aparas calçadistas (EVA, borracha, tecidos), compras públicas sustentáveis e educação ambiental** para crescer economicamente sem destruir o ambiente local.

### 1. Evolução Histórica e Conceito Exato de Desenvolvimento Sustentável

Durante muito tempo, confundiu-se **crescimento econômico** (apenas aumentar o PIB e fabricar mais mercadorias) com **desenvolvimento** (melhorar qualidade de vida com justiça social e preservação ambiental). A mudança de mentalidade ocorreu em **quatro grandes conferências/marcos da ONU** que aparecem o tempo todo em prova — vamos entendê-los em linha cronológica:

1. **Conferência de Estocolmo (1972, Suécia):** Foi a **1ª grande conferência mundial da ONU sobre meio ambiente**. Acendeu o sinal vermelho pela primeira vez, expondo o choque entre países desenvolvidos (preocupados com poluição) e países em desenvolvimento (como o Brasil à época, que temiam freios à industrialização). Criou o **PNUMA** (Programa das Nações Unidas para o Meio Ambiente).
2. **Relatório Brundtland — *"Nosso Futuro Comum"* (1987):** Elaborado pela comissão da ONU presidida pela primeira-ministra norueguesa Gro Harlem Brundtland, cunhou a definição clássica mundial de <mark class="hl-emerald">**Desenvolvimento Sustentável**</mark>:
   > *"Desenvolvimento sustentável é aquele que atende às necessidades do presente sem comprometer a capacidade de as futuras gerações atenderem às suas próprias necessidades."*
   Repare na lógica de solidariedade entre gerações: usar recursos hoje com responsabilidade para que nossos filhos e netos não recebam um planeta esgotado!
3. **Eco-92 / Rio-92 (1992, Rio de Janeiro):** Consagrou o conceito mundialmente, aprovou a **Agenda 21** (plano de ação sustentável em nível global, nacional e local) e deu origem às grandes convenções climáticas e de biodiversidade (**UNFCCC** — que originou as COPs do Clima — e Convenção da Diversidade Biológica).
4. **Rio+20 (2012, Rio de Janeiro):** Vinte anos após a Eco-92, discutiu a transição para a **Economia Verde** e lançou as bases para construir os **ODS**.

---

### 2. O Tripé da Sustentabilidade, ESG e a Armadilha do *Greenwashing*

Muita gente pensa que "sustentabilidade" fala apenas de árvores e reciclagem. **Erro grave em prova!** O conceito oficial apoia-se em **três pilares inseparáveis** (*Triple Bottom Line*, formulado por John Elkington):

1. **Pilar Ambiental (Planeta):** preservar ecossistemas, economizar água e energia, reduzir emissão de poluentes e destinar resíduos corretamente.
2. **Pilar Social (Pessoas):** garantir direitos humanos, condições dignas de trabalho, redução da pobreza, educação, saúde e inclusão comunitária.
3. **Pilar Econômico (Prosperidade/Viabilidade):** gerar renda, emprego, inovação e equilíbrio financeiro — porque um projeto "verde" que dá prejuízo perpétuo ou fecha fábricas sem alternativa não se sustenta ao longo do tempo!

E na gestão pública municipal, como fica a famosa dúvida (cobrada pela banca ACCESS na UFFS 2026!): *"Gastar mais no começo com papel reciclado, digitalização ou lâmpada LED não fere o princípio da economicidade?"*
**NÃO!** Conforme a visão contemporânea de gestão pública sustentável (e a Nova Lei de Licitações — **Lei nº 14.133/2021**), a **economicidade real analisa o ciclo de vida completo** — ou seja, considera custos imediatos **junto com a economia de médio e longo prazo e os ganhos ambientais e sociais** (menos papel, menos lixo, menor conta de energia)!

#### ESG e *Greenwashing* (Dois termos em alta nas bancas!)
- **<mark class="hl-indigo">ESG</mark> (*Environmental, Social and Governance* — Ambiental, Social e Governança):** É a evolução prática da sustentabilidade no mundo das empresas e fundos de investimento. Mede se uma instituição cuida do **meio ambiente** (`E`), trata bem **trabalhadores e comunidade** (`S`) e pratica **ética, transparência e combate à corrupção** (`G`).
- **<mark class="hl-rose">*Greenwashing*</mark> ("Lavagem Verde" ou Maquiagem Verde):** É a **propaganda enganosa ambiental**! Acontece quando uma empresa ou instituição cola um selo verde bonito, muda a embalagem para cor parda ou faz discurso ecológico de fachada **para esconder práticas altamente poluidoras ou antiéticas** sem mudar seu processo real.

---

### 3. Agenda 2030 e os 17 ODS da ONU (2015–2030)

Em 2015, os 193 países-membros da ONU aprovaram a **Agenda 2030**, um plano global com **17 Objetivos de Desenvolvimento Sustentável (ODS)** desdobrados em **169 metas** para transformar o mundo até **2030**.

**Qual foi a grande novidade dos ODS frente aos antigos ODM (Objetivos de Desenvolvimento do Milênio, 2000–2015)?**
Os ODM focavam quase apenas em países pobres. Já os **17 ODS são UNIVERSAIS** — valem para países ricos e pobres, e descem até a **escala das Prefeituras**! Para o cargo de Oficial Administrativo em Birigui, os ODS mais conectados à rotina municipal são:
- **ODS 6:** Água potável e saneamento.
- **ODS 7:** Energia limpa e acessível.
- **ODS 9:** Indústria, inovação e infraestrutura (5G e Indústria 4.0).
- **ODS 11:** Cidades e comunidades sustentáveis (mobilidade, resíduos urbanos, áreas verdes).
- **ODS 12:** Consumo e produção responsáveis (**Economia Circular** e compras públicas sustentáveis).
- **ODS 13:** Ação contra a mudança global do clima (ponte direta com o Eixo 4!).

---

### 4. Economia Linear × Economia Circular, PNRS e Município VerdeAzul

Para entender por que o lixo virou recurso estratégico nas prefeituras e fábricas modernas, compare dois jeitos opostos de produzir bens:

* **<mark class="hl-rose">Economia Linear</mark> (Extrair ➔ Produzir ➔ Usar ➔ Descartar):** Como uma linha reta que termina no lixo. Você tira borracha/plástico, fabrica um calçado ou copo descartável, usa por pouco tempo e joga no aterro sanitário. Gera escassez na ponta inicial e lota aterros na ponta final.
* **<mark class="hl-emerald">Economia Circular</mark> (Ciclo Fechado de Reaproveitamento):** Desenha o produto já pensando em como ele será **reduzido, reutilizado, reparado, remanufaturado ou reciclado** continuamente, transformando o antigo "resíduo" em matéria-prima de um novo ciclo!

No Brasil, a lei que obriga municípios e empresas a organizar esse fluxo chama-se **PNRS — Política Nacional de Resíduos Sólidos (Lei Federal nº 12.305/2010)**, com dois conceitos-chave de prova:
1. **Ordem de prioridade obrigatória na gestão de resíduos:** 1º **Não geração** $\to$ 2º **Redução** $\to$ 3º **Reutilização** $\to$ 4º **Reciclagem** $\to$ 5º **Tratamento** $\to$ 6º **Disposição final ambientalmente adequada apenas dos REJEITOS** (o que não serve mais para nada, em aterro sanitário — jamais lixão a céu aberto!).
2. **<mark class="hl-sky">Logística Reversa</mark> e Responsabilidade Compartilhada:** Fabricantes, importadores, distribuidores e comerciantes precisam estruturar sistemas para **recolher de volta** produtos após o uso pelo consumidor (como pilhas, baterias, pneus, óleos lubrificantes, lâmpadas e eletroeletrônicos), em parceria com os catadores e municípios.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>SUSTENTABILIDADE E ECONOMIA CIRCULAR NAS 3 ESCALAS (BRASIL ↔ SP ↔ BIRIGUI)</span>
    </div>
    <span class="edu-comp-badge">Aplicação Concreta</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-indigo">Marco Legal Federal</mark></span>
    <span><mark class="hl-sky">Política Estadual Paulista</mark></span>
    <span><mark class="hl-emerald">Realidade em Birigui</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">PNRS (Lei nº 12.305/2010) e Lei nº 14.133/2021</mark> exigem logística reversa, fim de lixões e compras públicas sustentáveis.</div>
      <div class="edu-ex-note">Na Prefeitura, o setor de compras avalia eficiência energética, menor geração de resíduos e ciclo de vida completo do bem contratado.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">Em São Paulo, o <mark class="hl-sky">Programa Município VerdeAzul (PMVA)</mark> da SEMIL avalia as prefeituras em <strong>10 diretrizes ambientais</strong>.</div>
      <div class="edu-ex-note">Cobre saneamento, resíduos sólidos, biodiversidade, arborização urbana, qualidade do ar e adaptação climática — dando pontuação e certificação estadual.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">No <mark class="hl-emerald">Polo Calçadista de Birigui</mark>, sobras de corte de EVA, PVC, borracha e têxteis entram na economia circular.</div>
      <div class="edu-ex-note">Em vez de irem para o aterro, aparas industriais retornam moídas para novos solados, tapetes ou subprodutos industriais, somando-se à coleta seletiva e educação ambiental no PMVA local.</div>
    </div>
  </div>
</div>

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 3: DO TRIPÉ DA SUSTENTABILIDADE À ECONOMIA CIRCULAR E ODS</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 295" class="w-full h-auto" role="img" aria-label="Diagrama comparando Economia Linear e Economia Circular ao lado do Tripé da Sustentabilidade e da linha do tempo histórica 1972 a 2030">
    <rect x="0" y="0" width="760" height="295" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Sustentabilidade: Linha do Tempo, Os 3 Pilares e a Virada Circular</text>

    <!-- Barra Timeline Superior -->
    <rect x="20" y="40" width="720" height="58" rx="9" fill="#eef2ff" stroke="#818cf8" stroke-width="1.5" />
    <line x1="60" y1="62" x2="700" y2="62" stroke="#4f46e5" stroke-width="2" />
    <circle cx="95" cy="62" r="6" fill="#4f46e5" /><text x="95" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">1972 Estocolmo</text>
    <circle cx="245" cy="62" r="6" fill="#4f46e5" /><text x="245" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">1987 Brundtland</text>
    <circle cx="395" cy="62" r="6" fill="#059669" /><text x="395" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">1992 Rio-92</text>
    <circle cx="535" cy="62" r="6" fill="#0284c7" /><text x="535" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#075985">2010 PNRS / 2012 Rio+20</text>
    <circle cx="670" cy="62" r="6" fill="#d97706" /><text x="670" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">2015–2030 17 ODS</text>

    <!-- Esquerda: Tripé + ESG -->
    <rect x="20" y="112" width="320" height="166" rx="10" fill="#f0fdf4" stroke="#10b981" stroke-width="2" />
    <text x="180" y="134" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">Tripé (Triple Bottom Line) + ESG</text>
    <rect x="34" y="148" width="90" height="68" rx="7" fill="#d1fae5" stroke="#059669" />
    <text x="79" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Ambiental</text>
    <text x="79" y="187" text-anchor="middle" font-size="9.5" fill="#047857">Água, clima</text>
    <text x="79" y="201" text-anchor="middle" font-size="9.5" fill="#047857">e resíduos</text>
    <rect x="135" y="148" width="90" height="68" rx="7" fill="#e0f2fe" stroke="#0284c7" />
    <text x="180" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">Social</text>
    <text x="180" y="187" text-anchor="middle" font-size="9.5" fill="#0369a1">Trabalho digno</text>
    <text x="180" y="201" text-anchor="middle" font-size="9.5" fill="#0369a1">e equidade</text>
    <rect x="236" y="148" width="90" height="68" rx="7" fill="#fef3c7" stroke="#d97706" />
    <text x="281" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Econômico</text>
    <text x="281" y="187" text-anchor="middle" font-size="9.5" fill="#b45309">Renda e</text>
    <text x="281" y="201" text-anchor="middle" font-size="9.5" fill="#b45309">ciclo de vida</text>
    <rect x="34" y="226" width="292" height="40" rx="6" fill="#ffffff" stroke="#a7f3d0" />
    <text x="180" y="243" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">ESG = Ambiental + Social + Governança ética</text>
    <text x="180" y="258" text-anchor="middle" font-size="10" fill="#9f1239">Alerta: Greenwashing = maquiagem verde enganosa</text>

    <!-- Direita: Linear x Circular -->
    <rect x="356" y="112" width="384" height="166" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="2" />
    <text x="548" y="134" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">Economia Linear × Economia Circular</text>

    <!-- Linear -->
    <rect x="372" y="146" width="352" height="44" rx="7" fill="#fff1f2" stroke="#fda4af" />
    <text x="548" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">MODELO LINEAR: Extrair ➔ Produzir ➔ Usar ➔ Lixo</text>
    <text x="548" y="180" text-anchor="middle" font-size="10" fill="#be123c">Desperdiça recursos e sobrecarrega aterros sanitários</text>

    <!-- Circular -->
    <rect x="372" y="198" width="352" height="68" rx="7" fill="#ecfdf5" stroke="#10b981" />
    <text x="548" y="217" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">MODELO CIRCULAR: Ciclo Fechado (PNRS &amp; PMVA)</text>
    <text x="548" y="236" text-anchor="middle" font-size="10.5" fill="#047857">Produzir ➔ Usar ➔ Reutilizar / Reciclar / Logística Reversa ↺</text>
    <text x="548" y="254" text-anchor="middle" font-size="10" fill="#065f46">Reaproveita aparas calçadistas em Birigui + Compras Sustentáveis</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 3**
> 1. O **Desenvolvimento Sustentável** (Brundtland, 1987) busca atender o presente sem comprometer as futuras gerações, equilibrando o **tripé ambiental, social e econômico** (e não apenas ecologia) — e é plenamente compatível com a **economicidade pública** no longo prazo.
> 2. A **Agenda 2030 (17 ODS)** é universal para todos os países e municípios; no mundo corporativo, essa cobrança aparece no padrão **ESG**, enquanto a falsa propaganda ambiental sem mudança real chama-se ***greenwashing***.
> 3. A **Economia Circular** e a **PNRS (Lei nº 12.305/2010)** priorizam não gerar, reduzir, reutilizar e reciclar (com **logística reversa**) antes de mandar apenas rejeitos ao aterro — linha incentivada em São Paulo pelo **Município VerdeAzul (PMVA)** e aplicada em Birigui às aparas industriais e compras públicas.

---

### 🛑 Checkpoints do Eixo 3 (Fixação Imediata)

### Questão 07
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Ao revisar o relatório anual de gestão ambiental e responsabilidade social apresentado por uma empresa candidata a fornecer materiais à Prefeitura, o servidor Rodrigo percebeu que a fornecedora exaltava o uso de embalagens verdes com frases ecológicas genéricas, enquanto ocultava o descarte irregular de solventes industriais sem tratamento. Essa prática enganosa de marketing denomina-se:

(A) Logística reversa aplicada à cadeia industrial de suprimentos.
(B) *Greenwashing*, caracterizado pela simulação de responsabilidade socioambiental.
(C) *Triple Bottom Line*, baseado no equilíbrio entre lucro e preservação.
(D) Economia circular integrada à Política Nacional de Resíduos Sólidos.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** ***Greenwashing*** ("lavagem verde") ocorre exatamente quando empresas ou instituições adotam estética e discurso ambiental enganosos para parecer sustentáveis sem transformar seus processos reais.
- **(A) INCORRETA:** Logística reversa é o mecanismo real e legal (PNRS) de coleta e devolução de produtos pós-consumo ao setor produtivo para reaproveitamento ou destinação segura.
- **(C) INCORRETA:** *Triple Bottom Line* é o tripé legítimo da sustentabilidade (Ambiental, Social e Econômico).
- **(D) INCORRETA:** Economia circular fecha o ciclo produtivo para evitar desperdícios e danos ambientais, o oposto da conduta descrita.
</details>

### Questão 08
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Considerando a **Política Nacional de Resíduos Sólidos (Lei nº 12.305/2010)** e os princípios da **Economia Circular** na rotina administrativa municipal e industrial de cidades médias como Birigui, assinale a alternativa **CORRETA**:

(A) A legislação prioriza primeiramente o envio direto aos lixões a céu aberto antes de qualquer tentativa de reutilização ou reciclagem.
(B) O conceito de economia circular restringe-se ao descarte rápido após um único ciclo de uso, acelerando a extração de matéria-prima virgem.
(C) A ordem de prioridade da gestão prevê não geração, redução, reutilização e reciclagem, destinando-se a aterros sanitários apenas os rejeitos.
(D) A logística reversa transfere exclusivamente às prefeituras municipais o custo pelo recolhimento de pneus, pilhas, baterias e lâmpadas descartadas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** O art. 9º da PNRS (Lei nº 12.305/2010) estabelece a hierarquia: **não geração, redução, reutilização, reciclagem, tratamento dos resíduos sólidos e disposição final ambientalmente adequada dos rejeitos** (apenas o que não pode mais ser aproveitado vai ao aterro sanitário).
- **(A) INCORRETA:** Os lixões a céu aberto são ilegais; a disposição final adequada de rejeitos ocorre em **aterros sanitários** após esgotar as etapas anteriores.
- **(B) INCORRETA:** Descreve a economia **linear** (*extrair-produzir-usar-descartar*), exatamente o contrário da economia circular.
- **(D) INCORRETA:** A logística reversa vincula diretamente **fabricantes, importadores, distribuidores e comerciantes** (responsabilidade compartilhada pelo ciclo de vida dos produtos).
</details>

### Questão 09
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Instituída pela ONU em 2015 como sucessora dos Objetivos de Desenvolvimento do Milênio (ODM), a **Agenda 2030** reúne **17 Objetivos de Desenvolvimento Sustentável (ODS)**. No tocante ao papel dos municípios brasileiros e de programas estaduais como o **Município VerdeAzul (PMVA)** paulista, é **CORRETO** afirmar que os ODS:

(A) Possuem alcance universal para todos os países e permitem desdobramento local em saneamento, inovação industrial, cidades sustentáveis e ação climática.
(B) Aplicam-se exclusivamente às nações de baixíssima renda na África e na Ásia, ficando estados e municípios brasileiros isentos de metas locais.
(C) Substituíram definitivamente o tripé social, ambiental e econômico por metas puramente financeiras de ampliação de receitas fiscais imediatas.
(D) Proíbem os governos estaduais de criar indicadores próprios de avaliação municipal em áreas como arborização urbana e tratamento de esgoto.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Diferentemente dos antigos ODM, os **17 ODS da Agenda 2030** são **universais** (todos os países devem persegui-los) e dialogam diretamente com políticas municipais — como saneamento (ODS 6), indústria e inovação (ODS 9), cidades sustentáveis (ODS 11), consumo circular (ODS 12) e ação climática (ODS 13), espelhados nas diretrizes do PMVA em São Paulo.
- **(B) INCORRETA:** Esse era um limite histórico superado pelos ODS, cuja agenda é global e territorializada até os municípios.
- **(C) INCORRETA:** Os ODS aprofundam exatamente a integração entre as dimensões social, ambiental e econômica.
- **(D) INCORRETA:** Programas como o **Município VerdeAzul** da SEMIL em São Paulo fortalecem e monitoram exatamente indicadores locais compatíveis com os ODS.
</details>

---

## EIXO 4: Mudanças Climáticas, Acordo de Paris e a COP30 em Belém/PA (2025)

> [!ESCALAS] MÉTODO DIDÁTICO: CAUSA ➔ FATO ➔ CONSEQUÊNCIA (3 ESCALAS)
> • **CAUSA GLOBAL:** O acúmulo acelerado de Gases de Efeito Estufa (GEE) na atmosfera — pela queima de combustíveis fósseis no mundo e pelo desmatamento/agropecuária — intensifica o retenção de calor na Terra, provocando ondas de calor mais frequentes, secas extremas e chuvas concentradas devastadoras.
> • **FATO INSTITUCIONAL (MUNDO E BRASIL):** Do **Protocolo de Kyoto (1997)** avançou-se ao **Acordo de Paris (COP21, 2015)**, em que cada país assume metas próprias (**NDCs**) para tentar limitar o aquecimento global a **1,5 °C**; dez anos depois, em **novembro de 2025**, o Brasil sediou a histórica **COP30 em Belém/PA**, aprovando o **Pacote de Belém** (29 decisões, 59 Indicadores de Adaptação, triplicação do financiamento de adaptação até 2035, Mecanismo de Transição Justa e o lançamento/agenda do fundo florestal **TFFF**).
> • **CONSEQUÊNCIA MUNICIPAL (SÃO PAULO E BIRIGUI):** Em escala estadual, São Paulo conduz o **PAC Net Zero 2050** (neutralidade climática estadual), o **PEARC** (adaptação) e operações como **SP Sem Fogo** frente ao avanço de **estiagens e queimadas no interior paulista**; na escala de **Birigui**, o município enfrenta ondas de calor intensas, baixa umidade no inverno e chuvas torrenciais de verão, exigindo arborização urbana, proteção do **Córrego Biriguizinho**, drenagem e adesão às metas climáticas do **Município VerdeAzul**.

### 1. Efeito Estufa Natural × Aquecimento Global Antrópico (Sem Confusão!)

A primeira pegadinha básica de prova está na diferença entre **Efeito Estufa** e **Aquecimento Global**. Vamos desmontar com uma analogia visual perfeita:

* **<mark class="hl-emerald">Efeito Estufa Natural (O Cobertor Benéfico):</mark>** A Terra recebe luz solar e irradia calor de volta para o espaço. Alguns gases naturais da atmosfera funcionam como o **vidro de uma estufa ou um cobertor fino**: deixam a luz entrar e seguram parte do calor, mantendo a temperatura média do planeta em confortáveis **+15 °C**. **Sem o Efeito Estufa natural, a Terra seria um bloco de gelo (-18 °C) sem vida humana!**
* **<mark class="hl-rose">Aquecimento Global Antrópico (O Cobertor Grosso Demais):</mark>** Desde a Revolução Industrial, atividades humanas (*antrópicas*) jogam bilhões de toneladas extras de **Gases de Efeito Estufa (GEE)** na atmosfera — engrossando demais esse cobertor. O calor fica preso e a temperatura média global sobe rápido, desregulando o clima (**mudanças climáticas** e aumento de **eventos extremos**: secas prolongadas, ondas de calor mortais, enchentes históricas e ciclones mais fortes).

#### Conheça os 3 Principais Gases e o Perfil Único do Brasil!
1. **Dióxido de Carbono ($\text{CO}_2$):** É o mais abundante entre os gases emitidos pelo homem; vem principalmente da queima de **petróleo, carvão e gás natural** no mundo — e, no Brasil, especialmente das **queimadas e desmatamento (mudança no uso da terra)**.
2. **Metano ($\text{CH}_4$):** Permanece menos tempo no ar que o $\text{CO}_2$, mas **retém dezenas de vezes mais calor no curto prazo**! Tem grande peso na **fermentação entérica do gado (pecuária)**, cultivo alagado e decomposição de lixo orgânico em lixões/aterros sem captação de gás.
3. **Óxido Nitroso ($\text{N}_2\text{O}$):** Ligado ao uso intensivo de fertilizantes nitrogenados na agricultura e processos industriais.

> [!IMPORTANT]
> **O Perfil Específico das Emissões Brasileiras (Diferença que cai em prova!):**
> Na China, nos Estados Unidos e na Europa, cerca de 75% a 80% das emissões vêm da **energia/queima de combustíveis fósseis** (carvão em usinas térmicas e transporte). Já no **Brasil**, graças à nossa matriz elétrica majoritariamente renovável (Semana 05), as maiores fatias históricas de emissão vêm de **Mudança no Uso da Terra / Desmatamento (Amazônia e Cerrado)** e da **Agropecuária** — seguidas depois pelo setor de energia/transportes! Quem confirma esses diagnósticos globais com relatórios periódicos é o **IPCC** (*Painel Intergovernamental sobre Mudanças Climáticas*, ligado à ONU).

---

### 2. Mitigação × Adaptação × Justiça Climática e Transição Justa

Na gestão climática internacional e na COP30, existem **dois verbos de ação** e **um princípio social** que você precisa diferenciar sem hesitar:

1. **<mark class="hl-indigo">Mitigação</mark> (Atacar a CAUSA — diminuir o problema):** São medidas para **reduzir as emissões de GEE** na fonte ou capturar carbono da atmosfera.
   *Exemplos:* trocar diesel por etanol/ônibus elétrico, combater desmatamento, instalar usinas solares e trocar lâmpadas comuns por LED.
2. **<mark class="hl-sky">Adaptação</mark> (Lidar com os EFEITOS já inevitáveis):** Mesmo se zerássemos emissões hoje, parte do aquecimento já está contratada. Adaptação é **preparar a cidade e a população para aguentar eventos extremos com menor dano**.
   *Exemplos:* ampliar galerias de drenagem contra enchentes no Córrego Biriguizinho, criar centros de acolhimento climatizados para idosos em ondas de calor, plantar árvores contra ilhas de calor e estruturar planos da Defesa Civil.
3. **<mark class="hl-emerald">Justiça Climática e Transição Justa</mark>:** Os países ricos industrializados emitiram a maior parte do carbono histórico desde o século XIX, mas **os países mais pobres e populações periféricas sofrem primeiro** com secas, fome e enchentes sem ter dinheiro para se adaptar. **Justiça Climática** cobra que quem mais poluiu ajude a financiar a adaptação dos vulneráveis; **Transição Justa** garante que a saída da economia fóssil não deixe trabalhadores e comunidades pobres desempregados e abandonados.

---

### 3. Do Protocolo de Kyoto (1997) ao Acordo de Paris (COP21, 2015)

Todo ano, os países signatários da Convenção do Clima da ONU (UNFCCC) reúnem-se na **COP (*Conferência das Partes*)**. Veja a virada crucial entre os dois grandes tratados climáticos:

| Aspecto | Protocolo de Kyoto (1997, vigor 2005) | Acordo de Paris (COP21, 2015) |
| :--- | :--- | :--- |
| **Quem tinha meta de redução?** | **Apenas países desenvolvidos** (Anexo I); países em desenvolvimento (como China, Índia e Brasil) não tinham metas obrigatórias de corte. | **UNIVERSAL (todos os países):** tanto ricos quanto em desenvolvimento assumem compromissos nacionais! |
| **Como funcionava a meta?** | Metas rígidas fixadas "de cima para baixo" (o que levou grandes emissores como os EUA a não ratificar). | Modelo flexível **"de baixo para cima"**: cada país apresenta sua própria **NDC** (*Contribuição Determinada Nacionalmente*), **revisada e ampliada periodicamente** (a cada 5 anos). |
| **Objetivo de temperatura** | Redução média pontual em torno de 5,2% frente a 1990 (2008–2012). | Manter o aquecimento global **bem abaixo de 2 °C** frente aos níveis pré-industriais, envidando esforços para limitar em **1,5 °C**. |

---

### 4. A Histórica COP30 em Belém/PA (Novembro de 2025): Avanços e Impasses Reais

Exatamente dez anos após Paris, o Brasil — pela primeira vez no coração da Amazônia, em **Belém (Pará)** — sediou em **novembro de 2025** a **COP30**, presidida pelo diplomata brasileiro **André Corrêa do Lago** e batizada de **"COP da Implementação"**. Como o tema é super recente e estratégico para provas de 2026+, anote os **resultados verificados do Pacote de Belém** (29 decisões aprovadas por consenso de 195 países):

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>RAIO-X DA COP30 EM BELÉM/PA (NOVEMBRO DE 2025)</span>
    </div>
    <span class="edu-comp-badge">Pacote de Belém</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-emerald">Avanços Aprovados (Consenso)</mark></span>
    <span><mark class="hl-indigo">Mecanismo Florestal Brasileiro</mark></span>
    <span><mark class="hl-rose">Impasses &amp; Vias Paralelas</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-emerald">Indicadores de Belém (Meta Global de Adaptação — GGA) + Financiamento Triplicado:</mark></div>
      <div class="edu-ex-note">Pela 1ª vez aprovaram-se <strong>59 indicadores voluntários</strong> para medir adaptação climática no mundo e o compromisso de <strong>triplicar os recursos de adaptação até 2035</strong> (em sintonia com a trilha rumo a 1,3 trilhão de dólares/ano pós-COP29 de Baku).</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-emerald">Mecanismo de Transição Justa + Comércio e Clima + Diálogo Veredas:</mark></div>
      <div class="edu-ex-note">Criou-se estrutura para proteger empregos e direitos sociais na descarbonização, abriu-se debate inédito entre tarifas comerciais e clima, e instituiu-se o <strong>Diálogo Veredas</strong> sobre fluxos financeiros.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">TFFF (*Tropical Forests Forever Facility* — Fundo Florestas Tropicais para Sempre):</mark></div>
      <div class="edu-ex-note">Grande proposta brasileira para captar capital soberano e privado e <strong>remunerar financeiramente países em desenvolvimento por hectare de floresta tropical mantida em pé</strong> — transformando preservação em ativo econômico permanente (complementado no Brasil pela demarcação de novas Terras Indígenas).</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose">Impasse nos Combustíveis Fósseis e Desmatamento ➔ Dois Mapas do Caminho Paralelos:</mark></div>
      <div class="edu-ex-note">Forte resistência de países exportadores de petróleo impediu cronograma formal obrigatório de fim dos fósseis no texto final por unanimidade; em resposta, a presidência brasileira estruturou <strong>dois mapas do caminho (*roadmaps*) paralelos</strong> fora do bloqueio do consenso (para afastamento dos fósseis e reversão do desmatamento até 2030).</div>
    </div>
  </div>
</div>

---

### 5. Clima em São Paulo e em Birigui (Noroeste Paulista)

Descendo a última escada territorial — do planeta até o município onde o Oficial Administrativo trabalha:

* **Estado de São Paulo (`PAC 2050`, `PEARC` e `SP Sem Fogo`):**
  O governo paulista (via SEMIL — Secretaria de Meio Ambiente, Infraestrutura e Logística) estruturou o **Plano de Ação Climática Net Zero 2050 (PAC 2050)** mirando emissões líquidas zero até 2050 (atuando em transportes, energia, indústria, agropecuária e resíduos) e o **Plano Estadual de Adaptação e Resiliência Climática (PEARC)** voltado a preparar cidades contra desastres hídricos e extremos térmicos.
  Para enfrentar o agravamento das **estiagens prolongadas e incêndios em pastagens, canaviais e matas do interior**, o estado opera as forças-tarefa **SP Sem Fogo** e **SP Sempre Alerta** (monitoramento por satélite + integração com Defesas Civis locais).
* **Birigui e Noroeste Paulista (Desafios Locais Reais):**
  Localizada no Planalto Ocidental em clima tropical com inverno seco bem marcado, Birigui sofre fortemente com **ondas de calor**, **baixa umidade crítica no período de estiagem**, fumaça de queimadas rurais/urbanas e chuvas intensas de verão. A atuação administrativa envolve cumprir as metas de adaptação climática, drenagem (como o manejo da bacia do **Córrego Biriguizinho** e Rio Baixotes), arborização urbana e qualidade do ar dentro do **Programa Município VerdeAzul (PMVA)**.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title">
      <span>DIAGRAMA VISUAL 4: GOVERNANÇA CLIMÁTICA EM 3 ESCALAS (COP30 ↔ SP ↔ BIRIGUI)</span>
    </div>
    <span class="edu-comp-badge">SVG Interativo</span>
  </div>
  <svg viewBox="0 0 760 285" class="w-full h-auto" role="img" aria-label="Diagrama em 3 escalas ligando a meta de 1,5 grau do Acordo de Paris e COP30 em Belém às metas Net Zero 2050 e SP Sem Fogo em São Paulo e à adaptação urbana em Birigui">
    <rect x="0" y="0" width="760" height="285" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Ação Climática Conectada: Do Acordo de Paris e COP30 até Birigui/SP</text>

    <!-- Escala 1: Global / Brasil -->
    <rect x="20" y="46" width="228" height="220" rx="10" fill="#eef2ff" stroke="#6366f1" stroke-width="2" />
    <text x="134" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#3730a3">Escala Global &amp; Brasil</text>
    <rect x="34" y="82" width="200" height="48" rx="6" fill="#ffffff" stroke="#a5b4fc" />
    <text x="134" y="101" text-anchor="middle" font-size="11" font-weight="700" fill="#4f46e5">Paris (2015) → COP30 (2025)</text>
    <text x="134" y="118" text-anchor="middle" font-size="10" fill="#475569">Meta 1,5 °C + NDCs periódicas</text>
    <rect x="34" y="138" width="200" height="58" rx="6" fill="#e0e7ff" stroke="#6366f1" />
    <text x="134" y="157" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">Pacote de Belém (COP30)</text>
    <text x="134" y="173" text-anchor="middle" font-size="10" fill="#3730a3">59 Indicadores + 3x Adaptação (2035)</text>
    <text x="134" y="187" text-anchor="middle" font-size="10" fill="#3730a3">Transição Justa + TFFF Florestas</text>
    <text x="134" y="220" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">Emissão Brasil: Desmatamento</text>
    <text x="134" y="235" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">e Agro &gt; Fósseis globais</text>

    <!-- Seta 1->2 -->
    <path d="M 253 156 L 273 156" stroke="#64748b" stroke-width="2.5" />
    <polygon points="280,156 271,151 271,161" fill="#64748b" />

    <!-- Escala 2: São Paulo -->
    <rect x="283" y="46" width="214" height="220" rx="10" fill="#f0f9ff" stroke="#0ea5e9" stroke-width="2" />
    <text x="390" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#075985">Escala Estadual (SP)</text>
    <rect x="297" y="84" width="186" height="52" rx="6" fill="#ffffff" stroke="#bae6fd" />
    <text x="390" y="103" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">PAC Net Zero 2050</text>
    <text x="390" y="121" text-anchor="middle" font-size="10" fill="#475569">Neutralidade GEE + PEARC</text>
    <rect x="297" y="144" width="186" height="56" rx="6" fill="#e0f2fe" stroke="#0284c7" />
    <text x="390" y="163" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">SP Sem Fogo / Sempre Alerta</text>
    <text x="390" y="180" text-anchor="middle" font-size="10" fill="#0369a1">Queimadas e estiagem no interior</text>
    <rect x="297" y="208" width="186" height="46" rx="6" fill="#ffffff" stroke="#bae6fd" />
    <text x="390" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">Município VerdeAzul (PMVA)</text>
    <text x="390" y="243" text-anchor="middle" font-size="10" fill="#475569">Induz metas nas prefeituras</text>

    <!-- Seta 2->3 -->
    <path d="M 502 156 L 522 156" stroke="#64748b" stroke-width="2.5" />
    <polygon points="529,156 520,151 520,161" fill="#64748b" />

    <!-- Escala 3: Birigui -->
    <rect x="532" y="46" width="208" height="220" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="2" />
    <text x="636" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">Escala Local (Birigui)</text>
    <rect x="546" y="84" width="180" height="54" rx="6" fill="#d1fae5" stroke="#059669" />
    <text x="636" y="103" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Adaptação Urbana</text>
    <text x="636" y="121" text-anchor="middle" font-size="10" fill="#047857">Arborização e Cór. Biriguizinho</text>
    <rect x="546" y="146" width="180" height="54" rx="6" fill="#ffffff" stroke="#a7f3d0" />
    <text x="636" y="165" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Defesa Civil &amp; Saúde</text>
    <text x="636" y="183" text-anchor="middle" font-size="10" fill="#475569">Ondas de calor, seca e fumaça</text>
    <rect x="546" y="208" width="180" height="46" rx="6" fill="#ffffff" stroke="#a7f3d0" />
    <text x="636" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">Energia Limpa Regional</text>
    <text x="636" y="243" text-anchor="middle" font-size="10" fill="#475569">Solar distribuída + bioeletricidade</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 4**
> 1. O **efeito estufa natural** mantém a Terra habitável (~15 °C), mas o excesso humano de **GEE** ($\text{CO}_2$, $\text{CH}_4$, $\text{N}_2\text{O}$) provoca o **aquecimento global**; enquanto o mundo emite mais por fósseis, o Brasil emite principalmente por **desmatamento/uso da terra e agropecuária**.
> 2. O **Acordo de Paris (2015)** universalizou o esforço via **NDCs** nacionais buscando **1,5 °C**; na **COP30 de Belém/PA (2025)**, o **Pacote de Belém** aprovou 59 indicadores de adaptação, triplicou o financiamento de adaptação até 2035, impulsionou o **TFFF** e criou mapas paralelos para fósseis e desmatamento diante da falta de unanimidade.
> 3. **Mitigação** reduz a causa (emissões), enquanto **Adaptação** protege a população dos eventos extremos já sentidos — conectando o **PAC Net Zero 2050** e a operação **SP Sem Fogo** em São Paulo à drenagem, arborização e Defesa Civil de **Birigui**.

---

### 🛑 Checkpoints do Eixo 4 (Fixação Imediata)

### Questão 10
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Ao comparar a estratégia brasileira diante da crise climática com as matrizes energéticas das maiores economias do Hemisfério Norte (como Estados Unidos e China), um relatório técnico apontou a origem predominante dos Gases de Efeito Estufa (GEE) no país. A esse respeito, assinale a alternativa **CORRETA**:

(A) O Brasil concentra mais de 85% de suas emissões totais na geração elétrica a partir do carvão mineral em usinas termelétricas.
(B) O efeito estufa natural deve ser totalmente eliminado da atmosfera, pois impede a manutenção da temperatura média da Terra em 15 °C.
(C) O metano emitido exclusivamente por sistemas digitais de computação em nuvem supera a agropecuária e o desmatamento no país.
(D) A maior parcela histórica das emissões brasileiras decorre de mudança no uso da terra/desmatamento e da agropecuária, não de fósseis.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Como a matriz elétrica brasileira é majoritariamente renovável (hidráulica, eólica, solar e biomassa), o perfil de emissões do Brasil distingue-se das potências industriais fósseis: predominam as emissões ligadas a **desmatamento/queimadas (mudança do uso da terra)** e à **agropecuária**.
- **(A) INCORRETA:** O carvão mineral representa pequena fração da matriz elétrica brasileira (que é >85% renovável).
- **(B) INCORRETA:** Sem o **efeito estufa natural**, a Terra congelaria em torno de -18 °C; o problema é a intensificação antrópica em excesso.
- **(C) INCORRETA:** O gás metano ($\text{CH}_4$) no perfil brasileiro liga-se sobretudo à pecuária e decomposição de resíduos sem tratamento, não a sistemas digitais.
</details>

### Questão 11
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Durante a elaboração do plano municipal de prevenção a eventos climáticos extremos no Noroeste Paulista, a equipe técnica de Birigui classificou diferentes medidas públicas conforme sua natureza estratégica. Uma ação voltada especificamente à **ADAPTAÇÃO climática** (e não apenas à mitigação na origem das emissões) está exemplificada em:

(A) Substituir veículos movidos a diesel da frota administrativa por veículos elétricos abastecidos com energia solar.
(B) Ampliar áreas sombreadas arborizadas e redes de drenagem urbana contra ondas de calor e chuvas intensas de verão.
(C) Implantar biodigestores para capturar gás metano em aterros sanitários visando reduzir emissões atmosféricas globais.
(D) Fomentar o uso de etanol hidratado de cana-de-açúcar em substituição direta à gasolina nos transportes municipais.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** **Adaptação** consiste em preparar a infraestrutura urbana e proteger a população contra os efeitos climáticos já ocorrentes ou inevitáveis (calor extremo, ilhas de calor e alagamentos), exatamente como arborização e drenagem pluvial.
- **(A), (C) e (D) INCORRETAS:** Todas atacam as **causas** tentando cortar ou capturar Gases de Efeito Estufa lançados na atmosfera — logo são ações típicas de **mitigação**.
</details>

### Questão 12
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Realizada em **novembro de 2025 em Belém/PA**, a **30ª Conferência das Partes da ONU sobre Mudanças Climáticas (COP30)** aprovou por consenso o chamado **Pacote de Belém**, somando 29 decisões. Em relação aos resultados efetivos e impasses dessa cúpula, assinale a alternativa **CORRETA**:

(A) A conferência aboliu o mecanismo de Contribuições Determinadas Nacionalmente (NDCs) adotado pelo Acordo de Paris em 2015.
(B) Os 195 países aprovaram por unanimidade no texto formal o encerramento imediato e obrigatório da extração mundial de petróleo em 2026.
(C) O acordo instituiu os Indicadores de Belém para a Meta Global de Adaptação, o compromisso de triplicar recursos de adaptação e a pauta do TFFF.
(D) O Brasil abandonou a agenda florestal na conferência ao rejeitar propostas de remuneração internacional por florestas tropicais em pé.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Resume com exatidão os principais marcos de Belém (2025): criação dos **59 Indicadores de Belém** da Meta Global de Adaptação (GGA), compromisso de **triplicar o financiamento para adaptação até 2035**, Mecanismo de Transição Justa e impulso brasileiro ao **TFFF (*Tropical Forests Forever Facility*)** para remunerar conservação de florestas tropicais.
- **(A) INCORRETA:** A COP30 manteve e cobrou maior ambição exatamente por meio das **NDCs** do Acordo de Paris.
- **(B) INCORRETA:** Devido à resistência de países produtores de petróleo, o texto consensual final **não** trouxe cronograma obrigatório para o fim dos combustíveis fósseis, motivando a presidência brasileira a criar mapas do caminho paralelos.
- **(D) INCORRETA:** Pelo contrário, o Brasil colocou a conservação das florestas tropicais no centro da COP30 por meio do **TFFF** e da demarcação de Terras Indígenas.
</details>


---

## Bateria Final: 10 Questões no Padrão Instituto ACCESS (Reais + Adaptadas)

### Questão 13
**Banca:** Instituto ACCESS — Prefeitura Municipal de Apiaí/SP (2025 — Escriturário Tipo 1, Q23)
Diante do crescimento exponencial das tecnologias de Inteligência Artificial (IA) no Brasil e no mundo, o Congresso Nacional passou a discutir, em 2024 e 2025, propostas para regulamentar o uso dessas ferramentas no país. O debate inclui preocupações com vieses algorítmicos, responsabilidade civil por danos causados por decisões automatizadas, transparência de modelos e impactos no mercado de trabalho. O projeto de lei brasileiro se inspira parcialmente na Lei de Inteligência Artificial da União Europeia, aprovada em 2024, que estabelece diferentes níveis de risco para aplicações de IA, com regras mais rígidas para aquelas consideradas de "alto risco".
Com base nas discussões recentes sobre regulamentação da Inteligência Artificial no Brasil, analise as afirmativas a seguir.

I. O projeto brasileiro segue tendência global ao propor regras diferenciadas conforme o nível de risco da aplicação de IA.
II. A legislação nacional já foi aprovada e entrou em vigor em 2023, antes da União Europeia.
III. Uma das preocupações centrais do debate é a responsabilização por eventuais danos causados por sistemas automatizados.
IV. O Brasil pretende banir completamente o uso de algoritmos em setores sensíveis, como saúde e educação.

Está correto o que se afirma apenas em:

(A) II e IV.
(B) II, III e IV.
(C) I e III.
(D) I, II e IV.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA (apenas I e III):**
  - **Item I (CORRETO):** O **PL nº 2.338/2023** inspira-se na abordagem baseada em níveis de risco consolidada pelo *AI Act* europeu (2024).
  - **Item II (INCORRETO):** A União Europeia aprovou seu marco em 2024; no Brasil, o PL foi aprovado no Senado apenas em dezembro de 2024 e seguiu em tramitação na Câmara dos Deputados em 2025–2026 (não entrou em vigor em 2023).
  - **Item III (CORRETO):** A responsabilidade civil por danos causados por sistemas de IA, somada ao direito de explicação e contestação humana, está entre os pilares do projeto.
  - **Item IV (INCORRETO):** Saúde e educação são classificadas como áreas de **alto risco** — o que impõe governança, auditoria e supervisão humana, **jamais banimento completo**.
- **(A), (B) e (D) ERRADAS:** Incluem os itens falsos II e/ou IV.
</details>

### Questão 14
**Banca:** Instituto ACCESS — Universidade Federal do Pampa — UNIPAMPA (2026 — Assistente em Administração, Q41)
No contexto da transformação digital do Estado, um ente público instituiu um laboratório de inovação com o objetivo de aprimorar a gestão pública, testar soluções tecnológicas e ampliar a participação social na formulação e na avaliação de políticas públicas. Para orientar o funcionamento desse laboratório, foram definidos princípios e diretrizes alinhados à legislação vigente.
À luz do disposto na Lei nº 14.129/2021, assinale a alternativa CORRETA.

(A) Os laboratórios de inovação destinam-se exclusivamente ao desenvolvimento interno de soluções administrativas, sendo vedada a participação da sociedade e a colaboração interinstitucional, a fim de preservar a autonomia decisória do ente público.
(B) Os laboratórios de inovação podem ser instituídos pelos entes públicos como espaços colaborativos, abertos à participação da sociedade, orientados pelo foco no cidadão, pela transparência, pelo uso de tecnologias abertas, por práticas ágeis e por políticas públicas baseadas em dados e evidências.
(C) Os laboratórios de inovação têm como diretriz o uso de práticas ágeis e de prototipação apenas para o desenvolvimento de sistemas informatizados, não se aplicando à formulação ou à implementação de políticas públicas.
(D) A atuação dos laboratórios de inovação deve concentrar-se na informatização de rotinas administrativas tradicionais, priorizando softwares proprietários e modelos rígidos de gestão, de modo a garantir maior controle hierárquico das atividades.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Reproduz exatamente as diretrizes da **Lei do Governo Digital (Lei nº 14.129/2021)** para os laboratórios de inovação pública: espaços abertos e colaborativos, com foco no cidadão, transparência, tecnologias abertas, métodos ágeis e decisões orientadas por dados e evidências.
- **(A) INCORRETA:** Proíbe indevidamente a colaboração social e interinstitucional, contrariando a essência aberta do laboratório.
- **(C) INCORRETA:** Restringe erroneamente apenas a sistemas de TI, ignorando a formulação e avaliação de políticas públicas.
- **(D) INCORRETA:** Troca tecnologias abertas e métodos ágeis por softwares proprietários e modelos hierárquicos rígidos.
</details>

### Questão 15
**Banca:** Instituto ACCESS — Universidade Federal do Pampa — UNIPAMPA (2026 — Assistente em Administração, Q50)
No processo de implementação de um programa de transformação digital, um órgão público federal passou a revisar seus fluxos de atendimento ao cidadão, priorizando o acesso remoto aos serviços, a padronização das informações em ambiente digital e a melhoria da comunicação institucional. Como parte desse processo, foram adotadas medidas para ampliar a transparência, facilitar o controle social e garantir que os serviços fossem compreensíveis a todos os usuários. À luz do art. 3º da Lei nº 14.129/2021, assinale a alternativa CORRETA.

(A) O Governo Digital orienta-se pela desburocratização e pela modernização da relação entre o poder público e a sociedade, assegurando o acesso a serviços públicos por meio digital, com transparência, monitoramento da qualidade e uso de linguagem clara e compreensível ao cidadão.
(B) A utilização de linguagem técnica especializada nos serviços digitais é princípio do Governo Digital, pois assegura maior precisão jurídica e reduz o risco de interpretações equivocadas pelos cidadãos.
(C) A centralização do acesso às informações e aos serviços públicos em plataforma única deve ocorrer independentemente de restrições legais, em razão do princípio da máxima publicidade administrativa.
(D) A política de Governo Digital restringe o acesso aos serviços públicos aos meios eletrônicos, vedando a prestação presencial, ainda que indispensável, como forma de garantir maior eficiência administrativa.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Sintetiza fielmente os princípios e diretrizes do **art. 3º da Lei nº 14.129/2021** (desburocratização, modernização, acesso digital com transparência, avaliação/monitoramento da qualidade e **linguagem clara e compreensível**).
- **(B) INCORRETA:** A lei exige exatamente o oposto do "tecniquês": linguagem simples, clara e acessível ao cidadão.
- **(C) INCORRETA:** A transparência e o compartilhamento de dados respeitam sempre as **restrições legais** (como sigilo fiscal, segurança e LGPD).
- **(D) INCORRETA:** A digitalização não extingue nem proíbe o atendimento presencial quando indispensável ao cidadão.
</details>

### Questão 16
**Banca:** Instituto ACCESS — Universidade Federal da Fronteira Sul — UFFS (2026 — Assistente em Administração, Q24)
Em um órgão público estadual, foi instituído um programa de sustentabilidade com o objetivo de promover o uso racional de recursos naturais e a redução de impactos ambientais. Entre as medidas adotadas, destacam-se a digitalização de processos administrativos, a substituição de materiais descartáveis por reutilizáveis e a implementação de ações de conscientização voltadas aos servidores.
Embora os custos iniciais dessas medidas tenham sido superiores aos das práticas anteriormente adotadas, estudos internos indicaram potencial de economia a médio e longo prazo, além de benefícios ambientais e institucionais.
Diante desse cenário, surgiram questionamentos quanto à compatibilidade dessas ações com o princípio da economicidade na Administração Pública.
À luz dos princípios da sustentabilidade aplicados à gestão pública, assinale a alternativa correta:

(A) A sustentabilidade é incompatível com o princípio da economicidade, por implicar, em regra, aumento de gastos públicos.
(B) A Administração Pública deve priorizar exclusivamente critérios econômicos, afastando a consideração de fatores ambientais em suas decisões.
(C) A adoção de práticas sustentáveis deve ser evitada quando implicar aumento imediato de custos operacionais, ainda que gere benefícios futuros.
(D) A sustentabilidade na Administração Pública restringe-se à redução de despesas, não abrangendo impactos ambientais ou sociais.
(E) A gestão sustentável considera não apenas os custos imediatos, mas também os impactos ambientais, sociais e os benefícios de longo prazo.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: E**
- **(E) CORRETA:** Expressa com exatidão o conceito moderno de **desenvolvimento nacional sustentável** e **ciclo de vida econômico** (também presente na Lei nº 14.133/2021): a economicidade pública avalia custos imediatos junto com a economia futura (menos papel, menos água/energia, menor descarte) e os ganhos ambientais e sociais.
- **(A) INCORRETA:** Sustentabilidade e economicidade são plenamente compatíveis e complementares no médio e longo prazo.
- **(B), (C) e (D) INCORRETAS:** Reduzem erroneamente a gestão pública apenas ao menor preço imediato de curto prazo e ignoram os pilares ambiental e social do *Triple Bottom Line*.
</details>

### Questão 17
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Com o avanço da conectividade móvel no interior paulista após o Leilão de 2021 da Anatel, **Birigui/SP** atualizou sua legislação municipal de antenas antes de diversas cidades vizinhas, preparando o município para receber a rede **5G** na faixa de **3,5 GHz**. Considerando os impactos técnicos e econômicos dessa infraestrutura, assinale a alternativa **CORRETA**:

(A) A liberação da faixa de 3,5 GHz exigiu desativar todas as linhas de telefonia 4G municipais e substituir antenas comuns por satélites rurais.
(B) A modernização das antenas municipais beneficia apenas aplicativos domésticos de vídeo, sem utilidade para automação fabril nem gestão urbana.
(C) A migração de antenas parabólicas antigas da banda C para a banda Ku impediu a instalação de sensores industriais conectados no polo calçadista.
(D) A alta capacidade e a baixa latência do 5G favorecem fábricas conectadas de calçados, agronegócio de precisão e sensores de cidade inteligente.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Ao atualizar sua Lei de Antenas e receber o 5G (viabilizado pela limpeza do 3,5 GHz com migração da banda C para a banda Ku via Gaispi/Siga Antenado), Birigui potencializa a **Indústria 4.0** no polo calçadista infantil, o **Agro 4.0** no Noroeste Paulista e aplicações de **Cidade Inteligente** (iluminação, semáforos, telemetria e segurança).
- **(A) INCORRETA:** A rede 5G convive com o 4G (e até se apoia nele na modalidade NSA), sem desligar o 4G.
- **(B) INCORRETA:** O grande diferencial econômico do 5G está justamente em **Indústria 4.0, IoT e serviços públicos inteligentes** graças à latência ultrabaixa e à alta densidade.
- **(C) INCORRETA:** A migração banda C → banda Ku foi feita justamente para **evitar interferências** e liberar o 3,5 GHz ao 5G e à IoT industrial.
</details>

### Questão 18
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Sobre os fundamentos atuais da **Inteligência Artificial (IA)**, os programas brasileiros de incentivo tecnológico e a conectividade **5G**, analise as afirmativas a seguir e classifique cada uma como **V** (verdadeira) ou **F** (falsa):

(__) O *Machine Learning* permite que sistemas aprendam padrões estatísticos a partir de grandes volumes de exemplos, podendo reproduzir **vieses algorítmicos** presentes nos dados de treinamento.
(__) A sigla **PBIA** designa o Plano Brasileiro de Inteligência Artificial (2024–2028), coordenado pelo MCTI com foco apenas em proibir pesquisas universitárias sobre supercomputadores nacionais.
(__) Os modelos de **IA Generativa** podem sofrer **alucinações**, gerando respostas textualmente fluentes, porém com dados ou normas inventadas, o que exige conferência humana.
(__) Na modalidade **5G Standalone (SA)**, a rede opera exclusivamente sobre o núcleo antigo do 4G, enquanto o **5G Non-Standalone (NSA)** inaugura um núcleo próprio 100% 5G.

Assinale a alternativa que apresenta a sequência **CORRETA**, de cima para baixo:

(A) F – V – V – F.
(B) V – F – V – F.
(C) V – V – F – F.
(D) F – F – V – V.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA (V – F – V – F):**
  - **1ª (V):** Descreve corretamente a mecânica estatística do *Machine Learning* e a origem dos vieses algorítmicos a partir de dados históricos enviesados.
  - **2ª (F):** O **PBIA (2024–2028)** é justamente o plano de **fomento e investimento de 23 bilhões de reais** que inclui a criação de infraestrutura e **supercomputadores nacionais** — o inverso de proibir pesquisas.
  - **3ª (V):** Explica corretamente o fenômeno da **alucinação** em LLMs / IA Generativa e a exigência de revisão humana.
  - **4ª (F):** Os conceitos foram propositalmente invertidos: o **5G SA (*Standalone* / "puro")** é quem possui núcleo próprio 100% 5G, enquanto o **5G NSA (*Non-Standalone*)** ainda depende do núcleo 4G.
- **(A), (C) e (D) ERRADAS:** Erram a inversão entre 5G SA/NSA ou o objetivo de fomento do PBIA.
</details>

### Questão 19
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Em debate sobre planejamento urbano e políticas ambientais promovido em município do interior paulista, compararam-se diretrizes globais de sustentabilidade — desde o **Relatório Brundtland (1987)** até a **Agenda 2030 da ONU** e a **Economia Circular**. A esse respeito, assinale a alternativa **INCORRETA**:

(A) A Economia Circular amplia o descarte único de resíduos em lixões sem reaproveitamento de sobras industriais ou logística reversa.
(B) O conceito clássico do Relatório Brundtland propõe atender às necessidades presentes sem comprometer a capacidade das futuras gerações.
(C) Os 17 Objetivos de Desenvolvimento Sustentável (ODS) têm caráter universal e articulam dimensões ambiental, social e econômica até 2030.
(D) O termo *greenwashing* designa estratégias enganosas de divulgação ecológica usadas para ocultar práticas ambientalmente nocivas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) INCORRETA (Gabarito):** Essa descrição retrata o modelo **linear** somado a práticas ilegais (lixões). A **Economia Circular** visa exatamente o oposto: fechar o ciclo com redução, reutilização, reparo, reciclagem (como no reaproveitamento de aparas do polo calçadista de Birigui) e **logística reversa**.
- **(B) CORRETA:** Traz exatamente a definição consagrada no relatório *"Nosso Futuro Comum"* (Brundtland, 1987).
- **(C) CORRETA:** Descreve o caráter universal e multidimensional dos 17 ODS da Agenda 2030.
- **(D) CORRETA:** Define com precisão a prática enganosa do ***greenwashing***.
</details>

### Questão 20
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Considerando os fundamentos científicos e geopolíticos das **mudanças climáticas globais** e os compromissos assumidos no **Acordo de Paris (COP21)**, analise as afirmativas a seguir:

I. Enquanto o Protocolo de Kyoto impunha metas obrigatórias de corte de emissões apenas aos países desenvolvidos, o Acordo de Paris ampliou o esforço para todos os signatários por meio de **NDCs** revisadas periodicamente.
II. O aquecimento global antrópico resulta do reforço artificial do efeito estufa pelo acúmulo excessivo de gases como dióxido de carbono ($\text{CO}_2$), metano ($\text{CH}_4$) e óxido nitroso ($\text{N}_2\text{O}$).
III. Embora o Acordo de Paris defina metas climáticas internacionais, apenas a **mitigação** tem respaldo técnico no IPCC, sendo a **adaptação** urbana dispensável aos municípios do interior brasileiro.

Assinale a alternativa **CORRETA**:

(A) Apenas a afirmativa I está correta.
(B) Apenas as afirmativas II e III estão corretas.
(C) Apenas as afirmativas I e II estão corretas.
(D) Todas as afirmativas I, II e III estão corretas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA (apenas I e II):**
  - **Item I (VERDADEIRO):** Mostra a diferença estrutural entre **Kyoto (1997)** e **Paris (2015)** via **NDCs** universais e progressivas.
  - **Item II (VERDADEIRO):** Distingue corretamente a intensificação antrópica do efeito estufa pelos principais GEE ($\text{CO}_2$, $\text{CH}_4$ e $\text{N}_2\text{O}$).
  - **Item III (FALSO):** Tanto o IPCC quanto o Acordo de Paris e a COP30 tratam **mitigação** e **adaptação** como pilares igualmente indispensáveis — especialmente em municípios como Birigui sujeitos a ondas de calor, seca e chuvas intensas.
- **(A), (B) e (D) ERRADAS:** Ou omitem item verdadeiro ou acolhem a falsa negação da adaptação no item III.
</details>

### Questão 21
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Realizada em **novembro de 2025 em Belém/PA**, a **COP30** reuniu 195 países na Amazônia brasileira sob o lema da implementação do Acordo de Paris. A respeito dos resultados concretos registrados no **Pacote de Belém**, dos debates financeiros e das lacunas dessa conferência, assinale a alternativa **CORRETA**:

(A) Os negociadores aprovaram o encerramento do TFFF ao considerar incompatível remunerar países tropicais pela manutenção de florestas nativas em pé.
(B) A cúpula rejeitou qualquer mecanismo de Transição Justa ao entender que impactos sociais e trabalhistas não integram a agenda climática global.
(C) O documento final consensual determinou a proibição imediata de todas as termelétricas e refinarias do planeta antes do encerramento de 2026.
(D) O acordo definiu 59 Indicadores de Adaptação, o compromisso de triplicar recursos para adaptação até 2035 e caminhos paralelos para fósseis e florestas.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Resume fielmente o balanço verificado da **COP30 (Belém, nov/2025)**: o **Pacote de Belém** aprovou os **59 Indicadores de Belém** (Meta Global de Adaptação — GGA) e o compromisso de **triplicar o financiamento para adaptação até 2035**, além de a presidência brasileira lançar dois mapas do caminho (*roadmaps*) paralelos sobre afastamento dos combustíveis fósseis e reversão do desmatamento até 2030.
- **(A) INCORRETA:** Pelo contrário, o Brasil impulsionou fortemente o **TFFF (*Tropical Forests Forever Facility*)** exatamente para remunerar florestas tropicais mantidas em pé.
- **(B) INCORRETA:** A COP30 aprovou justamente um **Mecanismo de Transição Justa** para proteger empregos e justiça social.
- **(C) INCORRETA:** O impasse com países petroleiros impediu um cronograma formal obrigatório de fim dos fósseis no texto final por consenso.
</details>

### Questão 22
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Integrando as políticas contemporâneas de tecnologia, governança digital e ação climática nas escalas **Global/Nacional ↔ Estado de São Paulo ↔ Município de Birigui**, relacione corretamente a **Coluna I** (iniciativa ou marco público) à respectiva finalidade na **Coluna II**:

**Coluna I:**
1. Plano Brasileiro de Inteligência Artificial (PBIA 2024–2028)
2. *Tropical Forests Forever Facility* (TFFF — COP30)
3. Programa Município VerdeAzul (PMVA — Estado de SP)
4. Operação SP Sem Fogo / SP Sempre Alerta

**Coluna II:**
(__) Monitoramento e resposta integrada contra estiagens severas e queimadas no interior paulista.
(__) Fundo proposto pelo Brasil para remunerar financeiramente a preservação contínua de florestas tropicais em pé.
(__) Programa federal de 23 bilhões de reais voltado à supercomputação, inovação empresarial e serviços públicos com IA.
(__) Instrumento paulista de 10 diretrizes que certifica municípios em saneamento, resíduos, arborização e clima.

Assinale a alternativa que apresenta a sequência numérica **CORRETA** da Coluna II, de cima para baixo:

(A) 4 – 1 – 2 – 3.
(B) 3 – 2 – 1 – 4.
(C) 4 – 2 – 1 – 3.
(D) 2 – 4 – 1 – 3.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA (4 – 2 – 1 – 3):** Conferindo item a item da Coluna II:
  - **1ª linha → 4 (SP Sem Fogo / SP Sempre Alerta):** Forças-tarefa estaduais paulistas voltadas ao combate a queimadas e desastres no interior (como a região Noroeste Paulista).
  - **2ª linha → 2 (TFFF):** Mecanismo financeiro destacado na agenda brasileira da COP30 em Belém para recompensar países pela conservação de florestas tropicais.
  - **3ª linha → 1 (PBIA):** Investimento de 23 bilhões de reais pelo MCTI entre 2024 e 2028 em soberania de IA, empresas e Estado.
  - **4ª linha → 3 (PMVA):** Programa estadual da SEMIL que induz e certifica a gestão ambiental e climática das prefeituras de São Paulo, como Birigui.
- **(A), (B) e (D) ERRADAS:** Trocam as atribuições entre PBIA, TFFF, PMVA e o combate às queimadas paulistas.
</details>

---

## Checklist de Fixação Ativa para o Caderno
- [ ] Sei explicar do zero a diferença entre **algoritmo**, ***Machine Learning*** e **IA Generativa**, por que acontecem **alucinações** e **vieses**, como o **PL nº 2.338/2023** regula riscos (sem banir saúde/educação) e o que financiam os 23 bilhões de reais do **PBIA (2024–2028)**.
- [ ] Domino a **Lei do Governo Digital (Lei nº 14.129/2021)** — desburocratização, linguagem clara, manutenção do atendimento presencial quando indispensável e papel aberto/colaborativo dos **Laboratórios de Inovação**.
- [ ] Entendo os **3 saltos do 5G** (velocidade, latência ultrabaixa e densidade), a diferença entre **5G SA e NSA**, a limpeza do **3,5 GHz (banda C → banda Ku)** e por que **Birigui** atualizou sua **Lei de Antenas** para destravar Indústria 4.0, Agro 4.0 e *Smart Cities*.
- [ ] Nunca confundo **Relatório Brundtland (1987)**, **Tripé da Sustentabilidade / ESG**, ***Greenwashing***, os **17 ODS universais da Agenda 2030**, **Economia Circular** e **logística reversa da PNRS** conectados ao **Município VerdeAzul (PMVA)**.
- [ ] Distingo **efeito estufa natural** de **aquecimento global antrópico**, sei o perfil específico das emissões do Brasil (**desmatamento e agropecuária**), diferencio **Mitigação × Adaptação** e domino o avanço de **Kyoto → Paris (NDCs) → COP30 em Belém (2025)** (Pacote de Belém, 59 Indicadores, triplicação da adaptação até 2035, TFFF e roadmaps paralelos).
- [ ] Conecto todas essas escalas à realidade do estado de São Paulo (**PAC Net Zero 2050**, **PEARC**, **SP Sem Fogo**) e de **Birigui** (polo calçadista 4.0, gestão de aparas circulares, estiagem/calor e Córrego Biriguizinho).
