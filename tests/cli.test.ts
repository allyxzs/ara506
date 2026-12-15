import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const bin = new URL("../bin/ara506", import.meta.url).pathname;
const exemplo = new URL("../exemplo/obra.json", import.meta.url).pathname;

test("CLI --version, demo, grafico e orcamento no exemplo", () => {
  assert.match(execFileSync(bin, ["--version"], { encoding: "utf-8" }), /ara506 1\.0\.0/);
  assert.match(execFileSync(bin, ["demo"], { encoding: "utf-8" }), /Construção & Reforma/);
  assert.match(execFileSync(bin, ["grafico"], { encoding: "utf-8" }), /<svg/);
  const resumo = JSON.parse(execFileSync(bin, ["orcamento", exemplo], { encoding: "utf-8" }));
  assert.equal(resumo.totalPrevisto, 50774);
  assert.equal(resumo.avancoPercentual, 31);
  assert.equal(resumo.proximasEtapas.length, 4);
});
