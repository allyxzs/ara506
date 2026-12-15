import { test } from "node:test";
import assert from "node:assert/strict";
import { brl, orcar, statusEtapa, subtotalMaterial, type Obra } from "../src/obra.ts";
import { obraDemo } from "../src/demo.ts";

test("orçamento por etapa e materiais da demo (quantidade × preço)", () => {
  const r = orcar(obraDemo());
  assert.deepEqual(
    r.etapas.map((e) => [e.custoMateriais, e.maoDeObra, e.previsto]),
    [
      [1000, 1800, 2800],
      [2880, 3500, 6380],
      [3300, 4200, 7500],
      [4494, 3800, 8294],
      [2000, 2600, 4600],
      [15800, 5400, 21200],
    ],
  );
  // Cimento 30 sacos × R$ 38,00; blocos 800 un × R$ 1,80.
  assert.equal(r.etapas[2].materiais[0].subtotal, 1140);
  assert.equal(r.etapas[2].materiais[2].subtotal, 1440);
  assert.equal(subtotalMaterial({ nome: "Areia", unidade: "m³", quantidade: 2.5, precoUnitario: 180 }), 450);
});

test("totais, avanço ponderado e projeção da demo", () => {
  const r = orcar(obraDemo());
  assert.equal(r.totalMateriais, 29474);
  assert.equal(r.totalMaoDeObra, 21300);
  assert.equal(r.totalPrevisto, 50774);
  assert.equal(r.totalRealizado, 14900);
  // (2800·100 + 6380·100 + 7500·60 + 8294·25) / 50774 = 31,0%
  assert.equal(r.avancoPercentual, 31);
  assert.equal(r.custoEsperadoAteAqui, 15753.5);
  assert.equal(r.projecaoCustoFinal, 49920.5);
  assert.equal(r.etapas[5].pesoPercentual, 41.8);
});

test("previsto × realizado: desvio total e proporcional", () => {
  const r = orcar(obraDemo());
  assert.equal(r.desvioTotal, -35874);
  assert.equal(r.desvioPercentual, -70.7);
  assert.equal(r.desvioProporcional, -853.5);
  assert.equal(r.desvioProporcionalPercentual, -5.4);
  // Demolição estourou R$ 100; hidráulica economizou R$ 280.
  assert.equal(r.etapas[0].desvio, 100);
  assert.equal(r.etapas[0].desvioProporcional, 100);
  assert.equal(r.etapas[1].desvio, -280);
  // Alvenaria a 60%: esperado R$ 4.500, realizado R$ 3.800 → −R$ 700.
  assert.equal(r.etapas[2].desvioProporcional, -700);
  assert.match(r.ressalva, /não substitui projeto, ART\/RRT/i);
});

test("status e próximas etapas em ordem", () => {
  const r = orcar(obraDemo());
  assert.deepEqual(
    r.etapas.map((e) => e.status),
    ["concluída", "concluída", "em andamento", "em andamento", "não iniciada", "não iniciada"],
  );
  assert.deepEqual(
    r.proximasEtapas.map((e) => e.ordem),
    [3, 4, 5, 6],
  );
  assert.equal(statusEtapa(0), "não iniciada");
  assert.equal(statusEtapa(1), "em andamento");
  assert.equal(statusEtapa(100), "concluída");
});

test("etapas fora de ordem são ordenadas; obra concluída não tem próximas", () => {
  const obra: Obra = {
    nome: "Muro", responsavel: "X", dataReferencia: "2026-12-15",
    etapas: [
      { nome: "Pintura do muro", ordem: 2, percentualConcluido: 100, maoDeObra: 500, custoRealizado: 900,
        materiais: [{ nome: "Tinta", unidade: "lata", quantidade: 1, precoUnitario: 400 }] },
      { nome: "Fundação", ordem: 1, percentualConcluido: 100, maoDeObra: 1000, custoRealizado: 1500,
        materiais: [{ nome: "Concreto", unidade: "m³", quantidade: 1, precoUnitario: 600 }] },
    ],
  };
  const r = orcar(obra);
  assert.deepEqual(r.etapas.map((e) => e.nome), ["Fundação", "Pintura do muro"]);
  assert.equal(r.avancoPercentual, 100);
  assert.equal(r.proximasEtapas.length, 0);
  assert.equal(r.projecaoCustoFinal, 2400);
});

test("validações rejeitam obra inválida", () => {
  const base = obraDemo();
  assert.throws(() => orcar({ ...base, etapas: [] }), /pelo menos uma etapa/);
  const pctRuim = structuredClone(base);
  pctRuim.etapas[0].percentualConcluido = 120;
  assert.throws(() => orcar(pctRuim), /fora de 0\.\.100/);
  const ordemRepetida = structuredClone(base);
  ordemRepetida.etapas[1].ordem = 1;
  assert.throws(() => orcar(ordemRepetida), /ordem repetida/);
  const qtdNegativa = structuredClone(base);
  qtdNegativa.etapas[0].materiais[0].quantidade = -1;
  assert.throws(() => orcar(qtdNegativa), /quantidade negativa/);
  const precoNegativo = structuredClone(base);
  precoNegativo.etapas[0].materiais[0].precoUnitario = -5;
  assert.throws(() => orcar(precoNegativo), /preço unitário negativo/);
});

test("formatação em reais, inclusive desvio negativo", () => {
  assert.equal(brl(50774), "R$ 50.774,00");
  assert.equal(brl(-853.5), "-R$ 853,50");
  assert.equal(brl(0), "R$ 0,00");
});
