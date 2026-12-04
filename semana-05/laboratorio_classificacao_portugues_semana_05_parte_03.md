# Lab Interativo 3: Desafio Avançado — Pegadinhas e Opções Variadas (LP Semana 05)

> **Nivelamento de Prova Real (Nível ACCESS):** Nos cadernos anteriores, o foco era construir segurança. Aqui o nível sobe: **em todas as frases o Banco de Classificações traz 12 etiquetas competitivas**, misturando **3 a 4 tipos diferentes de verbo** (`VTD`, `VTI`, `VTDI`, `VI`, `VL`, `Verbo Impessoal`, `Voz Passiva`), duelos de **sujeito** (`Agente × Paciente × Oculto/Indeterminado × Oração sem Sujeito`), termos preposicionados parecidos (`AA × OI × CN × Agente da Passiva`) e **armadilhas de conjunções e pronomes** (`SE` AP vs. IIS vs. Integrante, `Desde que` Temporal vs. Condicional, `Haver` impessoal + `OD`, `Na medida em que`).  
> **Dica de treino:** Não tente resolver por eliminação — leia o verbo principal primeiro, aplique os testes da Semana 04/05 e só então encaixe a etiqueta em cada bloco.

---

```classifier-item
{
  "id": "p3_f1",
  "title": "Verbo bitransitivo (VTDI) + concessão inicial",
  "eixo": "Eixo 1/4 · VTDI + Concessiva × Adversativa",
  "prompt": "Desta vez há quatro tipos de verbo e três funções nominais parecidas no banco. Quantos complementos o verbo 'entregou' exige nesta frase?",
  "parts": [
    {
      "text": "Embora o setor enfrentasse cortes",
      "slotId": "b1",
      "badge": "1",
      "color": "rose",
      "answer": "Oração Subordinada Adverbial Concessiva",
      "explanation": "'Embora' traz um obstáculo superado com verbo no subjuntivo ('enfrentasse') — pertence às Subordinadas Concessivas, não às Coordenadas Adversativas."
    },
    { "text": ", " },
    {
      "text": "o chefe do protocolo",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Praticante da ação de entregar com apenas 1 núcleo substantivo ('chefe'; 'do protocolo' apenas o especifica)."
    },
    { "text": " " },
    {
      "text": "entregou",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo Transitivo Direto e Indireto",
      "explanation": "Quem entrega, entrega ALGO (sem preposição) A ALGUÉM (com preposição) — pede dois complementos simultâneos."
    },
    { "text": " " },
    {
      "text": "o parecer assinado",
      "slotId": "b4",
      "badge": "4",
      "color": "emerald",
      "answer": "Objeto Direto",
      "explanation": "Completa 'entregou' sem preposição obrigatória (coisa entregue)."
    },
    { "text": " " },
    {
      "text": "ao procurador jurídico",
      "slotId": "b5",
      "badge": "5",
      "color": "amber",
      "answer": "Objeto Indireto",
      "explanation": "Completa o verbo 'entregou' exigindo a preposição 'a' ('ao' = a + o): destinatário do parecer."
    },
    { "text": "." }
  ],
  "options": [
    "Objeto Indireto",
    "Verbo de Ligação",
    "Oração Coordenada Sindética Adversativa",
    "Sujeito Simples",
    "Verbo Transitivo Direto",
    "Oração Subordinada Adverbial Concessiva",
    "Complemento Nominal",
    "Verbo Transitivo Direto e Indireto",
    "Objeto Direto",
    "Sujeito Composto",
    "Oração Subordinada Adverbial Causal",
    "Verbo Transitivo Indireto"
  ],
  "tip": "Em frases com VTDI ('entregar algo a alguém'), não pare no primeiro complemento: confira se há outro bloco preposicionado ligado ao mesmo verbo (OI) antes de achar que é Complemento Nominal!"
}
```

```classifier-item
{
  "id": "p3_f2",
  "title": "Voz Passiva Analítica + Adjetiva Explicativa intercalada",
  "eixo": "Eixo 3 · Voz Passiva + Adjetiva Explicativa",
  "prompt": "Atenção ao sujeito: 'Os editais de licitação' praticam ou recebem a ação verbal? E cuidado para não confundir o termo com preposição 'pela' com Objeto Indireto!",
  "parts": [
    {
      "text": "Os editais de licitação",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Sujeito Paciente",
      "explanation": "Comanda a concordância de 'foram publicados' (plural), mas SOFRE a ação de ser publicado — quem publica é a comissão."
    },
    { "text": ", " },
    {
      "text": "que aguardavam revisão técnica",
      "slotId": "b2",
      "badge": "2",
      "color": "purple",
      "answer": "Oração Subordinada Adjetiva Explicativa",
      "explanation": "'Que' (= os quais) retoma 'Os editais de licitação' e vem isolado entre vírgulas, acrescentando explicação geral."
    },
    { "text": ", " },
    {
      "text": "foram publicados",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Locução Verbal (Voz Passiva)",
      "explanation": "Auxiliar 'ser' ('foram') + Particípio ('publicados') formando 1 única ação passiva sobre o sujeito."
    },
    { "text": " " },
    {
      "text": "pela comissão especial",
      "slotId": "b4",
      "badge": "4",
      "color": "rose",
      "answer": "Agente da Passiva",
      "explanation": "Na voz ativa seria 'A comissão especial publicou os editais'. Introduzido por 'pela' (= por + a) na passiva, indica quem praticou a ação."
    },
    { "text": " " },
    {
      "text": "no Diário Oficial",
      "slotId": "b5",
      "badge": "5",
      "color": "amber",
      "answer": "Adjunto Adverbial de Lugar",
      "explanation": "Indica o local/meio onde a publicação ocorreu (responde a 'onde?')."
    },
    { "text": "." }
  ],
  "options": [
    "Verbo Transitivo Direto",
    "Complemento Nominal",
    "Sujeito Paciente",
    "Oração Subordinada Adjetiva Restritiva",
    "Objeto Indireto",
    "Locução Verbal (Voz Passiva)",
    "Sujeito Indeterminado",
    "Adjunto Adverbial de Lugar",
    "Oração Subordinada Adjetiva Explicativa",
    "Sujeito Simples (Agente)",
    "Agente da Passiva",
    "Verbo de Ligação"
  ],
  "tip": "Teste rápido da Voz Passiva Analítica: se puder passar para a ativa colocando o termo com 'por/pelo/pela' como sujeito ('A comissão publicou os editais'), você confirmou de uma vez os 3 termos: Locução Passiva, Sujeito Paciente e Agente da Passiva!"
}
```

```classifier-item
{
  "id": "p3_f3",
  "title": "Armadilha clássica: Verbo Intransitivo + Predicativo (Predicado Verbo-Nominal)",
  "eixo": "Eixo 1 · VI + Predicativo + Adversativa",
  "prompt": "'Chegaram atrasados' NÃO é Verbo de Ligação nem Adjunto Adverbial de Modo! Analise com precisão cada um dos 5 blocos.",
  "parts": [
    {
      "text": "O diretor e a secretária",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Sujeito Composto",
      "explanation": "Possui dois núcleos ('diretor' e 'secretária') mandando o verbo para o plural ('chegaram')."
    },
    { "text": " " },
    {
      "text": "chegaram",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Verbo Intransitivo",
      "explanation": "'Chegar' expressa ação dinâmica completa em si (não é verbo de estado/ligação) e não pede objeto — 'à audiência' indica destino (lugar)."
    },
    { "text": " " },
    {
      "text": "atrasados",
      "slotId": "b3",
      "badge": "3",
      "color": "purple",
      "answer": "Predicativo do Sujeito",
      "explanation": "Flexiona no plural ('atrasados', concordando com 'O diretor e a secretária' — se fosse advérbio não variaria!). Qualifica o sujeito junto de um VI, formando Predicado Verbo-Nominal."
    },
    { "text": " " },
    {
      "text": "à audiência pública",
      "slotId": "b4",
      "badge": "4",
      "color": "amber",
      "answer": "Adjunto Adverbial de Lugar",
      "explanation": "Quem chega, chega A ALGUM LUGAR ('onde?'). Apesar da preposição 'a' (com crase), não é Objeto Indireto nem Complemento Nominal!"
    },
    { "text": ", " },
    {
      "text": "mas o julgamento ainda não havia começado",
      "slotId": "b5",
      "badge": "5",
      "color": "rose",
      "answer": "Oração Coordenada Sindética Adversativa",
      "explanation": "Oração independente iniciada pela conjunção adversativa 'mas', marcando contraste com o atraso."
    },
    { "text": "." }
  ],
  "options": [
    "Adjunto Adverbial de Modo",
    "Verbo de Ligação",
    "Objeto Indireto",
    "Sujeito Composto",
    "Oração Subordinada Adverbial Concessiva",
    "Verbo Intransitivo",
    "Sujeito Simples",
    "Predicativo do Sujeito",
    "Complemento Nominal",
    "Verbo Transitivo Indireto",
    "Adjunto Adverbial de Lugar",
    "Oração Coordenada Sindética Adversativa"
  ],
  "tip": "Duelo Predicativo vs. Adjunto Adverbial: tente trocar o sujeito para o feminino ou singular! 'A secretária chegou atrasadA' (variou = Adjetivo = Predicativo do Sujeito) × 'Os diretores chegaram ontem' (invariável = Advérbio)."
}
```

```classifier-item
{
  "id": "p3_f4",
  "title": "Oração Sem Sujeito: o falso 'sujeito' do verbo HAVER",
  "eixo": "Eixo 3/4 · Verbo Impessoal + Adjetiva + Causal",
  "prompt": "Por que 'houve' ficou no singular se 'graves falhas técnicas' está no plural? Fuja da pegadinha favorita das bancas!",
  "parts": [
    {
      "text": "Na repartição",
      "slotId": "b1",
      "badge": "1",
      "color": "amber",
      "answer": "Adjunto Adverbial de Lugar",
      "explanation": "Indica o local onde ocorreram as falhas (deslocado no início, exige vírgula)."
    },
    { "text": ", " },
    {
      "text": "houve",
      "slotId": "b2",
      "badge": "2",
      "color": "rose",
      "answer": "Verbo Impessoal (Transitivo Direto)",
      "explanation": "'Haver' no sentido de 'existir/ocorrer' é Impessoal (Oração Sem Sujeito), fica obrigatoriamente na 3ª pessoa do singular e é VTD."
    },
    { "text": " " },
    {
      "text": "graves falhas técnicas",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "Objeto Direto",
      "explanation": "Com 'haver' (= existir), 'graves falhas técnicas' NÃO é sujeito! Troque por pronome: 'Na repartição, houve-AS' → Objeto Direto puro."
    },
    { "text": " " },
    {
      "text": "que atrasaram o atendimento",
      "slotId": "b4",
      "badge": "4",
      "color": "indigo",
      "answer": "Oração Subordinada Adjetiva Restritiva",
      "explanation": "'Que' (= as quais) retoma 'graves falhas técnicas' sem vírgula antes, restringindo exatamente a quais falhas se refere."
    },
    { "text": ", " },
    {
      "text": "visto que a rede oscilou o dia todo",
      "slotId": "b5",
      "badge": "5",
      "color": "purple",
      "answer": "Oração Subordinada Adverbial Causal",
      "explanation": "'Visto que' (= porque / já que) introduz o motivo real que causou as falhas e o atraso."
    },
    { "text": "." }
  ],
  "options": [
    "Sujeito Posposto",
    "Oração Subordinada Adverbial Consecutiva",
    "Verbo Intransitivo",
    "Adjunto Adverbial de Lugar",
    "Objeto Direto",
    "Verbo Impessoal (Transitivo Direto)",
    "Oração Subordinada Adjetiva Explicativa",
    "Predicativo do Sujeito",
    "Sujeito Simples",
    "Oração Subordinada Adverbial Causal",
    "Verbo de Ligação",
    "Oração Subordinada Adjetiva Restritiva"
  ],
  "tip": "Armadilha mortal: 'EXISTIRAM graves falhas' ('falhas' é Sujeito!) × 'HOUVE graves falhas' ('houve' = impessoal VTD; 'falhas' = Objeto Direto, jamais vai para o plural como 'houveram'!)."
}
```

```classifier-item
{
  "id": "p3_f5",
  "title": "Desafio de 6 blocos: Predicativo do Objeto + Condicional com 'caso'",
  "eixo": "Eixo 4 · Condicional + Predicativo do Objeto",
  "prompt": "Em 'julgará o requerimento improcedente', 'improcedente' modifica só o substantivo ou traz uma avaliação momentânea dada pelo verbo 'julgar'?",
  "parts": [
    {
      "text": "Caso o laudo chegue incompleto",
      "slotId": "b1",
      "badge": "1",
      "color": "amber",
      "answer": "Oração Subordinada Adverbial Condicional",
      "explanation": "'Caso' (= se, desde que) apresenta a hipótese que desencadeará o indeferimento, exigindo modo subjuntivo ('chegue')."
    },
    { "text": ", " },
    {
      "text": "a comissão",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Praticante da ação de julgar ('quem julgará o requerimento?')."
    },
    { "text": " " },
    {
      "text": "julgará",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Quem julga, julga ALGO — liga-se diretamente a 'o requerimento' (além de atribuir-lhe um predicativo)."
    },
    { "text": " " },
    {
      "text": "o requerimento",
      "slotId": "b4",
      "badge": "4",
      "color": "emerald",
      "answer": "Objeto Direto",
      "explanation": "Alvo direto do julgamento feito pela comissão."
    },
    { "text": " " },
    {
      "text": "improcedente",
      "slotId": "b5",
      "badge": "5",
      "color": "purple",
      "answer": "Predicativo do Objeto",
      "explanation": "Teste do pronome 'o': 'a comissão julgá-LO-á improcedente' — o adjetivo SOBRA fora do pronome 'o', provando que não é Adjunto Adnominal e sim Predicativo do Objeto!"
    },
    { "text": " " },
    {
      "text": "ainda nesta semana",
      "slotId": "b6",
      "badge": "6",
      "color": "rose",
      "answer": "Adjunto Adverbial de Tempo",
      "explanation": "Localiza temporalmente quando o julgamento ocorrerá."
    },
    { "text": "." }
  ],
  "options": [
    "Predicativo do Sujeito",
    "Adjunto Adnominal",
    "Oração Subordinada Adverbial Concessiva",
    "Verbo de Ligação",
    "Objeto Direto",
    "Oração Subordinada Adverbial Condicional",
    "Verbo Transitivo Indireto",
    "Predicativo do Objeto",
    "Sujeito Simples",
    "Adjunto Adverbial de Tempo",
    "Verbo Transitivo Direto",
    "Oração Subordinada Adverbial Temporal"
  ],
  "tip": "Teste infalível de Predicativo do Objeto vs. Adjunto Adnominal: substitua o Objeto Direto por 'o/a/os/as'! Se a qualidade desaparecer junto com o substantivo ('julgá-lo' perdendo 'improcedente'), seria Adjunto; como 'julgá-LO-á improcedente' mantém 'improcedente' de fora, é Predicativo do Objeto!"
}
```

```classifier-item
{
  "id": "p3_f6",
  "title": "Duelo triplo com preposição: Adjunto Adnominal × Objeto Indireto × Complemento Nominal",
  "eixo": "Eixo 4 · AA × OI × CN + Final",
  "prompt": "Há três termos com preposição na mesma frase ('do prefeito', 'à exigência', 'de transparência'). Descubra quem completa verbo e quem completa nome (e se age ou sofre!).",
  "parts": [
    { "text": "A decisão " },
    {
      "text": "do prefeito",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Adjunto Adnominal",
      "explanation": "Liga-se ao substantivo abstrato 'decisão', mas o prefeito é AGENTE (foi o prefeito quem decidiu!) → Agente do substantivo = Adjunto Adnominal."
    },
    { "text": " " },
    {
      "text": "obedeceu",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Verbo Transitivo Indireto",
      "explanation": "Regência clássica de concurso: 'obedecer' é SEMPRE VTI (quem obedece, obedece A algo/alguém)."
    },
    { "text": " " },
    {
      "text": "à exigência",
      "slotId": "b3",
      "badge": "3",
      "color": "emerald",
      "answer": "Objeto Indireto",
      "explanation": "Termo preposicionado ('à' = a + a) que completa diretamente um VERBO ('obedeceu'), nunca um nome!"
    },
    { "text": " " },
    {
      "text": "de transparência",
      "slotId": "b4",
      "badge": "4",
      "color": "rose",
      "answer": "Complemento Nominal",
      "explanation": "Liga-se ao substantivo abstrato 'exigência', e 'transparência' é ALVO/PACIENTE (exige-se transparência, ela não exige nada) → Complemento Nominal!"
    },
    { "text": " " },
    {
      "text": "a fim de evitar questionamentos",
      "slotId": "b5",
      "badge": "5",
      "color": "purple",
      "answer": "Oração Subordinada Adverbial Final",
      "explanation": "'A fim de' + infinitivo ('evitar') expressa propósito/objetivo (Oração Adverbial Final reduzida de infinitivo)."
    },
    { "text": "." }
  ],
  "options": [
    "Objeto Indireto",
    "Verbo Transitivo Direto",
    "Oração Subordinada Adverbial Causal",
    "Adjunto Adnominal",
    "Agente da Passiva",
    "Verbo de Ligação",
    "Complemento Nominal",
    "Oração Subordinada Substantiva Completiva Nominal",
    "Verbo Transitivo Indireto",
    "Objeto Direto",
    "Oração Subordinada Adverbial Final",
    "Verbo Intransitivo"
  ],
  "tip": "Trio imbatível nas provas: (1) completa VERBO com preposição = Objeto Indireto; (2) completa SUBSTANTIVO ABSTRATO como AGENTE ('do prefeito' decidiu) = Adjunto Adnominal; (3) completa SUBSTANTIVO ABSTRATO como ALVO ('de transparência' foi exigida) = Complemento Nominal!"
}
```

```classifier-item
{
  "id": "p3_f7",
  "title": "O Trio do 'SE' (Parte 1): Partícula Apassivadora e concordância",
  "eixo": "Eixo 4 · PA × IIS + Temporal",
  "prompt": "Teste a passagem para a Voz Passiva Analítica ('foram abertas') para classificar com segurança o 'se', o verbo e 'as inscrições do certame'.",
  "parts": [
    {
      "text": "Logo que a portaria saiu",
      "slotId": "b1",
      "badge": "1",
      "color": "amber",
      "answer": "Oração Subordinada Adverbial Temporal",
      "explanation": "A locução conjuntiva 'Logo que' (= assim que / quando) marca o momento exato em que o fato principal aconteceu."
    },
    { "text": ", já " },
    {
      "text": "se",
      "slotId": "b2",
      "badge": "2",
      "color": "rose",
      "answer": "Partícula Apassivadora (PA)",
      "explanation": "Liga-se a VTD ('abrir') sem preposição no termo seguinte e permite passiva analítica ('as inscrições FORAM ABERTAS') → PA!"
    },
    { "text": " " },
    {
      "text": "abriram",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Quem abre, abre ALGO sem preposição. Concorda no plural com o Sujeito Paciente posposto ('as inscrições')."
    },
    { "text": " " },
    {
      "text": "as inscrições do certame",
      "slotId": "b4",
      "badge": "4",
      "color": "indigo",
      "answer": "Sujeito Paciente",
      "explanation": "Apesar de vir depois do verbo, NÃO tem preposição e é ele quem manda 'abriram' para o plural (= 'As inscrições do certame foram abertas')."
    },
    { "text": " " },
    {
      "text": "no portal municipal",
      "slotId": "b5",
      "badge": "5",
      "color": "emerald",
      "answer": "Adjunto Adverbial de Lugar",
      "explanation": "Localiza onde as inscrições foram abertas."
    },
    { "text": "." }
  ],
  "options": [
    "Sujeito Indeterminado",
    "Verbo Transitivo Indireto",
    "Índice de Indeterminação do Sujeito (IIS)",
    "Objeto Direto",
    "Verbo Intransitivo",
    "Oração Subordinada Adverbial Causal",
    "Pronome Reflexivo",
    "Sujeito Paciente",
    "Partícula Apassivadora (PA)",
    "Oração Subordinada Adverbial Temporal",
    "Verbo Transitivo Direto",
    "Adjunto Adverbial de Lugar"
  ],
  "tip": "Se deu para transformar 'SE + verbo' em 'SER + particípio' ('abriram-se as inscrições' → 'as inscrições foram abertas'), então o 'se' é PA e o termo sem preposição é Sujeito Paciente — NÃO Objeto Direto!"
}
```

```classifier-item
{
  "id": "p3_f8",
  "title": "O Trio do 'SE' (Parte 2): Índice de Indeterminação com VTI",
  "eixo": "Eixo 1 · IIS + VTI + Adversativa",
  "prompt": "Compare imediatamente com a frase anterior: por que aqui 'precisa' fica no singular mesmo com 'técnicos' no plural?",
  "parts": [
    {
      "text": "No protocolo",
      "slotId": "b1",
      "badge": "1",
      "color": "amber",
      "answer": "Adjunto Adverbial de Lugar",
      "explanation": "Situa o setor físico ou administrativo onde ocorre a necessidade."
    },
    { "text": ", ainda " },
    {
      "text": "se",
      "slotId": "b2",
      "badge": "2",
      "color": "rose",
      "answer": "Índice de Indeterminação do Sujeito (IIS)",
      "explanation": "Acompanha VTI ('precisa de') + termo preposicionado. Não aceita passiva analítica ('técnicos são precisados' ✗) → IIS!"
    },
    { "text": " " },
    {
      "text": "precisa",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo Transitivo Indireto",
      "explanation": "Quem precisa, precisa DE alguém/algo. Com IIS, permanece obrigatoriamente na 3ª pessoa do singular ('precisa', nunca 'precisam')."
    },
    { "text": " " },
    {
      "text": "de técnicos capacitados",
      "slotId": "b4",
      "badge": "4",
      "color": "emerald",
      "answer": "Objeto Indireto",
      "explanation": "Começa pela preposição 'de' exigida pelo verbo 'precisar' — sujeito nunca começa com preposição!"
    },
    { "text": ", " },
    {
      "text": "todavia a prefeitura planeja novo concurso",
      "slotId": "b5",
      "badge": "5",
      "color": "purple",
      "answer": "Oração Coordenada Sindética Adversativa",
      "explanation": "'Todavia' (= porém / mas / entretanto) abre uma oração independente em relação de oposição."
    },
    { "text": "." }
  ],
  "options": [
    "Objeto Indireto",
    "Verbo Transitivo Direto",
    "Sujeito Paciente",
    "Oração Subordinada Adverbial Concessiva",
    "Partícula Apassivadora (PA)",
    "Verbo Intransitivo",
    "Complemento Nominal",
    "Índice de Indeterminação do Sujeito (IIS)",
    "Pronome Reflexivo",
    "Verbo Transitivo Indireto",
    "Adjunto Adverbial de Lugar",
    "Oração Coordenada Sindética Adversativa"
  ],
  "tip": "Viu 'VTI + SE + preposição' ('precisa-se de técnicos', 'assiste-se a debates', 'obedece-se às leis')? O 'se' é IIS, o verbo fica travado na 3ª do singular e o trecho com preposição é Objeto Indireto!"
}
```

```classifier-item
{
  "id": "p3_f9",
  "title": "Vocativo + Aposto Explicativo + 'SE' Conjunção Integrante",
  "eixo": "Eixo 2 · Vocativo + Aposto + SE Integrante",
  "prompt": "Tripla armadilha: não confunda chamamento (Vocativo) com Sujeito, nem Aposto (sem verbo) com Oração Adjetiva, nem 'se' (= ISSO) com Condição!",
  "parts": [
    {
      "text": "Prezado coordenador",
      "slotId": "b1",
      "badge": "1",
      "color": "amber",
      "answer": "Vocativo",
      "explanation": "Chamamento dirigido ao interlocutor com quem se fala; é termo independente fora do sujeito e do predicado (sempre separado por vírgula)."
    },
    { "text": ", " },
    {
      "text": "a comissão",
      "slotId": "b2",
      "badge": "2",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Núcleo que realmente pratica o verbo principal lá na frente ('a comissão ainda não sabe...')."
    },
    { "text": ", " },
    {
      "text": "órgão de controle interno",
      "slotId": "b3",
      "badge": "3",
      "color": "purple",
      "answer": "Aposto Explicativo",
      "explanation": "Explica quem é 'a comissão' entre vírgulas, mas NÃO tem verbo (se tivesse 'que é órgão...', seria Adjetiva Explicativa)."
    },
    { "text": ", ainda não " },
    {
      "text": "sabe",
      "slotId": "b4",
      "badge": "4",
      "color": "sky",
      "answer": "Verbo Transitivo Direto",
      "explanation": "Quem sabe, sabe ALGO — pede Objeto Direto sem preposição."
    },
    { "text": " " },
    {
      "text": "se o contrato será renovado",
      "slotId": "b5",
      "badge": "5",
      "color": "emerald",
      "answer": "Oração Subordinada Substantiva Objetiva Direta",
      "explanation": "Aplique o teste do ISSO: 'a comissão ainda não sabe ISSO'. O 'se' aqui é Conjunção Integrante (dúvida), não condicional!"
    },
    { "text": "." }
  ],
  "options": [
    "Verbo Transitivo Indireto",
    "Oração Subordinada Adverbial Condicional",
    "Aposto Explicativo",
    "Sujeito Simples",
    "Predicativo do Sujeito",
    "Oração Subordinada Substantiva Subjetiva",
    "Vocativo",
    "Verbo Intransitivo",
    "Oração Subordinada Adjetiva Explicativa",
    "Verbo de Ligação",
    "Oração Subordinada Substantiva Objetiva Direta",
    "Verbo Transitivo Direto"
  ],
  "tip": "Se o bloco iniciado por 'se' puder ser trocado por 'ISSO' ('não sabe ISSO', 'perguntou ISSO', 'não se sabe ISSO'), ele é Conjunção Integrante → Oração Subordinada Substantiva! Só é Condicional quando indica hipótese ('Se estudar, passa')."
}
```

```classifier-item
{
  "id": "p3_f10",
  "title": "Camaleão 'DESDE QUE' (Condição) + Complemento de Adjetivo",
  "eixo": "Eixo 4 · Desde Que Condicional + Complemento Nominal",
  "prompt": "Atenção redobrada ao termo 'à nomeação': ele completa um verbo ou um adjetivo? E qual é o valor de 'desde que apresente'?",
  "parts": [
    {
      "text": "O candidato",
      "slotId": "b1",
      "badge": "1",
      "color": "indigo",
      "answer": "Sujeito Simples",
      "explanation": "Ser sobre o qual se declara o estado futuro ('estará apto')."
    },
    { "text": " " },
    {
      "text": "estará",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Verbo de Ligação",
      "explanation": "Indica estado transitório ligando 'O candidato' ao predicativo 'apto'."
    },
    { "text": " " },
    {
      "text": "apto",
      "slotId": "b3",
      "badge": "3",
      "color": "purple",
      "answer": "Predicativo do Sujeito",
      "explanation": "Adjetivo atribuído ao sujeito que tem sentido relativo ('apto A QUÊ?'), exigindo complemento."
    },
    { "text": " " },
    {
      "text": "à nomeação",
      "slotId": "b4",
      "badge": "4",
      "color": "rose",
      "answer": "Complemento Nominal",
      "explanation": "Tem crase porque o ADJETIVO 'apto' exige preposição 'a'. Como completa um adjetivo (e não um verbo), é Complemento Nominal — nunca Objeto Indireto!"
    },
    { "text": " " },
    {
      "text": "desde que apresente todos os documentos",
      "slotId": "b5",
      "badge": "5",
      "color": "amber",
      "answer": "Oração Subordinada Adverbial Condicional",
      "explanation": "'Desde que' com verbo no subjuntivo ('apresente') equivale a 'COM TANTO QUE / SE' — condição indispensável para a posse."
    },
    { "text": "." }
  ],
  "options": [
    "Objeto Indireto",
    "Oração Subordinada Adverbial Temporal",
    "Verbo Intransitivo",
    "Predicativo do Sujeito",
    "Complemento Nominal",
    "Sujeito Paciente",
    "Verbo de Ligação",
    "Adjunto Adnominal",
    "Oração Subordinada Adverbial Condicional",
    "Sujeito Simples",
    "Predicativo do Objeto",
    "Verbo Transitivo Indireto"
  ],
  "tip": "Termo preposicionado ligado a ADJETIVO ('apto à', 'fiel ao', 'útil ao') ou ADVÉRBIO ('longe de', 'perto de') é 100% Complemento Nominal! Além disso: 'desde que' + SUBJUNTIVO ('apresente') = Condicional."
}
```

```classifier-item
{
  "id": "p3_f11",
  "title": "Duelo: 'DESDE QUE' Temporal + Regência de 'ASSISTIR' + Relativo 'EM QUE'",
  "eixo": "Eixo 3/4 · Desde Que Temporal + Regência VTI",
  "prompt": "Compare com a frase anterior: desta vez 'desde que' vem com verbo no indicativo ('assumimos')! E lembre-se da regência culta de 'assistir' no sentido de presenciar.",
  "parts": [
    {
      "text": "Desde que assumimos o cargo",
      "slotId": "b1",
      "badge": "1",
      "color": "amber",
      "answer": "Oração Subordinada Adverbial Temporal",
      "explanation": "'Desde que' com verbo no pretérito do indicativo ('assumimos') vale por 'DESDE O MOMENTO EM QUE' (ponto de partida no tempo)."
    },
    { "text": ", " },
    {
      "text": "assistimos",
      "slotId": "b2",
      "badge": "2",
      "color": "sky",
      "answer": "Verbo Transitivo Indireto",
      "explanation": "'Assistir' no sentido de 'ver / presenciar' é VTI na norma culta e exige a preposição 'a' ('assistimos Às audiências')."
    },
    { "text": " " },
    {
      "text": "com atenção",
      "slotId": "b3",
      "badge": "3",
      "color": "purple",
      "answer": "Adjunto Adverbial de Modo",
      "explanation": "Equivale a 'atentamente': indica o modo como assistimos às audiências."
    },
    { "text": " " },
    {
      "text": "às audiências públicas",
      "slotId": "b4",
      "badge": "4",
      "color": "emerald",
      "answer": "Objeto Indireto",
      "explanation": "Completa o VTI 'assistimos' com preposição 'a' obrigatória (+ artigo 'as' = crase 'às') e funciona como antecedente do relativo 'em que'."
    },
    { "text": " " },
    {
      "text": "em que se debatem os projetos",
      "slotId": "b5",
      "badge": "5",
      "color": "indigo",
      "answer": "Oração Subordinada Adjetiva Restritiva",
      "explanation": "'Em que' equivale a 'NAS QUAIS' retomando 'audiências públicas' (com 'se' PA: 'os projetos são debatidos'). Sem vírgula antes, restringe as audiências."
    },
    { "text": "." }
  ],
  "options": [
    "Verbo Transitivo Direto",
    "Oração Subordinada Adverbial Condicional",
    "Complemento Nominal",
    "Verbo Intransitivo",
    "Objeto Indireto",
    "Oração Subordinada Adverbial Temporal",
    "Adjunto Adverbial de Modo",
    "Oração Subordinada Adjetiva Restritiva",
    "Verbo Transitivo Indireto",
    "Objeto Direto",
    "Verbo de Ligação",
    "Oração Subordinada Adverbial Causal"
  ],
  "tip": "Camaleão 'DESDE QUE': com subjuntivo ('desde que faça') = Condicional ('contanto que'); com indicativo no passado ('desde que assumimos') = Temporal ('desde o dia em que')!"
}
```

```classifier-item
{
  "id": "p3_f12",
  "title": "Combo Final ACCESS: 'Na medida em que' + 'Convém' (VTI) + Sujeito Oracional",
  "eixo": "Eixo 2/4 · Na Medida Em Que + Subjetiva",
  "prompt": "Armadilha dupla na reta final: 'Na medida em que' é Proporcional ou Causal? E a última oração é Objetiva Direta ou Sujeito de 'convém'?",
  "parts": [
    {
      "text": "Na medida em que o prazo legal se aproxima",
      "slotId": "b1",
      "badge": "1",
      "color": "rose",
      "answer": "Oração Subordinada Adverbial Causal",
      "explanation": "'Na medida em que' (sem crase e com 'em') significa 'PORQUE / JÁ QUE / VISTO QUE' → Adverbial Causal! (Proporcional seria 'à medida que')."
    },
    { "text": ", " },
    {
      "text": "hoje",
      "slotId": "b2",
      "badge": "2",
      "color": "amber",
      "answer": "Adjunto Adverbial de Tempo",
      "explanation": "Advérbio de tempo situando quando a conveniência se impõe."
    },
    { "text": " " },
    {
      "text": "convém",
      "slotId": "b3",
      "badge": "3",
      "color": "sky",
      "answer": "Verbo Transitivo Indireto",
      "explanation": "O que convém, convém A ALGUÉM ('convém aos servidores'). Fica na 3ª pessoa do singular porque seu sujeito será uma oração inteira ('ISSO convém')."
    },
    { "text": " " },
    {
      "text": "aos servidores",
      "slotId": "b4",
      "badge": "4",
      "color": "emerald",
      "answer": "Objeto Indireto",
      "explanation": "Completa o verbo 'convém' com preposição 'a' ('aos' = a + os); responde a 'convém a quem?'."
    },
    { "text": " " },
    {
      "text": "que o relatório seja revisado com cautela",
      "slotId": "b5",
      "badge": "5",
      "color": "indigo",
      "answer": "Oração Subordinada Substantiva Subjetiva",
      "explanation": "Troque por ISSO: 'ISSO convém aos servidores'. Como não existe outro sujeito antes de 'convém' (afinal 'aos servidores' tem preposição e é OI!), a oração inteira exerce o papel de Sujeito."
    },
    { "text": "." }
  ],
  "options": [
    "Verbo Impessoal",
    "Oração Subordinada Adverbial Proporcional",
    "Objeto Indireto",
    "Verbo de Ligação",
    "Oração Subordinada Substantiva Objetiva Direta",
    "Adjunto Adverbial de Tempo",
    "Verbo Transitivo Indireto",
    "Oração Subordinada Adverbial Causal",
    "Complemento Nominal",
    "Oração Subordinada Substantiva Subjetiva",
    "Verbo Transitivo Direto",
    "Oração Subordinada Adverbial Temporal"
  ],
  "tip": "Estrutura clássica de Subjetiva fora do 'é bom que': verbos como 'convém', 'importa', 'urge', 'parece', 'acontece' + 'que...' ('Importa que estude' = 'ISSO importa'). Nunca confunda com Objetiva Direta só porque o verbo está sem sujeito explícito à esquerda!"
}
```

---

## Tabela-Resumo de Armadilhas Avançadas (Conferência Pós-Treino)

| Pegadinha Clássica | Como Desarmar em Segundos | Exemplo do Lab 3 |
| :--- | :--- | :--- |
| **`AA × OI × CN` com preposição** | Liga-se a **VERBO** → `OI`. Liga-se a **ADJETIVO / ADVÉRBIO / SUBST. ABSTRATO PACIENTE** → `CN`. Liga-se a **SUBSTANTIVO como AGENTE/POSSE** → `AA`. | *decisão **do prefeito*** (`AA`) × *obedeceu **à exigência*** (`OI`) × *exigência **de transparência*** (`CN`). |
| **`SE` PA × `SE` IIS × `SE` Integrante** | `VTD + SE + subst. sem prep.` → **PA** (verbo concorda). `VTI/VI/VL + SE` → **IIS** (3ª sing. fixa). `SE = ISSO` → **Conjunção Integrante** (Substantiva). | *abriram-**se** as inscrições* (`PA`) × *precisa-**se** de técnicos* (`IIS`) × *sabe **se** renovará* (Integrante). |
| **Verbo `HAVER` (= existir)** | Impessoal (`VTD` na 3ª do singular); o termo seguinte **não é sujeito**, é **Objeto Direto**! | ***Houve** graves falhas* (`OD`, jamais *"houveram"*). |
| **Predicativo do Objeto vs. Adj. Adnominal** | Troque o objeto por pronome oblíquo (`o/a/lo/la`): se o adjetivo ficar **de fora**, é **Predicativo do Objeto**. | *julgá-**lo**-á **improcedente*** (`Predicativo do Objeto`). |
| **Camaleão `DESDE QUE`** | Com **subjuntivo** (`apresente`) = **Condicional**. Com **indicativo** (`assumimos`) = **Temporal**. | *apto... **desde que apresente*** (Cond.) × ***Desde que assumimos**...* (Temp.). |
| **`Na medida em que` vs. `À medida que`** | **`Na medida em que`** = **Causal** (`= visto que`). **`À medida que`** (com crase) = **Proporcional**. | ***Na medida em que** o prazo se aproxima...* (Causal). |
