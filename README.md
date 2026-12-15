# ARA 506 — Construção & Reforma

![Demonstração do ARA 506](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo do ARA 506">

**A prancha da sua obra em papel milimetrado: orçamento por etapa e por material, avanço ponderado na fita métrica e previsto × realizado — sem nuvem e sem chute.**

> ⚠️ **Ressalva importante:** o ARA 506 é uma ferramenta de **organização da obra**. Os preços, quantidades e percentuais são os que você informar. Ele **não substitui projeto, ART/RRT, vistoria nem o orçamento de um profissional habilitado** (engenheiro, arquiteto, mestre de obras).

Família ARA 5xx (Agentes de Domínio). Local e privado: roda em `127.0.0.1:5060`, TypeScript com tipos erasáveis no Node 22+ (type stripping nativo), zero dependências, sem CDN e sem mandar dado algum para fora da máquina. Não há integração com loja de material, banco ou IA — os números são os que você digita ou coloca no arquivo JSON.

## O que faz

- **Orçamento por etapa e materiais** — cada etapa lista seus materiais (`quantidade × preço unitário = subtotal`) mais a mão de obra prevista; o previsto da etapa é a soma dos dois.
- **Avanço físico ponderado** — o % da obra não é média simples: cada etapa pesa pelo seu custo previsto, `Σ (previsto × % concluído) ÷ total previsto`. Terminar a marcenaria (41,8% do orçamento da demo) avança muito mais que terminar a demolição (5,5%).
- **Previsto × realizado e desvio** — desvio total (`realizado − previsto`) e **desvio proporcional** (`realizado − esperado para o avanço atual`): é ele que diz se você está gastando acima ou abaixo do ritmo, mesmo com a obra pela metade.
- **Projeção de custo final** — realizado até aqui + previsto do que falta executar em cada etapa.
- **Próximas etapas** — as não concluídas (em andamento e não iniciadas), na ordem da obra, com status e previsto.
- **Prancha web em papel milimetrado** — grade fina azul, planta baixa cotada com hachura e arco de porta, fita métrica amarela marcando o avanço no topo, capacete amarelo, carimbo "Prancha nº 506" e controles deslizantes por etapa que recalculam tudo pela API local. Clique numa etapa para ver a lista de materiais dela.
- **Gráfico SVG** gerado pelo próprio código (comando `grafico`), determinístico byte a byte: previsto × realizado por etapa sobre a grade milimetrada, com a fita do avanço no rodapé.

## Exemplo conferido (demo)

`./bin/ara506 demo` usa dados fictícios fixos (reforma de cozinha e banheiro, referência 2026-12-15) e imprime:

```text
ARA 506 — Construção & Reforma (demo local, dados fictícios)
Obra: Reforma da cozinha e do banheiro · Responsável de exemplo · referência 2026-12-15
Avanço físico ponderado: 31,0% da obra
Etapas (previsto = materiais + mão de obra):
  1. Demolição e preparo          concluída     100% · previsto  R$ 2.800,00 · realizado  R$ 2.900,00 · peso 5,5%
  2. Hidráulica e elétrica        concluída     100% · previsto  R$ 6.380,00 · realizado  R$ 6.100,00 · peso 12,6%
  3. Alvenaria e reboco           em andamento   60% · previsto  R$ 7.500,00 · realizado  R$ 3.800,00 · peso 14,8%
  4. Revestimento e piso          em andamento   25% · previsto  R$ 8.294,00 · realizado  R$ 2.100,00 · peso 16,3%
  5. Pintura                      não iniciada    0% · previsto  R$ 4.600,00 · realizado      R$ 0,00 · peso 9,1%
  6. Marcenaria e acabamentos     não iniciada    0% · previsto R$ 21.200,00 · realizado      R$ 0,00 · peso 41,8%
Materiais da etapa em andamento (Alvenaria e reboco):
  Cimento: 30 saco × R$ 38,00 = R$ 1.140,00
  Areia lavada: 4 m³ × R$ 180,00 = R$ 720,00
  Blocos cerâmicos: 800 un × R$ 1,80 = R$ 1.440,00
Totais: materiais R$ 29.474,00 · mão de obra R$ 21.300,00 · previsto R$ 50.774,00 · realizado R$ 14.900,00
Desvio total: -R$ 35.874,00 (-70,7% do previsto) · esperado até aqui R$ 15.753,50 · desvio proporcional -R$ 853,50 (-5,4%)
Projeção de custo final (realizado + falta executar): R$ 49.920,50
Próximas etapas:
  3. Alvenaria e reboco — em andamento, 60% concluída, previsto R$ 7.500,00
  4. Revestimento e piso — em andamento, 25% concluída, previsto R$ 8.294,00
  5. Pintura — não iniciada, 0% concluída, previsto R$ 4.600,00
  6. Marcenaria e acabamentos — não iniciada, 0% concluída, previsto R$ 21.200,00
```

Repare no desvio proporcional: faltam gastar R$ 35.874,00 do previsto total, mas para os 31,0% já executados o esperado era R$ 15.753,50 e foram gastos R$ 14.900,00 — ou seja, a obra está R$ 853,50 (5,4%) **abaixo** do ritmo, e a projeção final (R$ 49.920,50) fica abaixo do orçamento inicial.

![Prancha do ARA 506](assets/print.png)

![Gráfico gerado pelo próprio ARA 506](assets/grafico.svg)

## Como rodar

Requer Node 22.18+ (zero dependências, sem build).

```bash
./bin/ara506 demo                           # demonstração determinística offline
./bin/ara506 orcamento exemplo/obra.json    # orça sua obra JSON e imprime o resumo
./bin/ara506 grafico > assets/grafico.svg   # regenera o gráfico
./bin/ara506 serve                          # http://127.0.0.1:5060
./bin/ara506 --version
```

O formato do arquivo está em [`exemplo/obra.json`](exemplo/obra.json): `nome`, `responsavel`, `dataReferencia` e `etapas[]`, cada uma com `nome`, `ordem`, `percentualConcluido` (0–100), `maoDeObra`, `custoRealizado` e `materiais[]` (`nome`, `unidade`, `quantidade`, `precoUnitario`). Etapas fora de ordem no arquivo são ordenadas pelo campo `ordem`; ordem repetida, percentual fora de 0–100 e valores negativos são rejeitados com erro claro.

## Interface web e API JSON

`./bin/ara506 serve` sobe só em localhost (`127.0.0.1:5060`):

| Rota | O que devolve |
|---|---|
| `GET /` | prancha milimetrada com planta cotada, fita métrica e capacete |
| `GET /api/health` | `{"ok":true,"agente":"ara506","porta":5060}` |
| `GET /api/demo` | obra e resumo JSON da demo |
| `POST /api/orcamento` | obra JSON → resumo (etapas, totais, avanço ponderado, desvios, projeção, próximas etapas) |

Na página, arrastar o controle de avanço de uma etapa envia a obra atualizada para `POST /api/orcamento` e redesenha fita, quantitativos e próximas etapas com a resposta.

## Testes

```bash
make test    # node --test tests/*.test.ts
make check   # testes + gráfico com diff byte a byte + demo + orcamento no exemplo
make assets  # regenera print.png e demo.gif (Python + PIL)
```

Os testes (14) cobrem o orçamento por etapa/material da demo (cimento 30 × R$ 38,00 = R$ 1.140,00), totais (previsto R$ 50.774,00), avanço ponderado (31,0%), desvios total e proporcional (−R$ 853,50, −5,4%), projeção (R$ 49.920,50), status e próximas etapas, ordenação, validações, formatação em reais, demo e gráfico determinísticos, servidor (`/api/health`, `/api/demo`, `/api/orcamento`, página, erros) e CLI. O CI (`.github/workflows/ci.yml`, ubuntu-24.04) roda testes, demo, gráfico com diff e o comando `orcamento` no exemplo.

## Privacidade

Tudo local: nenhum dado da obra sai da máquina, não há conta, telemetria nem rede externa. O servidor escuta apenas em `127.0.0.1`. Seus arquivos JSON ficam onde você os guardar — proteja-os como protegeria a prancha de papel.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
