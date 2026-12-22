# Semana 09: Conhecimentos Específicos — Informática Aplicada II (E-mail, Gestão de Arquivos Digitais, Navegadores e Segurança da Informação)

> **Cargo:** Oficial Administrativo (Prefeitura Municipal de Birigui/SP)  
> **Banca Referência:** Instituto ACCESS  
> **Foco:** Didática passo a passo (**zero termos técnicos soltos**), narrativa prática **A História Real de uma Prefeitura**, regra **"1 conceito → exemplos destacados → próximo conceito"**, **4 diagramas SVG responsivos**, **4 Sínteses Feynman**, **12 Checkpoints** e **Bateria Final de 10 questões** (**6 oficiais autênticas do Instituto ACCESS** com gabarito definitivo conferido + **4 adaptadas simétricas**) = **22 questões comentadas**.

---

## Sumário da Aula
1. [EIXO 1: Correio Eletrônico (E-mail) na Rotina da Prefeitura — Para, Cc, Cco, Anexos e Protocolos](#eixo-1-correio-eletrônico-e-mail-na-rotina-da-prefeitura--para-cc-cco-anexos-e-protocolos)
   - WebMail × Cliente de E-mail, pastas padrão e estrutura de um endereço institucional
   - Os campos `Para`, `Cc` e `Cco` (um por vez, com exemplos da Prefeitura)
   - `Responder` × `Responder a Todos` × `Encaminhar`, Anexos e Protocolos (`SMTP`, `POP3`, `IMAP`)
   - Diagrama SVG 1 + Síntese Feynman de 3 Linhas + Checkpoints 01 a 03
2. [EIXO 2: Gestão de Arquivos Digitais — Pastas, Extensões, Atalhos do Windows, Compactação e Nuvem](#eixo-2-gestão-de-arquivos-digitais--pastas-extensões-atalhos-do-windows-compactação-e-nuvem)
   - Arquitetura de pastas, caminhos (`Path`) e os 9 caracteres proibidos no Windows
   - Extensões de arquivo (escritório, imagem, compactados e executáveis perigosos)
   - Operações e atalhos críticos (`Ctrl+C/X/V`, arrastar e soltar, Lixeira × `Shift+Delete`, pendrive)
   - Compactação (`.zip`/`.rar`) e Armazenamento em Nuvem (*Cloud Storage*)
   - Diagrama SVG 2 + Síntese Feynman de 3 Linhas + Checkpoints 04 a 06
3. [EIXO 3: Internet, Intranet, Extranet e Navegadores (Browsers) no Dia a Dia](#eixo-3-internet-intranet-extranet-e-navegadores-browsers-no-dia-a-dia)
   - Internet × Intranet × Extranet (mesmos protocolos, públicos diferentes!)
   - Anatomia de URL, `HTTP` × `HTTPS` (e a pegadinha do cadeado)
   - Recursos e atalhos dos navegadores: Cache, Cookies, Favoritos, Extensões e Navegação Anônima
   - Diagrama SVG 3 + Síntese Feynman de 3 Linhas + Checkpoints 07 a 09
4. [EIXO 4: Segurança da Informação — Pilares CID, Malwares, Golpes, Defesas e Backup (Regra 3-2-1)](#eixo-4-segurança-da-informação--pilares-cid-malwares-golpes-defesas-e-backup-regra-3-2-1)
   - Pilares da Segurança: Confidencialidade, Integridade, Disponibilidade, Autenticidade e Não Repúdio
   - Malwares diferenciados um a um (Vírus, Worm, Trojan, Spyware, Ransomware, Botnet/DDoS)
   - Engenharia Social (Phishing, Spear Phishing, Pharming, Spoofing) e Defesas (Firewall, Antivírus, 2FA, Criptografia)
   - Política de Backup: Completo, Incremental, Diferencial e Regra 3-2-1
   - Diagrama SVG 4 + Síntese Feynman de 3 Linhas + Checkpoints 10 a 12
5. [Bateria Final: 10 Questões no Padrão Instituto ACCESS (6 Oficiais + 4 Adaptadas)](#bateria-final-10-questões-no-padrão-instituto-access-6-oficiais--4-adaptadas)
6. [Checklist de Fixação Ativa para o Caderno](#checklist-de-fixação-ativa-para-o-caderno)

---

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title"><span>MAPA DA SEMANA 09: A ROTINA DIGITAL DO OFICIAL ADMINISTRATIVO</span></div>
    <span class="edu-comp-badge">Visão Geral</span>
  </div>
  <div class="edu-cards-grid grid-2">
    <div class="edu-card card-indigo">
      <div class="edu-card-top"><span class="card-badge">Eixo 1</span></div>
      <h4 class="card-title">Correio Eletrônico (E-mail)</h4>
      <p class="card-text">Domine <strong>Para, Cc e Cco</strong>, saiba por que <em>Responder a Todos</em> ignora o Cco, controle anexos e diferencie <strong>SMTP, POP3 e IMAP</strong>.</p>
    </div>
    <div class="edu-card card-emerald">
      <div class="edu-card-top"><span class="card-badge">Eixo 2</span></div>
      <h4 class="card-title">Arquivos Digitais &amp; Nuvem</h4>
      <p class="card-text">Organização de pastas, 9 caracteres proibidos, extensões seguras × executáveis, <code>Shift + Delete</code>, arrastar no mesmo disco × pendrive e nuvem.</p>
    </div>
    <div class="edu-card card-sky">
      <div class="edu-card-top"><span class="card-badge">Eixo 3</span></div>
      <h4 class="card-title">Redes &amp; Navegadores</h4>
      <p class="card-text">Diferencie <strong>Internet, Intranet e Extranet</strong>, entenda <strong>HTTPS</strong>, cache, cookies, atalhos do Chrome/Firefox e o que a <strong>aba anônima</strong> realmente faz.</p>
    </div>
    <div class="edu-card card-rose">
      <div class="edu-card-top"><span class="card-badge">Eixo 4</span></div>
      <h4 class="card-title">Segurança &amp; Backup 3-2-1</h4>
      <p class="card-text">Tríade <strong>CID</strong>, diferença real entre <strong>Vírus, Worm, Trojan, Spyware e Ransomware</strong>, Firewall × Antivírus e <strong>Backup Completo, Diferencial e Incremental</strong>.</p>
    </div>
  </div>
</div>

---

## EIXO 1: Correio Eletrônico (E-mail) na Rotina da Prefeitura — Para, Cc, Cco, Anexos e Protocolos

Na Semana 08, você aprendeu a produzir ofícios no Word e planilhas de controle no Excel. Mas um documento pronto e parado dentro do computador da sua mesa não resolve o serviço público: você precisa **enviá-lo** a secretarias, fornecedores e cidadãos com rastreabilidade, sigilo e organização. É aí que entra o **Correio Eletrônico (E-mail)** — um dos temas que o Instituto ACCESS mais cobra em provas de Oficial Administrativo!

### 1. Como o E-mail Funciona na Prática: WebMail × Cliente de E-mail e Caixas Padrão

Imagine que a Prefeitura alugou uma grande central postal digital (o **servidor de e-mail**). Existem **duas formas principais** de você abrir e usar sua caixa postal a partir do computador da repartição:

* **WebMail (via navegador):** Você abre o Google Chrome, Edge ou Firefox, acessa um site (como Gmail, Outlook.com ou o WebMail institucional da Prefeitura), digita usuário e senha e lê suas mensagens direto na página. *Vantagem:* funciona em qualquer computador conectado à internet, sem precisar instalar programa nenhum.
* **Cliente de E-mail (programa instalado):** É um software específico instalado no computador — os dois exemplos clássicos de prova são o **Microsoft Outlook** e o **Mozilla Thunderbird** *(gratuito e de código aberto)*. Ele se conecta ao servidor de e-mail para baixar ou sincronizar mensagens, permitindo até consultar mensagens antigas mesmo se a internet da Prefeitura cair!

#### As Pastas (Caixas) Padrão do Correio Eletrônico
Independentemente de você usar WebMail ou Mozilla Thunderbird em português brasileiro, todo e-mail organiza as mensagens em compartimentos padronizados (atenção ao nome exato — isso caiu literalmente em Cataguases/MG!):
* **Entrada (Caixa de Entrada):** É a caixa postal **padrão (*default*)** onde chegam automaticamente todos os novos e-mails recebidos.
* **Enviados (Itens Enviados):** Guarda a cópia de tudo o que você despachou (fundamental para comprovar prazos no setor de Protocolo!).
* **Rascunhos:** Armazena mensagens que você começou a escrever, salvou ou interrompeu, mas **ainda não enviou**.
* **Caixa de Saída:** Pasta temporária onde o e-mail fica "na fila" esperando conexão com a internet para terminar de sair (muito comum em programas como Outlook e Thunderbird).
* **Spam / Lixo Eletrônico:** Filtro automático que separa mensagens indesejadas em massa ou suspeitas de golpe.
* **Lixeira (Itens Excluídos):** Guarda temporariamente e-mails apagados, que podem ser recuperados antes de serem excluídos definitivamente (em geral após 30 dias).

#### Anatomia de um Endereço de E-mail Institucional
Todo endereço de e-mail tem uma estrutura rígida dividida pelo símbolo **`@`** (arroba, que vem do inglês *"at"* = "em"):
* Exemplo real de repartição: `protocolo.adm@birigui.sp.gov.br`
  * **`protocolo.adm`** = **nome do usuário / caixa postal** (identifica a pessoa ou o setor; não aceita espaços em branco nem acentos!).
  * **`@`** = separador obrigatório (só pode existir **um único `@`** no endereço!).
  * **`birigui.sp.gov.br`** = **domínio** (indica qual instituição/servidor hospeda aquela caixa; `.gov.br` é exclusivo de órgãos governamentais brasileiros e `.sp` indica o Estado de São Paulo).

### 2. Os Três Campos de Destinatários: `Para`, `Cc` e `Cco` (Um Conceito por Vez)

Na hora de enviar um e-mail administrativo na Prefeitura, preencher o campo errado pode causar desde uma gafe hierárquica até um **vazamento grave de dados pessoais**! Veja a lógica de cada campo **um de cada vez**:

#### Campo 1 — `Para` (Destinatário Principal)
É o campo reservado a **quem precisa receber a mensagem e tomar a providência principal** (responder, assinar, protocolar ou executar a tarefa). Todos os destinatários conseguem ver quem está no campo `Para`.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title"><span>CAMPO 1 — PARA: QUEM AGE NA ROTINA</span></div>
    <span class="edu-comp-badge">1 Conceito → Exemplo</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-indigo">Destinatário Principal (Para)</mark></span>
    <span><mark class="hl-emerald">Ação Esperada</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Para:</strong> <mark class="hl-indigo">compras@birigui.sp.gov.br</mark> — Assunto: Solicitação de cotação para papel A4.</div>
      <div class="edu-ex-note">O setor de Compras é o responsável direto por <mark class="hl-emerald">executar a cotação e responder</mark> ao pedido.</div>
    </div>
  </div>
</div>

#### Campo 2 — `Cc` (*Com Cópia* / do inglês *Carbon Copy*, "Cópia Carbono")
Antigamente, na máquina de escrever, colocava-se uma folha de **papel carbono** entre duas folhas brancas para gerar uma segunda via idêntica. No e-mail, o campo **`Cc`** cumpre essa mesma função: envia uma cópia da mensagem a pessoas que **não precisam agir diretamente**, mas precisam **tomar ciência** do assunto (por exemplo, a chefia imediata ou o setor de controle interno).
* **Regra de visibilidade:** Todo mundo que recebe o e-mail (`Para`, `Cc` e até quem está em `Cco`) **consegue enxergar** os endereços listados em **`Cc`**!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title"><span>CAMPO 2 — CC (COM CÓPIA): TRANSPARÊNCIA E CIÊNCIA</span></div>
    <span class="edu-comp-badge">1 Conceito → Exemplo</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-indigo">Para (Executa)</mark></span>
    <span><mark class="hl-sky">Cc (Toma Ciência — Visível)</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Para:</strong> <mark class="hl-indigo">almoxarifado@birigui.sp.gov.br</mark> | <strong>Cc:</strong> <mark class="hl-sky">diretoria.adm@birigui.sp.gov.br</mark></div>
      <div class="edu-ex-note">O Almoxarifado sabe que a Diretoria está acompanhando a solicitação, e a Diretoria recebe a cópia para acompanhamento.</div>
    </div>
  </div>
</div>

#### Campo 3 — `Cco` (*Com Cópia Oculta* / em inglês `Bcc` — *Blind Carbon Copy*)
Aqui está o campo **campeão absoluto de cobrança em concursos**! Quando você coloca endereços no campo **`Cco`**, aquelas pessoas recebem a mensagem normalmente, mas **seus endereços ficam invisíveis** para todos os demais destinatários — **inclusive uns para os outros**!
* **Para que serve na Prefeitura (o porquê real)?** Imagine que o Oficial Administrativo precisa disparar um comunicado sobre prazo de recadastramento para **300 servidores ou 150 fornecedores externos**. Se colocar todos em `Para` ou `Cc`, todos verão o e-mail pessoal de todo mundo (violando privacidade/LGPD e facilitando spam!). Colocando a lista em **`Cco`** (e o próprio e-mail do setor em `Para`), cada pessoa recebe a mensagem sem enxergar o endereço de ninguém da lista!
* **Regra de ouro da visibilidade:** Quem está em `Cco` **consegue ver** quem está em `Para` e em `Cc` — mas **ninguém** consegue ver quem está em `Cco` (nem mesmo outro colega que também esteja em `Cco`!).

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title"><span>CAMPO 3 — CCO (CÓPIA OCULTA): PRIVACIDADE E SIGILO DE LISTA</span></div>
    <span class="edu-comp-badge">Pegadinha Clássica</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-indigo">Para (Visível)</mark></span>
    <span><mark class="hl-sky">Cc (Visível)</mark></span>
    <span><mark class="hl-rose">Cco (Invisível a Todos)</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><strong>Para:</strong> <mark class="hl-indigo">licitacoes@birigui.sp.gov.br</mark> | <strong>Cc:</strong> <mark class="hl-sky">juridico@birigui.sp.gov.br</mark> | <strong>Cco:</strong> <mark class="hl-rose">empresaA@mail.com; empresaB@mail.com</mark></div>
      <div class="edu-ex-note">A <strong>Empresa A</strong> enxerga Licitações e Jurídico, mas <u>não</u> sabe que a <strong>Empresa B</strong> também recebeu. E o Jurídico <u>não</u> vê nenhuma das duas empresas!</div>
    </div>
  </div>
</div>

### 3. `Responder` × `Responder a Todos` × `Encaminhar` (e os Cuidados com Anexos)

Essa comparação derruba muita gente boa por distração. Vamos ver o comportamento exato de cada botão quando você recebe um e-mail com anexo:

| Botão de Ação | Para quem o e-mail vai? | Quem estava em `Cco` recebe? | Mantém os anexos originais? |
| :--- | :--- | :---: | :---: |
| **Responder** (*Reply*) | **Apenas** para o remetente que te enviou a mensagem. | **NÃO** | **NÃO** *(em regra, exclui anexos para economizar espaço)* |
| **Responder a Todos** (*Reply All*) | Para o remetente **+** todos que estavam em `Para` e em `Cc`. | **NÃO!** *(Se recebesse, revelaria o segredo do Cco!)* | **NÃO** *(em regra)* |
| **Encaminhar** (*Forward*) | Para **novos destinatários** que você escolher digitar agora. | — | **SIM!** *(Envia os anexos originais juntos)* |

> [!WARNING]
> **Por que `Responder a Todos` NUNCA envia para o `Cco`?**  
> Pense na lógica: se um destinatário em `Para` clicasse em *Responder a Todos* e a resposta fosse enviada para quem estava em `Cco`, o segredo da cópia oculta seria quebrado! Por segurança, o servidor de e-mail simplesmente **não inclui** endereços de `Cco` em respostas coletivas.

#### Boas Práticas de Assunto e Anexos na Repartição
* **Assunto (*Subject*):** Deve ser curto, claro e rastreável (ex.: `Ofício nº 45/2026 — Manutenção Escola Municipal`), permitindo encontrar o e-mail meses depois na busca (conexão direta com a clareza da **Redação Oficial — Semana 05**!).
* **Anexos (*Attachments* — ícone de clipe de papel):** Permitem enviar arquivos junto com o texto (PDFs, planilhas, imagens). Porém, todo provedor impõe um **limite de tamanho** (normalmente entre **20 MB e 25 MB**). Para enviar um processo digitalizado de 120 MB, a prática correta não é quebrar em 10 e-mails, e sim **subir o arquivo para a nuvem (Google Drive / OneDrive)** e enviar o **link com permissão controlada** no corpo do e-mail!
* **Bloqueio de segurança:** Servidores institucionais costumam bloquear automaticamente anexos com extensões executáveis (`.exe`, `.bat`, `.scr`, `.vbs`, `.js`), pois são o principal disfarce usado para instalar vírus e *ransomware* na rede da Prefeitura.

### 4. Os 3 Protocolos de E-mail Sem Decoreba: `SMTP`, `POP3` e `IMAP`

Você já se perguntou como um e-mail sai do seu computador em Birigui e aparece no celular do secretário em 2 segundos? Por trás das cortinas existem **protocolos** — que são simplesmente **"idiomas padronizados de regras"** que computadores usam para conversar entre si sem confusão. No correio eletrônico, existem **3 protocolos clássicos** (1 para enviar e 2 para receber):

1. **SMTP (*Simple Mail Transfer Protocol* — Protocolo de Envio):**
   * **O que faz:** É o carteiro responsável exclusivamente por **ENVIAR (despachar)** o seu e-mail do seu programa até o servidor e entre servidores de internet.
   * **Macete lógico:** **S**MTP = **S**ua **M**ensagem **T**á **P**artindo! *(Ele **nunca** baixa mensagens para você ler; só envia!)*
2. **POP3 (*Post Office Protocol v3* — Recebimento com Download Local):**
   * **O que faz:** Conecta-se ao servidor, **baixa** todas as mensagens da Caixa de Entrada para o disco rígido do seu computador e, **por padrão**, **apaga as cópias do servidor** (embora hoje exista opção de deixar cópia).
   * **Consequência prática:** Funciona bem se você lê seus e-mails em **um único computador** (e quer acessar offline), mas é péssimo se você usa PC da Prefeitura + celular, pois o que você lê ou move em um aparelho **não sincroniza** com o outro!
3. **IMAP (*Internet Message Access Protocol* — Recebimento Sincronizado):**
   * **O que faz:** Mantém as mensagens armazenadas **no servidor** e exibe um **espelho sincronizado** em todos os seus dispositivos (computador do trabalho, notebook e celular).
   * **Consequência prática:** Se você leu um ofício, criou a pasta `"Licitações 2026"` ou apagou um spam no computador da Prefeitura, **automaticamente** aparece lido, organizado na pasta ou apagado também no seu celular e no WebMail! É o protocolo moderno mais recomendado para múltiplos dispositivos.

| Protocolo | Direção | Onde ficam as mensagens (padrão)? | Sincroniza PC + Celular? | Analogia Postal |
| :--- | :--- | :--- | :---: | :--- |
| **SMTP** | **Envio** (saída) | Apenas transporta até o servidor de destino | — | Caminhão dos Correios despachando a carta |
| **POP3** | **Recebimento** (entrada) | Baixadas para o **computador local** (apaga do servidor) | **Não** | Tirar as cartas da caixa postal e levar para casa |
| **IMAP** | **Recebimento** (entrada) | Mantidas **no servidor** (acesso em espelho) | **Sim!** | Ler e organizar as cartas direto na caixa postal central |

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title"><span>DIAGRAMA VISUAL 1: CAMPOS DE E-MAIL E PROTOCOLOS (SMTP × POP3 × IMAP)</span></div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 236" class="w-full h-auto" role="img" aria-label="Diagrama ilustrando a visibilidade dos campos Para, Cc e Cco no e-mail e o fluxo de envio por SMTP e recebimento por POP3 ou IMAP">
    <rect x="0" y="0" width="760" height="236" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">Eixo 1 — Visibilidade (Para / Cc / Cco) e Protocolos de Correio Eletrônico</text>

    <!-- Painel Esquerdo: Campos -->
    <rect x="18" y="42" width="352" height="178" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="194" y="61" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#312e81">1. QUEM ENXERGA QUEM NO E-MAIL?</text>

    <rect x="32" y="72" width="324" height="38" rx="7" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5" />
    <text x="44" y="88" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="700" fill="#312e81">PARA: Setor de Compras</text>
    <text x="44" y="102" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" fill="#3730a3">Visível a todos • Deve agir/responder • Recebe Responder a Todos</text>

    <rect x="32" y="118" width="324" height="38" rx="7" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5" />
    <text x="44" y="134" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="700" fill="#075985">CC (Com Cópia): Chefia / Controle Interno</text>
    <text x="44" y="148" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" fill="#0369a1">Visível a todos • Apenas toma ciência • Recebe Responder a Todos</text>

    <rect x="32" y="164" width="324" height="44" rx="7" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6" />
    <text x="44" y="180" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="700" fill="#9f1239">CCO (Cópia Oculta): Lista de 200 Cidadãos</text>
    <text x="44" y="194" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" fill="#881337">INVISÍVEL a todos (inclusive entre si) • NÃO recebe Responder a Todos</text>

    <!-- Painel Direito: Protocolos -->
    <rect x="390" y="42" width="352" height="178" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="566" y="61" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#065f46">2. PROTOCOLOS NOS BASTIDORES</text>

    <!-- Remetente -->
    <rect x="406" y="76" width="90" height="44" rx="7" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5" />
    <text x="451" y="95" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="700" fill="#312e81">PC Remetente</text>
    <text x="451" y="109" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" fill="#4338ca">Envia Ofício</text>

    <!-- Seta SMTP -->
    <line x1="496" y1="98" x2="544" y2="98" stroke="#4f46e5" stroke-width="2.2" />
    <polygon points="548,98 539,93 539,103" fill="#4f46e5" />
    <text x="522" y="91" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.5" font-weight="700" fill="#312e81">SMTP</text>

    <!-- Servidor -->
    <rect x="550" y="74" width="176" height="48" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.8" />
    <text x="638" y="94" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="700" fill="#065f46">SERVIDOR DE E-MAIL</text>
    <text x="638" y="109" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8" fill="#047857">Caixa Postal: Entrada (default)</text>

    <!-- Dois ramos de recebimento -->
    <line x1="594" y1="122" x2="594" y2="146" stroke="#d97706" stroke-width="2" />
    <polygon points="594,150 589,142 599,142" fill="#d97706" />
    <line x1="684" y1="122" x2="684" y2="146" stroke="#0284c7" stroke-width="2" />
    <polygon points="684,150 679,142 689,142" fill="#0284c7" />

    <rect x="406" y="152" width="154" height="54" rx="7" fill="#fffbeb" stroke="#d97706" stroke-width="1.5" />
    <text x="483" y="169" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="700" fill="#92400e">POP3 (Baixa Local)</text>
    <text x="483" y="183" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" fill="#78350f">Transfere p/ o PC e apaga</text>
    <text x="483" y="196" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" fill="#78350f">do servidor (sem sincronia)</text>

    <rect x="572" y="152" width="154" height="54" rx="7" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.6" />
    <text x="649" y="169" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="700" fill="#075985">IMAP (Sincronizado)</text>
    <text x="649" y="183" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" fill="#0369a1">Mantém no servidor em</text>
    <text x="649" y="196" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" fill="#0369a1">espelho (PC + Celular)</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 1**
> 1. **`Para`** é quem executa; **`Cc`** é cópia visível para ciência; **`Cco`** é cópia oculta (ninguém vê os endereços em `Cco` — nem entre si!) usada para preservar privacidade em envios coletivos.
> 2. **`Responder a Todos`** alcança remetente, `Para` e `Cc`, mas **nunca** quem estava em `Cco`; apenas **`Encaminhar`** preserva automaticamente os anexos originais.
> 3. **SMTP** envia a mensagem; **POP3** baixa para um único PC (apagando do servidor por padrão); **IMAP** mantém tudo sincronizado no servidor entre computador, celular e WebMail.

---

### 🛑 Checkpoints do Eixo 1 (Fixação Imediata)

### Questão 01
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um Oficial Administrativo da Prefeitura precisa enviar um comunicado oficial de recadastramento para 120 fornecedores cadastrados, garantindo que nenhuma empresa consiga visualizar o endereço de e-mail das demais concorrentes, mas deixando visível que a Secretaria de Administração está acompanhando o envio. Para cumprir corretamente esse objetivo, ele deve preencher os campos da seguinte maneira:

(A) inserir os 120 fornecedores no campo `Cco:` e o e-mail da Secretaria de Administração no campo `Cc:`.
(B) inserir os 120 fornecedores no campo `Cc:` e o e-mail da Secretaria de Administração no campo `Cco:`.
(C) inserir os 120 fornecedores no campo `Para:` e marcar a opção de encaminhamento automático para o servidor.
(D) inserir todos os 120 fornecedores no campo `Assunto:` e enviar a mensagem vazia pela pasta Rascunhos.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** O campo **`Cco:`** (Cópia Oculta) impede que os fornecedores enxerguem os endereços uns dos outros, enquanto o campo **`Cc:`** (Com Cópia) deixa visível que a Secretaria de Administração está ciente do envio.
- **(B) ERRADA:** Inverteu os campos! Colocar os fornecedores em `Cc:` exporia todos os e-mails uns aos outros, violando a privacidade pedida.
- **(C) ERRADA:** Colocar todos no campo `Para:` também deixa todos os endereços totalmente visíveis para o grupo inteiro.
- **(D) ERRADA:** `Assunto:` serve apenas para o título do e-mail, e mensagens na pasta Rascunhos não são enviadas.
</details>

---

### Questão 02
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
A servidora Mariana recebeu um e-mail institucional do setor de Licitações contendo uma minuta de edital em anexo. O e-mail tinha Mariana no campo `Para:`, o Diretor Jurídico em `Cc:` e a Controladoria Interna em `Cco:`. Caso Mariana clique no botão **"Responder a Todos"** sem adicionar novos destinatários manualmente, assinale a alternativa CORRETA sobre o que ocorrerá.

(A) A resposta será entregue apenas ao remetente original e incluirá automaticamente o arquivo anexo da minuta.
(B) A resposta será enviada ao remetente, aos destinatários em `Para:` e `Cc:`, mas não alcançará quem estava em `Cco:`.
(C) A resposta será entregue exclusivamente à Controladoria Interna em `Cco:`, revelando seu endereço ao Diretor Jurídico.
(D) A resposta será copiada automaticamente para a pasta Lixo Eletrônico e encaminhada com todos os anexos originais.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** **Responder a Todos** envia a resposta ao remetente original + todos os visíveis (`Para:` e `Cc:`), mas **nunca** inclui quem estava em **`Cco:`** (preservando o sigilo da cópia oculta!).
- **(A) ERRADA:** Enviar apenas ao remetente é a função de **Responder** (simples), e responder não inclui anexos originais por padrão.
- **(C) ERRADA:** Inverte totalmente a lógica de privacidade do `Cco:`.
- **(D) ERRADA:** Responder a Todos não direciona mensagens à pasta Lixo Eletrônico nem encaminha anexos por padrão.
</details>

---

### Questão 03
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um técnico de informática da Prefeitura configurou o correio eletrônico institucional do chefe de gabinete para que todas as mensagens recebidas, lidas e organizadas em subpastas permaneçam armazenadas no servidor e apareçam **sincronizadas em tempo real** tanto no computador da repartição quanto no smartphone corporativo. Assinale a alternativa que apresenta CORRETAMENTE os protocolos utilizados para **recebimento sincronizado** e para **envio** dessas mensagens, respectivamente.

(A) POP3 para recebimento sincronizado e HTTP para envio das mensagens.
(B) SMTP para recebimento sincronizado e POP3 para envio das mensagens.
(C) IMAP para recebimento sincronizado e SMTP para envio das mensagens.
(D) FTP para recebimento sincronizado e IMAP para envio das mensagens.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** **IMAP** mantém as mensagens no servidor em espelho sincronizado entre múltiplos dispositivos, enquanto **SMTP** é o protocolo responsável pelo **envio** (saída) de e-mails.
- **(A) ERRADA:** POP3 baixa para um único dispositivo sem sincronizar pastas em tempo real, e HTTP é protocolo de páginas web.
- **(B) ERRADA:** Inverteu as funções — SMTP envia (não recebe) e POP3 recebe (não envia).
- **(D) ERRADA:** FTP é protocolo de transferência de arquivos, e IMAP é de recebimento, não de envio.
</details>

---

## EIXO 2: Gestão de Arquivos Digitais — Pastas, Extensões, Atalhos do Windows, Compactação e Nuvem

Na Semana 07 (Arquivologia), você viu que um arquivo físico bagunçado impede a Prefeitura de achar um contrato em uma auditoria. No computador, vale exatamente a mesma regra: **Gestão de Arquivos Digitais** é a Arquivologia aplicada dentro do sistema operacional (como o Windows 10 e Windows 11). Vamos entender como o sistema organiza tudo do zero!

### 1. Arquitetura de Pastas, Caminho (*Path*) e os 9 Caracteres Proibidos

Pense no disco rígido do seu computador (**Unidade `C:\`**) como o **prédio da Prefeitura**:
* **Unidade de Disco (`C:\`, `D:\`, `E:\`):** É o "prédio" ou mídia física onde os dados moram (`C:\` costuma ser o disco principal onde o Windows está instalado; `E:\` costuma ser um pendrive conectado na entrada USB).
* **Pastas (ou Diretórios):** São os **armários e gavetas** que agrupam arquivos por tema, ano ou setor. Uma pasta dentro da outra chama-se **subpasta**.
* **Arquivo:** É a unidade básica de informação gravada no computador — um ofício, uma planilha, uma foto, um PDF.
* **Caminho (*Path*):** É o **endereço completo** que mostra exatamente em qual gaveta um arquivo está guardado. Exemplo: `C:\Prefeitura\2026\Licitacoes\Edital_014.pdf`. Repare que o Windows usa a **barra invertida (`\`)** para separar cada pasta!

#### Os 9 Caracteres Proibidos em Nomes de Arquivos no Windows (Por Quê?)
Você já tentou salvar um arquivo como `Ofício 14/2026.docx` no Windows e recebeu uma mensagem de erro? **Não é capricho do sistema!** O Windows proíbe exatamente **9 caracteres** nos nomes de arquivos e pastas porque **ele já reserva esses símbolos para comandos internos** (separar pastas, indicar unidade ou fazer buscas):

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title"><span>OS 9 CARACTERES PROIBIDOS NO WINDOWS E O PORQUÊ DE CADA UM</span></div>
    <span class="edu-comp-badge">Cai em Prova!</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-rose">Proibidos: \  /  :  *  ?  "  &lt;  &gt;  |</mark></span>
    <span><mark class="hl-emerald">Permitidos: -  _  .  ( )  espaço</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose">\  /  :</mark> → Reservados para <strong>caminhos e unidades</strong> (ex.: <code>C:\Pasta\</code> e endereços web <code>https://</code>).</div>
      <div class="edu-ex-note">Por isso <u>nunca</u> use barra na data do arquivo! Em vez de <code>Ata 10/03/2026.pdf</code>, salve como <mark class="hl-emerald">2026-03-10_Ata_Reuniao.pdf</mark>.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose">*  ?</mark> → São <strong>caracteres curinga</strong> usados nas pesquisas (<code>*.pdf</code> busca todos os PDFs; <code>doc?.txt</code> substitui 1 letra).</div>
      <div class="edu-ex-note">Se o Windows deixasse colocar <code>*</code> no nome do arquivo, o sistema de busca ficaria confuso!</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-rose">"  &lt;  &gt;  |</mark> → Usados no Prompt de Comando para delimitar textos (<code>"</code>) e redirecionar fluxos de dados (<code>&lt; &gt; |</code>).</div>
      <div class="edu-ex-note"><strong>Dica profissional de Prefeitura:</strong> comece nomes com <code>AAAA-MM-DD_Setor_Assunto_v01</code> — assim os arquivos ficam em <u>ordem cronológica automática</u>!</div>
    </div>
  </div>
</div>

### 2. Extensões de Arquivo: O "Crachá" de Identidade (e o Golpe da Dupla Extensão)

Depois do último ponto no nome de um arquivo vêm normalmente 3 ou 4 letras — por exemplo, `.docx`, `.pdf`, `.xlsx`, `.jpg`. Esse sufixo chama-se **extensão de arquivo**. Ele funciona como o **crachá do documento**: é olhando para a extensão que o Windows descobre *qual programa* deve abrir aquele arquivo quando você dá um clique duplo!

Conheça os **4 grupos de extensões** que todo Oficial Administrativo precisa bater o olho e reconhecer:

| Grupo | Extensões Principais | O que são na rotina da Prefeitura? |
| :--- | :--- | :--- |
| **Documentos & Escritório** | `.docx` (Word), `.xlsx` (Excel), `.pptx` (PowerPoint), `.odt`/`.ods` (LibreOffice), `.txt` (texto puro sem formatação), `.csv` (planilha separada por vírgula/ponto e vírgula), `.pdf` (documento portátil de layout fixo) | Ofícios, planilhas orçamentárias, apresentações e editais prontos para publicação (`.pdf` evita que a formatação desalinhe em outro PC!). |
| **Imagens, Áudio & Vídeo** | `.jpg`/`.jpeg` (foto compactada com leve perda), `.png` (imagem sem perda e aceita fundo transparente — ótimo para brasões!), `.svg` (imagem vetorial que não borra no zoom), `.mp3` (áudio), `.mp4` (vídeo) | Fotos de vistorias de obras, brasão oficial da Prefeitura em `.png`, gravações de audiências públicas. |
| **Compactados (Pacotes)** | `.zip`, `.rar`, `.7z` | "Malas digitais" que comprimem e agrupam dezenas de arquivos em um único pacote menor para envio ou arquivo. |
| **Executáveis & Scripts (PERIGO!)** | `.exe`, `.bat`, `.msi`, `.scr`, `.vbs`, `.js`, `.cmd` | São **programas que executam comandos** diretamente no computador! Nunca abra um desses recebido por e-mail desconhecido! |

> [!CAUTION]
> **O Golpe da Dupla Extensão (`Boleto_Prefeitura.pdf.exe`):**  
> Por padrão, o Windows costuma **ocultar as extensões de tipos de arquivo conhecidos**. Criminosos exploram isso enviando um arquivo chamado `NotaFiscal.pdf.exe`: na tela do servidor desatento, o Windows esconde o `.exe` e mostra apenas `NotaFiscal.pdf` — fazendo parecer um PDF inofensivo, quando na verdade é um **programa executável malicioso**! (Por isso, boa prática no Explorador de Arquivos é ativar **Exibir → Extensões de nomes de arquivos**.)

### 3. Operações e Atalhos Essenciais no Explorador de Arquivos (`Win + E`)

O gerenciador de arquivos do Windows chama-se **Explorador de Arquivos** (atalho: **`Win + E`**). Vamos dominar **uma operação de cada vez**, com foco nas 3 pegadinhas que as bancas adoram:

#### Pegadinha 1 — Copiar (`Ctrl + C`) × Recortar/Mover (`Ctrl + X`) × Arrastar e Soltar
* **Copiar (`Ctrl + C` depois `Ctrl + V`):** Cria uma **duplicata** na pasta de destino e mantém o original intacto na pasta de origem.
* **Recortar/Mover (`Ctrl + X` depois `Ctrl + V`):** **Retira** o arquivo da pasta de origem e o leva para a pasta de destino (não cria cópia duplicada!).
* **E quando você ARRASTA E SOLTA com o botão esquerdo do mouse?** Preste muita atenção à regra lógica do Windows:
  * Arrastar para outra pasta **NA MESMA UNIDADE DE DISCO** (ex.: de `C:\Downloads` para `C:\Oficios`) → o Windows **MOVE** o arquivo!
  * Arrastar para **OUTRA UNIDADE DE DISCO** (ex.: de `C:\Oficios` para o pendrive `E:\Backup`) → o Windows **COPIA** o arquivo (preservando o original no computador)!
  * *(Dica extra: segurar `Ctrl` ao arrastar sempre força **COPIAR**; segurar `Shift` ao arrastar sempre força **MOVER**!)*

#### Pegadinha 2 — `Delete` (Lixeira) × `Shift + Delete` (Exclusão Permanente) × Pendrive
* **`Delete` (ou `Del`):** Em arquivos guardados no disco local (`C:\`), envia o arquivo para a **Lixeira**. Ele continua ocupando espaço em disco, mas **pode ser restaurado** para a pasta original se você se arrepender!
* **`Shift + Delete`:** **Pula a Lixeira** e realiza a **exclusão permanente** do arquivo (o Windows mostra um aviso perguntando se você tem certeza!).
* **Exceção que derruba na prova — Pendrive e Pasta de Rede:** Se você apertar apenas `Delete` em um arquivo salvo num **pendrive (`E:\`)** ou em uma **pasta compartilhada na rede da Prefeitura**, ele **NÃO vai para a Lixeira do Windows** — é excluído permanentemente direto!

#### Pegadinha 3 — Atalhos Rápidos de Produtividade no Windows
* **`F2`:** **Renomear** o arquivo ou pasta selecionado.
* **`Ctrl + A`:** **Selecionar tudo** dentro da pasta aberta *(lembre-se: no Word em português é `Ctrl + T`, mas no Explorador de Arquivos do Windows é `Ctrl + A` de "All"!)*.
* **`Ctrl + Z`:** **Desfazer** a última ação (ex.: desfaz um movimento ou renomeação errada na hora!).
* **`Shift + clique`:** Seleciona um bloco **contínuo (seguido)** de arquivos (do primeiro ao último clicado).
* **`Ctrl + clique`:** Seleciona arquivos **alternados (salteados)** — ex.: só o 1º, o 4º e o 9º arquivo da pasta!
* **`Alt + Enter`:** Abre a janela de **Propriedades** do arquivo (tamanho exato, data de criação, caminho e atributos como *Somente Leitura*).
* **`Win + L`:** **Bloqueia a tela** do computador instantaneamente (regra obrigatória de segurança toda vez que o servidor levanta da mesa na Prefeitura!).

### 4. Compactação (`.zip` / `.rar`) e Armazenamento em Nuvem (*Cloud Storage*)

* **Compactação de arquivos:** Imagine precisar mandar 40 comprovantes em PDF por e-mail. Anexar um por um dá trabalho e pode estourar o limite. Um **compactador** (como o recurso nativo do Windows para `.zip`, o **WinRAR** ou o **7-Zip**) comprime padrões repetitivos de dados para **reduzir o tamanho** e junta todos os 40 arquivos dentro de **um único pacote** (ex.: `Prestacao_Contas_2026.zip`), podendo inclusive proteger o pacote com senha. *(Nota: fotos `.jpg` e vídeos `.mp4` já são comprimidos internamente, então quase não encolhem mais ao virar `.zip` — mas ainda ficam agrupados num só pacote!)*
* **Armazenamento em Nuvem (*Cloud Storage*):** Serviços como **Google Drive**, **Microsoft OneDrive** e **Dropbox** guardam seus arquivos em grandes servidores remotos (*data centers*) acessados pela internet.
  * *Vantagens na Prefeitura:* acesso de qualquer máquina autorizada, **edição colaborativa em tempo real**, **histórico de versões** (recuperar como a planilha estava ontem!) e **controle fino de permissões de compartilhamento**: **Leitor** (só vê; inclusive o proprietário pode **impedir download/impressão**!), **Comentador** (sugere sem alterar o texto) e **Editor** (altera tudo).
  * *Alerta fatal de prova (caiu em Rodeiro/MG 2025!):* A nuvem é excelente, mas **NÃO elimina completamente a necessidade de backups locais**! Se a internet da repartição cair, se a conta institucional for invadida ou se um arquivo corrompido for sincronizado automaticamente, você precisa de cópia local/isolada!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title"><span>DIAGRAMA VISUAL 2: REGRAS DE OURO DE ARQUIVOS NO WINDOWS</span></div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 228" class="w-full h-auto" role="img" aria-label="Esquema visual mostrando árvore de pastas, arrastar e soltar na mesma unidade versus pendrive, Delete versus Shift+Delete e níveis de permissão na nuvem">
    <rect x="0" y="0" width="760" height="228" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">Eixo 2 — Operações Críticas de Gestão de Arquivos Digitais</text>

    <!-- Bloco 1: Arrastar -->
    <rect x="18" y="44" width="230" height="168" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.6" />
    <text x="133" y="64" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.2" font-weight="700" fill="#065f46">1. ARRASTAR E SOLTAR</text>
    <rect x="30" y="76" width="206" height="54" rx="7" fill="#ecfdf5" stroke="#10b981" />
    <text x="133" y="93" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="700" fill="#065f46">Mesma Unidade (C: → C:)</text>
    <text x="133" y="108" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.6" fill="#047857">Ação padrão: MOVE o arquivo</text>
    <text x="133" y="121" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" fill="#047857">(Ctrl + arrastar força COPIAR)</text>

    <rect x="30" y="140" width="206" height="58" rx="7" fill="#f0f9ff" stroke="#0284c7" />
    <text x="133" y="157" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="700" fill="#075985">Unidade Diferente (C: → E:)</text>
    <text x="133" y="172" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.6" fill="#0369a1">Ação padrão: COPIA o arquivo</text>
    <text x="133" y="185" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" fill="#0369a1">(Shift + arrastar força MOVER)</text>

    <!-- Bloco 2: Exclusão -->
    <rect x="264" y="44" width="232" height="168" rx="10" fill="#ffffff" stroke="#e11d48" stroke-width="1.6" />
    <text x="380" y="64" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.2" font-weight="700" fill="#9f1239">2. LIXEIRA × PERMANENTE</text>
    <rect x="276" y="76" width="208" height="36" rx="7" fill="#eef2ff" stroke="#4f46e5" />
    <text x="380" y="91" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.8" font-weight="700" fill="#312e81">Delete (no Disco C:)</text>
    <text x="380" y="104" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8" fill="#3730a3">Vai p/ Lixeira (pode restaurar)</text>

    <rect x="276" y="120" width="208" height="36" rx="7" fill="#fff1f2" stroke="#e11d48" />
    <text x="380" y="135" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.8" font-weight="700" fill="#9f1239">Shift + Delete</text>
    <text x="380" y="148" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8" fill="#881337">Pula Lixeira (exclusão definitiva)</text>

    <rect x="276" y="164" width="208" height="36" rx="7" fill="#fffbeb" stroke="#d97706" />
    <text x="380" y="179" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.8" font-weight="700" fill="#92400e">Pendrive (USB) ou Rede</text>
    <text x="380" y="192" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8" fill="#78350f">Delete já exclui SEM ir p/ Lixeira!</text>

    <!-- Bloco 3: Extensões & Nuvem -->
    <rect x="512" y="44" width="230" height="168" rx="10" fill="#ffffff" stroke="#4f46e5" stroke-width="1.6" />
    <text x="627" y="64" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.2" font-weight="700" fill="#312e81">3. EXTENSÕES &amp; NUVEM</text>
    <rect x="524" y="76" width="206" height="54" rx="7" fill="#ecfdf5" stroke="#059669" />
    <text x="627" y="92" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.8" font-weight="700" fill="#065f46">Documentos &amp; Pacotes</text>
    <text x="627" y="106" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.1" fill="#047857">.pdf  .docx  .xlsx  .csv  .png  .zip</text>
    <text x="627" y="120" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8" font-weight="700" fill="#be123c">Perigo: .exe .bat .scr .js .vbs</text>

    <rect x="524" y="140" width="206" height="58" rx="7" fill="#eef2ff" stroke="#4f46e5" />
    <text x="627" y="156" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.8" font-weight="700" fill="#312e81">Nuvem (Drive / OneDrive)</text>
    <text x="627" y="170" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8" fill="#3730a3">Permissões: Leitor / Comentador / Editor</text>
    <text x="627" y="184" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8" font-weight="700" fill="#4338ca">NÃO dispensa backup local!</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 2**
> 1. O Windows proíbe **9 caracteres** em nomes (`\ / : * ? " < > |`) porque os usa internamente; já as **extensões** (`.pdf`, `.docx`, `.zip`) identificam o tipo de arquivo — desconfie sempre de executáveis (`.exe`, `.bat`, `.scr`) e da **dupla extensão**.
> 2. Ao **arrastar e soltar** no Windows: na **mesma unidade** ele **MOVE**; entre **unidades diferentes** (ex.: `C:` → pendrive) ele **COPIA**. E **`Shift + Delete`** (ou `Delete` em pendrive/rede) apaga permanentemente sem passar pela Lixeira!
> 3. A **nuvem** (Google Drive/OneDrive) permite sincronização, histórico de versões e permissões granulares (*Leitor/Comentador/Editor*), mas **não elimina** a necessidade de backups locais.

---

### 🛑 Checkpoints do Eixo 2 (Fixação Imediata)

### Questão 04
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
No setor de Protocolo de uma Prefeitura, um servidor tentou salvar um documento no Microsoft Windows utilizando um nome contendo símbolos não permitidos pelo sistema de arquivos. Assinale a alternativa em que o nome do arquivo é **TOTALMENTE VÁLIDO** para gravação no Windows.

(A) `Oficio_045/2026_Secretaria.pdf`
(B) `Ata_Reuniao:Comissao_02.docx`
(C) `2026-03-18_Relatorio_Licita_v01.pdf`
(D) `Planilha_Gastos_2026*.xlsx`
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Utiliza apenas letras, números, hífens (`-`), sublinhados (`_`) e o ponto da extensão — todos 100% válidos (e ainda garante ordenação cronológica automática pelo formato `AAAA-MM-DD`!).
- **(A) ERRADA:** Contém a barra **`/`**, que é um dos 9 caracteres proibidos no Windows.
- **(B) ERRADA:** Contém dois-pontos **`:`**, proibido em nomes de arquivos por ser reservado às unidades de disco (`C:`).
- **(D) ERRADA:** Contém asterisco **`*`**, proibido por ser caractere curinga de busca.
</details>

---

### Questão 05
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um Oficial Administrativo abriu o Explorador de Arquivos do Windows (`Win + E`) e, usando apenas o botão esquerdo do mouse (sem segurar teclas extras), arrastou o arquivo `Orcamento.xlsx` da pasta `C:\Documentos` para a pasta `E:\Pendrive_Setor`. Em seguida, apagou uma cópia antiga diretamente dentro do pendrive `E:\` pressionando a tecla `Delete`. Assinale a alternativa CORRETA sobre o resultado dessas duas ações.

(A) O arquivo foi movido da unidade `C:` para `E:`, e o item apagado no pendrive foi enviado para a Lixeira do Windows.
(B) O arquivo foi copiado de `C:` para `E:` mantendo o original em `C:`, e o item apagado no pendrive foi excluído permanentemente.
(C) O arquivo foi excluído das duas unidades simultaneamente, e o Windows criou um pacote compactado `.zip` na Área de Trabalho.
(D) O arquivo foi apenas renomeado na unidade `C:`, pois o Windows bloqueia a transferência de planilhas para unidades removíveis.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Arrastar entre **unidades diferentes** (`C:` → `E:`) executa **CÓPIA** por padrão (o original continua em `C:`); e pressionar `Delete` em arquivo salvo em **pendrive** (unidade removível) exclui permanentemente **sem enviar à Lixeira**!
- **(A) ERRADA:** Erra os dois comportamentos: entre unidades diferentes o padrão é copiar (não mover), e pendrive não usa a Lixeira do Windows.
- **(C) e (D) ERRADAS:** Descrevem comportamentos inexistentes no Explorador de Arquivos do Windows.
</details>

---

### Questão 06
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Ao trabalhar com pastas que reúnem dezenas de documentos no Explorador de Arquivos do Windows, um servidor precisa selecionar apenas o 1º, o 5º e o 8º arquivos (sem marcar os demais), renomear um documento selecionado e, ao sair da estação de trabalho para ir ao arquivo físico, bloquear imediatamente a tela do computador. Os recursos e atalhos CORRETOS para essas três ações são, respectivamente:

(A) `Ctrl + clique` para seleção alternada, `F2` para renomear e `Win + L` para bloquear a tela.
(B) `Shift + clique` para seleção alternada, `F5` para renomear e `Ctrl + W` para bloquear a tela.
(C) `Alt + clique` para seleção alternada, `F1` para renomear e `Win + D` para bloquear a tela.
(D) `Tab + clique` para seleção alternada, `F12` para renomear e `Ctrl + P` para bloquear a tela.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** **`Ctrl + clique`** seleciona arquivos salteados/alternados; **`F2`** renomeia o item selecionado; e **`Win + L`** (*Lock*) bloqueia imediatamente a sessão do Windows!
- **(B) ERRADA:** `Shift + clique` faz seleção **contínua** (em bloco), `F5` atualiza a pasta e `Ctrl + W` fecha a janela/guia.
- **(C) ERRADA:** `F1` abre Ajuda e `Win + D` apenas minimiza janelas para mostrar a Área de Trabalho (sem bloquear com senha!).
- **(D) ERRADA:** `Ctrl + P` chama impressão e `F12` é "Salvar Como" no Office.
</details>

---

## EIXO 3: Internet, Intranet, Extranet e Navegadores (Browsers) no Dia a Dia

Quase todos os sistemas modernos de uma Prefeitura — Portal da Transparência, Diário Oficial, ponto eletrônico, emissão de notas fiscais e sistema de protocolo digital — rodam dentro de um **navegador de internet (*browser*)**. Para acertar 100% das questões da ACCESS sobre redes e navegadores, vamos esclarecer **um conceito por vez**, eliminando as pegadinhas mais repetidas!

### 1. Internet × Intranet × Extranet (Mesmos Protocolos, Públicos Diferentes!)

Imagine o prédio físico da Prefeitura Municipal:
* A **praça pública em frente** ao prédio, onde qualquer cidadão do mundo pode passar livremente = **Internet**.
* Os **corredores internos das secretarias**, acessíveis apenas por servidores com crachá/login = **Intranet**.
* A **sala de reuniões de licitação**, onde alguns fornecedores externos previamente credenciados recebem um crachá temporário para entrar e entregar documentos = **Extranet**.

Agora veja a definição técnica exata de cada uma (repare no detalhe que a ACCESS cobra sempre!):

1. **Internet:** É a rede mundial pública de computadores interligados, aberta ao público geral, baseada na pilha de protocolos padrão **`TCP/IP`** (o conjunto universal de regras que divide dados em pacotes e sabe para qual endereço IP entregá-los).
2. **Intranet:** É uma rede **privada e restrita** a uma organização (ex.: o portal interno da Prefeitura contendo RH, contracheque, protocolo e comunicados para servidores autenticados).
   * **A Pegadinha Número 1 da ACCESS:** A Intranet usa **EXATAMENTE OS MESMOS PROTOCOLOS E TECNOLOGIAS DA INTERNET (`TCP/IP`, `HTTP/HTTPS`, navegadores como Chrome/Edge)**! Ela **não** usa "protocolos proprietários diferentes"! Além disso, estar conectado à Intranet **não impede** o servidor de acessar a Internet externa (basta a rede da Prefeitura possuir conexão controlada por firewall!).
3. **Extranet:** É uma extensão controlada da Intranet que libera acesso autenticado (por login/senha ou VPN) a **usuários externos específicos** ligados ao órgão — como fornecedores, empresas terceirizadas, contadores ou cidadãos credenciados em um módulo restrito.

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title"><span>COMPARATIVO DIRETO: INTERNET × INTRANET × EXTRANET</span></div>
    <span class="edu-comp-badge">Pegadinha Clássica</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-emerald">Internet (Pública)</mark></span>
    <span><mark class="hl-indigo">Intranet (Interna)</mark></span>
    <span><mark class="hl-amber">Extranet (Parceiros Externos)</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-emerald">Internet</mark>: Portal da Transparência da Prefeitura — aberto a qualquer cidadão em qualquer país.</div>
      <div class="edu-ex-note">Usa pilha <code>TCP/IP</code> + navegador padrão; acesso público.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-indigo">Intranet</mark>: Portal do Servidor Municipal (holerite, férias, memorandos internos) acessado por navegador somente com login funcional.</div>
      <div class="edu-ex-note">Usa os <u>mesmos protocolos</u> (<code>TCP/IP</code>, <code>HTTPS</code>) e navegadores da Internet, mas com acesso restrito ao público interno!</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence"><mark class="hl-amber">Extranet</mark>: Área restrita do sistema de Compras onde fornecedores externos cadastrados acompanham empenhos e enviam notas fiscais.</div>
      <div class="edu-ex-note">Ponte controlada entre a rede interna do órgão e parceiros externos autorizados.</div>
    </div>
  </div>
</div>

### 2. Anatomia de uma URL e a Diferença Real entre `HTTP` e `HTTPS`

Quando você digita um endereço na barra do navegador — por exemplo, `https://www.birigui.sp.gov.br/portal/editais` — está escrevendo uma **URL (*Uniform Resource Locator*)**, o "endereço completo" de um recurso na Web:
* **`https://`** → **Protocolo** (a regra de comunicação usada para buscar a página).
* **`www.birigui.sp.gov.br`** → **Domínio / Host** (o nome amigável do servidor; um serviço chamado **DNS** — *Domain Name System* — funciona como a "agenda telefônica da internet", traduzindo esse nome fácil para o número **IP** real do servidor!).
* **`/portal/editais`** → **Caminho** (a página ou pasta específica dentro daquele site).

#### `HTTP` × `HTTPS` (e a Pegadinha do Cadeado!)
* **HTTP (*Hypertext Transfer Protocol*):** É o protocolo básico usado para exibir páginas da Web (HTML, imagens, textos). **Problema:** no HTTP puro, os dados viajam em **texto aberto** pela rede — como um **cartão-postal** sem envelope que qualquer pessoa no caminho consegue ler!
* **HTTPS (*HTTP Secure*):** É o HTTP protegido por uma camada de **criptografia (`TLS` / antigo `SSL`)**. Os dados viajam dentro de um **"envelope lacrado"** entre o seu navegador e o servidor do site, garantindo **confidencialidade** e **integridade** durante o trajeto!
* **Atenção à Pegadinha de Prova sobre o Cadeado (`HTTPS`):** Ter `https://` e o ícone de cadeado **garante que a comunicação está criptografada** (ninguém no Wi-Fi consegue espionar sua senha no caminho), mas **NÃO garante que o site seja honesto ou oficial!** Hoje, golpistas também criam sites falsos com `https://` — por isso você sempre deve conferir o **domínio exato** (ex.: `birigui.sp.gov.br` e não `birigui-pagamento.xyz`)!

### 3. Navegadores (*Browsers*) na Prática: Recursos, Atalhos e a Verdade sobre a Aba Anônima

Um **navegador (*browser*)** — como **Google Chrome**, **Microsoft Edge** (que substituiu o antigo **Internet Explorer** no Windows 10/11) e **Mozilla Firefox** — é o programa feito para acessar e interpretar páginas da Web (`HTML`), fazer buscas e gerenciar downloads. *(Pegadinha real da ACCESS: salvar arquivos de texto como `.doc` **NÃO** é função de navegador — é função de editor de texto como o Word!)*

Vamos esclarecer **um recurso por vez**:

1. **Cache (Arquivos Temporários):** Quando você entra todo dia no sistema da Prefeitura, o navegador guarda cópias temporárias de imagens, logotipos e códigos leves no disco do computador (no antigo Internet Explorer, ficava na pasta *Temporary Internet Files*). *Por quê?* Para **carregar a página muito mais rápido** na próxima visita sem precisar baixar o logotipo de novo! *(Se uma página parecer "presa" numa versão antiga, aperte **`Ctrl + F5`** para recarregar ignorando o cache!)*
2. **Cookies:** São **pequenos arquivos de texto** salvos pelo site no seu navegador para "lembrar de você" — mantêm sua sessão logada, o idioma escolhido, itens no carrinho ou preferências de exibição. *Atenção:* cookies **NÃO são vírus!** Porém, cookies de terceiros podem ser usados para rastrear seus hábitos de navegação para anúncios.
3. **Extensões / Complementos (*Add-ons*):** Pequenos programas extras instalados dentro do navegador (ex.: bloqueador de anúncios, tradutor, leitor de PDF). Cada navegador possui sua própria loja oficial — o Chrome usa a *Chrome Web Store*, o Firefox usa a *Mozilla Add-ons* e o Edge usa a loja da Microsoft *(pegadinha real de Rodeiro/MG: extensões do Firefox **não** precisam vir da Microsoft Store!)*.
4. **Atualizações Automáticas:** Navegadores modernos como Chrome, Firefox e Edge verificam e aplicam atualizações de segurança **automaticamente em segundo plano**, sem o usuário precisar baixar instalador manual toda semana.
5. **Navegação Anônima / Privativa (`Ctrl + Shift + N` no Chrome/Edge; `Ctrl + Shift + P` no Firefox):**
   * **O que ela FAZ (no seu computador local):** Ao fechar todas as abas anônimas, o navegador **não grava** histórico de páginas visitadas, cookies daquela sessão, buscas digitadas nem dados preenchidos em formulários naquela máquina. Muito útil em computadores compartilhados!
   * **O que ela NÃO FAZ (armadilha favorita das bancas!):**
     * **NÃO** esconde sua navegação do **provedor de internet**, do **administrador da rede/TI da Prefeitura** nem dos **sites que você acessou**!
     * **NÃO** apaga **arquivos baixados (downloads)** nem **favoritos** salvos manualmente durante a sessão anônima!
     * **NÃO** protege contra vírus ou golpes caso você clique em um link malicioso!

#### Atalhos de Navegador e Pesquisa no Google que Caem na ACCESS

| Atalho (Chrome / Edge / Firefox) | Função Exata no Navegador | Dica de Memória |
| :--- | :--- | :--- |
| **`Ctrl + T`** | Abrir **nova guia** (aba) | **T** de *Tab* |
| **`Ctrl + W`** (ou `Ctrl + F4`) | **Fechar** a guia atual | Fecha só a aba ativa |
| **`Ctrl + Shift + T`** | **Reabrir** a última guia fechada por acidente! | O salvador de vidas no trabalho |
| **`Ctrl + N`** | Abrir **nova janela** normal | **N** de *New window* |
| **`Ctrl + Shift + N`** *(Chrome/Edge)* | Abrir **nova janela anônima** *(no Firefox: `Ctrl + Shift + P`)* | Caiu em Domingos Martins/ES! |
| **`Ctrl + D`** | Adicionar página atual aos **Favoritos** | Estrela na barra de endereços |
| **`Ctrl + H`** | Abrir o **Histórico** de navegação | **H** de *History* |
| **`Ctrl + J`** | Abrir a aba de **Downloads** | Arquivos baixados |
| **`Ctrl + F`** | **Localizar** texto dentro da página aberta | **F** de *Find* |
| **`F5`** / **`Ctrl + F5`** | Atualizar página / Atualizar **limpando o cache** | Resolve páginas travadas |

* **Dica Rápida de Pesquisa no Google (caiu em Domingos Martins/ES!):**
  * **Aspas (`"decreto municipal 2026"`):** busca a **frase ou expressão exata**, naquela ordem precisa!
  * **Sinal de menos (`birigui -futebol`):** exclui páginas que contenham aquela palavra.
  * **Operador `site:` (`edital licitacao site:birigui.sp.gov.br`):** pesquisa **somente** dentro do site oficial especificado!

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title"><span>DIAGRAMA VISUAL 3: REDES (INTERNET × INTRANET × EXTRANET) E ABA ANÔNIMA</span></div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 228" class="w-full h-auto" role="img" aria-label="Diagrama comparando Internet, Intranet e Extranet por círculos concêntricos e resumindo o que a navegação anônima oculta versus o que continua visível">
    <rect x="0" y="0" width="760" height="228" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">Eixo 3 — Escopos de Rede (TCP/IP) e Limites da Navegação Anônima</text>

    <!-- Painel Esquerdo: 3 Círculos -->
    <rect x="18" y="42" width="356" height="172" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="196" y="60" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#065f46">1. MESMOS PROTOCOLOS (TCP/IP), ACESSOS DIFERENTES</text>

    <rect x="34" y="70" width="324" height="132" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="1.6" />
    <text x="50" y="87" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="700" fill="#065f46">INTERNET — Pública Global (Qualquer cidadão)</text>

    <rect x="54" y="96" width="284" height="96" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="1.6" />
    <text x="70" y="113" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="700" fill="#92400e">EXTRANET — Parceiros Externos c/ Login</text>

    <rect x="76" y="124" width="240" height="58" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8" />
    <text x="196" y="146" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="700" fill="#312e81">INTRANET — Privada Interna</text>
    <text x="196" y="162" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" fill="#3730a3">Apenas servidores autenticados (RH, Protocolo)</text>

    <!-- Painel Direito: Aba Anônima -->
    <rect x="390" y="42" width="352" height="172" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="566" y="60" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#312e81">2. NAVEGAÇÃO ANÔNIMA (Ctrl+Shift+N)</text>

    <rect x="406" y="72" width="320" height="58" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5" />
    <text x="418" y="88" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="700" fill="#065f46">✓ O QUE ELA FAZ (apenas no PC local):</text>
    <text x="418" y="103" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" fill="#047857">• Não salva histórico de sites, cookies nem dados de formulários</text>
    <text x="418" y="117" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" fill="#047857">  depois que todas as janelas anônimas são fechadas.</text>

    <rect x="406" y="140" width="320" height="62" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6" />
    <text x="418" y="156" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="700" fill="#9f1239">✕ O QUE ELA NÃO FAZ (Pegadinhas!):</text>
    <text x="418" y="171" font-family="Segoe UI, Arial, sans-serif" font-size="8.3" fill="#881337">• NÃO oculta acesso do provedor, da TI da Prefeitura ou dos sites!</text>
    <text x="418" y="185" font-family="Segoe UI, Arial, sans-serif" font-size="8.3" fill="#881337">• NÃO apaga downloads e favoritos salvos • NÃO protege de vírus!</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 3**
> 1. **Internet** (pública), **Intranet** (privada interna) e **Extranet** (parceiros externos com login) compartilham os **mesmos protocolos (`TCP/IP`, `HTTP/HTTPS`)** — o que muda é quem tem autorização para entrar!
> 2. **HTTPS** criptografa o tráfego entre seu navegador e o site (envelope lacrado), mas o cadeado **não garante** que o site não seja golpe; já **cache** acelera visitas repetidas e **cookies** guardam preferências/sessões (não são vírus).
> 3. A **Navegação Anônima** (`Ctrl + Shift + N` no Chrome/Edge) evita gravar histórico e cookies no PC local, mas **não** esconde seu tráfego do provedor/rede da Prefeitura nem apaga downloads!

---

### 🛑 Checkpoints do Eixo 3 (Fixação Imediata)

### Questão 07
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
A Secretaria de Administração de um município disponibilizou um portal web acessado via Google Chrome onde fornecedores cadastrados, utilizando login e senha previamente fornecidos, podem consultar o andamento de empenhos e enviar notas fiscais eletrônicas. Diferentemente do portal aberto ao público geral e do sistema restrito exclusivamente aos servidores internos, essa arquitetura de rede denomina-se:

(A) Internet aberta, pois utiliza o protocolo `HTTPS` e um navegador padrão de mercado.
(B) Extranet, por estender de forma controlada recursos da rede interna a parceiros externos autenticados.
(C) Intranet isolada, porque impede qualquer comunicação baseada na pilha de protocolos `TCP/IP`.
(D) WebMail corporativo, por depender obrigatoriamente do protocolo `POP3` para exibir páginas HTML.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Quando uma instituição abre parte controlada de sua rede interna mediante autenticação para **usuários externos específicos** (como fornecedores/parceiros), temos uma **Extranet**!
- **(A) ERRADA:** Internet é aberta ao público geral sem vínculo prévio; usar `HTTPS` e navegador também ocorre na Intranet e na Extranet.
- **(C) ERRADA:** Intranet é apenas para o público interno (servidores), e tanto Intranet quanto Extranet **utilizam** a pilha `TCP/IP`!
- **(D) ERRADA:** `POP3` é protocolo de recebimento de e-mail, sem relação com portais web HTML.
</details>

---

### Questão 08
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um servidor municipal abriu uma **janela anônima** no Google Chrome (`Ctrl + Shift + N`) no computador da repartição para acessar uma página externa, fez o download de um manual em PDF e salvou o endereço nos Favoritos antes de fechar a janela. Sobre os efeitos reais da navegação anônima nesse caso, assinale a alternativa INCORRETA.

(A) O navegador não manterá o histórico de navegação nem os cookies locais dessa sessão após o fechamento da janela anônima.
(B) O arquivo PDF baixado e o endereço adicionado aos Favoritos continuarão salvos normalmente no computador do servidor.
(C) O administrador da rede da Prefeitura e o provedor de internet ainda podem registrar quais domínios foram acessados.
(D) O modo anônimo torna o computador imune a malwares e impede completamente que o site visitado identifique a conexão.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D** *(lembre-se: a questão pede a **INCORRETA**!)*
- **(D) INCORRETA (Gabarito):** A aba anônima **não** funciona como antivírus nem como "capa da invisibilidade" na rede! O site acessado e a rede da Prefeitura continuam vendo a conexão, e clicar em links maliciosos continua podendo infectar o PC.
- **(A), (B) e (C) CORRETAS:** Descrevem com precisão o que a navegação anônima apaga (histórico/cookies locais) e o que ela preserva ou não oculta (downloads, favoritos, registros do provedor/rede).
</details>

---

### Questão 09
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Durante uma pesquisa na internet para localizar um decreto municipal específico, o Oficial Administrativo observou o prefixo `https://` na barra de endereços e decidiu refinar sua busca no Google para encontrar exatamente a expressão `pregão eletrônico municipal`. Considerando os conceitos de protocolos web e busca avançada, assinale a alternativa CORRETA.

(A) O protocolo `HTTPS` criptografa o tráfego entre o navegador e o servidor, e a busca exata no Google é feita colocando a expressão entre aspas.
(B) O protocolo `HTTPS` elimina a necessidade de conferir o domínio do site, e a busca exata no Google é feita colocando a expressão entre parênteses.
(C) Os cookies salvos pelo navegador são programas executáveis maliciosos que apagam automaticamente todos os favoritos do usuário.
(D) O atalho `Ctrl + Shift + T` apaga permanentemente o cache do navegador e desconecta o computador da rede sem fio.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** **`HTTPS`** aplica criptografia (`TLS/SSL`) no transporte dos dados, e digitar uma expressão entre **aspas (`"..."`)** no Google força a busca pelo segmento exato!
- **(B) ERRADA:** O cadeado `HTTPS` **não** garante honestidade do site (é sempre preciso conferir o domínio!), e parênteses não fazem busca exata no Google.
- **(C) ERRADA:** Cookies são pequenos arquivos de texto de preferências/sessão, **não** são vírus nem programas executáveis.
- **(D) ERRADA:** `Ctrl + Shift + T` **reabre** a última guia fechada acidentalmente!
</details>

---

## EIXO 4: Segurança da Informação — Pilares CID, Malwares, Golpes, Defesas e Backup (Regra 3-2-1)

Chegamos ao coração da Informática Aplicada II — o tema que mais aparece junto com Rotinas Administrativas e LGPD nas provas do Instituto ACCESS! Pense no acervo digital da Prefeitura: folha de pagamento, prontuários de saúde, processos licitatórios e cadastro de tributos dos cidadãos. **Segurança da Informação** é o conjunto de regras, hábitos e ferramentas usadas para proteger esses dados contra vazamentos, adulterações ou desaparecimento.

### 1. Os Pilares da Segurança da Informação (Tríade CID + Complementares)

Antes de decorar nomes, entenda o problema prático que cada pilar resolve na Prefeitura — **um por vez**:

1. **Confidencialidade (Sigilo / Acesso Restrito):**
   * *Qual problema resolve?* Impedir que pessoas **não autorizadas leiam ou acessem** informações sigilosas (ex.: dados médicos de um paciente no posto de saúde ou a proposta lacrada de uma licitação).
   * *Como se protege na prática?* Senhas fortes, controle de perfis de acesso e **criptografia** (embaralhar os dados para que só quem tem a chave certa consiga ler — como acontece no WhatsApp e no `HTTPS`!). *(Caiu literalmente em Cataguases/MG!)*
2. **Integridade (Exatidão / Sem Adulteração):**
   * *Qual problema resolve?* Garantir que o documento ou dado **não foi alterado, apagado pela metade ou corrompido** sem autorização (ex.: garantir que ninguém mudou o valor de um empenho de 10.000 para 100.000 no meio do caminho!).
   * *Como se protege na prática?* Controle de permissões, registros de auditoria (*logs*), **função *Hash*** (uma "impressão digital matemática" do arquivo: se mudar uma única vírgula, o código *hash* muda completamente!) e **assinatura digital**.
3. **Disponibilidade (Acesso Quando Precisar):**
   * *Qual problema resolve?* Garantir que sistemas e arquivos estejam **no ar e acessíveis** sempre que o servidor ou cidadão autorizado precisar usá-los (um prontuário perfeitamente sigiloso e íntegro, mas trancado fora do ar durante uma emergência médica, falhou na disponibilidade!).
   * *O que ameaça e como proteger?* Quedas de energia, falhas de disco, ataques **DDoS** e sequestro por ***ransomware***. Protege-se com **backups atualizados**, nobreaks, servidores redundantes e manutenção preventiva.
4. **Dois Pilares Complementares que Aparecem na Prova:**
   * **Autenticidade:** Garante a **identidade real do autor** (provar que aquele ofício eletrônico realmente foi emitido pelo Secretário de Finanças, e não por um impostor — garantida por login/2FA e **certificado digital**).
   * **Irretratabilidade (ou Não Repúdio):** Garante que o autor **não possa negar depois** que assinou, enviou ou executou aquela ação (ex.: depois de assinar um contrato com certificado digital ICP-Brasil, a pessoa não pode alegar *"não fui eu que assinei"*!).

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title"><span>CASOS NA PREFEITURA: QUAL PILAR FOI QUEBRADO?</span></div>
    <span class="edu-comp-badge">Teste Instantâneo</span>
  </div>
  <div class="edu-ex-legend">
    <span><mark class="hl-indigo">Confidencialidade</mark></span>
    <span><mark class="hl-emerald">Integridade</mark></span>
    <span><mark class="hl-amber">Disponibilidade</mark></span>
    <span><mark class="hl-purple">Autenticidade / Não Repúdio</mark></span>
  </div>
  <div class="edu-ex-list">
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">Um invasor copia e vaza na internet a lista de CPFs e endereços dos servidores → quebra de <mark class="hl-indigo">Confidencialidade</mark>.</div>
      <div class="edu-ex-note">Pessoas sem autorização conseguiram <u>ler/acessar</u> dados protegidos por sigilo.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">Alguém invade a planilha de notas fiscais e troca a conta bancária de um fornecedor → quebra de <mark class="hl-emerald">Integridade</mark>.</div>
      <div class="edu-ex-note">A informação foi <u>modificada indevidamente</u>, perdendo sua confiabilidade original.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">Um ataque derruba o site do IPTU no último dia de pagamento ou criptografa o servidor → quebra de <mark class="hl-amber">Disponibilidade</mark>.</div>
      <div class="edu-ex-note">Usuários autorizados ficaram <u>impedidos de acessar</u> o sistema quando precisavam.</div>
    </div>
    <div class="edu-ex-item">
      <div class="edu-ex-sentence">Um servidor assina um despacho com certificado digital ICP-Brasil → garante <mark class="hl-purple">Autenticidade, Integridade e Não Repúdio</mark>.</div>
      <div class="edu-ex-note">Prova quem assinou, confirma que o texto não foi alterado após a assinatura e impede o autor de negar a autoria.</div>
    </div>
  </div>
</div>

### 2. Malwares (Pragas Digitais): Diferenciando Cada Um Sem Misturar!

**Malware** (*Malicious Software*) é o nome "guarda-chuva" para **qualquer programa criado com intenção maliciosa**. As bancas amam embaralhar a definição de um com o outro — veja a diferença exata de cada tipo:

* **Vírus:** É o "parasita digital". Ele **precisa se acoplar a um arquivo hospedeiro** (um documento, programa ou script) e **precisa da ação do usuário** (clicar/executar) para acordar, se multiplicar e infectar outros arquivos.
* **Worm (Verme):** É o "viajante autônomo"! Ao contrário do vírus, o *worm* **NÃO precisa de arquivo hospedeiro** e **NÃO precisa que o usuário clique nele** para se espalhar: ele explora falhas de segurança e **se autorreplica automaticamente através das redes de computadores**, consumindo banda e contaminando várias máquinas em minutos! *(Diferença cobrada literalmente em duas provas oficiais da ACCESS!)*
* **Trojan (Cavalo de Troia):** Lembra da lenda grega do cavalo de madeira cheio de soldados escondidos? O *trojan* chega **disfarçado de arquivo útil ou presente** (ex.: um "atualizador de boleto" ou "cartão de aniversário"). Quando o servidor abre, ele parece funcionar normalmente — mas nos bastidores instala um acesso oculto (***backdoor*** = "porta dos fundos") para o invasor controlar a máquina! Diferente de vírus e worms, o *trojan* clássico **não se autorreplica sozinho**.
* **Spyware (Espião):** Entra quietinho para **vigiar** tudo o que você faz sem você perceber e mandar as informações ao criminoso. Seus dois subtipos famosos são:
  * **Keylogger:** grava **cada tecla digitada** no teclado (roubando logins e senhas digitadas!).
  * **Screenlogger:** tira pequenas **capturas de tela (*prints*)** ao redor de onde você clica com o mouse (criado justamente para burlar teclados virtuais de bancos!).
* **Ransomware (Sequestrador Digital):** Hoje é a maior ameaça para Prefeituras e hospitais! Ele **criptografa** (tranca com senha impossível de quebrar) todos os arquivos e bancos de dados do computador ou da rede e exibe uma tela exigindo pagamento de **resgate** (*ransom*, em geral em criptomoedas) para devolver a chave. **Ataca diretamente a Disponibilidade!** *(E atenção: pagar o resgate **não garante** recuperar os dados e ainda financia o crime — a defesa real é ter **backup atualizado e isolado/offline**!)*
* **Adware:** Exibe anúncios e propagandas invasivas sem consentimento.
* **Bot / Botnet e Ataque DDoS:** Um **Bot** transforma o computador invadido em um **"zumbi"** controlado à distância por um invasor. Uma rede com milhares de computadores zumbis chama-se **Botnet** — muito usada para lançar ataques **DDoS** (*Negação de Serviço Distribuída*), enviando milhões de acessos falsos simultâneos ao site da Prefeitura até tirá-lo do ar (**quebra de Disponibilidade**!).

### 3. Engenharia Social e Golpes Contra Pessoas (Quando o Alvo Não é o Computador!)

Muitas invasões em órgãos públicos acontecem mesmo com antivírus pago — porque o golpista ataca o **ser humano**!
* **Engenharia Social:** É a técnica de **persuasão psicológica** para enganar pessoas a entregarem senhas, clicarem em links falsos ou fazerem transferências — explorando **urgência** (*"sua conta será bloqueada em 10 minutos!"*), **medo**, **autoridade** (*"sou do suporte de TI / do gabinete do prefeito"*) ou **curiosidade**.
* **Phishing ("Pescaria"):** O golpista dispara e-mails, SMS ou mensagens de WhatsApp **fingindo ser uma instituição confiável** (banco, Receita Federal, TI da Prefeitura) com um link falso para "pescar" sua senha ou dados. Quando o ataque é feito **sob medida** para uma vítima específica (por exemplo, pesquisando o nome real do diretor de Finanças da Prefeitura), chama-se **Spear Phishing** ("pesca com arpão").
* **Pharming:** Ainda mais traiçoeiro! Em vez de depender de você clicar num link errado, o criminoso **envenena o tradutor de endereços (DNS ou arquivo *hosts*)** — então mesmo quando você digita o site correto no navegador, é desviado silenciosamente para uma página falsa idêntica!
* **Spoofing ("Mascaramento"):** Técnica de **falsificar a identidade técnica** de uma comunicação — por exemplo, *E-mail Spoofing* faz parecer que a mensagem veio de `prefeito@birigui.sp.gov.br` quando saiu de um servidor pirata.

### 4. Ferramentas de Defesa: Firewall × Antivírus × 2FA × Criptografia

Não confunda os "guardas" da rede — a ACCESS adora trocar a função do Firewall com a do Antivírus!

| Ferramenta de Defesa | Analogia na Prefeitura | O que ela FAZ de verdade | Pegadinha Clássica de Prova |
| :--- | :--- | :--- | :--- |
| **Firewall** | **Guarita / Porteiro da portaria** | Filtra e controla o **tráfego de rede** (entrada e saída de conexões), bloqueando acessos não autorizados segundo regras de segurança. | **NÃO** é antivírus! **NÃO** faz varredura nem remove vírus já salvos no disco rígido! |
| **Antivírus / Antimalware** | **Médico / Detetive interno** | Identifica, coloca em quarentena e remove pragas digitais armazenadas ou em execução no computador (via base de assinaturas + análise comportamental/heurística). | **NÃO** dispensa atualizações! Sem atualizar sua base de dados, falha diante de pragas novas! |
| **Antispyware** | **Caçador de câmeras escondidas** | Especializado em detectar e remover programas espiões (*spywares*, *keyloggers*). | Atua especificamente contra programas espiões (hoje muitos antivírus já o trazem integrado). |
| **Autenticação em 2 Fatores (2FA / MFA)** | **Chave + Digital na porta** | Exige **2 ou mais provas diferentes** para entrar: algo que você **sabe** (senha) + algo que você **tem** (código no app/token) ou **é** (biometria). | Mesmo que um golpista roube sua senha por *phishing*, não consegue entrar sem o segundo fator! |
| **Criptografia (Simétrica × Assimétrica)** | **Cofre de 1 chave × Cadeado público** | **Simétrica:** usa a **mesma chave** para cifrar e decifrar (rápida). **Assimétrica:** usa **par de chaves** (Chave **Pública** + Chave **Privada**) — base da **Assinatura Digital**! | Na assinatura digital, o autor assina com sua **Chave Privada** (secreta) e qualquer pessoa confere com a **Chave Pública**! |

### 5. Política de Backup: Os 3 Tipos + Regra 3-2-1 (Caiu em Rodeiro/MG 2025!)

**Backup** é a **cópia de segurança** de dados feita para permitir **restauração** em caso de falha de HD, exclusão acidental, incêndio ou ataque de *ransomware* (protege diretamente a **Disponibilidade** e ajuda a recuperar a **Integridade**!).

Para nunca mais confundir os **3 tipos clássicos de backup**, imagine que na **Segunda-feira** você fez um backup total de todos os arquivos da Prefeitura, e de Terça a Quinta alguns arquivos foram alterados:

1. **Backup Completo (*Full*):**
   * *O que copia?* **TODOS** os arquivos selecionados, tenham sido modificados ou não!
   * *Tempo/Espaço:* É o **mais demorado** para fazer e o que **consome mais espaço** de armazenamento.
   * *Restauração:* É a **mais rápida e simples** — basta usar a última cópia completa!
2. **Backup Incremental:**
   * *O que copia?* Apenas os arquivos criados ou modificados **desde o ÚLTIMO backup de qualquer tipo** (seja ele completo ou o incremental do dia anterior!).
   * *Tempo/Espaço:* É o **mais rápido** para executar e o que **ocupa menos espaço** (cada dia guarda apenas a diferença miúda daquele dia!).
   * *Restauração:* É a **mais lenta e arriscada** — se o computador queimar na Quinta-feira, você precisa restaurar o **Completo de Segunda + Incremental de Terça + Incremental de Quarta + Incremental de Quinta**, na ordem certa! Se um do meio falhar, trava tudo.
3. **Backup Diferencial:**
   * *O que copia?* Todos os arquivos criados ou modificados **desde o ÚLTIMO BACKUP COMPLETO**! *(Ou seja, na Quarta ele copia o que mudou na Terça + Quarta; na Quinta copia Terça + Quarta + Quinta — vai crescendo dia a dia até o próximo Completo!)*
   * *Tempo/Espaço:* Intermediário entre Completo e Incremental.
   * *Restauração:* Muito prática! Se o servidor falhar na Quinta, você precisa restaurar **apenas 2 conjuntos**: o **último Backup Completo** + o **último Backup Diferencial**! *(Exatamente o gabarito oficial de Rodeiro/MG 2025!)*

| Tipo de Backup | O que ele copia a cada execução? | Velocidade p/ Fazer | Espaço Ocupado | O que precisa na Restauração? |
| :--- | :--- | :---: | :---: | :--- |
| **Completo (*Full*)** | **Todos** os arquivos (modificados ou não) | Mais lento | Maior | Apenas o **último Completo** *(mais rápida)* |
| **Incremental** | Só o que mudou desde o **último backup** (qualquer tipo) | **Mais rápido** | **Menor** | Último Completo **+ TODOS** os incrementais *(mais lenta)* |
| **Diferencial** | Tudo o que mudou desde o **último Completo** | Intermediário | Intermediário | Último Completo **+ apenas o ÚLTIMO Diferencial** |

#### A Regra de Ouro 3-2-1 do Backup
Para que um desastre físico (incêndio, enchente, roubo) ou um *ransomware* na rede da Prefeitura nunca apague a história do município, a boa prática mundial recomenda a **Estratégia 3-2-1**:
* **3 cópias** dos seus dados (1 cópia original em uso + 2 cópias de backup);
* Em **2 mídias/tecnologias diferentes** (por exemplo, disco rígido externo/fita + servidor/nuvem — para evitar que um defeito de lote destrua ambas);
* Com pelo menos **1 cópia fora do local físico (*offsite*) / isolada** (ex.: em nuvem segura ou guardada em outro prédio — **atenção à pegadinha real de Rodeiro/MG:** a regra 3-2-1 **NÃO** exige "servidor de e-mail corporativo" como local obrigatório de backup!).

<div class="edu-component my-6">
  <div class="edu-comp-header">
    <div class="edu-comp-title"><span>DIAGRAMA VISUAL 4: PILARES CID, BACKUPS (COMPLETO × INCREMENTAL × DIFERENCIAL) E REGRA 3-2-1</span></div>
    <span class="edu-comp-badge">SVG Responsivo</span>
  </div>
  <svg viewBox="0 0 760 236" class="w-full h-auto" role="img" aria-label="Diagrama visual dos pilares CID da segurança da informação, comparação entre backup completo, incremental e diferencial na restauração e resumo da estratégia 3-2-1">
    <rect x="0" y="0" width="760" height="236" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
    <text x="380" y="25" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">Eixo 4 — Tríade CID &amp; Política de Backup (Restauração e Regra 3-2-1)</text>

    <!-- Painel Superior: CID -->
    <rect x="18" y="42" width="230" height="58" rx="9" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6" />
    <text x="133" y="61" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="700" fill="#312e81">C — CONFIDENCIALIDADE</text>
    <text x="133" y="76" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" fill="#3730a3">Sigilo (só autorizados leem)</text>
    <text x="133" y="90" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8" font-weight="700" fill="#4338ca">Defesa: Criptografia &amp; Senhas/2FA</text>

    <rect x="265" y="42" width="230" height="58" rx="9" fill="#ecfdf5" stroke="#059669" stroke-width="1.6" />
    <text x="380" y="61" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="700" fill="#065f46">I — INTEGRIDADE</text>
    <text x="380" y="76" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" fill="#047857">Dado exato (sem adulteração)</text>
    <text x="380" y="90" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8" font-weight="700" fill="#059669">Defesa: Hash &amp; Assinatura Digital</text>

    <rect x="512" y="42" width="230" height="58" rx="9" fill="#fffbeb" stroke="#d97706" stroke-width="1.6" />
    <text x="627" y="61" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="700" fill="#92400e">D — DISPONIBILIDADE</text>
    <text x="627" y="76" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" fill="#78350f">Sistema no ar quando precisar</text>
    <text x="627" y="90" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8" font-weight="700" fill="#b45309">Defesa: Backup &amp; Redundância</text>

    <!-- Painel Inferior Esquerdo: Backups -->
    <rect x="18" y="114" width="474" height="106" rx="10" fill="#ffffff" stroke="#cbd5e1" />
    <text x="255" y="132" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.2" font-weight="700" fill="#0f172a">O QUE RESTAURAR SE O SERVIDOR FALHAR NA QUINTA-FEIRA?</text>

    <rect x="30" y="142" width="142" height="66" rx="7" fill="#eef2ff" stroke="#4f46e5" />
    <text x="101" y="158" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="700" fill="#312e81">COMPLETO (Full)</text>
    <text x="101" y="173" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" fill="#3730a3">Usa só: 1 cópia (última)</text>
    <text x="101" y="187" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" fill="#4338ca">Restauração + rápida</text>
    <text x="101" y="199" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" fill="#4338ca">Gravação + lenta</text>

    <rect x="184" y="142" width="142" height="66" rx="7" fill="#fff1f2" stroke="#e11d48" />
    <text x="255" y="158" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="700" fill="#9f1239">INCREMENTAL</text>
    <text x="255" y="173" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8" fill="#881337">Full + Ter + Qua + Qui</text>
    <text x="255" y="187" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" fill="#be123c">Restauração + lenta</text>
    <text x="255" y="199" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" fill="#be123c">Gravação + rápida/leve</text>

    <rect x="338" y="142" width="142" height="66" rx="7" fill="#ecfdf5" stroke="#059669" />
    <text x="409" y="158" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="700" fill="#065f46">DIFERENCIAL</text>
    <text x="409" y="173" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="700" fill="#047857">Full + ÚLTIMO Dif. (Qui)</text>
    <text x="409" y="187" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" fill="#047857">Equilíbrio espaço/tempo</text>
    <text x="409" y="199" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" fill="#047857">Só 2 pacotes p/ restaurar</text>

    <!-- Painel Inferior Direito: Regra 3-2-1 -->
    <rect x="506" y="114" width="236" height="106" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.6" />
    <text x="624" y="133" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.2" font-weight="700" fill="#075985">REGRA DE OURO: 3 – 2 – 1</text>
    <text x="520" y="154" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="700" fill="#0c4a6e">3 Cópias:</text>
    <text x="572" y="154" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" fill="#0369a1">1 original + 2 backups</text>
    <text x="520" y="174" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="700" fill="#0c4a6e">2 Mídias:</text>
    <text x="572" y="174" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" fill="#0369a1">tipos diferentes (ex.: HD + Nuvem)</text>
    <text x="520" y="194" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="700" fill="#0c4a6e">1 Offsite:</text>
    <text x="572" y="194" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" fill="#0369a1">fora do local físico / isolada</text>
    <text x="624" y="212" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#be123c">(E-mail corporativo NÃO é backup!)</text>
  </svg>
</div>

> [!TIP]
> **Síntese Feynman de 3 Linhas — Eixo 4**
> 1. Tríade **CID**: **Confidencialidade** (sigilo/criptografia), **Integridade** (dado intacto/hash/assinatura) e **Disponibilidade** (no ar quando precisar/backup); somam-se **Autenticidade** (quem fez) e **Não Repúdio** (não pode negar).
> 2. **Vírus** depende de hospedeiro/usuário; **Worm** se espalha sozinho na rede; **Trojan** vem disfarçado; **Spyware** espiona (*keylogger/screenlogger*); **Ransomware** sequestra/criptografa arquivos; **Firewall** filtra tráfego de rede (não limpa disco!).
> 3. **Backup Completo** copia tudo; **Incremental** copia só desde o último backup (exige todos na restauração); **Diferencial** copia tudo desde o último Completo (restaura só com Completo + último Diferencial) — sempre seguindo a **Regra 3-2-1**.

---

### 🛑 Checkpoints do Eixo 4 (Fixação Imediata)

### Questão 10
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Ao abrir um anexo malicioso recebido em um e-mail falso que imitava um aviso bancário, o computador de um setor financeiro municipal teve todos os seus arquivos `.docx`, `.xlsx` e `.pdf` criptografados imediatamente, exibindo na tela uma exigência de pagamento em criptomoeda para devolução da chave de acesso. O golpe inicial de enganar o servidor e o tipo de malware que sequestrou os arquivos são denominados, respectivamente:

(A) Pharming e Adware, comprometendo exclusivamente a velocidade da memória RAM.
(B) Spoofing e Cookie, afetando apenas o histórico salvo dentro do navegador padrão.
(C) Phishing e Ransomware, comprometendo gravemente o pilar da Disponibilidade.
(D) Firewall e Keylogger, garantindo a integridade automática dos documentos da rede.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** O e-mail falso que engana o servidor para abrir anexo/link é **Phishing** (técnica de engenharia social), e o malware que criptografa arquivos exigindo resgate é o **Ransomware** — quebrando diretamente a **Disponibilidade**!
- **(A) ERRADA:** Pharming desvia o DNS e Adware exibe propagandas.
- **(B) ERRADA:** Cookie não é malware e não criptografa arquivos do disco.
- **(D) ERRADA:** Firewall é ferramenta de defesa (não golpe), e Keylogger captura teclas digitadas (não sequestra arquivos por criptografia).
</details>

---

### Questão 11
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um servidor municipal utilizou seu certificado digital padrão ICP-Brasil para assinar eletronicamente um contrato administrativo. Essa assinatura digital garante que o documento realmente partiu daquele servidor, que nenhuma vírgula foi alterada após a assinatura e que o signatário não poderá alegar futuramente que não realizou o ato. Os três princípios da Segurança da Informação atendidos diretamente nessa operação são:

(A) Autenticidade, Integridade e Irretratabilidade (Não Repúdio).
(B) Disponibilidade, Redundância de Energia e Compactação de Disco.
(C) Confidencialidade Absoluta, Anonimato Total e Navegação Privativa.
(D) Exclusão Permanente, Desfragmentação e Filtragem de Pacotes.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** A assinatura digital com certificado ICP-Brasil assegura **Autenticidade** (quem assinou), **Integridade** (texto inalterado) e **Irretratabilidade / Não Repúdio** (o autor não pode negar a assinatura)!
- **(B), (C) e (D) ERRADAS:** Misturam conceitos de hardware/redes ou afirmam anonimato total (exatamente o oposto da assinatura digital, que identifica o autor!).
</details>

---

### Questão 12
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
A equipe de TI de uma Prefeitura executa um **backup completo** todo domingo à noite e realiza **backups incrementais** de segunda a quinta-feira. Caso o servidor principal sofra falha total na manhã de sexta-feira, assinale a alternativa CORRETA sobre o procedimento de restauração dos arquivos até a posição de quinta-feira.

(A) Bastará restaurar exclusivamente o backup incremental de quinta-feira, pois ele contém todos os arquivos da semana.
(B) Será necessário restaurar apenas o backup completo de domingo e o último incremental de quinta-feira, descartando os demais.
(C) Não será possível restaurar nenhum arquivo, porque backups incrementais substituem permanentemente o backup completo.
(D) Será necessário restaurar o backup completo de domingo seguido de todos os incrementais de segunda, terça, quarta e quinta-feira.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Como cada **backup incremental** grava apenas o que mudou desde o dia anterior, a restauração exige o **último Completo** + **TODOS os incrementais subsequentes em ordem** (`Domingo + Seg + Ter + Qua + Qui`)!
- **(A) ERRADA:** Nenhum incremental contém todos os arquivos da semana sozinho.
- **(B) ERRADA:** Restaurar só o Completo + o último pacote descreve o backup **Diferencial** (pegadinha clássica!).
- **(C) ERRADA:** O incremental nunca apaga nem substitui o backup completo.
</details>

---

## Bateria Final: 10 Questões no Padrão Instituto ACCESS (6 Oficiais + 4 Adaptadas)

Chegou a prova de fogo! As **6 primeiras questões (Q13–Q18)** são **100% autênticas de concursos municipais reais do Instituto ACCESS** (mantidas fiéis às provas originais e conferidas nos gabaritos definitivos oficiais!), seguidas por **4 questões adaptadas (Q19–Q22)** alternando todos os formatos canônicos da banca!

### Questão 13
**Banca:** Instituto ACCESS (Prefeitura Municipal de Rodeiro/MG — 2025 | Assistente Administrativo — Prova 1 — Q21)
Em uma escola técnica, o setor de informática foi encarregado de definir uma política de backup para preservar arquivos administrativos e materiais pedagógicos. Durante a discussão, surgiram dúvidas sobre os tipos de cópias, periodicidade dos backups, locais de armazenamento e o uso de serviços de nuvem para garantir integridade e disponibilidade das informações. Considerando as boas práticas de backup e o conceito de armazenamento em nuvem, assinale a alternativa correta:

(A) Os serviços de armazenamento em nuvem, como Google Drive ou OneDrive, eliminam completamente a necessidade de backups locais, pois os dados permanecem sempre disponíveis em servidores externos.
(B) O backup diferencial armazena apenas os arquivos alterados desde o último backup completo, exigindo, na restauração, tanto a cópia completa quanto o último backup diferencial.
(C) A estratégia 3-2-1 recomenda manter três cópias de um mesmo dado: uma em nuvem, uma em disco rígido do servidor de arquivos e uma em servidor de e-mail corporativo, sendo esta última obrigatória para redundância.
(D) O backup incremental copia todos os arquivos do sistema a cada execução, independentemente de terem sido modificados, garantindo restauração mais rápida, porém com maior consumo de espaço.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Definição cirúrgica de **backup diferencial**: grava tudo o que mudou desde o **último completo** e, na hora de restaurar, precisa apenas do **Completo + o último Diferencial**!
- **(A) ERRADA:** Nuvem **não elimina** a necessidade de backups locais (falha de internet, invasão de conta ou sincronização de arquivos corrompidos podem comprometer os dados).
- **(C) ERRADA:** A estratégia **3-2-1** significa 3 cópias, em 2 mídias diferentes, sendo 1 fora do local físico (*offsite*) — **e-mail corporativo NÃO é backup obrigatório!**
- **(D) ERRADA:** Descreveu o backup **Completo (*Full*)**, não o incremental!
</details>

---

### Questão 14
**Banca:** Instituto ACCESS (Prefeitura Municipal de Cataguases/MG — 2024 | Oficial Administrativo — Q19)
No uso das infraestruturas de correio eletrônico como as conhecidas por WebMail e nos softwares como o Thunderbird Mozilla, nas versões em português brasileiro, os e-mails que chegam a um destinatário são armazenados, por *default*, em uma caixa postal padrão. Por outro lado, nas mensagens que devem ser transmitidas na modalidade cópia oculta, obrigatoriamente o endereço do e-mail de destino deve ser inserido em um espaço específico, com uma identificação própria, de modo que cada um dos destinatários não tenha conhecimento do recebimento daquela mensagem para cada um deles. A caixa postal padrão e a identificação do espaço são, respectivamente,

(A) Entrada e Oculta:
(B) Correio e Oculta:
(C) Entrada e Cco:
(D) Correio e Cco:
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Nas versões em português brasileiro do WebMail e do Mozilla Thunderbird, os e-mails recebidos chegam por padrão na caixa **Entrada**, e o campo de cópia oculta é identificado por **`Cco:`**!
- **(A), (B) e (D) ERRADAS:** Usam nomes fictícios (`Oculta:` ou caixa `Correio`) para tentar confundir o candidato.
</details>

---

### Questão 15
**Banca:** Instituto ACCESS (Prefeitura Municipal de Cataguases/MG — 2024 | Oficial Administrativo — Q20)
Atualmente, os dados estão se tornando, cada vez mais, uma matéria-prima essencial ao planejamento de ações estratégicas nas empresas. Nesse contexto, a segurança de informação compreende um conjunto de ações e estratégias para proteger sistemas, programas, equipamentos e redes de invasões, baseando-se em pilares fundamentais, dos quais um engloba medidas para garantir que as informações sejam mantidas sob sigilo, compreendendo também a implementação de restrições de acesso a informações específicas. Um exemplo comum de ação desse pilar é o emprego de criptografia de dados, usada em aplicativos de mensagens. Esse pilar da segurança da informação é conhecido por

(A) integridade.
(B) confidencialidade.
(C) disponibilidade.
(D) autenticidade.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Manter informações sob **sigilo**, restringir acesso apenas a autorizados e aplicar **criptografia** descrevem exatamente o pilar da **Confidencialidade**!
- **(A) ERRADA:** **Integridade** protege a exatidão do dado contra alterações indevidas.
- **(C) ERRADA:** **Disponibilidade** garante que o dado/sistema esteja acessível no ar quando necessário.
- **(D) ERRADA:** **Autenticidade** verifica a identidade real do autor/remetente.
</details>

---

### Questão 16
**Banca:** Instituto ACCESS (Prefeitura Municipal de Rodeiro/MG — 2025 | Assistente Administrativo — Prova 1 — Q24)
Durante o treinamento de novos funcionários em uma empresa pública, o instrutor da TI explicou a diferença entre o uso de aplicativos voltados à Internet e à Intranet e alertou sobre o uso adequado de ferramentas internas, acesso a sistemas corporativos e o cuidado com informações sigilosas. Com base nas noções de Internet, Intranet e seus aplicativos e procedimentos, analise as alternativas a seguir e assinale a correta:

(A) Aplicativos Web utilizados na Internet, como correio eletrônico e armazenamento em nuvem, não podem ser adaptados para funcionar em redes locais privadas devido à diferença estrutural dos navegadores.
(B) A Internet utiliza protocolos exclusivos, diferentes do TCP/IP, enquanto a Intranet emprega padrões proprietários específicos de cada organização.
(C) A Intranet é uma rede isolada e totalmente independente da Internet, sendo impossível acessar serviços externos a partir de dispositivos conectados a ela.
(D) Um portal corporativo acessado por navegador e disponível apenas para funcionários autenticados, contendo sistemas de RH, e-mail e comunicados internos, é um exemplo típico de aplicativo hospedado em uma Intranet.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Portal interno acessado pelo navegador apenas por servidores/funcionários autenticados (RH, e-mail, comunicados) é a definição exemplar de uma **Intranet**!
- **(A) ERRADA:** Os navegadores são os mesmos e aplicativos web funcionam perfeitamente em redes locais privadas (Intranet).
- **(B) ERRADA:** Pegadinha clássica! Tanto Internet quanto Intranet usam a **mesma pilha de protocolos `TCP/IP`**!
- **(C) ERRADA:** Estar na Intranet **não torna impossível** acessar a Internet externa (basta haver saída controlada por roteador/firewall).
</details>

---

### Questão 17
**Banca:** Instituto ACCESS (Prefeitura Municipal de Rodeiro/MG — 2025 | Assistente Administrativo — Prova 1 — Q27)
No final da década de 1980 e início dos anos 1990, o aumento do número de computadores pessoais e a expansão das redes locais trouxeram também novas ameaças digitais. Foi nesse período que surgiram os primeiros vírus de computador amplamente disseminados, como o Brain (1986) e o Michelangelo (1992), além dos worms, que passaram a explorar vulnerabilidades em conexões de rede. Com o avanço da Internet, surgiram programas específicos para proteger os sistemas, como os antivírus, firewalls e, mais tarde, os antispywares. Considerando esse contexto histórico e os princípios de segurança da informação, assinale a alternativa correta:

(A) O antivírus moderno dispensa a atualização de seu banco de dados, pois detecta novas ameaças apenas pela análise comportamental dos programas executados.
(B) O antispyware surgiu para proteger o computador contra infecções virais enviadas por e-mail e não possui recursos para eliminação de programas espiões.
(C) O firewall, desde sua criação, teve como principal função eliminar códigos maliciosos armazenados em discos rígidos, atuando como antivírus especializado em rede local.
(D) O worm se diferencia do vírus por não depender de um arquivo hospedeiro, sendo capaz de se autorreplicar e se propagar automaticamente através de redes de computadores.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Diferença de ouro entre **vírus** (precisa de hospedeiro e ação do usuário) e **worm** (programa autônomo que se autorreplica e se propaga sozinho pela rede!).
- **(A) ERRADA:** Mesmo usando análise comportamental, o antivírus **nunca dispensa atualizações** do banco de assinaturas!
- **(B) ERRADA:** O **antispyware** serve justamente para detectar e eliminar programas espiões (*spywares*)!
- **(C) ERRADA:** O **firewall** é porteiro de **tráfego de rede** — ele **não** atua como antivírus limpando arquivos gravados no disco rígido!
</details>

---

### Questão 18
**Banca:** Instituto ACCESS (Prefeitura Municipal de Rodeiro/MG — 2025 | Assistente Administrativo — Prova 1 — Q29)
Os navegadores de internet (browsers) são programas desenvolvidos para permitir que o usuário acesse, interprete e interaja com conteúdos disponíveis na World Wide Web, como páginas HTML, imagens, vídeos e aplicações online. Entre os navegadores mais utilizados historicamente e atualmente, destacam-se o Microsoft Internet Explorer, o Mozilla Firefox e o Google Chrome, cada um com suas próprias características, motores de renderização e políticas de atualização. Com base nessas noções e no funcionamento geral desses navegadores, analise as afirmativas a seguir:

I. O Internet Explorer, embora descontinuado, mantinha compatibilidade com páginas desenvolvidas para versões antigas do Windows, por isso incluía o "Modo de Exibição de Compatibilidade".  
II. O Mozilla Firefox permite a instalação de extensões e complementos para personalizar a navegação, mas essas extensões só podem ser baixadas do site oficial da Microsoft Store.  
III. No Google Chrome, o recurso de navegação anônima impede o registro de histórico e cookies locais, porém não oculta o tráfego do usuário para o provedor de internet ou administrador da rede.  
IV. O Internet Explorer armazenava arquivos temporários e páginas visitadas na pasta "Temporary Internet Files", recurso utilizado para acelerar o carregamento de sites frequentemente acessados.  
V. O Mozilla Firefox e o Google Chrome utilizam mecanismos de atualização automática que buscam versões novas em segundo plano, sem necessidade de intervenção do usuário.  

Assinale a alternativa correta:

(A) Apenas as afirmativas II, III, IV e V são verdadeiras.
(B) Apenas as afirmativas I, III, IV e V são verdadeiras.
(C) Apenas as afirmativas I, IV e V são verdadeiras.
(D) Apenas as afirmativas II e IV são verdadeiras.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA (`I, III, IV e V`):**
  - **Item I (V):** O Internet Explorer realmente oferecia o *Modo de Exibição de Compatibilidade* para sistemas antigos (muitos portais públicos antigos dependiam dele!).
  - **Item II (F):** O Firefox utiliza seu próprio catálogo oficial (*Mozilla Add-ons*), **não** a Microsoft Store!
  - **Item III (V):** Regra de ouro da **navegação anônima**: bloqueia histórico/cookies locais, mas **não** esconde o tráfego do provedor ou administrador da rede!
  - **Item IV (V):** Descreve exatamente a função do **cache** (*Temporary Internet Files* no IE) para acelerar visitas repetidas.
  - **Item V (V):** Chrome e Firefox atualizam-se automaticamente em segundo plano para fechar brechas de segurança.
- **(A), (C) e (D) ERRADAS:** Incluem o item II falso ou omitem o item III verdadeiro.
</details>

---

### Questão 19
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
No setor de Compras da Prefeitura, um servidor recebeu por e-mail o arquivo `Nota_Fiscal_2026.pdf.exe` de um remetente desconhecido, enquanto organizava a pasta `C:\Compras\2026` no Windows. Considerando as boas práticas de gestão de arquivos digitais e segurança, assinale a alternativa CORRETA.

(A) A extensão final `.exe` indica tratar-se de um programa executável potencialmente malicioso disfarçado de PDF, não devendo ser aberto pelo servidor.
(B) A extensão `.pdf` no meio do nome garante que o Windows abrirá o arquivo apenas em modo leitura seguro, neutralizando o sufixo `.exe`.
(C) Pressionar `Shift + Delete` sobre um arquivo salvo em `C:\Compras` apenas o oculta temporariamente na Lixeira até a próxima reinicialização.
(D) Compactar arquivos em formato `.zip` remove automaticamente qualquer código malicioso ou executável que esteja oculto dentro do pacote.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** No Windows, quem define o tipo real do arquivo é sempre a **última extensão** (`.exe` = programa executável)! O truque `.pdf.exe` é o clássico golpe da **dupla extensão** para enganar quem mantém extensões ocultas.
- **(B) ERRADA:** O `.pdf` no meio faz parte apenas do nome do arquivo; ao clicar duas vezes, o Windows executa o `.exe`!
- **(C) ERRADA:** `Shift + Delete` realiza **exclusão permanente** pulando a Lixeira.
- **(D) ERRADA:** Compactar em `.zip` apenas empacota/comprime dados — não funciona como antivírus nem remove malwares!
</details>

---

### Questão 20
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Relacione os termos técnicos de Informática Aplicada da **Coluna I** às suas definições correspondentes na **Coluna II**:

**Coluna I**
1. Protocolo `IMAP`.
2. Malware `Trojan` (Cavalo de Troia).
3. Malware `Spyware` (*Keylogger*).
4. Golpe `Pharming`.

**Coluna II**  
(   ) Programa malicioso que chega disfarçado de arquivo útil para abrir acesso oculto ao invasor.  
(   ) Técnica que envenena a tradução de endereços (DNS) para redirecionar o usuário a um site falso mesmo digitando a URL certa.  
(   ) Protocolo de recebimento de e-mail que mantém mensagens sincronizadas no servidor entre vários aparelhos.  
(   ) Programa espião que monitora discretamente as teclas digitadas pelo usuário para capturar senhas.

A sequência CORRETA da Coluna II, de cima para baixo, é:

(A) 2 – 3 – 1 – 4.
(B) 4 – 2 – 1 – 3.
(C) 2 – 4 – 1 – 3.
(D) 3 – 4 – 2 – 1.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA (`2 – 4 – 1 – 3`):**
  - **1ª linha → 2 (`Trojan`):** Disfarçado de arquivo inofensivo/útil, abre *backdoor* ao invasor.
  - **2ª linha → 4 (`Pharming`):** Corrompe o DNS/redirecionamento levando a um site falso mesmo com endereço digitado corretamente.
  - **3ª linha → 1 (`IMAP`):** Mantém e-mails sincronizados no servidor entre PC, WebMail e celular.
  - **4ª linha → 3 (`Spyware / Keylogger`):** Captura teclas digitadas discretamente.
- **(A), (B) e (D) ERRADAS:** Trocam as definições entre `Trojan`, `Pharming` e `Spyware`.
</details>

---

### Questão 21
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Avalie as afirmativas abaixo sobre **e-mail, navegadores e segurança da informação** na rotina de um órgão público e assinale **V** (verdadeiro) ou **F** (falso):

(   ) Ao clicar em "Responder a Todos" em um e-mail recebido, a mensagem não é enviada aos destinatários inseridos originalmente no campo `Cco:`.  
(   ) O ícone de cadeado (`HTTPS`) no navegador comprova que a conexão é criptografada, mas não garante por si só que o site não seja uma página fraudulenta.  
(   ) O Firewall substitui integralmente o antivírus na estação de trabalho porque apaga arquivos contaminados salvos em pendrives locais.  
(   ) A autenticação em dois fatores (2FA) aumenta a segurança do login ao combinar a senha do servidor com uma segunda verificação independente.

A sequência CORRETA, de cima para baixo, é:

(A) V – V – F – V.
(B) V – F – F – V.
(C) F – V – V – F.
(D) V – V – V – F.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA (`V – V – F – V`):**
  - **1ª (V):** `Responder a Todos` preserva o sigilo do `Cco:` e nunca envia cópia a esses destinatários ocultos.
  - **2ª (V):** `HTTPS` criptografa o tráfego, mas golpistas também podem usar certificados `HTTPS` — é indispensável conferir o domínio oficial!
  - **3ª (F):** O **Firewall** filtra tráfego de rede; **não** substitui o antivírus nem limpa arquivos infectados em pendrive!
  - **4ª (V):** Define perfeitamente a **autenticação em dois fatores (2FA)**.
- **(B), (C) e (D) ERRADAS:** Erram o comportamento do cadeado `HTTPS`, do Firewall ou da função do `Cco:`.
</details>

---

### Questão 22
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Considere o trecho técnico abaixo sobre comunicação oficial eletrônica e segurança digital no serviço público:

"Para despachar um e-mail institucional até o servidor de destino, o programa utiliza o protocolo __________; para impedir que terceiros adulterem o valor de uma nota fiscal eletrônica em trânsito, protege-se o pilar da __________; já a manipulação psicológica que convence um servidor desatento a informar sua senha por telefone denomina-se __________."

Assinale a alternativa que preenche, correta e respectivamente, as lacunas do período acima:

(A) POP3 — Disponibilidade — Backdoor
(B) IMAP — Confidencialidade — Ransomware
(C) SMTP — Integridade — Engenharia Social
(D) HTTP — Autenticidade — Adware
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** **`SMTP`** envia (despacha) o e-mail; **`Integridade`** garante que o conteúdo/valor não seja adulterado; e **`Engenharia Social`** é a manipulação psicológica de pessoas para obter senhas ou ações indevidas!
- **(A) ERRADA:** `POP3` é recebimento (não envio), `Disponibilidade` trata de acesso contínuo e `Backdoor` é porta oculta de invasão.
- **(B) ERRADA:** `IMAP` é recebimento sincronizado, `Confidencialidade` trata de sigilo (não adulteração) e `Ransomware` sequestra arquivos.
- **(D) ERRADA:** `HTTP` é protocolo de páginas web e `Adware` exibe propagandas indesejadas.
</details>

---

## Checklist de Fixação Ativa para o Caderno

Antes de encerrar a Semana 09 ou ir para o Simulado de Sábado, tente responder **sem olhar a aula**:

- [ ] Sei explicar a diferença entre `Para`, `Cc` e `Cco`, por que `Responder a Todos` nunca envia para o `Cco`, e a função exata de **SMTP**, **POP3** e **IMAP**?
- [ ] Lembro dos **9 caracteres proibidos no Windows** (`\ / : * ? " < > |`), do golpe da **dupla extensão** (`.pdf.exe`), da regra de **arrastar no mesmo disco (move) × unidade diferente (copia)** e do que acontece com `Delete` em **pendrive**?
- [ ] Consigo diferenciar **Internet, Intranet e Extranet** (mesmos protocolos `TCP/IP`!), explicar a pegadinha do cadeado **HTTPS** e listar o que a **Navegação Anônima** esconde vs. o que ela **NÃO** esconde?
- [ ] Domino a **Tríade CID** (+ Autenticidade e Não Repúdio), sei separar **Vírus, Worm, Trojan, Spyware e Ransomware**, não confundo **Firewall × Antivírus**, e consigo restaurar um **Backup Completo, Incremental e Diferencial** dentro da **Regra 3-2-1**?
