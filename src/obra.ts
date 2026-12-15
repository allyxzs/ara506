// ARA 506 — Construção & Reforma. Núcleo local e determinístico: orçamento
// por etapa e por material (quantidade × preço unitário), avanço físico
// ponderado pelo custo previsto de cada etapa, previsto × realizado com
// desvio (total e proporcional ao avanço) e próximas etapas em ordem.
// É conta de organização da obra: não substitui projeto, ART/RRT nem o
// orçamento de um profissional habilitado.

export interface Material {
  nome: string;
  unidade: string; // "saco", "m²", "un", "m", "lote"…
  quantidade: number;
  precoUnitario: number; // R$ por unidade
}

export interface Etapa {
  nome: string;
  ordem: number; // posição na sequência da obra (1, 2, 3…)
  percentualConcluido: number; // avanço físico da etapa, 0..100
  maoDeObra: number; // custo previsto de mão de obra, R$
  custoRealizado: number; // quanto já foi gasto nesta etapa, R$
  materiais: Material[];
}

export interface Obra {
  nome: string;
  responsavel: string;
  dataReferencia: string; // "2026-12-15"
  etapas: Etapa[];
}

export type StatusEtapa = "concluída" | "em andamento" | "não iniciada";

export interface MaterialResumo extends Material {
  subtotal: number; // quantidade × precoUnitario
}

export interface EtapaResumo {
  nome: string;
  ordem: number;
  percentualConcluido: number;
  status: StatusEtapa;
  materiais: MaterialResumo[];
  custoMateriais: number;
  maoDeObra: number;
  previsto: number; // materiais + mão de obra
  realizado: number;
  /** realizado − previsto total da etapa (negativo = ainda falta gastar). */
  desvio: number;
  /** realizado − previsto proporcional ao avanço: quanto se gastou a mais
   *  (positivo) ou a menos (negativo) do que o esperado até aqui. */
  desvioProporcional: number;
  /** Peso da etapa no orçamento total, em %. */
  pesoPercentual: number;
}

export interface ResumoObra {
  nome: string;
  responsavel: string;
  dataReferencia: string;
  etapas: EtapaResumo[]; // ordenadas por `ordem`
  totalMateriais: number;
  totalMaoDeObra: number;
  totalPrevisto: number;
  totalRealizado: number;
  /** realizado − previsto total. */
  desvioTotal: number;
  desvioPercentual: number; // desvioTotal ÷ totalPrevisto, em %
  /** Quanto o avanço atual "deveria" ter custado: Σ previsto × avanço. */
  custoEsperadoAteAqui: number;
  /** realizado − esperado até aqui (positivo = gastando acima do ritmo). */
  desvioProporcional: number;
  desvioProporcionalPercentual: number;
  /** Avanço físico ponderado: Σ (previsto × % concluído) ÷ total previsto. */
  avancoPercentual: number;
  /** realizado + previsto do que falta executar em cada etapa. */
  projecaoCustoFinal: number;
  /** Etapas não concluídas (em andamento e não iniciadas), na ordem da obra. */
  proximasEtapas: { nome: string; ordem: number; status: StatusEtapa; percentualConcluido: number; previsto: number }[];
  ressalva: string;
}

export const RESSALVA =
  "Organização da obra apenas: os preços e quantidades são os que você informar. Não substitui projeto, ART/RRT, vistoria nem o orçamento de um profissional habilitado.";

const r2 = (v: number): number => Math.round(v * 100) / 100;
const r1 = (v: number): number => Math.round(v * 10) / 10;

export function subtotalMaterial(m: Material): number {
  if (!m.nome.trim()) throw new Error("material sem nome");
  if (m.quantidade < 0) throw new Error(`quantidade negativa em "${m.nome}"`);
  if (m.precoUnitario < 0) throw new Error(`preço unitário negativo em "${m.nome}"`);
  return r2(m.quantidade * m.precoUnitario);
}

export function statusEtapa(percentualConcluido: number): StatusEtapa {
  if (percentualConcluido >= 100) return "concluída";
  if (percentualConcluido > 0) return "em andamento";
  return "não iniciada";
}

function validarEtapa(e: Etapa): void {
  if (!e.nome.trim()) throw new Error("etapa sem nome");
  if (!Number.isInteger(e.ordem) || e.ordem < 1) throw new Error(`ordem inválida na etapa "${e.nome}": ${e.ordem}`);
  if (e.percentualConcluido < 0 || e.percentualConcluido > 100) {
    throw new Error(`percentual concluído fora de 0..100 na etapa "${e.nome}": ${e.percentualConcluido}`);
  }
  if (e.maoDeObra < 0) throw new Error(`mão de obra negativa na etapa "${e.nome}"`);
  if (e.custoRealizado < 0) throw new Error(`custo realizado negativo na etapa "${e.nome}"`);
}

export function orcar(obra: Obra): ResumoObra {
  if (!obra.nome.trim()) throw new Error("obra sem nome");
  if (!obra.etapas || obra.etapas.length === 0) throw new Error("a obra precisa de pelo menos uma etapa");
  const ordens = new Set<number>();
  for (const e of obra.etapas) {
    validarEtapa(e);
    if (ordens.has(e.ordem)) throw new Error(`ordem repetida na obra: ${e.ordem} ("${e.nome}")`);
    ordens.add(e.ordem);
  }

  const ordenadas = [...obra.etapas].sort((a, b) => a.ordem - b.ordem);
  const parciais = ordenadas.map((e) => {
    const materiais = e.materiais.map((m) => ({ ...m, subtotal: subtotalMaterial(m) }));
    const custoMateriais = r2(materiais.reduce((s, m) => s + m.subtotal, 0));
    const previsto = r2(custoMateriais + e.maoDeObra);
    return { e, materiais, custoMateriais, previsto };
  });

  const totalMateriais = r2(parciais.reduce((s, p) => s + p.custoMateriais, 0));
  const totalMaoDeObra = r2(parciais.reduce((s, p) => s + p.e.maoDeObra, 0));
  const totalPrevisto = r2(parciais.reduce((s, p) => s + p.previsto, 0));
  const totalRealizado = r2(parciais.reduce((s, p) => s + p.e.custoRealizado, 0));
  const custoEsperadoAteAqui = r2(
    parciais.reduce((s, p) => s + (p.previsto * p.e.percentualConcluido) / 100, 0),
  );
  const avancoPercentual =
    totalPrevisto > 0 ? r1((custoEsperadoAteAqui / totalPrevisto) * 100) : 0;
  const projecaoCustoFinal = r2(
    totalRealizado +
      parciais.reduce((s, p) => s + (p.previsto * (100 - p.e.percentualConcluido)) / 100, 0),
  );

  const etapas: EtapaResumo[] = parciais.map(({ e, materiais, custoMateriais, previsto }) => ({
    nome: e.nome,
    ordem: e.ordem,
    percentualConcluido: e.percentualConcluido,
    status: statusEtapa(e.percentualConcluido),
    materiais,
    custoMateriais,
    maoDeObra: r2(e.maoDeObra),
    previsto,
    realizado: r2(e.custoRealizado),
    desvio: r2(e.custoRealizado - previsto),
    desvioProporcional: r2(e.custoRealizado - (previsto * e.percentualConcluido) / 100),
    pesoPercentual: totalPrevisto > 0 ? r1((previsto / totalPrevisto) * 100) : 0,
  }));

  const desvioTotal = r2(totalRealizado - totalPrevisto);
  const desvioProporcional = r2(totalRealizado - custoEsperadoAteAqui);
  return {
    nome: obra.nome,
    responsavel: obra.responsavel,
    dataReferencia: obra.dataReferencia,
    etapas,
    totalMateriais,
    totalMaoDeObra,
    totalPrevisto,
    totalRealizado,
    desvioTotal,
    desvioPercentual: totalPrevisto > 0 ? r1((desvioTotal / totalPrevisto) * 100) : 0,
    custoEsperadoAteAqui,
    desvioProporcional,
    desvioProporcionalPercentual:
      custoEsperadoAteAqui > 0 ? r1((desvioProporcional / custoEsperadoAteAqui) * 100) : 0,
    avancoPercentual,
    projecaoCustoFinal,
    proximasEtapas: etapas
      .filter((e) => e.status !== "concluída")
      .map((e) => ({
        nome: e.nome,
        ordem: e.ordem,
        status: e.status,
        percentualConcluido: e.percentualConcluido,
        previsto: e.previsto,
      })),
    ressalva: RESSALVA,
  };
}

export const brl = (v: number): string =>
  (v < 0 ? "-R$ " : "R$ ") +
  Math.abs(v).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export const pct = (v: number): string => v.toFixed(1).replace(".", ",") + "%";
