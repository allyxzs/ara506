import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";
import { obraDemo } from "../src/demo.ts";

let servidor: Server;
let base: string;

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  assert.ok(endereco && typeof endereco === "object");
  base = `http://127.0.0.1:${endereco.port}`;
});
after(() => servidor.close());

test("health e demo", async () => {
  const health = await (await fetch(`${base}/api/health`)).json();
  assert.deepEqual(health, { ok: true, agente: "ara506", porta: 5060 });
  const demo = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(demo.resumo.totalPrevisto, 50774);
  assert.equal(demo.resumo.avancoPercentual, 31);
  assert.equal(demo.obra.etapas.length, 6);
});

test("página é a prancha milimetrada com fita métrica e capacete", async () => {
  const html = await (await fetch(`${base}/`)).text();
  for (const trecho of ["Prancha da obra", "fita", "Capacete de obra amarelo", "Planta baixa", "COZINHA", "Prancha nº 506"]) {
    assert.ok(html.includes(trecho), `página sem ${trecho}`);
  }
});

test("POST /api/orcamento recalcula o avanço", async () => {
  const obra = obraDemo();
  obra.etapas[2].percentualConcluido = 100; // alvenaria pronta
  const r = await fetch(`${base}/api/orcamento`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(obra),
  });
  const resumo = await r.json();
  // (2800·100 + 6380·100 + 7500·100 + 8294·25) / 50774 = 36,9%
  assert.equal(resumo.avancoPercentual, 36.9);
  assert.deepEqual(resumo.proximasEtapas.map((e: { ordem: number }) => e.ordem), [4, 5, 6]);
});

test("POST inválido e rota desconhecida", async () => {
  const ruim = await fetch(`${base}/api/orcamento`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome: "X", responsavel: "Y", dataReferencia: "2026-12-15", etapas: [] }),
  });
  assert.equal(ruim.status, 400);
  assert.match((await ruim.json()).erro, /pelo menos uma etapa/);
  assert.equal((await fetch(`${base}/nada`)).status, 404);
});
