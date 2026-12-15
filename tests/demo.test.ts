import { test } from "node:test";
import assert from "node:assert/strict";
import { rodarDemo } from "../src/demo.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo determinística com valores conferidos", () => {
  const a = rodarDemo();
  assert.equal(a, rodarDemo());
  for (const trecho of [
    "referência 2026-12-15",
    "Avanço físico ponderado: 31,0% da obra",
    "Cimento: 30 saco × R$ 38,00 = R$ 1.140,00",
    "previsto R$ 50.774,00 · realizado R$ 14.900,00",
    "desvio proporcional -R$ 853,50 (-5,4%)",
    "Projeção de custo final (realizado + falta executar): R$ 49.920,50",
    "6. Marcenaria e acabamentos — não iniciada, 0% concluída, previsto R$ 21.200,00",
    "Não substitui projeto, ART/RRT",
  ]) {
    assert.ok(a.includes(trecho), `demo sem ${trecho}`);
  }
});

test("gráfico determinístico em papel milimetrado com fita métrica", () => {
  const g = graficoSVG();
  assert.equal(g, graficoSVG());
  assert.ok(g.startsWith("<svg"));
  for (const trecho of ["Alvenaria e reboco", "Avanço físico ponderado: 31,0%", "R$ 50.774,00", "#f2b705"]) {
    assert.ok(g.includes(trecho), `gráfico sem ${trecho}`);
  }
});
