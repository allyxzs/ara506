import { brl, orcar, pct, type Obra } from "./obra.ts";

// Dados fictícios e fixos da demo (offline, determinística): reforma de
// cozinha e banheiro, data de referência fixa em 2026-12-15.
export function obraDemo(): Obra {
  return {
    nome: "Reforma da cozinha e do banheiro",
    responsavel: "Responsável de exemplo",
    dataReferencia: "2026-12-15",
    etapas: [
      {
        nome: "Demolição e preparo", ordem: 1, percentualConcluido: 100,
        maoDeObra: 1800, custoRealizado: 2900,
        materiais: [
          { nome: "Caçamba de entulho", unidade: "un", quantidade: 2, precoUnitario: 450 },
          { nome: "Sacos de ráfia", unidade: "un", quantidade: 40, precoUnitario: 2.5 },
        ],
      },
      {
        nome: "Hidráulica e elétrica", ordem: 2, percentualConcluido: 100,
        maoDeObra: 3500, custoRealizado: 6100,
        materiais: [
          { nome: "Tubos e conexões", unidade: "lote", quantidade: 1, precoUnitario: 1800 },
          { nome: "Fios e cabos", unidade: "m", quantidade: 120, precoUnitario: 6 },
          { nome: "Disjuntores", unidade: "un", quantidade: 8, precoUnitario: 45 },
        ],
      },
      {
        nome: "Alvenaria e reboco", ordem: 3, percentualConcluido: 60,
        maoDeObra: 4200, custoRealizado: 3800,
        materiais: [
          { nome: "Cimento", unidade: "saco", quantidade: 30, precoUnitario: 38 },
          { nome: "Areia lavada", unidade: "m³", quantidade: 4, precoUnitario: 180 },
          { nome: "Blocos cerâmicos", unidade: "un", quantidade: 800, precoUnitario: 1.8 },
        ],
      },
      {
        nome: "Revestimento e piso", ordem: 4, percentualConcluido: 25,
        maoDeObra: 3800, custoRealizado: 2100,
        materiais: [
          { nome: "Porcelanato", unidade: "m²", quantidade: 42, precoUnitario: 89 },
          { nome: "Argamassa", unidade: "saco", quantidade: 18, precoUnitario: 32 },
          { nome: "Rejunte", unidade: "kg", quantidade: 10, precoUnitario: 18 },
        ],
      },
      {
        nome: "Pintura", ordem: 5, percentualConcluido: 0,
        maoDeObra: 2600, custoRealizado: 0,
        materiais: [
          { nome: "Tinta acrílica", unidade: "lata", quantidade: 3, precoUnitario: 420 },
          { nome: "Massa corrida", unidade: "balde", quantidade: 6, precoUnitario: 85 },
          { nome: "Lixas, fitas e rolos", unidade: "lote", quantidade: 1, precoUnitario: 230 },
        ],
      },
      {
        nome: "Marcenaria e acabamentos", ordem: 6, percentualConcluido: 0,
        maoDeObra: 5400, custoRealizado: 0,
        materiais: [
          { nome: "Armários planejados", unidade: "conjunto", quantidade: 1, precoUnitario: 9800 },
          { nome: "Bancada de granito", unidade: "un", quantidade: 1, precoUnitario: 3400 },
          { nome: "Louças e metais", unidade: "lote", quantidade: 1, precoUnitario: 2600 },
        ],
      },
    ],
  };
}

export function rodarDemo(): string {
  const r = orcar(obraDemo());
  const linhas: string[] = [
    "ARA 506 — Construção & Reforma (demo local, dados fictícios)",
    `Obra: ${r.nome} · ${r.responsavel} · referência ${r.dataReferencia}`,
    `Avanço físico ponderado: ${pct(r.avancoPercentual)} da obra`,
    "Etapas (previsto = materiais + mão de obra):",
    ...r.etapas.map(
      (e) =>
        `  ${e.ordem}. ${e.nome.padEnd(28)} ${e.status.padEnd(13)} ${String(e.percentualConcluido).padStart(3)}% · previsto ${brl(e.previsto).padStart(12)} · realizado ${brl(e.realizado).padStart(12)} · peso ${pct(e.pesoPercentual)}`,
    ),
    "Materiais da etapa em andamento (Alvenaria e reboco):",
    ...r.etapas[2].materiais.map(
      (m) => `  ${m.nome}: ${m.quantidade} ${m.unidade} × ${brl(m.precoUnitario)} = ${brl(m.subtotal)}`,
    ),
    `Totais: materiais ${brl(r.totalMateriais)} · mão de obra ${brl(r.totalMaoDeObra)} · previsto ${brl(r.totalPrevisto)} · realizado ${brl(r.totalRealizado)}`,
    `Desvio total: ${brl(r.desvioTotal)} (${pct(r.desvioPercentual)} do previsto) · esperado até aqui ${brl(r.custoEsperadoAteAqui)} · desvio proporcional ${brl(r.desvioProporcional)} (${pct(r.desvioProporcionalPercentual)})`,
    `Projeção de custo final (realizado + falta executar): ${brl(r.projecaoCustoFinal)}`,
    "Próximas etapas:",
    ...r.proximasEtapas.map(
      (e) => `  ${e.ordem}. ${e.nome} — ${e.status}, ${e.percentualConcluido}% concluída, previsto ${brl(e.previsto)}`,
    ),
    `Ressalva: ${r.ressalva}`,
  ];
  return linhas.join("\n") + "\n";
}
