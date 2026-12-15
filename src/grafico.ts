import { brl, orcar, pct } from "./obra.ts";
import { obraDemo } from "./demo.ts";

// Gráfico determinístico gerado pelo próprio código, desenhado como folha de
// papel milimetrado: grade fina, previsto × realizado por etapa e o avanço
// ponderado marcado na fita métrica do rodapé.
export function graficoSVG(): string {
  const r = orcar(obraDemo());
  const maior = Math.max(...r.etapas.map((e) => e.previsto));
  const partes: string[] = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="820" height="500" viewBox="0 0 820 500" role="img" aria-label="Orçamento da demo do ARA 506">',
    '<rect width="820" height="500" fill="#f7f3e3"/>',
  ];
  for (let x = 20; x < 820; x += 20) {
    partes.push(`<line x1="${x}" y1="0" x2="${x}" y2="500" stroke="${x % 100 === 0 ? "#9db8c6" : "#d7e2e8"}" stroke-width="1"/>`);
  }
  for (let y = 20; y < 500; y += 20) {
    partes.push(`<line x1="0" y1="${y}" x2="820" y2="${y}" stroke="${y % 100 === 0 ? "#9db8c6" : "#d7e2e8"}" stroke-width="1"/>`);
  }
  partes.push(
    '<text x="40" y="48" font-family="Courier New,monospace" font-size="25" font-weight="bold" fill="#23404f">ARA 506 — Construção &amp; Reforma</text>',
    `<text x="40" y="74" font-family="Courier New,monospace" font-size="14" fill="#4c6675">${r.nome} · dados fictícios da demo · avanço ${pct(r.avancoPercentual)}</text>`,
    '<rect x="40" y="88" width="18" height="10" fill="#8fb0c0"/><text x="64" y="97" font-family="Courier New,monospace" font-size="13" fill="#23404f">previsto</text>',
    '<rect x="150" y="88" width="18" height="10" fill="#d96c27"/><text x="174" y="97" font-family="Courier New,monospace" font-size="13" fill="#23404f">realizado</text>',
  );
  let y = 118;
  for (const e of r.etapas) {
    const larguraPrevisto = Math.round((e.previsto / maior) * 330);
    const larguraRealizado = Math.round((e.realizado / maior) * 330);
    partes.push(`<text x="40" y="${y + 13}" font-family="Courier New,monospace" font-size="14" fill="#23404f">${e.ordem}. ${e.nome}</text>`);
    partes.push(`<rect x="300" y="${y}" width="${larguraPrevisto}" height="9" fill="#8fb0c0"/>`);
    partes.push(`<rect x="300" y="${y + 11}" width="${larguraRealizado}" height="9" fill="#d96c27"/>`);
    partes.push(`<text x="645" y="${y + 13}" font-family="Courier New,monospace" font-size="13" fill="#23404f">${brl(e.previsto)} · ${e.percentualConcluido}%</text>`);
    y += 42;
  }
  // Fita métrica do avanço: faixa amarela com marcas a cada 10%.
  const fitaY = y + 14;
  partes.push(`<text x="40" y="${fitaY - 8}" font-family="Courier New,monospace" font-size="15" font-weight="bold" fill="#23404f">Avanço físico ponderado: ${pct(r.avancoPercentual)}</text>`);
  partes.push(`<rect x="40" y="${fitaY}" width="740" height="30" fill="#f2b705" stroke="#8a6d00" stroke-width="2"/>`);
  partes.push(`<rect x="40" y="${fitaY}" width="${Math.round(7.4 * r.avancoPercentual)}" height="30" fill="#d96c27"/>`);
  for (let i = 0; i <= 10; i++) {
    const x = 40 + i * 74;
    partes.push(`<line x1="${x}" y1="${fitaY}" x2="${x}" y2="${fitaY + 12}" stroke="#5c4a00" stroke-width="2"/>`);
    partes.push(`<text x="${x + 3}" y="${fitaY + 25}" font-family="Courier New,monospace" font-size="11" fill="#5c4a00">${i * 10}</text>`);
  }
  partes.push(
    `<text x="40" y="${fitaY + 58}" font-family="Courier New,monospace" font-size="13" fill="#4c6675">Previsto ${brl(r.totalPrevisto)} · realizado ${brl(r.totalRealizado)} · projeção final ${brl(r.projecaoCustoFinal)}. Gráfico gerado pelo próprio ARA 506 (comando grafico).</text>`,
    "</svg>",
  );
  return partes.join("\n") + "\n";
}
