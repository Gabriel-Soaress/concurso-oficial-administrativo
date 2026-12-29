import type { SimuladoRegistryEntry } from "@/types";
import { normalizeSimuladoPayload } from "@/lib/simuladoIds";

declare global {
  interface Window {
    SIMULADOS_REGISTRY?: SimuladoRegistryEntry[];
  }
}

const SIMULADO_ASSETS_VERSION = "20261229_01";

const SIMULADO_SCRIPTS = [
  "/revisao/data.js",
  "/revisao/simulado-data.js",
  "/revisao/simulado-sem-01-03-data.js",
  "/revisao/resumos-sem-01-03.js",
  "/revisao/simulado-sem-01-04-data.js",
  "/revisao/resumos-sem-01-04.js",
  "/revisao/simulado-04-sem-01-05-data.js",
  "/revisao/resumos-04-sem-01-05.js",
  "/revisao/simulado-05-sem-01-06-data.js",
  "/revisao/resumos-05-sem-01-06.js",
  "/revisao/simulado-06-sem-01-07-data.js",
  "/revisao/resumos-06-sem-01-07.js",
  "/revisao/simulado-07-sem-01-08-data.js",
  "/revisao/resumos-07-sem-01-08.js",
  "/revisao/simulado-08-sem-01-09-data.js",
  "/revisao/resumos-08-sem-01-09.js",
  "/simulados-registry.js",
];

let simuladosPromise: Promise<SimuladoRegistryEntry[]> | null = null;

function loadScriptSequential(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[data-sim-src="${src}"]`);
    if (existing && existing.dataset.loaded === "true") {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = `${src}?v=${SIMULADO_ASSETS_VERSION}`;
    script.async = false;
    script.dataset.simSrc = src;
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = () => reject(new Error(`Erro ao carregar ${src}`));
    document.head.appendChild(script);
  });
}

function wrapRegistryEntries(entries: SimuladoRegistryEntry[]): SimuladoRegistryEntry[] {
  return entries.map((entry) => ({
    ...entry,
    getData: () => normalizeSimuladoPayload(entry.getData()),
  }));
}

export async function loadSimuladosRegistry(): Promise<SimuladoRegistryEntry[]> {
  if (window.SIMULADOS_REGISTRY && window.SIMULADOS_REGISTRY.length > 0) {
    return wrapRegistryEntries(window.SIMULADOS_REGISTRY);
  }
  if (!simuladosPromise) {
    simuladosPromise = (async () => {
      for (const src of SIMULADO_SCRIPTS) {
        await loadScriptSequential(src);
      }
      return wrapRegistryEntries(window.SIMULADOS_REGISTRY || []);
    })();
  }
  return simuladosPromise;
}
