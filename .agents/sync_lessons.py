# -*- coding: utf-8 -*-
"""
Script oficial de sincronização dos conteúdos (.md) das semanas com o site (index.html).
Diretriz Obrigatória: Todo novo arquivo .md gerado em semana-01..semana-12 deve ser
incorporado ao sistema rodando `python .agents/sync_lessons.py`.
"""
import os
import re
import sys
import glob
import json

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTPUT_JS = os.path.join(ROOT_DIR, "aulas-data.js")


def classify_subject(filename, h1_text):
    fname = filename.lower()
    h1 = h1_text.lower()

    if any(k in fname for k in ["portugues", "port_", "gramatica", "interpretacao"]):
        return "port"
    if any(k in fname for k in ["matematica", "rlm", "raciocinio", "fracoes", "decimais", "dizimas", "radiciacao", "regra_de_tres", "porcentagem", "equac", "geometr", "aritmetica"]):
        return "rlm"
    if any(k in fname for k in ["especifico", "administrac", "lei_", "lai", "lgpd", "protocolo", "arquivo", "redacao_oficial"]):
        return "esp"
    if any(k in fname for k in ["gerais", "historia", "geografia", "atualidades", "birigui"]):
        return "ger"

    # Fallback by H1 content
    if "portuguesa" in h1 or "gramática" in h1:
        return "port"
    if any(k in h1 for k in ["matemática", "raciocínio", "frações", "decimais", "dízimas"]):
        return "rlm"
    if any(k in h1 for k in ["específicos", "administração", "estado", "governo"]):
        return "esp"
    if any(k in h1 for k in ["gerais", "história", "territorial", "geografia"]):
        return "ger"

    return "rlm"


def detect_kind_and_counts(filename, text):
    fname = filename.lower()
    pair_blocks = re.findall(r'^```pair-drill-item\s*$', text, flags=re.M)
    classifier_blocks = re.findall(r'^```classifier-item\s*$', text, flags=re.M)
    mc_questions = re.findall(r'^###\s+Questão\s+\d+', text, flags=re.M)
    axis_blocks = re.findall(r'^##\s+(?:[^\w\s]*\s*)?(?:EIXO|BLOCO)\s+\d+', text, flags=re.M | re.I)

    # Lab Híbrido dividido por Eixos (misturando Pares Rápidos + Arrastar + Múltipla Escolha)
    if len(axis_blocks) >= 2 and (pair_blocks or (classifier_blocks and mc_questions)):
        return "lesson", len(pair_blocks) + len(classifier_blocks) + len(mc_questions)

    if classifier_blocks and not pair_blocks and not mc_questions:
        return "classifier", len(classifier_blocks)

    if pair_blocks or classifier_blocks or mc_questions:
        return "lesson", len(pair_blocks) + len(classifier_blocks) + len(mc_questions)

    # Check if it's a numbered worksheet like exercicios_fracoes_decimais_dizimas.md
    if "## 📝 Caderno de Questões" in text or fname.startswith("exercicios") or fname.startswith("lista"):
        qs = re.findall(r'^\d+\.\s+.+?(?:_{2,}|\\_).*$', text, flags=re.M)
        if qs:
            return "worksheet", len(qs)

    return "lesson", len(mc_questions)


def build_short_title(filename, h1_text, kind, q_count, text=""):
    fname_low = filename.lower()
    if kind == "printable":
        if "formulario" in fname_low or "formulário" in h1_text.lower() or "formulas" in fname_low:
            return "Folha de Fórmulas para Impressão (A4)"
        return f"Material para Impressão: {h1_text}"
    if kind == "classifier":
        m_part = re.search(r'parte_0?(\d+)', fname_low)
        if m_part:
            part_num = int(m_part.group(1))
            if part_num == 2:
                return f"Lab Interativo 2: Duelos e Casos de Prova ({q_count} Frases)"
            if part_num == 3:
                return f"Lab Interativo 3: Desafio Avançado — Pegadinhas e Distratores ({q_count} Frases)"
            clean_h1 = re.sub(r'^#+\s*', '', h1_text).strip()
            clean_h1 = re.sub(r'\s*\([^)]*\)\s*$', '', clean_h1).strip()
            return f"{clean_h1} ({q_count} Frases)"
        return f"Lab Interativo: Classificação em Blocos ({q_count} Frases)"
    if kind == "worksheet":
        if "fracoes" in fname_low or "frações" in h1_text.lower():
            return f"Lista Prática: {q_count} Exercícios (Frações, Decimais e Dízimas)"
        if "potencias" in fname_low or "potências" in h1_text.lower():
            return f"Lista Prática: {q_count} Exercícios (Potências, Raízes e Expressões)"
        if "radiciacao" in fname_low or "regra_de_tres" in fname_low or "porcentagem" in fname_low:
            return f"Lista Prática: {q_count} Exercícios (Radiciação, Regra de Três e Porcentagem)"
        clean_h1 = re.sub(r'^#+\s*', '', h1_text).strip()
        return f"{clean_h1} ({q_count} Exercícios)"
    else:
        if "raio_x" in fname_low or "erros_simulado" in fname_low:
            return f"Raio-X do Simulado 2: Fixando os 8 Erros ({q_count} Questões)"
        if "montagem" in fname_low or ("estudo_dirigido" in fname_low and "matematica" in fname_low):
            return f"Manual de Montagem: {q_count} Questões por Situação-Problema"
        if "access" in fname_low:
            return f"Banco ACCESS Oficial: {q_count} Questões Reais"
        if "estudo_dirigido" in fname_low or "estudo dirigido" in h1_text.lower():
            return f"Estudo Dirigido: {q_count} Questões por Ponto da Aula"
        if "revisao_geral" in fname_low or "revisão geral" in h1_text.lower():
            return f"Revisão Geral: {q_count} Questões de Concurso"
        if "```pair-drill-item" in text and "```classifier-item" in text:
            return f"Lab Híbrido de Fixação: {q_count} Atividades (Pares + Arrastar + ACCESS)"
        if "laboratorio_pratico" in fname_low:
            return f"Lab Prático Word & Excel + {q_count} Questões ACCESS"
        if fname_low.startswith(("exercicios", "lista")):
            return f"Lista de Fixação: {q_count} Questões Preparatórias"
        if q_count > 0:
            return f"Aula Completa + {q_count} Questões de Concurso"
        return "Aula Teórica Completa"

def scan_all_weeks():
    data = {}
    week_dirs = sorted(glob.glob(os.path.join(ROOT_DIR, "semana-*")))

    for wdir in week_dirs:
        if not os.path.isdir(wdir):
            continue
        folder_name = os.path.basename(wdir)
        m = re.match(r'semana-(\d+)', folder_name, re.I)
        if not m:
            continue
        week_num = int(m.group(1))

        md_files = sorted(glob.glob(os.path.join(wdir, "*.md")))
        for md_path in md_files:
            fname = os.path.basename(md_path)
            rel_path = f"{folder_name}/{fname}"
            with open(md_path, "r", encoding="utf-8") as f:
                content = f.read()

            h1_match = re.search(r'^#\s+(.+)$', content, flags=re.M)
            h1_text = h1_match.group(1).strip() if h1_match else fname.replace(".md", "")

            subj = classify_subject(fname, h1_text)
            kind, q_count = detect_kind_and_counts(fname, content)
            is_main = bool(re.match(r"^(?:portugues|matematica|conhecimentos_[a-z]+)_semana_\d+\.md$", fname.lower())) and (kind == "lesson")
            short_title = build_short_title(fname, h1_text, kind, q_count, content)

            block_key = f"w{week_num}_{subj}"
            if block_key not in data:
                data[block_key] = []

            data[block_key].append({
                "file": rel_path,
                "filename": fname,
                "title": h1_text,
                "shortTitle": short_title,
                "kind": kind,
                "questionCount": q_count,
                "isMain": is_main,
                "content": content
            })

        html_files = sorted(glob.glob(os.path.join(wdir, "*.html")))
        for html_path in html_files:
            fname = os.path.basename(html_path)
            rel_path = f"{folder_name}/{fname}"
            with open(html_path, "r", encoding="utf-8") as f:
                content = f.read()

            title_match = re.search(r'<title>([\s\S]*?)</title>', content, flags=re.I)
            title_text = re.sub(r'\s+', ' ', title_match.group(1)).strip() if title_match else fname.replace(".html", "")

            subj = classify_subject(fname, title_text)
            kind = "printable"
            q_count = 0
            is_main = False
            short_title = build_short_title(fname, title_text, kind, q_count, content)

            block_key = f"w{week_num}_{subj}"
            if block_key not in data:
                data[block_key] = []

            data[block_key].append({
                "file": rel_path,
                "filename": fname,
                "title": title_text,
                "shortTitle": short_title,
                "kind": kind,
                "questionCount": q_count,
                "isMain": is_main,
                "content": content
            })

        # Sort each subject's files so main lesson is always first, then worksheets/extras
        for block_key in list(data.keys()):
            data[block_key].sort(key=lambda item: (0 if item["isMain"] else 1, item["filename"]))
            for idx, item in enumerate(data[block_key]):
                item["id"] = f"{block_key}_doc{idx}"

    return data


def main():
    data = scan_all_weeks()
    js_payload = (
        "// ARQUIVO GERADO AUTOMATICAMENTE POR .agents/sync_lessons.py\n"
        "// Contém todas as aulas e listas de exercícios (.md) vinculadas à Trilha do site.\n"
        "window.WEEK_LESSONS_DATA = "
        + json.dumps(data, ensure_ascii=False, indent=2)
        + ";\n"
    )
    with open(OUTPUT_JS, "w", encoding="utf-8") as f:
        f.write(js_payload)

    total_docs = sum(len(v) for v in data.values())
    print(f"[OK] aulas-data.js gerado com sucesso! ({total_docs} documentos vinculados em {len(data)} blocos da trilha)")
    for k, docs in sorted(data.items()):
        for d in docs:
            print(f"  - {k} -> [{d['kind']}] {d['shortTitle']} ({d['file']})")


if __name__ == "__main__":
    main()
