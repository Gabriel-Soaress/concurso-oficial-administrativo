# Lab Interativo: Classificação em Blocos — Regência Verbal e Nominal (LP Semana 07)

> **Como funciona este treino:** Cada frase abaixo já vem fatiada em **blocos coloridos e numerados**. Sua tarefa é arrastar a etiqueta correta do **Banco de Classificações** (ou tocar no bloco colorido e escolher a etiqueta) para identificar **o sentido exato do termo destacado** e **a regra de regência** que exige ou proíbe a preposição naquela construção.  
> **O que este laboratório fixa:** Todos os 4 Eixos da **Semana 07 de Língua Portuguesa**: **Verbos Fixos e Falsa Preposição** (`Eixo 1`), **Verbos Camaleões (`assistir`, `aspirar`, `visar`, `implicar`, `lembrar/esquecer`, `informar`, `custar`, `proceder`)** (`Eixo 2`), **Regra do Ímã em Relativos, `Onde` × `Aonde` e Pronomes Oblíquos (`o/a` × `lhe` × `a ele`)** (`Eixo 3`) e **Regência Nominal + Ponte da Crase** (`Eixo 4`).  
> **Soma com a Lista Objetiva (37 atividades no total):** Combine estas **12 frases de arrastar e soltar** com as **25 questões diretas** da *Lista de Fixação* da Semana 07 para fechar o tema sem nenhuma brecha.

---

```classifier-item
{
  "id": "s7_f1",
  "title": "Duelo de sentidos do verbo ASSISTIR (ajudar vs. presenciar)",
  "eixo": "Eixo 2 · Verbos Camaleões (Assistir)",
  "prompt": "Arraste o sentido e a transitividade exata de cada bloco com 'assistir', observando onde entra a preposição 'a'.",
  "parts": [
    { "text": "O enfermeiro municipal " },
    {
      "text": "assistiu",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "VTD: Ajudar / Prestar Assistência (Sem Preposição)",
      "explanation": "Ligado diretamente ao paciente sem preposição, 'assistir' significa socorrer, cuidar ou prestar assistência."
    },
    { "text": " " },
    {
      "text": "o paciente acidentado",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Objeto Direto (Complemento sem Preposição)",
      "explanation": "Completa o verbo 'assistir' no sentido de ajudar sem usar preposição obrigatória."
    },
    { "text": " e depois " },
    {
      "text": "assistiu",
      "slotId": "b3",
      "badge": "3",
      "color": "amber",
      "answer": "VTI: Ver / Presenciar (Exige Preposição 'a')",
      "explanation": "Para indicar o sentido de observar ou presenciar um evento, 'assistir' torna-se VTI e exige a preposição 'a'."
    },
    { "text": " " },
    {
      "text": "à palestra",
      "slotId": "b4",
      "badge": "4",
      "color": "indigo",
      "answer": "Objeto Indireto com Crase (Prep. 'a' + Artigo 'a')",
      "explanation": "A preposição 'a' exigida por 'assistir' (ver) funde-se ao artigo 'a' de 'palestra', proibindo substituir por 'lhe'."
    },
    { "text": " no auditório." }
  ],
  "options": [
    "VTD: Ajudar / Prestar Assistência (Sem Preposição)",
    "Objeto Direto (Complemento sem Preposição)",
    "VTI: Ver / Presenciar (Exige Preposição 'a')",
    "Objeto Indireto com Crase (Prep. 'a' + Artigo 'a')",
    "VTI: Caber Direito (Admite Pronome 'lhe')",
    "Verbo Intransitivo: Morar / Residir (Usa 'em')",
    "Objeto Direto Preposicionado (Uso Facultativo)",
    "Adjunto Adverbial de Lugar Fixo",
    "Regência Nominal (Substantivo Pede 'a')"
  ],
  "tip": "Pergunte o sentido na frase: se o profissional cuida/socorre alguém, vai direto (VTD); se a pessoa apenas vê/presencia algo, exige 'a' (VTI sem 'lhe')!"
}
```

```classifier-item
{
  "id": "s7_f2",
  "title": "Duelo de sentidos do verbo ASPIRAR (inalar vs. almejar)",
  "eixo": "Eixo 2 · Verbos Camaleões (Aspirar)",
  "prompt": "Diferencie o uso físico concreto do uso figurado abstrato do verbo 'aspirar' nos blocos abaixo.",
  "parts": [
    { "text": "Os peritos " },
    {
      "text": "aspiraram",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "VTD: Inalar / Sorver (Sem Preposição)",
      "explanation": "No sentido físico de puxar o ar ou substância para dentro, 'aspirar' dispensa preposição."
    },
    { "text": " " },
    {
      "text": "o gás filtrado",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Objeto Direto (Substantivo Concreto sem 'a')",
      "explanation": "Completa o verbo transitivo direto sem preposição, indicando exatamente o que foi inalado."
    },
    { "text": ", enquanto todos os estagiários " },
    {
      "text": "aspiram",
      "slotId": "b3",
      "badge": "3",
      "color": "amber",
      "answer": "VTI: Desejar / Almejar (Exige Preposição 'a')",
      "explanation": "No sentido figurado de pretender ou buscar uma conquista, 'aspirar' exige obrigatoriamente preposição 'a'."
    },
    { "text": " " },
    {
      "text": "ao cargo efetivo",
      "slotId": "b4",
      "badge": "4",
      "color": "indigo",
      "answer": "Objeto Indireto (Prep. 'a' + 'o', Sem 'lhe')",
      "explanation": "'Ao' une a preposição obrigatória 'a' ao artigo 'o'. Se virasse pronome, seria obrigatório usar 'a ele', jamais 'lhe'."
    },
    { "text": "." }
  ],
  "options": [
    "VTD: Inalar / Sorver (Sem Preposição)",
    "Objeto Direto (Substantivo Concreto sem 'a')",
    "VTI: Desejar / Almejar (Exige Preposição 'a')",
    "Objeto Indireto (Prep. 'a' + 'o', Sem 'lhe')",
    "VTI: Ter Birra / Antipatia (Exige 'com')",
    "Objeto Indireto Substituível por 'lhe'",
    "VTD: Acarretar Consequência (Sem 'em')",
    "Adjunto Adverbial de Destino (Com 'a')"
  ],
  "tip": "Físico (cheirar/puxar ar) = sem preposição! Figurado (sonhar/almejar cargo) = com preposição 'a' e proibido usar 'lhe'!"
}
```

```classifier-item
{
  "id": "s7_f3",
  "title": "Duelo de sentidos do verbo VISAR (dar visto vs. objetivar)",
  "eixo": "Eixo 2 · Verbos Camaleões (Visar)",
  "prompt": "Classifique cada bloco explicando quando 'visar' significa assinar documento e quando significa ter por finalidade.",
  "parts": [
    { "text": "O auditor " },
    {
      "text": "visou",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "VTD: Apor Visto / Assinar (Sem Preposição)",
      "explanation": "No sentido de rubricar/assinar um papel ou mirar um alvo, 'visar' liga-se diretamente sem preposição."
    },
    { "text": " " },
    {
      "text": "as notas fiscais",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Objeto Direto (Documento Assinado sem 'a')",
      "explanation": "Completa 'visar' no sentido de assinatura, aceitando o pronome 'visou-as'."
    },
    { "text": " com rigor, pois a medida " },
    {
      "text": "visa",
      "slotId": "b3",
      "badge": "3",
      "color": "amber",
      "answer": "VTI: Ter como Objetivo / Finalidade (Exige 'a')",
      "explanation": "Quando indica finalidade ou meta a alcançar, o verbo exige a preposição 'a'."
    },
    { "text": " " },
    {
      "text": "à transparência pública",
      "slotId": "b4",
      "badge": "4",
      "color": "indigo",
      "answer": "Objeto Indireto com Crase (Objetivar + Artigo)",
      "explanation": "Une o 'a' exigido por 'visar' (= objetivar) ao artigo 'a' de 'transparência pública', sem admitir troca por 'lhe'."
    },
    { "text": "." }
  ],
  "options": [
    "VTD: Apor Visto / Assinar (Sem Preposição)",
    "Objeto Direto (Documento Assinado sem 'a')",
    "VTI: Ter como Objetivo / Finalidade (Exige 'a')",
    "Objeto Indireto com Crase (Objetivar + Artigo)",
    "VTD: Ajudar / Socorrer Pessoas",
    "VTI: Envolver-se em Problema (Usa 'se + em')",
    "Objeto Direto Preposicionado",
    "Regência Nominal de Substantivo (Pede 'a')"
  ],
  "tip": "Se você assina/carimba um documento, vai direto ('visar o cheque'). Se você busca uma meta, usa ponte ('visar ao controle')!"
}
```

```classifier-item
{
  "id": "s7_f4",
  "title": "As 3 caras do verbo IMPLICAR (acarretar sem 'em', birrar com e envolver-se em)",
  "eixo": "Eixo 2 · Verbos Camaleões (Implicar)",
  "prompt": "Arraste o mecanismo exato de cada ocorrência de 'implicar', evitando a armadilha do 'implica em'.",
  "parts": [
    { "text": "O atraso injustificado " },
    {
      "text": "implica",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "VTD: Acarretar Consequência (Proibido usar 'em')",
      "explanation": "Com sentido de gerar consequência, 'implicar' é transitivo direto — nunca se escreve 'implica em' na norma culta."
    },
    { "text": " " },
    {
      "text": "perda da gratificação",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Objeto Direto (Consequência sem 'em')",
      "explanation": "Liga-se diretamente ao verbo 'implica', respondendo a 'implica o quê?' sem preposição."
    },
    { "text": "; porém o fiscal nunca " },
    {
      "text": "implicou com",
      "slotId": "b3",
      "badge": "3",
      "color": "amber",
      "answer": "VTI: Ter Birra / Antipatizar (Exige 'com')",
      "explanation": "Quando significa implicância ou provocação pessoal, exige exatamente a preposição 'com'."
    },
    { "text": " o novato, nem " },
    {
      "text": "implicou-se em",
      "slotId": "b4",
      "badge": "4",
      "color": "purple",
      "answer": "Pronominal: Envolver-se / Comprometer-se (Exige 'em')",
      "explanation": "Apenas quando aparece acompanhado do pronome ('implicar-se') no sentido de envolver-se é que entra a preposição 'em'."
    },
    { "text": " fraudes." }
  ],
  "options": [
    "VTD: Acarretar Consequência (Proibido usar 'em')",
    "Objeto Direto (Consequência sem 'em')",
    "VTI: Ter Birra / Antipatizar (Exige 'com')",
    "Pronominal: Envolver-se / Comprometer-se (Exige 'em')",
    "VTI: Desejar / Almejar (Exige 'a')",
    "Objeto Indireto Regido pela Preposição 'em'",
    "VTD: Assinar / Dar Visto em Documento",
    "Verbo Fixo que Exige Preposição 'de'"
  ],
  "tip": "Guarde o trio: acarretar = VTD sem 'em'; implicar com = birra; implicar-se em = envolver-se!"
}
```

```classifier-item
{
  "id": "s7_f5",
  "title": "Falsa preposição + verbos fixos (obedecer e preferir)",
  "eixo": "Eixo 1 · Regente e Verbos Fixos",
  "prompt": "Não caia na preposição escondida dentro do objeto direto de 'exibe' e identifique a regência fixa de 'obedecer' e 'preferir'.",
  "parts": [
    { "text": "O anexo " },
    {
      "text": "exibe",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "VTD: Complemento Direto sem Preposição do Verbo",
      "explanation": "Quem exibe, exibe algo ('tabela aprovada...'). A preposição 'por' lá dentro pertence a 'aprovada', não ao verbo 'exibe'!"
    },
    { "text": " " },
    {
      "text": "tabela aprovada pelo setor",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Objeto Direto com Prep. Interna Acessória ('por')",
      "explanation": "Todo esse bloco é Objeto Direto de 'exibe'. A preposição 'pelo' (= por + o) subordina-se ao particípio 'aprovada'."
    },
    { "text": ", pois a equipe " },
    {
      "text": "obedece às normas",
      "slotId": "b3",
      "badge": "3",
      "color": "amber",
      "answer": "VTI Fixo: 'Obedecer' Sempre Exige Preposição 'a'",
      "explanation": "Diferente da fala informal, 'obedecer' é sempre VTI com 'a' ('às normas'), aceitando até voz passiva."
    },
    { "text": " e " },
    {
      "text": "prefere o rigor ao improviso",
      "slotId": "b4",
      "badge": "4",
      "color": "indigo",
      "answer": "VTDI Fixo: 'Preferir X a Y' (Proibido 'do que')",
      "explanation": "O verbo 'preferir' rejeita 'mais' e 'do que', ligando o segundo termo obrigatoriamente com a preposição 'a'."
    },
    { "text": "." }
  ],
  "options": [
    "VTD: Complemento Direto sem Preposição do Verbo",
    "Objeto Direto com Prep. Interna Acessória ('por')",
    "VTI Fixo: 'Obedecer' Sempre Exige Preposição 'a'",
    "VTDI Fixo: 'Preferir X a Y' (Proibido 'do que')",
    "VTI porque há preposição 'por' no meio do complemento",
    "Objeto Indireto Regido pelo Verbo 'Exibir'",
    "VTD: 'Preferir' Mais uma Coisa do que Outra",
    "Verbo Pronominal Semelhante a 'Simpatizar'"
  ],
  "tip": "Olhe para a porta de entrada do complemento: se o núcleo ('tabela') entra sem preposição, o verbo é VTD — ignore preposições penduradas depois!"
}
```

```classifier-item
{
  "id": "s7_f6",
  "title": "Movimento com destino (chegar/ir) + regra de pagar (coisa vs. pessoa)",
  "eixo": "Eixo 1 · Verbos Fixos no Cotidiano",
  "prompt": "Analise a preposição obrigatória de destino nos verbos de movimento e a divisão coisa vs. pessoa em 'pagar'.",
  "parts": [
    { "text": "O motorista " },
    {
      "text": "chegou a Birigui",
      "slotId": "b1",
      "badge": "1",
      "color": "amber",
      "answer": "Movimento com Destino: Exige Prep. 'a' (Nunca 'em')",
      "explanation": "'Chegar', 'ir' e 'voltar' regem preposição 'a' para destino; dizer 'chegou em Birigui' viola a norma culta."
    },
    { "text": ", " },
    {
      "text": "foi ao protocolo",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Verbo 'Ir' com Preposição 'a' + Artigo 'o' ('ao')",
      "explanation": "Quem vai, vai A algum lugar ('ao protocolo'), jamais 'no protocolo'."
    },
    { "text": " e " },
    {
      "text": "pagou a guia vencida",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "Verbo 'Pagar' + Coisa = Objeto Direto (Sem 'a')",
      "explanation": "Em 'pagar', 'perdoar' e 'agradecer', o complemento que representa COISA entra diretamente sem preposição."
    },
    { "text": " " },
    {
      "text": "ao banco credenciado",
      "slotId": "b4",
      "badge": "4",
      "color": "purple",
      "answer": "Objeto Indireto de Pessoa/Instituição (Com Prep. 'a')",
      "explanation": "Quando o beneficiário é PESSOA ou instituição equiparada a credor, entra obrigatoriamente a preposição 'a'."
    },
    { "text": "." }
  ],
  "options": [
    "Movimento com Destino: Exige Prep. 'a' (Nunca 'em')",
    "Verbo 'Ir' com Preposição 'a' + Artigo 'o' ('ao')",
    "Verbo 'Pagar' + Coisa = Objeto Direto (Sem 'a')",
    "Objeto Indireto de Pessoa/Instituição (Com Prep. 'a')",
    "Lugar Fixo: Exige Preposição 'em' ('Chegou em')",
    "Objeto Direto de Pessoa (Sem Preposição)",
    "Adjunto Adverbial de Meio de Transporte",
    "Verbo Intransitivo sem Complemento"
  ],
  "tip": "Chegar/Ir para destino = 'a'. Pagar/Perdoar/Agradecer: COISA entra direto sem preposição; PESSOA exige 'a'!"
}
```

```classifier-item
{
  "id": "s7_f7",
  "title": "Espelho de LEMBRAR/ESQUECER + os dois encaixes de INFORMAR",
  "eixo": "Eixo 2 · Espelho SE e Informar",
  "prompt": "Verifique por que 'esqueceu' rejeitou 'de', por que 'lembrou-se' exigiu 'de', e qual encaixe foi usado em 'informou'.",
  "parts": [
    { "text": "O servidor " },
    {
      "text": "esqueceu o protocolo",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "Sem Pronome 'se' → Sem Preposição 'de' (VTD)",
      "explanation": "Pela Regra do Espelho, se não há pronome reflexivo junto de 'esquecer' ou 'lembrar', não se usa 'de'."
    },
    { "text": ", mas logo " },
    {
      "text": "lembrou-se da senha",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Com Pronome 'se' → Exige Preposição 'de' (VTI)",
      "explanation": "Como aparece o pronome 'se', entra obrigatoriamente a preposição 'de' ('da' = de + a)."
    },
    { "text": " e " },
    {
      "text": "informou o atraso",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "VTDI Encaixe: 'Informar Algo (OD) a Alguém (OI)'",
      "explanation": "O verbo 'informar' recebeu a coisa como Objeto Direto ('o atraso'), reservando o 'a' para o destinatário."
    },
    { "text": " " },
    {
      "text": "à chefia imediata",
      "slotId": "b4",
      "badge": "4",
      "color": "amber",
      "answer": "Objeto Indireto Destinatário com Crase ('à')",
      "explanation": "Complementa 'informar o atraso' com preposição 'a' + artigo 'a' (ou poderia ser 'informou a chefia do atraso')."
    },
    { "text": "." }
  ],
  "options": [
    "Sem Pronome 'se' → Sem Preposição 'de' (VTD)",
    "Com Pronome 'se' → Exige Preposição 'de' (VTI)",
    "VTDI Encaixe: 'Informar Algo (OD) a Alguém (OI)'",
    "Objeto Indireto Destinatário com Crase ('à')",
    "Sem Pronome 'se' → Exige Preposição 'de'",
    "Erro: Dois Objetos Indiretos Preposicionados",
    "VTD: Acarretar Consequência sem 'em'",
    "Pronome Oblíquo de Posse Obrigatória"
  ],
  "tip": "Espelho de lembrar/esquecer: 'se' e 'de' entram juntos ou saem juntos! E em informar/avisar, nunca preposicione os dois complementos ao mesmo tempo."
}
```

```classifier-item
{
  "id": "s7_f8",
  "title": "Trio de precisão: CUSTAR, PROCEDER e ASSISTIR (caber direito)",
  "eixo": "Eixo 2 · Outros Camaleões",
  "prompt": "Ligue cada verbo menos óbvio da rotina administrativa à regra exata que legitima sua preposição.",
  "parts": [
    {
      "text": "Custou ao técnico",
      "slotId": "b1",
      "badge": "1",
      "color": "amber",
      "answer": "VTI 'Custar' (= Ser Difícil): Pessoa em OI com 'a'",
      "explanation": "No sentido de ser custoso/difícil, o sujeito real é o infinitivo seguinte ('aceitar...'), e a pessoa vem como OI com 'a'."
    },
    { "text": " aceitar a mudança, porém o setor " },
    {
      "text": "procedeu à revisão",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "VTI 'Proceder' (= Dar Início/Realizar): Exige 'a'",
      "explanation": "Quando significa executar ou dar início a um ato, 'proceder' é VTI com 'a' (diferente de 'a queixa procede' = VI)."
    },
    { "text": " porque esse direito " },
    {
      "text": "assiste ao cidadão",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "VTI 'Assistir' (= Caber Direito — Aceita 'lhe')",
      "explanation": "Quando significa pertencer direito ou razão a alguém, rege 'a' e, diferentemente do sentido de 'ver', aceita 'assiste-lhe'!"
    },
    { "text": "." }
  ],
  "options": [
    "VTI 'Custar' (= Ser Difícil): Pessoa em OI com 'a'",
    "VTI 'Proceder' (= Dar Início/Realizar): Exige 'a'",
    "VTI 'Assistir' (= Caber Direito — Aceita 'lhe')",
    "VTI 'Assistir' (= Ver/Presenciar — Proibido 'lhe')",
    "VI 'Proceder' (= Ter Fundamento / Fazer Sentido)",
    "VTD 'Custar' (= Ter Preço em Dinheiro sem 'a')",
    "VTD 'Assistir' (= Prestar Socorro sem Preposição)",
    "Regência Nominal de Adjetivo com 'de'"
  ],
  "tip": "Repare na exceção famosa: 'assistir' no sentido de caber direito ('assiste ao cidadão') É o único sentido de 'assistir' que aceita 'lhe'!"
}
```

```classifier-item
{
  "id": "s7_f9",
  "title": "A Regra do Ímã: preposição antes dos pronomes relativos QUE e CUJAS",
  "eixo": "Eixo 3 · Pronomes Relativos",
  "prompt": "Identifique qual palavra lá na frente funcionou como ímã e puxou cada preposição para antes do pronome relativo.",
  "parts": [
    { "text": "O cargo " },
    {
      "text": "a que",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Ímã: Preposição 'a' Puxada por 'Aspiramos' (Desejar)",
      "explanation": "Quem aspira (deseja), aspira A algo; por isso a preposição 'a' viaja para antes do relativo 'que'."
    },
    { "text": " aspiramos traz regras " },
    {
      "text": "de que",
      "slotId": "b2",
      "badge": "2",
      "color": "amber",
      "answer": "Ímã: Preposição 'de' Puxada por 'Precisamos'",
      "explanation": "Quem precisa, precisa DE algo; logo o 'de' aparece obrigatoriamente antes de 'que'."
    },
    { "text": " precisamos e metas " },
    {
      "text": "a cujas",
      "slotId": "b3",
      "badge": "3",
      "color": "purple",
      "answer": "Ímã em Posse: Prep. 'a' de 'Obedecer' + Relativo sem Artigo",
      "explanation": "'Cujas' indica posse entre 'metas' e 'normas', recebe o 'a' exigido por 'obedecer' antes dele, e jamais aceita artigo 'as' depois."
    },
    { "text": " normas todos obedecem." }
  ],
  "options": [
    "Ímã: Preposição 'a' Puxada por 'Aspiramos' (Desejar)",
    "Ímã: Preposição 'de' Puxada por 'Precisamos'",
    "Ímã em Posse: Prep. 'a' de 'Obedecer' + Relativo sem Artigo",
    "Erro Proibido: Preposição Pós-posta com Artigo após 'Cujo'",
    "Pronome Relativo de Lugar Fixo ('onde')",
    "Conjunção Integrante Introduzindo Oração Subjetiva",
    "Ímã: Preposição 'em' Puxada por Verbo de Movimento",
    "Objeto Direto Preposicionado Facultativo"
  ],
  "tip": "Desmonte a frase de trás para frente: 'aspiramos A esse cargo' → 'a que'; 'obedecem A suas normas' → 'a cujas normas'."
}
```

```classifier-item
{
  "id": "s7_f10",
  "title": "Duelo clássico da ACCESS: ONDE × AONDE × EM QUE",
  "eixo": "Eixo 3 · Onde × Aonde",
  "prompt": "Classifique cada conector pelo tipo de verbo ou contexto (lugar fixo, movimento ou ideia não espacial).",
  "parts": [
    { "text": "Ainda não sei " },
    {
      "text": "aonde vai",
      "slotId": "b1",
      "badge": "1",
      "color": "amber",
      "answer": "AONDE: Movimento / Destino com Prep. 'a' ('Ir a')",
      "explanation": "O verbo 'ir' indica deslocamento e rege a preposição 'a', tornando obrigatório usar 'aonde'."
    },
    { "text": " o malote hoje, nem " },
    {
      "text": "onde fica",
      "slotId": "b2",
      "badge": "2",
      "color": "emerald",
      "answer": "ONDE: Permanência / Lugar Fixo com Prep. 'em' ('Ficar em')",
      "explanation": "O verbo 'ficar' exprime localização estática ('fica em'), exigindo obrigatoriamente 'onde' sem 'a'."
    },
    { "text": " o novo setor " },
    {
      "text": "em que",
      "slotId": "b3",
      "badge": "3",
      "color": "indigo",
      "answer": "EM QUE / NO QUAL: Situação ou Função Não Puramente Física",
      "explanation": "Quando o foco recai sobre atividade/contexto abstrato e não sobre localização espacial simples, 'em que' garante precisão culta sem erro."
    },
    { "text": " o edital será publicado." }
  ],
  "options": [
    "AONDE: Movimento / Destino com Prep. 'a' ('Ir a')",
    "ONDE: Permanência / Lugar Fixo com Prep. 'em' ('Ficar em')",
    "EM QUE / NO QUAL: Situação ou Função Não Puramente Física",
    "DE ONDE (Donde): Origem / Procedência com Prep. 'de'",
    "AONDE usado erroneamente com Verbo Estático",
    "ONDE usado para Expressar Tempo Cronológico",
    "Pronome Relativo de Posse ('cujo')",
    "Objeto Indireto Substituível por 'lhe'"
  ],
  "tip": "Teste da troca rápida: dá para responder com 'EM' (fica em...)? Use ONDE! Pede 'A' (vai a...)? Use AONDE! Não é lugar físico (período, reunião)? Use EM QUE!"
}
```

```classifier-item
{
  "id": "s7_f11",
  "title": "Substituição pronominal: O/A × LHE × A ELE",
  "eixo": "Eixo 3 · Pronomes Oblíquos",
  "prompt": "Justifique por que cada verbo exigiu um pronome diferente ao substituir seu complemento.",
  "parts": [
    { "text": "A diretora recebeu a ata e " },
    {
      "text": "visou-a",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "Pronome 'A' (OD): 'Visar' no Sentido de Assinar/Dar Visto",
      "explanation": "Como 'visar' (= assinar documento) é VTD sem preposição, substitui-se o termo feminino pelo pronome direto 'a'."
    },
    { "text": "; em seguida, " },
    {
      "text": "pagou-lhe",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Pronome 'LHE' (OI Pessoa): Aceito quando Beneficia Pessoa",
      "explanation": "Referindo-se ao credor/pessoa, o OI com 'a' de 'pagar' é regularmente substituído por 'lhe'."
    },
    { "text": " o valor devido e " },
    {
      "text": "assistiu a ele",
      "slotId": "b3",
      "badge": "3",
      "color": "rose",
      "answer": "Forma 'A ELE' Obrigatória: 'Assistir' (Ver) Proíbe 'lhe'",
      "explanation": "No sentido de ver/presenciar, 'assistir' é VTI com 'a', mas rejeita o pronome 'lhe' — exigindo 'a ele / a ela'."
    },
    { "text": " na cerimônia." }
  ],
  "options": [
    "Pronome 'A' (OD): 'Visar' no Sentido de Assinar/Dar Visto",
    "Pronome 'LHE' (OI Pessoa): Aceito quando Beneficia Pessoa",
    "Forma 'A ELE' Obrigatória: 'Assistir' (Ver) Proíbe 'lhe'",
    "Pronome 'O' (OD): 'Pagar' Referindo-se a Coisa sem Preposição",
    "Pronome 'LHE' Proibido em 'Obedecer' e 'Pagar a Pessoa'",
    "Forma 'A ELE' por ser Verbo Intransitivo",
    "Pronome 'SE' Exigindo Preposição 'de'",
    "VTD com Preposição Interna Acessória"
  ],
  "tip": "OD = 'o/a'. OI pessoa comum (obedecer, pagar) = 'lhe'. Assistir (ver), Aspirar (desejar) e Visar (objetivar) = NUNCA 'lhe', use 'a ele/a ela'!"
}
```

```classifier-item
{
  "id": "s7_f12",
  "title": "Regência Nominal em endereço, multa e a Ponte para a Crase",
  "eixo": "Eixo 4 · Regência Nominal e Crase",
  "prompt": "Analise a preposição regida por cada adjetivo ou substantivo e veja como nasce a crase no bloco 2.",
  "parts": [
    { "text": "A loja, " },
    {
      "text": "sita na Avenida Brasil",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "Nome de Endereço ('Sito'): Exige Prep. 'em' (Nunca 'à')",
      "explanation": "'Sito', 'situado', 'residente' e 'domiciliado' regem preposição 'em' ('na Avenida'), nunca crase ('à Avenida')."
    },
    { "text": ", ficou " },
    {
      "text": "sujeita à multa",
      "slotId": "b2",
      "badge": "2",
      "color": "amber",
      "answer": "Ponte da Crase: Adjetivo Pede 'a' + Artigo Feminino 'a'",
      "explanation": "Quem fica sujeito, fica sujeito A algo; diante de 'a multa' (feminino com artigo), funde-se no acento grave 'à'."
    },
    { "text": ", pois a falta é " },
    {
      "text": "passível de sanção",
      "slotId": "b3",
      "badge": "3",
      "color": "indigo",
      "answer": "Regência Nominal Bloco 'DE': 'Passível' Exige Prep. 'de'",
      "explanation": "Assim como 'isento de' e 'ciente de', 'passível' exige obrigatoriamente a preposição 'de' (nunca 'a')."
    },
    { "text": " e " },
    {
      "text": "compatível com o código",
      "slotId": "b4",
      "badge": "4",
      "color": "sky",
      "answer": "Regência Nominal Bloco 'COM': 'Compatível' Exige 'com'",
      "explanation": "O adjetivo 'compatível' estabelece relação de concordância/harmonia por meio da preposição 'com'."
    },
    { "text": "." }
  ],
  "options": [
    "Nome de Endereço ('Sito'): Exige Prep. 'em' (Nunca 'à')",
    "Ponte da Crase: Adjetivo Pede 'a' + Artigo Feminino 'a'",
    "Regência Nominal Bloco 'DE': 'Passível' Exige Prep. 'de'",
    "Regência Nominal Bloco 'COM': 'Compatível' Exige 'com'",
    "Nome de Endereço Exigindo Crase Obrigatória ('sita à')",
    "Verbo Transitivo Direto sem Preposição Alguma",
    "Pronome Relativo Atraindo Preposição 'em'",
    "VTI com 'lhe' Substituindo Pessoa"
  ],
  "tip": "Decore por blocos: endereço = EM (sito na...); 'passível/isento/ciente' = DE; 'sujeito/inerente/tributo' + artigo feminino = Crase (à)!"
}
```
