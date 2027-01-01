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
| 6 | Falhas tratadas | Atende | `npm test` em 27/12/2026, com o Vitest: 51 passed. Divisão por zero e estouro com `role=alert`; `%` e `±` ignorados em erro (`calculator.test.js`); cópia sem Clipboard API ou com permissão negada mostra erro claro (`clipboard.test.js`, `Calculator.test.jsx` e o 5º teste do `fluxo.e2e.js`). Sem rede nem lista: não há carregamento a tratar |
| 7 | Desempenho aceitável | Não se aplica (N1) | Registro antigo: mediana de LCP de 1,68 s no site publicado em 02/11/2026 |
| 8 | Acessibilidade básica | Atende | `npm run test:e2e` em 16/11/2026: axe (WCAG 2.2 AA) sem violações nos temas Vivo e Dark, no erro, em 1280 px; Tab chega ao botão de tema, ao "Copiar resultado" e à tecla AC, e o teste mede o contorno de foco nos três (pelo menos 2 px; o CSS usa 3 px); Esc limpa. O axe achou `label-content-name-mismatch` na tecla AC, corrigido no ciclo. Job `e2e` verde no [run 43802742117](https://github.com/douglasabnovato/calculadora/actions/runs/43802742117) |
| 9 | Segurança e conformidade | Atende | `gh api "repos/douglasabnovato/calculadora/dependabot/alerts?state=open&per_page=100" --jq length` em 31/12/2026, às 21h02, na `main` (`38d6307`): 0 abertos. Os alertas de desenvolvimento, que vinham do `react-scripts`, fecharam como corrigidos às 19h29 desse dia, quando a troca pelo Vite chegou à `main` (PR #63, #22, [ADR-006](adr/ADR-006-vite-no-lugar-do-create-react-app.md)). O `npm ci` do CI, com os pacotes de desenvolvimento, deu 0 vulnerabilidades ([run 53048677845](https://github.com/douglasabnovato/calculadora/actions/runs/53048677845)). Nenhum alerta depende de aceite de risco; a ADR-004 e a ADR-005 ficam como registro. Sem dados pessoais, sem segredo, sem `eval` |
| 10 | Entrega confiável | Atende | `gh api repos/douglasabnovato/calculadora/rulesets/26932504` em 25/12/2026, 16h29: `principal-protegida` ativo, com `pull_request`, `non_fast_forward`, `deletion` e os checks `raiz` e `e2e` obrigatórios (o `e2e` entrou às 16h24 desse dia). CI em PR e push para `main` e `developer/**`. Melhoria: Netlify esperar o run da `main` (#18) |
| 11 | Testes dos fluxos críticos | Atende | Jobs `raiz` (51 testes, no Vitest desde 27/12/2026) e `e2e` (13 testes Playwright) no CI. `main`, 31/12/2026: 51 de 51 e 13 de 13 no [run 53048677845](https://github.com/douglasabnovato/calculadora/actions/runs/53048677845), sem `skip` no código (`grep -rn "skip" src e2e` sem resultado em 31/12/2026) |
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

Memória e calculadora científica. O histórico das contas (#19) é próximo passo.

## Histórico

- 31/12/2026: a troca pelo Vite chegou à `main` (PR #63), e os alertas do `react-scripts` fecharam: 0 abertos às 21h02. Nenhum critério muda.
- 27/12/2026: Vite no lugar do `react-scripts` (#22, ADR-006). Os 24 alertas abertos deixam de existir no `package-lock.json`. O critério 9 segue "Atende", agora sem depender de aceite.
- 25/12/2026: 6 dos 11 alertas de dezembro corrigidos só no `package-lock.json`, sem versão maior (nº 60, 61, 64, 71, 77 e 87). Os outros 5 seguem aceitos na ADR-005. O critério 9 segue "Atende".
- 25/12/2026, 16h24: o responsável tornou o `e2e` obrigatório na `main` (#30) e ligou as atualizações de segurança do Dependabot (#31; `gh api repos/douglasabnovato/calculadora/automated-security-fixes`: `enabled: true`, `paused: false`). Nenhum critério muda.
- 25/12/2026: o responsável aceitou os 11 alertas sem decisão (os 8 de 21/12 e os nº 82, 84 e 87), todos de desenvolvimento, na ADR-005. 30 abertos, 30 com decisão. Critério 9: Parcial → Atende. Resumo: 9 → 10 de 10. Finalizado: não → sim. No mesmo dia, README reescrito, com o histórico em [HISTORICO.md](HISTORICO.md), prints atuais e arquivo LICENSE.
- 21/12/2026: 8 alertas abertos do Dependabot sem decisão (8 de desenvolvimento; 1 crítico). Critério 9: Atende → Parcial. Resumo: 10 → 9 de 10; Finalizado: sim → não. Os outros 19 abertos seguem cobertos pela ADR-004.
- 16/11/2026, 14:58: regra geral por ADR do responsável. Critério 9: Parcial → Atende (21 alertas de desenvolvimento aceitos na ADR-004; 30 corrigidos na sprint-19, PR #39; 0 sem decisão). Resumo 9 → 10 de 10. Finalizado: não → sim.
- 16/11/2026, 12:00: alertas do Dependabot ligados. Critério 9 segue Parcial, com motivo novo (21 alertas sem correção nem decisão, #38; 30 corrigidos só na sprint, PR #39). Finalizado: sim → não. Resumo segue 9 de 10.

- 03/11/2026: 9 de 10 declarados. A revisão de 16/11 mostrou que 2, 3, 8 e 9 não tinham a evidência da régua (hipótese sem meta; só jsdom, sem Playwright; Lighthouse manual, sem axe no CI; `npm audit --omit=dev` com 43 alertas), e que o 10 já tinha. Contagem honesta antes do ciclo: 6 de 10.
- 02/11/2026: build local, LCP de 3,35 s antes e 3,19 s depois; site publicado, mediana de 1,68 s. Lighthouse 12.8.2, perfil móvel simulado.
