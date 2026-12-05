# Lab Interativo: Classificação em Blocos — Concordância Verbal e Nominal (LP Semana 06)

> **Como funciona este treino:** Cada frase abaixo já vem fatiada em **blocos coloridos e numerados**. Sua tarefa é ligar cada bloco ao **mecanismo exato de concordância** ou à **função sintática** que explica a flexão usada na frase — tocando no bloco colorido e clicando na etiqueta correta do **Banco de Classificações**, ou arrastando a etiqueta direto para o bloco.  
> **O que este laboratório fixa:** Os 4 Eixos da **Semana 06 de Língua Portuguesa**: **Núcleo do Sujeito / Oracional / Relativos / Partitivos** (`Eixo 1`), **Impessoais `Haver`/`Fazer`, Partícula `SE` (`PA` × `IIS`) e Verbo `SER`** (`Eixo 2`), **Sujeito Composto e Pronomes de Tratamento** (`Eixo 3`) e **Concordância Nominal e Palavras-Pegadinha** (`Eixo 4`).  
> **Nivelamento de prova:** O banco traz **10 etiquetas competitivas por frase**, misturando funções corretas e pegadinhas clássicas do **Instituto ACCESS** para obrigar você a aplicar o teste gramatical antes de responder.

---

```classifier-item
{
  "id": "s6_f1",
  "title": "Núcleo singular vs. termo preposicionado no plural",
  "eixo": "Eixo 1 · Núcleo do Sujeito",
  "prompt": "Identifique quem realmente comanda o verbo 'ocorreu' e por que a palavra 'guias' no plural não puxa o verbo.",
  "parts": [
    {
      "text": "A conferência",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Núcleo do Sujeito (Singular — Comanda o Verbo)",
      "explanation": "'A conferência' vem sem preposição e responde à pergunta 'o que ocorreu?'. É o núcleo singular que obriga o verbo a ficar no singular."
    },
    { "text": " " },
    {
      "text": "de todas as guias atrasadas",
      "slotId": "b2",
      "badge": "2",
      "color": "amber",
      "answer": "Trecho Preposicionado (Ignorado pelo Verbo)",
      "explanation": "Iniciado pela preposição 'de', esse termo apenas especifica 'conferência'. Mesmo estando no plural ('guias atrasadas'), nunca comanda o verbo."
    },
    { "text": " " },
    {
      "text": "ocorreu",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "Verbo no Singular (Concorda com o Núcleo)",
      "explanation": "Fica obrigatoriamente na 3ª pessoa do singular obedecendo ao núcleo 'conferência', evitando o erro de atração ('ocorreram')."
    },
    { "text": " " },
    {
      "text": "antes do fechamento do caixa",
      "slotId": "b4",
      "badge": "4",
      "color": "sky",
      "answer": "Adjunto Adverbial de Tempo",
      "explanation": "Indica a circunstância temporal de 'quando' a conferência aconteceu, sem exercer papel de sujeito."
    },
    { "text": "." }
  ],
  "options": [
    "Núcleo do Sujeito (Singular — Comanda o Verbo)",
    "Trecho Preposicionado (Ignorado pelo Verbo)",
    "Verbo no Singular (Concorda com o Núcleo)",
    "Adjunto Adverbial de Tempo",
    "Sujeito Composto Anteposto (Obriga Plural)",
    "Objeto Direto Preposicionado",
    "Verbo Travado no Singular (Sujeito Oracional)",
    "Verbo Impessoal (Oração sem Sujeito)",
    "Sujeito Paciente Plural (Comanda o Verbo)",
    "Aposto Resumitivo (Trava no Singular)"
  ],
  "tip": "Sempre corte mentalmente o trecho iniciado por preposição ('de todas as guias atrasadas'): sobra 'A conferência ocorreu', revelando a concordância na hora!"
}
```

```classifier-item
{
  "id": "s6_f2",
  "title": "Ordem inversa (sujeito posposto) + pronome relativo 'que'",
  "eixo": "Eixo 1 · Posposto e Relativo QUE",
  "prompt": "Perceba que o sujeito de 'faltam' aparece depois do verbo e que o relativo 'que' retoma um termo anterior.",
  "parts": [
    { "text": "Ainda " },
    {
      "text": "faltam",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "Verbo no Plural (Concorda com Sujeito Posposto)",
      "explanation": "Mesmo vindo antes do sujeito e perto de um termo singular ('na pasta central'), o verbo olha para a frente e vai ao plural por causa de 'os dois editais'."
    },
    { "text": " " },
    {
      "text": "na pasta central",
      "slotId": "b2",
      "badge": "2",
      "color": "amber",
      "answer": "Adjunto Adverbial de Lugar (Ignorado)",
      "explanation": "Expressão preposicionada de lugar intercalada; não pode ser sujeito nem atrair o verbo para o singular."
    },
    { "text": " " },
    {
      "text": "os dois editais",
      "slotId": "b3",
      "badge": "3",
      "color": "indigo",
      "answer": "Sujeito Posposto (Plural)",
      "explanation": "Responde a 'o que falta?' — na ordem direta: 'Os dois editais ainda faltam na pasta central'."
    },
    { "text": " " },
    {
      "text": "que",
      "slotId": "b4",
      "badge": "4",
      "color": "purple",
      "answer": "Pronome Relativo (Retoma Antecedente 'os dois editais')",
      "explanation": "Substitui 'os dois editais' (= os quais a comissão revisou), funcionando aqui como objeto direto de 'revisou'."
    },
    { "text": " " },
    {
      "text": "a comissão revisou",
      "slotId": "b5",
      "badge": "5",
      "color": "sky",
      "answer": "Oração Adjetiva (Verbo Concorda com 'a comissão')",
      "explanation": "Dentro da oração adjetiva, quem praticou a revisão foi o coletivo singular 'a comissão', mantendo 'revisou' no singular."
    },
    { "text": "." }
  ],
  "options": [
    "Verbo no Plural (Concorda com Sujeito Posposto)",
    "Adjunto Adverbial de Lugar (Ignorado)",
    "Sujeito Posposto (Plural)",
    "Pronome Relativo (Retoma Antecedente 'os dois editais')",
    "Oração Adjetiva (Verbo Concorda com 'a comissão')",
    "Verbo Impessoal (Oração sem Sujeito)",
    "Objeto Direto de 'Faltar'",
    "Conjunção Integrante (Teste do 'ISSO')",
    "Sujeito Oracional (Equivale a 'ISSO')",
    "Singular Atrativo (Sujeito Composto Posposto)"
  ],
  "tip": "Se ficar em dúvida diante de verbo no começo da frase, passe para a ordem direta: 'Os dois editais ainda faltam'. Fica impossível errar!"
}
```

```classifier-item
{
  "id": "s6_f3",
  "title": "Sujeito oracional ('ISSO') e expressão partitiva com especificador plural",
  "eixo": "Eixo 1 · Oracional e Partitivos",
  "prompt": "Diferencie o singular obrigatório do sujeito oracional ('Convém ISSO') da concordância com 'a maioria dos servidores'.",
  "parts": [
    {
      "text": "Convém",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "Verbo Travado no Singular (Sujeito Oracional)",
      "explanation": "Todo verbo cujo sujeito é uma oração inteira ('Convém ISSO') trava obrigatoriamente na 3ª pessoa do singular."
    },
    { "text": " " },
    {
      "text": "que os fiscais entreguem o termo",
      "slotId": "b2",
      "badge": "2",
      "color": "purple",
      "answer": "Sujeito Oracional (Equivale a 'ISSO')",
      "explanation": "Oração Subordinada Substantiva Subjetiva: ocupa o lugar de 'ISSO' ('Isso convém') e impõe singular ao verbo principal, mesmo contendo 'os fiscais' no plural."
    },
    { "text": ", pois " },
    {
      "text": "a maioria",
      "slotId": "b3",
      "badge": "3",
      "color": "indigo",
      "answer": "Expressão Partitiva (Permite Singular ou Plural)",
      "explanation": "Núcleo singular indicando parte de um conjunto; quando seguido de plural, admite concordância tanto com o núcleo quanto com o especificador."
    },
    { "text": " " },
    {
      "text": "dos servidores",
      "slotId": "b4",
      "badge": "4",
      "color": "amber",
      "answer": "Especificador Plural (Atrai Plural Facultativo)",
      "explanation": "Trecho preposicionado que detalha 'a maioria'; por ser plural, tornaria legítima também a forma 'concordaram'."
    },
    { "text": " " },
    {
      "text": "concordou",
      "slotId": "b5",
      "badge": "5",
      "color": "sky",
      "answer": "Verbo no Singular (Concorda com o Núcleo 'maioria')",
      "explanation": "Opta pela concordância gramatical estrita com o núcleo partitivo singular 'a maioria' (mas 'concordaram' também seria aceito)."
    },
    { "text": " com a escala." }
  ],
  "options": [
    "Verbo Travado no Singular (Sujeito Oracional)",
    "Sujeito Oracional (Equivale a 'ISSO')",
    "Expressão Partitiva (Permite Singular ou Plural)",
    "Especificador Plural (Atrai Plural Facultativo)",
    "Verbo no Singular (Concorda com o Núcleo 'maioria')",
    "Coletivo Singular (Exige Singular Rigoroso)",
    "Verbo Impessoal (Oração sem Sujeito)",
    "Oração Subordinada Adjetiva Restritiva",
    "Sujeito Paciente Plural (Comanda o Verbo)",
    "Aposto Resumitivo (Trava no Singular)"
  ],
  "tip": "Não confunda: 'a maioria dos...' (partitivo: singular ou plural) vs. 'a turma de...' (coletivo singular: a banca ACCESS cobra singular!)."
}
```

```classifier-item
{
  "id": "s6_f4",
  "title": "Duelo de peso: locução com 'haver' impessoal × verbo pessoal 'existir'",
  "eixo": "Eixo 2 · Haver × Existir",
  "prompt": "Veja por que 'Deve haver' trava no singular enquanto 'existam' vai para o plural na mesma frase.",
  "parts": [
    {
      "text": "Deve haver",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "Locução Verbal Impessoal (Contágio no Singular)",
      "explanation": "'Haver' no sentido de 'existir' é impessoal e contagia o verbo auxiliar 'Dever', impedindo terminantemente 'Devem haver'."
    },
    { "text": " " },
    {
      "text": "melhorias no sistema",
      "slotId": "b2",
      "badge": "2",
      "color": "amber",
      "answer": "Objeto Direto de 'Haver' (Não Manda no Verbo)",
      "explanation": "Em oração sem sujeito com 'haver', o elemento seguinte completa o verbo diretamente ('há o quê? melhorias') sem ser sujeito."
    },
    { "text": ", embora ainda " },
    {
      "text": "existam",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo Pessoal no Plural (Concorda com 'falhas pontuais')",
      "explanation": "Diferente de 'haver', o verbo 'existir' tem sujeito real e vai normalmente ao plural para concordar com 'falhas pontuais'."
    },
    { "text": " " },
    {
      "text": "falhas pontuais",
      "slotId": "b4",
      "badge": "4",
      "color": "indigo",
      "answer": "Sujeito Posposto de 'Existir' (Plural)",
      "explanation": "Responde a 'o que existe?': falhas pontuais existem — por isso comanda 'existam' no plural."
    },
    { "text": "." }
  ],
  "options": [
    "Locução Verbal Impessoal (Contágio no Singular)",
    "Objeto Direto de 'Haver' (Não Manda no Verbo)",
    "Verbo Pessoal no Plural (Concorda com 'falhas pontuais')",
    "Sujeito Posposto de 'Existir' (Plural)",
    "Objeto Direto de 'Existir'",
    "Verbo Auxiliar Pessoal (= 'Ter' com Particípio)",
    "VTD + Partícula Apassivadora (PA — Plural)",
    "Índice de Indeterminação do Sujeito (IIS)",
    "Núcleo do Sujeito (Singular — Comanda o Verbo)",
    "Singular Atrativo (Sujeito Composto Posposto)"
  ],
  "tip": "Guarde a fórmula de ouro: 'Deve haver / Vai haver' (singular contagioso) × 'Devem existir / Vão existir' (plural obrigatório com sujeito plural)."
}
```

```classifier-item
{
  "id": "s6_f5",
  "title": "'Fazer' indicando tempo decorrido + partícula 'SE' com preposição (IIS)",
  "eixo": "Eixo 2 · Fazer Temporal + SE (IIS)",
  "prompt": "Analise os dois motivos diferentes pelos quais nenhum dos dois verbos desta frase pode ir para o plural.",
  "parts": [
    {
      "text": "Faz",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "Verbo Impessoal de Tempo (Travado no Singular)",
      "explanation": "O verbo 'fazer' indicando tempo decorrido é impessoal (oração sem sujeito) e nunca aceita 'Fazem'."
    },
    { "text": " " },
    {
      "text": "seis meses",
      "slotId": "b2",
      "badge": "2",
      "color": "amber",
      "answer": "Objeto Direto Temporal (Não Flexiona 'Fazer')",
      "explanation": "Indica a duração de tempo em torno de 'Faz', mas não exerce função de sujeito gramatical."
    },
    { "text": " que " },
    {
      "text": "se",
      "slotId": "b3",
      "badge": "3",
      "color": "purple",
      "answer": "Índice de Indeterminação do Sujeito (IIS)",
      "explanation": "Acompanha verbo transitivo indireto com preposição obrigatória ('precisar de'); não forma voz passiva."
    },
    { "text": " " },
    {
      "text": "precisa",
      "slotId": "b4",
      "badge": "4",
      "color": "sky",
      "answer": "VTI Travado no Singular (Exige Preposição)",
      "explanation": "Com IIS, não existe sujeito determinado na oração — logo o verbo fica preso na 3ª pessoa do singular (jamais 'precisam-se')."
    },
    { "text": " " },
    {
      "text": "de novos digitadores",
      "slotId": "b5",
      "badge": "5",
      "color": "rose",
      "answer": "Objeto Indireto Preposicionado",
      "explanation": "Completa 'precisa' exigindo a preposição 'de', o que impede que esse termo vire sujeito paciente."
    },
    { "text": "." }
  ],
  "options": [
    "Verbo Impessoal de Tempo (Travado no Singular)",
    "Objeto Direto Temporal (Não Flexiona 'Fazer')",
    "Índice de Indeterminação do Sujeito (IIS)",
    "VTI Travado no Singular (Exige Preposição)",
    "Objeto Indireto Preposicionado",
    "Partícula Apassivadora (PA — Forma Voz Passiva)",
    "Sujeito Paciente Plural (Comanda o Verbo)",
    "Sujeito Posposto de 'Fazer'",
    "Locução Verbal Impessoal (Contágio no Singular)",
    "Pronome Relativo (Retoma Antecedente)"
  ],
  "tip": "Viu preposição depois de 'verbo + se' ('precisa-se de', 'trata-se de', 'obedece-se a')? Trava o verbo no singular na hora!"
}
```

```classifier-item
{
  "id": "s6_f6",
  "title": "Partícula 'SE' apassivadora (PA) + concordância horária do verbo 'SER'",
  "eixo": "Eixo 2 · SE (PA) + Verbo SER",
  "prompt": "Note que aqui não existe preposição entre o verbo e 'as novas portarias' — teste a voz passiva analítica!",
  "parts": [
    {
      "text": "Emitiram-se",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "VTD + Partícula Apassivadora (PA — Plural)",
      "explanation": "Quem emite, emite ALGO (VTD sem preposição): 'As novas portarias foram emitidas'. Logo 'se' é PA e o verbo concorda no plural."
    },
    { "text": " ontem " },
    {
      "text": "as novas portarias",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Sujeito Paciente Plural (Comanda o Verbo)",
      "explanation": "Recebe a ação de ser emitida; não há preposição na frente, por isso obriga 'Emitiram-se' no plural."
    },
    { "text": ", e já " },
    {
      "text": "são",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo 'Ser' Concordando com Numeral (Horas)",
      "explanation": "Na indicação de horas, datas e distâncias, o verbo 'ser' é impessoal e concorda com o numeral ('São duas horas', jamais 'É duas horas')."
    },
    { "text": " " },
    {
      "text": "duas horas",
      "slotId": "b4",
      "badge": "4",
      "color": "amber",
      "answer": "Predicativo Numeral no Plural",
      "explanation": "Expressão numérica plural que puxa a concordância do verbo 'ser' ('são') para o plural."
    },
    { "text": "." }
  ],
  "options": [
    "VTD + Partícula Apassivadora (PA — Plural)",
    "Sujeito Paciente Plural (Comanda o Verbo)",
    "Verbo 'Ser' Concordando com Numeral (Horas)",
    "Predicativo Numeral no Plural",
    "VTI Travado no Singular (Exige Preposição)",
    "Índice de Indeterminação do Sujeito (IIS)",
    "Objeto Direto de 'Emitir'",
    "Verbo Impessoal Travado no Singular",
    "Objeto Direto Temporal (Não Flexiona 'Fazer')",
    "Aposto Resumitivo (Trava no Singular)"
  ],
  "tip": "Teste rápido do PA: se conseguir reescrever com 'foram + particípio' ('As novas portarias foram emitidas'), o plural em 'Emitiram-se' é obrigatório!"
}
```

```classifier-item
{
  "id": "s6_f7",
  "title": "Sujeito composto antes do verbo × aposto resumitivo 'tudo'",
  "eixo": "Eixo 3 · Sujeito Composto e Aposto Resumitivo",
  "prompt": "Compare dois sujeitos com vários núcleos: no primeiro não há palavra resumidora; no segundo aparece 'tudo'.",
  "parts": [
    {
      "text": "O diretor e a técnica",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Sujeito Composto Anteposto (Obriga Plural)",
      "explanation": "Possui dois núcleos ('diretor' + 'técnica') posicionados ANTES do verbo, tornando o plural obrigatório."
    },
    { "text": " " },
    {
      "text": "aprovaram",
      "slotId": "b2",
      "badge": "2",
      "color": "emerald",
      "answer": "Verbo no Plural (Concordância Obrigatória)",
      "explanation": "Concorda obrigatoriamente no plural com os dois núcleos antepostos."
    },
    { "text": " a minuta, mas ofícios, guias e atas, " },
    {
      "text": "tudo",
      "slotId": "b3",
      "badge": "3",
      "color": "purple",
      "answer": "Aposto Resumitivo (Trava no Singular)",
      "explanation": "Pronome resumidor ('tudo, nada, ninguém') que funila toda a lista anterior em um único bloco singular."
    },
    { "text": " " },
    {
      "text": "foi arquivado",
      "slotId": "b4",
      "badge": "4",
      "color": "sky",
      "answer": "Verbo no Singular (Obedece ao Resumitivo)",
      "explanation": "Quando há aposto resumitivo antes do verbo, o verbo e o particípio travam no masculino singular ('tudo foi arquivado')."
    },
    { "text": "." }
  ],
  "options": [
    "Sujeito Composto Anteposto (Obriga Plural)",
    "Verbo no Plural (Concordância Obrigatória)",
    "Aposto Resumitivo (Trava no Singular)",
    "Verbo no Singular (Obedece ao Resumitivo)",
    "Sujeito Composto Posposto (1º Núcleo Singular)",
    "Singular Atrativo (Sujeito Composto Posposto)",
    "Núcleos com 'OU' Exclusivo (Só Um Assume)",
    "Núcleo do Sujeito (Singular — Comanda o Verbo)",
    "Verbo Impessoal (Oração sem Sujeito)",
    "Adjunto Adverbial de Companhia"
  ],
  "tip": "Se a enumeração parar em vírgula e entrar o verbo direto ('Ofícios, guias e atas foram arquivados'), vai ao plural; se entrar 'tudo/nada', funila no singular!"
}
```

```classifier-item
{
  "id": "s6_f8",
  "title": "Sujeito composto posposto atrativo + núcleos ligados por 'OU' exclusivo",
  "eixo": "Eixo 3 · Posposto Atrativo + OU Exclusivo",
  "prompt": "Veja dois casos especiais em que um sujeito com dois nomes permite ou exige o verbo no singular.",
  "parts": [
    {
      "text": "Compareceu",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "Singular Atrativo (Sujeito Composto Posposto)",
      "explanation": "Como o sujeito composto vem DEPOIS do verbo e seu primeiro núcleo ('a coordenadora') está no singular, o singular atrativo é aceito (assim como 'Compareceram')."
    },
    { "text": " ontem " },
    {
      "text": "a coordenadora e dois fiscais",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Sujeito Composto Posposto (1º Núcleo Singular)",
      "explanation": "Apresenta dois núcleos depois do verbo; o núcleo imediatamente vizinho está no singular, liberando a dupla concordância."
    },
    { "text": ", pois " },
    {
      "text": "Pedro ou Lucas",
      "slotId": "b3",
      "badge": "3",
      "color": "purple",
      "answer": "Núcleos com 'OU' Exclusivo (Só Um Assume)",
      "explanation": "Há apenas uma chefia única: se Pedro assumir, Lucas não assume — trata-se de exclusão mútua."
    },
    { "text": " " },
    {
      "text": "assumirá",
      "slotId": "b4",
      "badge": "4",
      "color": "sky",
      "answer": "Verbo no Singular (Ideia de Exclusão)",
      "explanation": "Quando o 'ou' indica que apenas um dos dois praticará a ação, o verbo fica obrigatoriamente no singular."
    },
    { "text": " a chefia única." }
  ],
  "options": [
    "Singular Atrativo (Sujeito Composto Posposto)",
    "Sujeito Composto Posposto (1º Núcleo Singular)",
    "Núcleos com 'OU' Exclusivo (Só Um Assume)",
    "Verbo no Singular (Ideia de Exclusão)",
    "Sujeito Composto Anteposto (Obriga Plural)",
    "Núcleos com 'OU' Inclusivo (Ambos Provocam)",
    "Verbo no Plural (Concordância Obrigatória)",
    "Aposto Resumitivo (Trava no Singular)",
    "Verbo Impessoal (Oração sem Sujeito)",
    "Adjunto Adverbial de Lugar (Ignorado)"
  ],
  "tip": "Se o primeiro núcleo posposto já estivesse no plural ('dois fiscais e a coordenadora'), o singular não seria mais possível ('Compareceram')!"
}
```

```classifier-item
{
  "id": "s6_f9",
  "title": "Concordância na Redação Oficial com 'Vossa Excelência' (ao Senhor Secretário)",
  "eixo": "Eixo 3 · Pronomes de Tratamento + Silepse",
  "prompt": "Em um ofício endereçado a uma autoridade masculina (Senhor Secretário), note o padrão de pessoa gramatical vs. gênero.",
  "parts": [
    { "text": "Informamos " },
    {
      "text": "a Vossa Excelência",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Pronome de Tratamento (Pede 3ª Pessoa)",
      "explanation": "Embora comece com 'Vossa', todo pronome de tratamento exige verbos e pronomes na 3ª pessoa (nunca na 2ª pessoa 'vós')."
    },
    { "text": " que " },
    {
      "text": "enviou",
      "slotId": "b2",
      "badge": "2",
      "color": "emerald",
      "answer": "Verbo na 3ª Pessoa do Singular",
      "explanation": "Concorda com 'Vossa Excelência' na 3ª pessoa do singular (jamais 'enviastes')."
    },
    { "text": " " },
    {
      "text": "seu",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Pronome Possessivo na 3ª Pessoa",
      "explanation": "Possessivo ligado a pronome de tratamento deve ficar sempre na 3ª pessoa ('seu/sua', jamais 'vosso/vossa')."
    },
    { "text": " parecer e foi " },
    {
      "text": "designado",
      "slotId": "b4",
      "badge": "4",
      "color": "purple",
      "answer": "Particípio em Silepse de Gênero (Sexo Real)",
      "explanation": "Adjetivos e particípios ignoram o gênero feminino da palavra 'Excelência' e concordam com o sexo real do destinatário (Senhor Secretário = masculino)."
    },
    { "text": " para a mesa." }
  ],
  "options": [
    "Pronome de Tratamento (Pede 3ª Pessoa)",
    "Verbo na 3ª Pessoa do Singular",
    "Pronome Possessivo na 3ª Pessoa",
    "Particípio em Silepse de Gênero (Sexo Real)",
    "Verbo na 2ª Pessoa do Plural ('Vós')",
    "Pronome Possessivo da 2ª Pessoa ('Vosso')",
    "Adjetivo Concordando com 'Excelência' (Feminino)",
    "Índice de Indeterminação do Sujeito (IIS)",
    "Locução Adverbial Fixa (100% Invariável)",
    "Aposto Resumitivo (Trava no Singular)"
  ],
  "tip": "Decore o trio da Redação Oficial: Verbo = 3ª pessoa | Possessivo = seu/sua | Adjetivo/Particípio = sexo real da pessoa!"
}
```

```classifier-item
{
  "id": "s6_f10",
  "title": "Duelo clássico: 'anexas' vs. 'em anexo' + 'meio' advérbio invariável",
  "eixo": "Eixo 4 · Anexo × Em Anexo + Meio",
  "prompt": "Veja na mesma frase por que a preposição 'em' trava a palavra 'anexo' e por que 'meio' não muda antes de adjetivo.",
  "parts": [
    { "text": "Seguem " },
    {
      "text": "anexas",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "Adjetivo Variável (Concorda com 'as cópias')",
      "explanation": "Sem preposição 'em', 'anexo' funciona como adjetivo na órbita do substantivo e varia obrigatoriamente para o feminino plural ('anexas')."
    },
    { "text": " " },
    {
      "text": "as cópias",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Sujeito Posposto Feminino Plural",
      "explanation": "Substantivo núcleo no feminino plural que puxa tanto o verbo ('Seguem') quanto o adjetivo ('anexas')."
    },
    { "text": ", enquanto as atas seguem " },
    {
      "text": "em anexo",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Locução Adverbial Fixa (100% Invariável)",
      "explanation": "Precedida da preposição 'em', forma locução adverbial fixa e nunca varia para feminino ou plural (jamais 'em anexas')."
    },
    { "text": " e a estagiária parece " },
    {
      "text": "meio",
      "slotId": "b4",
      "badge": "4",
      "color": "amber",
      "answer": "Advérbio Invariável (= Um Pouco)",
      "explanation": "Modifica o adjetivo 'cansada' indicando intensidade ('um pouco cansada'), mantendo-se fixo no masculino (jamais 'meia cansada')."
    },
    { "text": " cansada." }
  ],
  "options": [
    "Adjetivo Variável (Concorda com 'as cópias')",
    "Sujeito Posposto Feminino Plural",
    "Locução Adverbial Fixa (100% Invariável)",
    "Advérbio Invariável (= Um Pouco)",
    "Numeral Variável (= Metade de)",
    "Advérbio Modificando Verbo ('Seguem')",
    "Adjetivo Concordando com 'as atas'",
    "Pronome/Adjetivo Plural (= Muitas)",
    "Expressão Neutra (Sem Artigo Determinante)",
    "Verbo Impessoal Travado no Singular"
  ],
  "tip": "Se houver 'em' na frente -> 'em anexo' (travado). Sem 'em' -> adjetivo variável ('anexo/anexa/anexos/anexas'). Em 'meio', troque por 'um pouco'!"
}
```

```classifier-item
{
  "id": "s6_f11",
  "title": "Dualidade de 'bastante' + 'alerta' e 'menos' invariáveis",
  "eixo": "Eixo 4 · Bastante, Alerta e Menos",
  "prompt": "Aplique o teste 'muitos × muito' nas duas ocorrências de 'bastante' e reconheça os termos invariáveis.",
  "parts": [
    { "text": "Recebemos " },
    {
      "text": "bastantes",
      "slotId": "b1",
      "badge": "1",
      "color": "emerald",
      "answer": "Pronome/Adjetivo Plural (= Muitas)",
      "explanation": "Acompanha o substantivo plural 'justificativas' equivalendo a 'muitas justificativas' — por estar na órbita do substantivo, varia para o plural."
    },
    { "text": " justificativas e trabalhamos " },
    {
      "text": "bastante",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Advérbio Invariável (= Muito, Modifica Verbo)",
      "explanation": "Modifica o verbo 'trabalhamos' equivalendo a 'trabalhamos muito' — advérbio nunca varia mesmo com sujeito plural ('nós')."
    },
    { "text": ", mantendo os agentes " },
    {
      "text": "alerta",
      "slotId": "b3",
      "badge": "3",
      "color": "amber",
      "answer": "Advérbio de Estado (Invariável)",
      "explanation": "Na expressão 'manter/ficar/estar alerta', atua como advérbio invariável (jamais 'agentes alertas')."
    },
    { "text": " e com " },
    {
      "text": "menos",
      "slotId": "b4",
      "badge": "4",
      "color": "rose",
      "answer": "Termo 100% Invariável (Jamais 'Menas')",
      "explanation": "'Menos' nunca aceita feminino nem plural em hipótese alguma, mesmo antes de substantivos femininos ou plurais."
    },
    { "text": " erros." }
  ],
  "options": [
    "Pronome/Adjetivo Plural (= Muitas)",
    "Advérbio Invariável (= Muito, Modifica Verbo)",
    "Advérbio de Estado (Invariável)",
    "Termo 100% Invariável (Jamais 'Menas')",
    "Adjetivo Variável (Concorda com 'os agentes')",
    "Numeral Variável (= Metade de)",
    "Locução Adverbial Fixa (100% Invariável)",
    "Advérbio Invariável (= Um Pouco)",
    "Adjetivo Composto (Só o Último Elemento Varia)",
    "Expressão Neutra (Sem Artigo Determinante)"
  ],
  "tip": "Teste imbatível para 'bastante': substitua por 'muito(s)'. Se couber 'muitos/muitas', use 'bastantes'; se couber 'muito', use 'bastante'!"
}
```

```classifier-item
{
  "id": "s6_f12",
  "title": "'É proibido' sem/com artigo + adjetivo composto + 'obrigada'",
  "eixo": "Eixo 4 · É Proibido, Composto e Obrigada",
  "prompt": "Observe o efeito imediato do artigo 'a' antes de 'saída', a flexão do adjetivo composto e o agradecimento da chefe.",
  "parts": [
    {
      "text": "É proibido",
      "slotId": "b1",
      "badge": "1",
      "color": "amber",
      "answer": "Expressão Neutra (Sem Artigo Determinante)",
      "explanation": "Como 'entrada' veio sem artigo ('a'), a regra permanece geral e impessoal, travando o adjetivo no masculino singular neutro ('É proibido')."
    },
    { "text": " entrada sem crachá, porém " },
    {
      "text": "é proibida a",
      "slotId": "b2",
      "badge": "2",
      "color": "emerald",
      "answer": "Concordância Feminina (Ativada pelo Artigo 'a')",
      "explanation": "A presença do artigo definido feminino 'a' individualiza 'saída', ativando obrigatoriamente a concordância no feminino ('é proibida a saída')."
    },
    { "text": " saída sem aviso nos setores " },
    {
      "text": "técnico-administrativos",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Adjetivo Composto (Só o Último Elemento Varia)",
      "explanation": "Nos adjetivos compostos formados por dois adjetivos, o primeiro permanece no masculino singular e apenas o último flexiona ('setores técnico-administrativos')."
    },
    { "text": ", disse a chefe, muito " },
    {
      "text": "obrigada",
      "slotId": "b4",
      "badge": "4",
      "color": "purple",
      "answer": "Adjetivo Variável (Concorda com 'a chefe')",
      "explanation": "'Obrigado(a)' varia conforme o gênero e número de quem agradece; como quem disse foi 'a chefe' (mulher), é obrigatório usar 'obrigada'."
    },
    { "text": "." }
  ],
  "options": [
    "Expressão Neutra (Sem Artigo Determinante)",
    "Concordância Feminina (Ativada pelo Artigo 'a')",
    "Adjetivo Composto (Só o Último Elemento Varia)",
    "Adjetivo Variável (Concorda com 'a chefe')",
    "Locução Adverbial Fixa (100% Invariável)",
    "Adjetivo Composto Invariável (Cor + Substantivo)",
    "Ambos os Elementos Variam ('Surdo-Mudo')",
    "Advérbio Invariável (= Um Pouco)",
    "Particípio em Silepse de Gênero (Sexo Real)",
    "Verbo Impessoal Travado no Singular"
  ],
  "tip": "Olhou depois de 'É proibido / É necessário / É bom'? Se não houver 'a/essa/sua', fica neutro ('É proibido'). Apareceu 'a', vira feminino ('É proibida a')!"
}
```

---

## Tabela-Resumo de Mapeamento — Concordância na Prática

| Etiqueta / Mecanismo | Regra Rápida para Conferência em Prova | Exemplo-Modelo |
| :--- | :--- | :--- |
| **Núcleo do Sujeito × Preposição** | Corte o trecho com `de/dos/das/em` e concorde com o núcleo sem preposição | *"A conferência das guias **ocorreu**."* |
| **Sujeito Posposto** | Coloque na ordem direta olhando para a frente do verbo | *"Ainda **faltam** os dois editais."* |
| **Sujeito Oracional (`ISSO`)** | Trocou a oração por *ISSO*? Trava o verbo na 3ª do singular | *"**Convém** que assinem."* |
| **Locução com `Haver` vs. `Existir`** | `Haver` (= existir) contagia o auxiliar no singular; `existir` concorda normal | *"**Deve haver** vagas / **Devem existir** vagas."* |
| **Partícula `SE` (`PA` × `IIS`)** | Sem preposição + passiva = `PA` (concorda); com preposição = `IIS` (singular) | *"**Emitiram-se** portarias / **Precisa-se** de ajuda."* |
| **Sujeito Composto e Resumitivo** | Antes = plural; Depois = plural ou 1º núcleo; `tudo/nada` = singular | *"**Aprovaram**... / Tudo **foi arquivado**."* |
| **Pronomes de Tratamento** | Verbo e possessivo na **3ª pessoa**; adjetivo/particípio no **sexo real** | *"Vossa Excelência **enviou seu** parecer e foi **designado**."* |
| **Nominal (`Anexo`, `Meio`, `Bastante`, `É proibido`)** | `em anexo` / `meio` (= um pouco) / `alerta` / `menos` são invariáveis; `anexo` / `bastante` (= muitos) / `obrigada` / `é proibida a` variam | *"Seguem **anexas** / **em anexo**; **bastantes** razões; **é proibida a** saída."* |
