// ARA 506 — Construção & Reforma: orçamentos, etapas da obra e materiais.
import { readFileSync } from "node:fs";
import { orcar, type Obra } from "./obra.ts";
import { rodarDemo } from "./demo.ts";
import { graficoSVG } from "./grafico.ts";
import { servir } from "./servidor.ts";

export const VERSAO = "1.0.0";

const USO = `ARA 506 — Construção & Reforma (local e privado)
Uso:
  ara506 demo                                   demonstração determinística offline
  ara506 orcamento arquivo.json                 orça uma obra JSON (exemplo/obra.json)
  ara506 grafico                                gráfico SVG no stdout
  ara506 serve                                  interface web em http://127.0.0.1:5060
  ara506 --version | --help
Ressalva: organização da obra apenas; não substitui projeto, ART/RRT nem
o orçamento de um profissional habilitado.
`;

export function executar(args: string[]): void {
  const [comando, ...resto] = args;
  switch (comando) {
    case undefined:
    case "--help":
    case "-h":
    case "help":
      process.stdout.write(USO);
      break;
    case "--version":
    case "version":
      console.log("ara506", VERSAO);
      break;
    case "demo":
      process.stdout.write(rodarDemo());
      break;
    case "grafico":
      process.stdout.write(graficoSVG());
      break;
    case "orcamento": {
      if (!resto[0]) throw new Error("uso: ara506 orcamento arquivo.json");
      const obra = JSON.parse(readFileSync(resto[0], "utf-8")) as Obra;
      console.log(JSON.stringify(orcar(obra), null, 2));
      break;
    }
    case "serve":
      servir();
      break;
    default:
      process.stdout.write(USO);
      process.exitCode = 2;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    executar(process.argv.slice(2));
  } catch (e) {
    console.error("erro:", e instanceof Error ? e.message : e);
    process.exit(1);
  }
}
