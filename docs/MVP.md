# MVP — Calculadora

> Criado em 31/10/2026. Revisto em 16/11/2026 contra a régua de `engenharia/arquitetura/padroes.md` (plano em `docs/PLANO-DE-ACAO.md`, seção "Ciclo de 16/11/2026"). Critério 9 revisto em 16/11/2026, 12:00, com os alertas do Dependabot ligados, e às 14:58, com os alertas de desenvolvimento aceitos na ADR-004.

**Nível:** Estudo (N1). Os critérios 5 e 7 não se aplicam e saem da conta.

**Resumo:** 10 de 10 aplicáveis atendidos

**Finalizado:** sim, desde 25/12/2026: todos os 10 critérios aplicáveis estão em "Atende". O critério 9 tinha voltado a Parcial em 21/12/2026, por alertas do Dependabot sem decisão. Dos 11, 6 foram corrigidos e 5 aceitos em 25/12/2026, na [ADR-005](adr/ADR-005-alertas-de-desenvolvimento-de-dezembro.md). O caminho até aqui está no "Histórico".

## Problema e hipótese

**Problema e público:** quem estuda React, e quem avalia o autor, vê uma calculadora web acessível, sem `eval`, com a regra numa máquina de estados testável.

**Hipótese:** acreditamos que uma pessoa, sem instrução, faz uma conta com dois operadores e copia o resultado, só com o mouse ou só com o teclado, nos dois temas.

**Meta:** o percurso completo (conta, cópia, erro de divisão por zero, Tab, Esc) passa no navegador, com zero violações do axe (WCAG 2.2 AA) nos temas Vivo e Dark.

**Saberemos quando:** o job `e2e` do CI (`e2e/fluxo.e2e.js`, Playwright no Chromium) passar com os 5 testes, sem `skipped`.

## 1. Critérios (16/11/2026)

| # | Critério | Situação | Evidência (comando, data e resultado) |
|---|---|---|---|
| 1 | Problema e público claros | Atende | Frase em "Problema e hipótese" (16/11/2026) |
| 2 | Hipótese a validar | Atende | Hipótese, meta e "saberemos quando" acima (16/11/2026) |
| 3 | Fluxo principal completo | Atende | `npm run build && npm run test:e2e` em 16/11/2026: 5 passed no Chromium (conta pelo mouse e pelo teclado, cópia, erro). Job `e2e` verde no CI do PR #35, [run 43802742117](https://github.com/douglasabnovato/calculadora/actions/runs/43802742117) (16/11/2026) |
| 4 | Escopo enxuto | Atende | Seção 3, "Fora do MVP" (16/11/2026) |
| 5 | Medição de uso | Não se aplica (N1) | — |
| 6 | Falhas tratadas | Atende | `CI=true npm test -- --watchAll=false` em 16/11/2026: 51 passed. Divisão por zero e estouro com `role=alert`; `%` e `±` ignorados em erro (`calculator.test.js`); cópia sem Clipboard API ou com permissão negada mostra erro claro (`clipboard.test.js`, `Calculator.test.js` e o 5º teste do `fluxo.e2e.js`). Sem rede nem lista: não há carregamento a tratar |
| 7 | Desempenho aceitável | Não se aplica (N1) | Registro antigo: mediana de LCP de 1,68 s no site publicado em 02/11/2026 |
| 8 | Acessibilidade básica | Atende | `npm run test:e2e` em 16/11/2026: axe (WCAG 2.2 AA) sem violações nos temas Vivo e Dark, no erro, em 1280 px; Tab chega ao botão de tema, ao "Copiar resultado" e à tecla AC, e o teste mede o contorno de foco nos três (pelo menos 2 px; o CSS usa 3 px); Esc limpa. O axe achou `label-content-name-mismatch` na tecla AC, corrigido no ciclo. Job `e2e` verde no [run 43802742117](https://github.com/douglasabnovato/calculadora/actions/runs/43802742117) |
| 9 | Segurança e conformidade | Atende | Em 25/12/2026: 30 alertas abertos do Dependabot, todos de desenvolvimento e todos com decisão: 24 aceitos (19 na ADR-004 e 5 na [ADR-005](adr/ADR-005-alertas-de-desenvolvimento-de-dezembro.md): nº 66, 76, 79, 82 e 84) e 6 corrigidos no `package-lock.json` (nº 60, 61, 64, 71, 77 e 87), que fecham quando ele chegar à `main`. Os 11 de dezembro: `http-proxy-middleware` (nº 60); `cross-spawn` (nº 61, 77); `terser` (nº 64); `websocket-driver` (nº 66, crítico); `node-forge` (nº 71); `webpack-dev-middleware` (nº 76); `css-what` (nº 79); `domutils` (nº 82, 84); `postcss-selector-parser` (nº 87). `gh api "repos/douglasabnovato/calculadora/dependabot/alerts?state=open&per_page=100"`, 25/12/2026, 16h15. Nenhum dos 11 chega ao site: `npm ls` desses pacotes com `--omit=dev` deu `(empty)`, e `npm audit --omit=dev --package-lock-only` deu 0 vulnerabilidades (25/12/2026). Antes, "Atende": `gh api "repos/douglasabnovato/calculadora/dependabot/alerts?state=open&per_page=100"`, 16/11/2026, 14:58: 51 alertas abertos, todos de desenvolvimento. 30 corrigidos na sprint-19 (PR #39); fecham no merge na principal (conferido contra o lockfile da sprint: nenhuma versão vulnerável restante nesses 30). 21 presos ao `react-scripts` 5.0.1 aceitos na [ADR-004](adr/ADR-004-alertas-de-desenvolvimento-aceitos.md): `npm ls` desses pacotes com `--omit=dev` deu `(empty)`. 0 sem decisão. `npm audit --omit=dev --package-lock-only`, 16/11/2026: 0 vulnerabilidades (nada disso vai para o site). Sem dados pessoais, sem segredo, sem `eval`. A migração para o Vite (#22) tira os alertas do `react-scripts` de vez |
| 10 | Entrega confiável | Atende | `gh api repos/douglasabnovato/calculadora/rulesets/26932504` em 25/12/2026, 16h29: `principal-protegida` ativo, com `pull_request`, `non_fast_forward`, `deletion` e os checks `raiz` e `e2e` obrigatórios (o `e2e` entrou às 16h24 desse dia). CI em PR e push para `main` e `developer/**`. Melhoria: Netlify esperar o run da `main` (#18) |
| 11 | Testes dos fluxos críticos | Atende | Jobs `raiz` (51 testes Jest) e `e2e` (5 testes Playwright) no CI, verdes no [run 43802742117](https://github.com/douglasabnovato/calculadora/actions/runs/43802742117), sem `skip` no código (`grep -rn "skip" src e2e` sem resultado em 16/11/2026) |
| 12 | Documentação honesta | Atende | README reescrito em 25/12/2026, com print atual, licença com arquivo e uma lista só de próximos passos; comandos conferidos contra o `package.json` (`start`, `test`, `build`, `test:e2e`) em 25/12/2026; link publicado com HTTP 200 em 25/12/2026; `docs/DEPLOY.md` com o passo a passo |

## 2. Tarefas

| # | Tarefa | Situação |
|---|---|---|
| 1 | Corrigir o link da demo e tirar o log de testes do Git | Feito (02/11) |
| 2 | Régua N1, resumo batendo com a tabela | Feito (03/11) |
| 3 | Teclas `%` e `±`, com teclado `%` e `F9` | Feito (03/11) |
| 4 | CI nos PRs para `developer/**` | Feito (03/11) |
| 5 | `main` protegida pelo ruleset `principal-protegida` | Feito pelo responsável (10/11) |
| 6 | `react-scripts` em `devDependencies`; `npm audit --omit=dev` no CI | Feito (16/11) |
| 7 | Playwright com axe e teclado; job `e2e` | Feito (16/11, #21) |
| 8 | Copiar o resultado | Feito (16/11, #20) |
| 9 | `netlify.toml` e build hook opcional no CI | Feito (16/11); ligar é do responsável (#18) |

## 3. Fora do MVP

Memória e calculadora científica. Histórico das contas (#19) e migração para o Vite (#22) são próximos passos.

## Histórico

- 25/12/2026: 6 dos 11 alertas de dezembro corrigidos só no `package-lock.json`, sem versão maior (nº 60, 61, 64, 71, 77 e 87). Os outros 5 seguem aceitos na ADR-005. O critério 9 segue "Atende".
- 25/12/2026, 16h24: o responsável tornou o `e2e` obrigatório na `main` (#30) e ligou as atualizações de segurança do Dependabot (#31; `gh api repos/douglasabnovato/calculadora/automated-security-fixes`: `enabled: true`, `paused: false`). Nenhum critério muda.
- 25/12/2026: o responsável aceitou os 11 alertas sem decisão (os 8 de 21/12 e os nº 82, 84 e 87), todos de desenvolvimento, na ADR-005. 30 abertos, 30 com decisão. Critério 9: Parcial → Atende. Resumo: 9 → 10 de 10. Finalizado: não → sim. No mesmo dia, README reescrito, com o histórico em [HISTORICO.md](HISTORICO.md), prints atuais e arquivo LICENSE.
- 21/12/2026: 8 alertas abertos do Dependabot sem decisão (8 de desenvolvimento; 1 crítico). Critério 9: Atende → Parcial. Resumo: 10 → 9 de 10; Finalizado: sim → não. Os outros 19 abertos seguem cobertos pela ADR-004.
- 16/11/2026, 14:58: regra geral por ADR do responsável. Critério 9: Parcial → Atende (21 alertas de desenvolvimento aceitos na ADR-004; 30 corrigidos na sprint-19, PR #39; 0 sem decisão). Resumo 9 → 10 de 10. Finalizado: não → sim.
- 16/11/2026, 12:00: alertas do Dependabot ligados. Critério 9 segue Parcial, com motivo novo (21 alertas sem correção nem decisão, #38; 30 corrigidos só na sprint, PR #39). Finalizado: sim → não. Resumo segue 9 de 10.

- 03/11/2026: 9 de 10 declarados. A revisão de 16/11 mostrou que 2, 3, 8 e 9 não tinham a evidência da régua (hipótese sem meta; só jsdom, sem Playwright; Lighthouse manual, sem axe no CI; `npm audit --omit=dev` com 43 alertas), e que o 10 já tinha. Contagem honesta antes do ciclo: 6 de 10.
- 02/11/2026: build local, LCP de 3,35 s antes e 3,19 s depois; site publicado, mediana de 1,68 s. Lighthouse 12.8.2, perfil móvel simulado.
