# Lista de Exercícios de Fixação: RLM — Semana 07 (Padrões de Lógica Proposicional e Dedução)

> **Concurso:** Oficial Administrativo — Prefeitura Municipal de Birigui/SP (Padrão Instituto ACCESS)  
> **Objetivo:** Treino direto e rápido com **20 questões em ordem mesclada** cobrindo todos os **6 Eixos** da Semana 07 de RLM (Filtro de Proposições, Conectivos e Disfarces, Tabela-Verdade e Engenharia Reversa, De Morgan/`MANÉ`/Quantificadores/Equivalências, Regras Válidas/Falácias/Cascata e Venn/Ordem/Grade/Verdades & Mentiras), alternando todos os formatos da banca.  
> **Complemento de Arrastar e Soltar:** Use esta bateria junto com o **Lab Interativo: Classificação em Blocos (12 Frases)** do mesmo módulo para fechar **32 atividades extras** focadas em reconhecimento rápido de padrões!

---

## Bateria de 20 Questões Diretas de Fixação (Ordem Mesclada — Padrão Instituto ACCESS)

### Questão 01
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um servidor analisou a diretriz normativa da Prefeitura: *"Se o sistema de protocolo travar, então as senhas manuais serão distribuídas no balcão."*

Assinale a alternativa que apresenta uma afirmação **logicamente EQUIVALENTE** à diretriz oficial:

(A) O sistema de protocolo trava e as senhas manuais não serão distribuídas no balcão.
(B) O sistema de protocolo não trava ou as senhas manuais serão distribuídas no balcão.
(C) Se as senhas manuais forem distribuídas no balcão, então o sistema de protocolo travou.
(D) Se o sistema de protocolo não travar, então as senhas manuais não serão distribuídas no balcão.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Aplica a **Equivalência Disjuntiva (Regra do NEYMAR)**: $p \to q \equiv \sim p \lor q$ (**NE**ga a 1ª = *"não trava"*, troca para **`ou`**, **MA**ntém a 2ª = *"as senhas manuais serão distribuídas"*).
- **(A) ERRADA:** É a negação (`MANÉ`), não uma frase equivalente.
- **(C) e (D) ERRADAS:** São as duas falsas equivalências clássicas (*recíproca* e *inversa*).
</details>

### Questão 02
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Considerando os critérios da Lógica Clássica para reconhecer **proposições lógicas fechadas** (passíveis de julgamento `V` ou `F`), analise as cinco frases a seguir:

I. *"O setor de arquivo fica no segundo andar."*
II. *"Qual foi o número do protocolo emitido hoje?"*
III. *"Ele assinou o contrato antes do prazo."*
IV. *"Entregue os relatórios até as 17 horas!"*
V. *"Três vezes sete resulta em vinte e cinco."*

Quais frases constituem proposições lógicas válidas?

(A) Apenas as frases I e III.
(B) Apenas as frases I, III e V.
(C) Apenas as frases I e V.
(D) Apenas as frases II e IV.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA (apenas I e V):** I (*declarativa verdadeira*) e V (*declarativa falsa*, `F`, que continua sendo proposição perfeita!) têm verbo e sentido fechado. Já II é pergunta, III é sentença aberta (*"Ele"* indefinido) e IV é ordem imperativa.
- **(A), (B) e (D) ERRADAS:** Incluem sentença aberta (III), pergunta (II) ou ordem (IV) entre as proposições válidas.
</details>

### Questão 03
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Durante a auditoria de uma tabela de metas municipais, constatou-se que a proposição composta abaixo assumiu valor lógico **FALSO**:

$$(\sim p \land r) \to (q \lor s)$$

Com base exclusivamente na engenharia reversa da Tabela-Verdade, assinale a alternativa CORRETA sobre os valores das proposições simples:

(A) $p = V,\ r = V,\ q = F$ e $s = F$.
(B) $p = F,\ r = F,\ q = V$ e $s = F$.
(C) $p = V,\ r = F,\ q = F$ e $s = V$.
(D) $p = F,\ r = V,\ q = F$ e $s = F$.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA ($p=F, r=V, q=F, s=F$):** Como o conectivo principal `→` deu **Falso**, temos obrigatoriamente `V → F`. Logo, na esquerda `(~p ∧ r) = V` exige `~p = V` (ou seja, **$p = F$**) e **$r = V$**; na direita `(q ∨ s) = F` exige **$q = F$** e **$s = F$**.
- **(A), (B) e (C) ERRADAS:** Violam `~p = V` ou colocam alguma letra da disjunção falsa como `V`.
</details>

### Questão 04
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Com base nas regras da Lógica Argumentativa (argumentos dedutivos válidos e falácias formais), relacione a **Coluna I** às estruturas lógicas equivalentes na **Coluna II**:

**Coluna I**
1. *Modus Ponens* (válido).
2. *Modus Tollens* (válido).
3. Falácia da Afirmação do Consequente (inválida).
4. Silogismo Disjuntivo (válido).

**Coluna II**
(__) Premissas: $p \lor q$ e $\sim p$ $\implies$ Conclusão: $q$.
(__) Premissas: $p \to q$ e $\sim q$ $\implies$ Conclusão: $\sim p$.
(__) Premissas: $p \to q$ e $q$ $\implies$ Conclusão: $p$.
(__) Premissas: $p \to q$ e $p$ $\implies$ Conclusão: $q$.

A sequência CORRETA da Coluna II, de cima para baixo, é:

(A) 4 – 2 – 3 – 1.
(B) 4 – 3 – 2 – 1.
(C) 2 – 4 – 3 – 1.
(D) 3 – 2 – 4 – 1.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA (4 – 2 – 3 – 1):** Eliminou `p` do `OU` sobrando `q` = **4. Silogismo Disjuntivo**; negou o consequente `~q` concluindo `~p` = **2. Modus Tollens**; afirmou o consequente `q` tentando concluir `p` = **3. Falácia**; afirmou o antecedente `p` concluindo `q` = **1. Modus Ponens**.
- **(B), (C) e (D) ERRADAS:** Invertem *Modus Tollens* com a falácia formal ou com o Silogismo Disjuntivo.
</details>

### Questão 05
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Considere verdadeira a frase pronunciada pelo chefe de gabinete em reunião: *"Nenhum requerimento protocolado em junho foi devolvido sem despacho."*

Para apresentar corretamente a **NEGAÇÃO lógica** dessa afirmação universal negativa, assinale a alternativa CORRETA:

(A) Todo requerimento protocolado em junho foi devolvido sem despacho.
(B) Pelo menos um requerimento protocolado em junho foi devolvido sem despacho.
(C) Alguns requerimentos protocolados em junho não foram devolvidos sem despacho.
(D) Nenhum requerimento protocolado em junho deixou de ser devolvido sem despacho.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Para negar um quantificador universal negativo (**NENHUM** $A$ é $B$), basta exibir um contraexemplo afirmativo: **"Pelo menos um / Algum / Existe um A que É B"** (*pelo menos um requerimento foi devolvido sem despacho*).
- **(A) e (D) ERRADAS:** Cometem o exagero de tentar negar `Nenhum` usando `Todo`.
- **(C) ERRADA:** *"Alguns não foram devolvidos"* convive tranquilamente com *"Nenhum foi devolvido"* — não nega a frase original!
</details>

### Questão 06
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Quatro colegas de setor — André, Bia, Caio e Duda — compararam a ordem de conclusão de suas planilhas mensais na sexta-feira. Sabe-se que:
- Caio terminou antes de Duda, porém depois de André;
- Bia terminou depois de Caio, mas antes de Duda.

Com base exclusiva nessas pistas de ordenação lógica, assinale a alternativa CORRETA:

(A) Bia terminou a planilha imediatamente antes de Caio e antes de André.
(B) André terminou a planilha depois de Duda e antes da colega Bia.
(C) Duda foi a última colocada e André foi o primeiro a concluir a planilha.
(D) Caio foi o último a concluir a planilha após Bia e antes de André.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Traduzindo as pistas com `>` (*terminou antes de*):
  - Pista 1: `André > Caio > Duda`.
  - Pista 2: `Caio > Bia > Duda`.
  Unindo em linha única fechada sem empates: **`André > Caio > Bia > Duda`**. Logo, **André** foi o 1º e **Duda** foi a última!
- **(A), (B) e (D) ERRADAS:** Invertem diretamente a ordem fechada `André > Caio > Bia > Duda`.
</details>

### Questão 07
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Sejam as proposições simples $p$: *"Todo triângulo possui quatro lados"* e $q$: *"Sete é um número primo"*. Sabendo julgar o valor lógico real de cada uma delas, analise as três proposições compostas abaixo:

I. $p \to q$
II. $p \leftrightarrow q$
III. $p \veebar q$ *(disjunção exclusiva)*

Os valores lógicos de I, II e III são, respectivamente:

(A) Falso, Falso e Verdadeiro.
(B) Verdadeiro, Verdadeiro e Falso.
(C) Falso, Verdadeiro e Falso.
(D) Verdadeiro, Falso e Verdadeiro.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA (Verdadeiro, Falso e Verdadeiro):** Como $p = F$ (triângulo tem 3 lados) e $q = V$ (7 é primo):
  - **I ($F \to V$):** No condicional, só dá `F` em `V → F`; logo `F → V` é **Verdadeiro (`V`)**!
  - **II ($F \leftrightarrow V$):** No bicondicional, valores diferentes resultam em **Falso (`F`)**!
  - **III ($F \veebar V$):** Na disjunção exclusiva, valores diferentes resultam em **Verdadeiro (`V`)**!
- **(A), (B) e (C) ERRADAS:** Confundem as tabelas de `→`, `↔` e `⊻` diante de entradas opostas (`F` e `V`).
</details>

### Questão 08
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Considere a seguinte frase composta por quantificadores: *"Todos os contratos digitais da Prefeitura exigem assinatura eletrônica."*

A **NEGAÇÃO lógica** correta dessa afirmação universal afirmativa encontra-se em:

(A) Existe pelo menos um contrato digital da Prefeitura que não exige assinatura eletrônica.
(B) Nenhum contrato digital da Prefeitura exige assinatura eletrônica nos sistemas atuais.
(C) Todos os contratos digitais da Prefeitura não exigem assinatura eletrônica prévia.
(D) Alguns contratos digitais da Prefeitura exigem obrigatoriamente assinatura eletrônica.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Aplica a regra exata para negar **TODO** $A$ é $B$: troca por **Existe pelo menos um / Algum $A$ que NÃO é $B$**.
- **(B) e (C) ERRADAS:** Caem na armadilha clássica de negar `Todo` trocando por `Nenhum` ou `Todos... não`.
- **(D) ERRADA:** *"Alguns exigem"* pode ser verdadeira junto com *"Todos exigem"*, não servindo para negar a original.
</details>

### Questão 09
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Complete corretamente as lacunas do resumo técnico sobre construção e classificação da **Tabela-Verdade** na Lógica Proposicional:

"Uma proposição composta formada por exatamente três proposições simples distintas possui __________ linhas em sua Tabela-Verdade completa; caso a última coluna dessa tabela contenha exclusivamente resultados verdadeiros (`V`), a proposição denomina-se __________; e, caso misture resultados verdadeiros (`V`) e falsos (`F`), recebe o nome de __________."

Assinale a alternativa que preenche, correta e respectivamente, as lacunas acima:

(A) 6 — contradição — tautologia
(B) 8 — tautologia — contingência
(C) 8 — contingência — contradição
(D) 9 — tautologia — falácia formal
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA (`8` — `tautologia` — `contingência`):** Para $n = 3$ proposições simples distintas, temos $2^3 = \mathbf{8\text{ linhas}}$; coluna final toda `V` = **tautologia**; coluna mista de `V` e `F` = **contingência**.
- **(A), (C) e (D) ERRADAS:** Multiplicam $2 \times 3 = 6$ ou $3^2 = 9$ no cálculo de linhas ou trocam as definições de tautologia, contradição e contingência.
</details>

### Questão 10
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Três estagiários — Caio, Danilo e Enzo — responderam a um questionamento sobre quem deixou o arquivo desbloqueado. Sabe-se que **apenas UM dos três diz a verdade**, e que os outros dois mentem:
- **Caio:** *"Não fui eu quem deixou desbloqueado."*
- **Danilo:** *"Foi o Enzo quem deixou desbloqueado."*
- **Enzo:** *"O Danilo está mentindo."*

*(Considere que exatamente um dos três deixou o arquivo desbloqueado).* Quem deixou o arquivo desbloqueado e quem falou a verdade?

(A) Caio deixou desbloqueado e Enzo falou a verdade.
(B) Danilo deixou desbloqueado e Caio falou a verdade.
(C) Enzo deixou desbloqueado e Danilo falou a verdade.
(D) Caio deixou desbloqueado e Danilo falou a verdade.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Como **Danilo** (*"Foi o Enzo"*) e **Enzo** (*"O Danilo está mentindo"*) formam uma **dupla contraditória**, exatamente **1 deles diz a verdade** e **1 mente**. Como só há 1 pessoa sincera no trio, ela já está nessa dupla — logo, **Caio mente** obrigatoriamente! Se *"Não fui eu"* (Caio) é falso, então **foi o Caio quem deixou desbloqueado**. Como foi o Caio, a acusação de Danilo contra Enzo é falsa, e portanto **Enzo falou a verdade**!
- **(B), (C) e (D) ERRADAS:** Ignoram a dupla contraditória entre Danilo e Enzo ou atribuem a única verdade a quem acusou o colega errado.
</details>

### Questão 11
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Considere a frase condicional: *"Se o contribuinte pagar o boleto até sexta-feira, então a multa será cancelada."*

Qual alternativa apresenta uma proposição composta **logicamente EQUIVALENTE** (pelo padrão da Contrapositiva)?

(A) Se a multa for cancelada, então o contribuinte pagou o boleto até sexta-feira.
(B) O contribuinte pagou o boleto até sexta-feira e a multa não foi cancelada.
(C) Se a multa não for cancelada, então o contribuinte não pagou o boleto até sexta-feira.
(D) Se o contribuinte não pagar o boleto até sexta-feira, então a multa não será cancelada.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Pela **Contrapositiva** ($p \to q \equiv \sim q \to \sim p$), invertemos a posição das duas orações e negamos ambas: *"Se a multa **não** for cancelada, então o contribuinte **não** pagou o boleto até sexta-feira."*
- **(A) e (D) ERRADAS:** São as duas falsas equivalências (*recíproca* e *inversa*).
- **(B) ERRADA:** É a **negação** da condicional (`MANÉ`), não sua equivalência.
</details>

### Questão 12
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
A negação lógica correta da proposição composta *"O servidor cumpriu o horário, **mas** não entregou o relatório"* encontra-se em:

(A) O servidor não cumpriu o horário, mas entregou o relatório.
(B) O servidor não cumpriu o horário ou entregou o relatório.
(C) O servidor cumpriu o horário ou não entregou o relatório.
(D) O servidor não cumpriu o horário e entregou o relatório.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Na Lógica Proposicional, **`mas`** equivale exatamente ao conectivo **`E` (`∧`)**. Aplicando a **1ª Lei de De Morgan** ($\sim(p \land \sim q) \equiv \sim p \lor q$), negamos as duas ideias e trocamos `mas` por **`ou`**: *"não cumpriu o horário **ou** entregou o relatório"*.
- **(A) e (D) ERRADAS:** Negaram ambas mantendo `mas`/`e` em vez de trocar para `ou`.
- **(C) ERRADA:** Trocou para `ou`, mas não negou nenhuma das duas proposições simples.
</details>

### Questão 13
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Considerando as regras oficiais de tradução dos conectivos condicionais e as definições de **condição suficiente** e **condição necessária**, avalie as assertivas abaixo e assinale V (verdadeiro) ou F (falso):

(__) A frase *"Chover é condição suficiente para o pátio molhar"* traduz-se logicamente por *"Se chover, então o pátio molha"*.
(__) A frase *"O cidadão será atendido somente se apresentar documento oficial"* equivale a *"Se o cidadão apresentar documento oficial, então será atendido"*.
(__) A frase *"Todo oficial administrativo é concursado"* pode ser reescrita logicamente na forma condicional *"Se é oficial administrativo, então é concursado"*.
(__) Na frase *"Saio cedo se terminar o protocolo"*, a proposição antecedente da seta condicional é *"terminar o protocolo"*.

A sequência CORRETA, de cima para baixo, é:

(A) V – V – F – V.
(B) V – F – V – F.
(C) F – F – V – V.
(D) V – F – V – V.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA (V – F – V – V):**
  - **1ª (V):** Condição suficiente fica do lado esquerdo da seta (`Chover → Molha`).
  - **2ª (F):** *"P somente se Q"* traduz-se por **$P \to Q$** (*Se for atendido, apresentou documento*) — apresentar documento é condição necessária (ponta da seta), não suficiente!
  - **3ª (V):** *"Todo A é B"* equivale exatamente a $A \to B$.
  - **4ª (V):** O `se` no meio da frase gruda no antecedente (*Se terminar o protocolo → Saio cedo*).
- **(A), (B) e (C) ERRADAS:** Erram a tradução de *"somente se"* ou do `se` invertido.
</details>

### Questão 14
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Leia as duas afirmações abaixo e conclua o que é logicamente válido:
- P1: *"Todo documento sigiloso (`S`) fica em cofre fechado (`C`)."*
- P2: *"Nenhum item de cofre fechado (`C`) vai para o lixo comum (`L`)."*

Com base exclusivamente nos Diagramas Lógicos, assinale a conclusão NECESSÁRIA:

(A) Nenhum documento sigiloso (`S`) vai para o lixo comum (`L`).
(B) Todo item em cofre fechado (`C`) é documento sigiloso (`S`).
(C) Alguns documentos do lixo comum (`L`) são sigilosos (`S`).
(D) Todo item fora do lixo comum (`L`) é documento sigiloso (`S`).
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Como o círculo $S$ está inteiro **dentro** de $C$ ($S \subset C$), e $C$ está 100% **separado** de $L$ ($C \cap L = \emptyset$), é impossível qualquer ponto de $S$ encostar em $L$: logo, **nenhum documento sigiloso vai para o lixo comum**!
- **(B) ERRADA:** Inverte `Todo A é B` para `Todo B é A` (inválido).
- **(C) e (D) ERRADAS:** Contrariam a separação entre $C$ e $L$ ou presumem inclusão inválida fora de $L$.
</details>

### Questão 15
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Assinale a alternativa que apresenta a **NEGAÇÃO lógica** correta da proposição condicional *"Se a impressora acabar o toner, então chamamos o técnico"*:

(A) Se a impressora não acabar o toner, então não chamamos o técnico.
(B) A impressora acabou o toner e não chamamos o técnico.
(C) A impressora não acabou o toner ou chamamos o técnico.
(D) A impressora não acabou o toner e chamamos o técnico.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Aplicando a **Regra do MANÉ** ($\sim(p \to q) \equiv p \land \sim q$): mantém a 1ª (*acabou o toner*), coloca **`e`**, e nega a 2ª (*não chamamos o técnico*).
- **(A) ERRADA:** Manteve `Se... então...` (erro clássico ao tentar negar condicional).
- **(C) ERRADA:** É a equivalência `NEYMAR`, não a negação.
- **(D) ERRADA:** Negou a 1ª parte em vez da 2ª.
</details>

### Questão 16
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Um servidor analisou o argumento: *"Se chover forte, então a rua alaga. Não choveu forte hoje pela manhã. Logo, a rua não alagou."*

Sobre a validade formal desse raciocínio, assinale a alternativa CORRETA:

(A) Trata-se de argumento dedutivo válido classificado como Modus Ponens.
(B) Trata-se de argumento dedutivo válido classificado como Modus Tollens.
(C) Trata-se de argumento inválido que comete a falácia da negação do antecedente.
(D) Trata-se de argumento inválido que comete a falácia da afirmação do consequente.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) CORRETA:** Diante da regra `C → A`, o argumento negou o **antecedente** (`~C`: *"não choveu forte"*) tentando forçar a negação do consequente (`~A`: *"não alagou"*). Isso é a **falácia da negação do antecedente**: a rua pode ter alagado pelo rompimento de uma adutora, mesmo sem chuva (`F → V = V`).
- **(A), (B) e (D) ERRADAS:** Confundem negação do antecedente com regras válidas ou com a outra falácia (afirmação do consequente).
</details>

### Questão 17
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Quantas linhas possui a Tabela-Verdade completa da proposição composta $[(p \land q) \lor \sim p] \to (\sim q \leftrightarrow p)$?

(A) Possui 2 linhas, pois há somente dois conectivos principais ligando os blocos internos.
(B) Possui 4 linhas, pois existem apenas duas proposições simples distintas na fórmula.
(C) Possui 8 linhas, pois há três ocorrências envolvendo letras negadas ou repetidas.
(D) Possui 16 linhas, pois aparecem quatro termos atômicos distribuídos nos parênteses.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: B**
- **(B) CORRETA:** Contamos apenas proposições simples **distintas**: aqui existem só **$p$ e $q$** ($n = 2$), resultando em $2^2 = \mathbf{4\text{ linhas}}$. Repetir letras ou negá-las (`~p`, `~q`) não cria novas variáveis independentes.
- **(A), (C) e (D) ERRADAS:** Contam conectivos, negações ou ocorrências repetidas em lugar do número de letras distintas.
</details>

### Questão 18
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Três estagiários — Júlia, Kléber e Laís — escolheram exatamente um turno distinto (manhã, tarde ou noite) para atuar no setor. Sabe-se que:
- Júlia não atua no turno da manhã nem no turno da noite;
- Kléber não atua no turno da manhã.

A partir da grade lógica de associação, assinale a alternativa CORRETA:

(A) Laís atua na manhã, Kléber na noite e Júlia no turno da tarde.
(B) Júlia atua na manhã, Laís na tarde e Kléber no turno da noite.
(C) Kléber atua na tarde, Laís na noite e Júlia no turno da manhã.
(D) Laís atua na tarde, Júlia na noite e Kléber no turno da manhã.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: A**
- **(A) CORRETA:** Como Júlia não trabalha de manhã nem à noite $\implies$ **Júlia = Tarde** (`[V]`, riscando Tarde para os outros). Como Kléber não trabalha de manhã e Tarde já é de Júlia $\implies$ **Kléber = Noite** (`[V]`). Sobra **Laís = Manhã** (`[V]`).
- **(B), (C) e (D) ERRADAS:** Contrariam as eliminações diretas da tabela `[V]/[X]`.
</details>

### Questão 19
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
Considere verdadeiras as três premissas abaixo sobre o atendimento de sexta-feira:
- P1: *"Se o sistema estiver lento, então o relatório atrasa."*
- P2: *"O relatório atrasa ou a equipe almoça no horário."*
- P3: *"O relatório **não** atrasou."*

Aplicando o método de dedução em cascata, qual conclusão abaixo é logicamente OBRIGATÓRIA?

(A) O sistema estava lento e a equipe almoçou no horário.
(B) O sistema não estava lento, mas a equipe não almoçou no horário.
(C) O sistema estava lento, porém o relatório foi entregue antes.
(D) O sistema não estava lento e a equipe almoçou no horário.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: D**
- **(D) CORRETA:** Partindo da âncora P3 (**`R = F`** — o relatório não atrasou):
  1. Em P1 (`L → R = V`): como `R = F`, por *Modus Tollens* temos **`L = F`** (*o sistema não estava lento*).
  2. Em P2 (`R ∨ A = V`): como `R = F`, por Silogismo Disjuntivo exige **`A = V`** (*a equipe almoçou no horário*).
- **(A), (B) e (C) ERRADAS:** Contrariam a conclusão forçada por *Modus Tollens* em P1 ou Silogismo Disjuntivo em P2.
</details>

### Questão 20
**Banca:** Adaptada Padrão Instituto ACCESS | **Cargo:** Oficial Administrativo
A respeito das classificações finais da Tabela-Verdade e das propriedades lógicas fundamentais, todas as alternativas abaixo estão corretas, EXCETO:

(A) A proposição composta $p \lor \sim p$ é uma tautologia porque resulta em verdadeiro em todas as linhas possíveis da tabela.
(B) A expressão $p \land \sim p$ configura uma contradição porque nunca pode ser verdadeira simultaneamente em nenhuma combinação lógica.
(C) Toda proposição condicional $p \to q$ torna-se falsa tanto quando $p = F, q = F$ quanto quando $p = V, q = F$.
(D) A negação da disjunção inclusiva $p \lor q$ equivale logicamente à conjunção das negações simples expressa por $\sim p \land \sim q$.
<details><summary><b>Ver Gabarito e Comentário Detalhado</b></summary>

**Gabarito Oficial: C**
- **(C) INCORRETA (Gabarito do EXCETO):** O condicional $p \to q$ **SÓ é falso em `V → F = F`** ("Vera Fischer")! Quando $p = F$ e $q = F$ (`F → F`), o resultado é **Verdadeiro (`V`)**.
- **(A), (B) e (D) CORRETAS:** Definem com precisão tautologia (`p ∨ ~p`), contradição (`p ∧ ~p`) e a 2ª Lei de De Morgan (`~(p ∨ q) ≡ ~p ∧ ~q`).
</details>
