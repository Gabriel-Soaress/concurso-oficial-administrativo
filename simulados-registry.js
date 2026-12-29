/* ==========================================================================
   REGISTRO CENTRAL DE SIMULADOS (Extensível para novos simulados)
   - Adicione novos simulados aqui para que apareçam automaticamente no Hub
   ========================================================================== */
(function (root) {
  "use strict";

  function normalizeSimuladoData(data) {
    if (!data || !data.materias) return data || null;
    if (!Array.isArray(data.materias) && typeof data.materias === "object") {
      data.materias = Object.keys(data.materias).map(function (k) {
        var m = data.materias[k];
        if (m && !m.key) m.key = k;
        return m;
      }).filter(Boolean);
    }
    return data;
  }

  root.SIMULADOS_REGISTRY = [
    {
      id: "simulado-sem-01-02",
      titulo: "Simulado Adaptado · Semanas 01 e 02",
      subtitulo: "Caderno de Prova Padrão Instituto ACCESS — Nível Médio",
      descricao: "Simulado completo e prático cobrindo toda a base inicial do edital de Oficial Administrativo: Morfologia e Fonologia, Raciocínio Lógico e Matemática, Conhecimentos Gerais (História, Atualidades e Poderes) e Conhecimentos Específicos (Direito Administrativo).",
      semanas: "Semanas 01 e 02",
      badge: "Padrão Instituto ACCESS",
      icone: "🎯",
      totalQuestoes: 74,
      tempoSugeridoMinutos: 210, // 3h30
      materias: [
        { key: "portugues", titulo: "Língua Portuguesa", icone: "📚", count: 18 },
        { key: "matematica", titulo: "Raciocínio Lógico e Mat.", icone: "🧮", count: 18 },
        { key: "gerais", titulo: "Conhecimentos Gerais", icone: "🌍", count: 18 },
        { key: "especificos", titulo: "Conhecimentos Específicos", icone: "⚖️", count: 20 }
      ],
      getData: function () {
        return root.SIMULADO_DATA || null;
      },
      getResumos: function () {
        return root.REVISAO_DATA || null;
      }
    },
    {
      id: "simulado-sem-01-03",
      titulo: "Simulado Adaptado · Semanas 01 a 03",
      subtitulo: "Caderno de Prova Padrão Instituto ACCESS — Nível Médio",
      descricao: "Simulado acumulativo completo das Semanas 01, 02 e 03 (80 questões: 20 de Língua Portuguesa, 20 de Conhecimentos Gerais, 20 de Matemática/RLM e 20 de Conhecimentos Específicos) no padrão Instituto ACCESS.",
      semanas: "Semanas 01 a 03",
      badge: "Padrão Instituto ACCESS",
      icone: "📝",
      totalQuestoes: 80,
      tempoSugeridoMinutos: 240, // 4h00
      materias: [
        { key: "portugues", titulo: "Língua Portuguesa", icone: "📚", count: 20 },
        { key: "gerais", titulo: "Conhecimentos Gerais", icone: "🌍", count: 20 },
        { key: "matematica", titulo: "Raciocínio Lógico e Mat.", icone: "🧮", count: 20 },
        { key: "especificos", titulo: "Conhecimentos Específicos", icone: "⚖️", count: 20 }
      ],
      getData: function () {
        return root.SIMULADO_02_DATA || null;
      },
      getResumos: function () {
        return root.REVISAO_02_DATA || null;
      }
    },
    {
      id: "simulado-sem-01-04",
      titulo: "Simulado Adaptado · Mês 1 (Semanas 01 a 04)",
      subtitulo: "Caderno de Prova Padrão Instituto ACCESS — Nível Médio",
      descricao: "Simulado acumulativo completo do Mês 1 (Semanas 01 a 04) com 80 questões misturando provas oficiais do Instituto ACCESS e questões adaptadas ao padrão da banca: 20 de Língua Portuguesa (até Sintaxe da Oração Simples), 20 de Conhecimentos Específicos, 20 de Conhecimentos Gerais (incluindo Birigui/SP) e 20 de Matemática/RLM.",
      semanas: "Mês 1 (Sem. 01 a 04)",
      badge: "Padrão Instituto ACCESS",
      icone: "🏆",
      totalQuestoes: 80,
      tempoSugeridoMinutos: 240, // 4h00
      materias: [
        { key: "portugues", titulo: "Língua Portuguesa", icone: "📚", count: 20 },
        { key: "especificos", titulo: "Conhecimentos Específicos", icone: "⚖️", count: 20 },
        { key: "gerais", titulo: "Conhecimentos Gerais", icone: "🌍", count: 20 },
        { key: "matematica", titulo: "Raciocínio Lógico e Mat.", icone: "🧮", count: 20 }
      ],
      getData: function () {
        return root.SIMULADO_03_DATA || null;
      },
      getResumos: function () {
        return root.REVISAO_03_DATA || null;
      }
    },
    {
      id: "simulado-04-sem-01-05",
      titulo: "Simulado 04 · Semanas 01 a 05",
      subtitulo: "Caderno de Prova Padrão Instituto ACCESS — Nível Médio",
      descricao: "Simulado acumulativo completo das Semanas 01 a 05 com 85 questões autênticas e adaptadas no padrão do Instituto ACCESS (provas municipais e federais 2024–2026): 25 de Língua Portuguesa (até Período Composto), 20 de Conhecimentos Específicos (incluindo Redação Oficial / MRPR e Decreto nº 9.758/2019), 20 de Conhecimentos Gerais (Brasil, SP, Birigui, Economia, Reforma Tributária e Energia) e 20 de Matemática/RLM (até Equações/Inequações de 2º Grau e Funções de 1º e 2º Grau).",
      semanas: "Semanas 01 a 05",
      badge: "Padrão Instituto ACCESS",
      icone: "🎯",
      totalQuestoes: 85,
      tempoSugeridoMinutos: 240, // 4h00
      materias: [
        { key: "portugues", titulo: "Língua Portuguesa", icone: "📚", count: 25 },
        { key: "especificos", titulo: "Conhecimentos Específicos", icone: "⚖️", count: 20 },
        { key: "gerais", titulo: "Conhecimentos Gerais", icone: "🌍", count: 20 },
        { key: "matematica", titulo: "Raciocínio Lógico e Mat.", icone: "🧮", count: 20 }
      ],
      getData: function () {
        return normalizeSimuladoData(root.SIMULADO_04_DATA);
      },
      getResumos: function () {
        return root.REVISAO_04_DATA || null;
      }
    },
    {
      id: "simulado-05-sem-01-06",
      titulo: "Simulado 05 · Semanas 01 a 06",
      subtitulo: "Caderno de Prova Padrão Instituto ACCESS — Nível Médio",
      descricao: "Simulado acumulativo completo das Semanas 01 a 06 com 80 questões autênticas e adaptadas no padrão do Instituto ACCESS (provas municipais e autárquicas 2023–2026): 20 de Língua Portuguesa (até Concordância Verbal e Nominal), 20 de Conhecimentos Específicos (incluindo Protocolo Documental e SEI/e-Gov), 20 de Conhecimentos Gerais (Brasil, SP, Birigui, Economia, Política e Segurança Pública / Muralha Connect) e 20 de Matemática/RLM (até Sequências Lógicas, Reversão, PA e PG).",
      semanas: "Semanas 01 a 06",
      badge: "Padrão Instituto ACCESS",
      icone: "🚀",
      totalQuestoes: 80,
      tempoSugeridoMinutos: 240, // 4h00
      materias: [
        { key: "portugues", titulo: "Língua Portuguesa", icone: "📚", count: 20 },
        { key: "especificos", titulo: "Conhecimentos Específicos", icone: "⚖️", count: 20 },
        { key: "gerais", titulo: "Conhecimentos Gerais", icone: "🌍", count: 20 },
        { key: "matematica", titulo: "Raciocínio Lógico e Mat.", icone: "🧮", count: 20 }
      ],
      getData: function () {
        return normalizeSimuladoData(root.SIMULADO_05_DATA);
      },
      getResumos: function () {
        return root.REVISAO_05_DATA || null;
      }
    },
    {
      id: "simulado-06-sem-01-07",
      titulo: "Simulado 06 · Semanas 01 a 07",
      subtitulo: "Caderno de Prova Padrão Instituto ACCESS — Nível Médio",
      descricao: "Simulado acumulativo completo das Semanas 01 a 07 com 80 questões (40% Semana 07 — 8 por matéria — e 60% Semanas 01 a 06 — 12 por matéria), priorizando 38 questões oficiais autênticas do Instituto ACCESS (2023–2026) e 42 adaptadas simétricas: Língua Portuguesa (até Regência Verbal e Nominal), Conhecimentos Específicos (até Arquivologia Completa), Conhecimentos Gerais (até Censo IBGE 2022, Demografia, SUS/SUAS e Educação) e Matemática/RLM (até Lógica Proposicional, De Morgan, Equivalências e Argumentação).",
      semanas: "Semanas 01 a 07",
      badge: "Padrão Instituto ACCESS",
      icone: "🎓",
      totalQuestoes: 80,
      tempoSugeridoMinutos: 240, // 4h00
      materias: [
        { key: "portugues", titulo: "Língua Portuguesa", icone: "📚", count: 20 },
        { key: "especificos", titulo: "Conhecimentos Específicos", icone: "⚖️", count: 20 },
        { key: "gerais", titulo: "Conhecimentos Gerais", icone: "🌍", count: 20 },
        { key: "matematica", titulo: "Raciocínio Lógico e Mat.", icone: "🧮", count: 20 }
      ],
      getData: function () {
        return normalizeSimuladoData(root.SIMULADO_06_DATA);
      },
      getResumos: function () {
        return root.REVISAO_06_DATA || null;
      }
    },
    {
      id: "simulado-07-sem-01-08",
      titulo: "Simulado 07 · Semanas 01 a 08",
      subtitulo: "Caderno de Prova Padrão Instituto ACCESS — Nível Médio",
      descricao: "Simulado acumulativo completo das Semanas 01 a 08 com 80 questões (40% Semana 08 — 8 por matéria — e 60% Semanas 01 a 07 — 12 por matéria), priorizando 36 questões oficiais autênticas do Instituto ACCESS (2023–2026) — incluindo 2 prints reais de Word e Excel — e 44 adaptadas simétricas: Língua Portuguesa (até Domínio da Crase), Conhecimentos Específicos (até Word BR e Excel BR), Conhecimentos Gerais (até IA, 5G, Sustentabilidade, Agenda 2030 e COP30) e Matemática/RLM (até Geometria Plana e Espacial).",
      semanas: "Semanas 01 a 08",
      badge: "Padrão Instituto ACCESS",
      icone: "🌟",
      totalQuestoes: 80,
      tempoSugeridoMinutos: 240, // 4h00
      materias: [
        { key: "portugues", titulo: "Língua Portuguesa", icone: "📚", count: 20 },
        { key: "especificos", titulo: "Conhecimentos Específicos", icone: "⚖️", count: 20 },
        { key: "gerais", titulo: "Conhecimentos Gerais", icone: "🌍", count: 20 },
        { key: "matematica", titulo: "Raciocínio Lógico e Mat.", icone: "🧮", count: 20 }
      ],
      getData: function () {
        return normalizeSimuladoData(root.SIMULADO_07_DATA);
      },
      getResumos: function () {
        return root.REVISAO_07_DATA || null;
      }
    },
    {
      id: "simulado-08-sem-01-09",
      titulo: "Simulado 08 · Semanas 01 a 09",
      subtitulo: "Caderno de Prova Padrão Instituto ACCESS — Nível Médio",
      descricao: "Simulado acumulativo completo das Semanas 01 a 09 com 80 questões (40% Semana 09 — 8 por matéria — e 60% Semanas 01 a 08 — 12 por matéria), priorizando 49 questões oficiais autênticas do Instituto ACCESS (4 alternativas, 2023–2026) + 4 adaptadas fiéis da UFAC 2026 e 27 adaptadas simétricas: Língua Portuguesa (até Pontuação Aplicada à Sintaxe), Conhecimentos Específicos (até Informática Aplicada II — E-mail, Arquivos, Navegadores e Segurança), Conhecimentos Gerais (até Relações Internacionais, Mercosul–UE, BRICS+ e Comércio Exterior) e Matemática/RLM (até Análise Combinatória e Cálculo de Probabilidades).",
      semanas: "Semanas 01 a 09",
      badge: "Padrão Instituto ACCESS",
      icone: "🧭",
      totalQuestoes: 80,
      tempoSugeridoMinutos: 240, // 4h00
      materias: [
        { key: "portugues", titulo: "Língua Portuguesa", icone: "📚", count: 20 },
        { key: "especificos", titulo: "Conhecimentos Específicos", icone: "⚖️", count: 20 },
        { key: "gerais", titulo: "Conhecimentos Gerais", icone: "🌍", count: 20 },
        { key: "matematica", titulo: "Raciocínio Lógico e Mat.", icone: "🧮", count: 20 }
      ],
      getData: function () {
        return normalizeSimuladoData(root.SIMULADO_08_DATA);
      },
      getResumos: function () {
        return root.REVISAO_08_DATA || null;
      }
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
