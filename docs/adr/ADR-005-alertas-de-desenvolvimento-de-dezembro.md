# ADR-005 — Alertas de desenvolvimento de dezembro: 6 corrigidos e 5 aceitos

- **Situação:** Aceita.
- **Data:** 25/12/2026.
- **Decisão do responsável:** aceite digitado por Douglas em 25/12/2026, às 16h08, na conversa com o Líder: "Aceitar os 11"
- **Revisão, no mesmo dia:** 6 dos 11 passaram a corrigidos, só no `package-lock.json`. O aceite vale para os outros 5: #66, #76, #79, #82 e #84.
- **Alcance:** só este repositório e só o registro. Os alertas não foram dispensados no GitHub.
- **Complementa:** a [ADR-004](ADR-004-alertas-de-desenvolvimento-aceitos.md), que cobre os alertas de 16/11/2026.

## Contexto

`gh api "repos/douglasabnovato/calculadora/dependabot/alerts?state=open&per_page=100"`, 25/12/2026, 16h15: 30 alertas abertos, todos com escopo de desenvolvimento. A ADR-004 cobre 19. Os outros 11 surgiram entre 02/12 e 23/12/2026.

Prova de que os 11 não chegam ao site, 25/12/2026, na sprint `9665652`:

- `npm ls css-what cross-spawn webpack-dev-middleware node-forge websocket-driver terser http-proxy-middleware domutils postcss-selector-parser --package-lock-only --omit=dev`: `(empty)`.
- No `package-lock.json`, toda versão desses pacotes tem `"dev": true`.
- `npm audit --omit=dev --package-lock-only`: `found 0 vulnerabilities`.
- O mapa do JavaScript publicado (`main.eb7712ec.js.map`) lista 21 arquivos: `react`, `react-dom`, `scheduler`, o carregador do webpack e o código do projeto. Nenhum é dos 11.

## Alertas

| Alerta | Pacote (versão) | Severidade | Corrigido em | Onde roda |
|---|---|---|---|---|
| #60 | `http-proxy-middleware` 2.0.10 | média | 2.0.11 | Só no `npm start` local |
| #61, #77 | `cross-spawn` 7.0.6 | altas | 7.1.0 e 7.1.1 | ESLint e ferramentas do `react-scripts` |
| #64 | `terser` 5.51.2 | média | 5.51.3 | Minificação no build |
| #66 | `websocket-driver` 0.7.5 | crítica | 0.8.0 | Só no `npm start` local (`sockjs`) |
| #71 | `node-forge` 1.4.3 | baixa | 1.4.4 | Só no `npm start` local com HTTPS (`selfsigned`) |
| #76 | `webpack-dev-middleware` 5.3.4 | alta | 7.4.6 | Só no `npm start` local |
| #79 | `css-what` 3.4.2 e 6.2.2 | média | 8.1.0 | Otimização de SVG no build |
| #82, #84 | `domutils` 1.7.0 e 2.8.0 | média e alta | 4.1.0 | Otimização de SVG e do HTML no build |
| #87 | `postcss-selector-parser` 7.1.6 (2 cópias) | média | 7.1.8 | Processa o CSS no build |

O `terser` escreve o JavaScript que vai ao ar, mas o pacote em si não vai. O alerta é sobre o mapa de código revelar o código-fonte, e o deste projeto já é público no GitHub.

## Decisão

**Corrigidos (6):** #60, #61, #64, #71, #77 e #87. As versões novas cabem na faixa que os pacotes pais já aceitam, sem versão maior:

| Pacote | De | Para | Alertas |
|---|---|---|---|
| `http-proxy-middleware` | 2.0.10 | 2.0.12 | #60 |
| `cross-spawn` | 7.0.6 | 7.1.2 | #61 e #77 |
| `terser` | 5.51.2 | 5.51.4 | #64 |
| `node-forge` | 1.4.3 | 1.4.5 | #71 |
| `postcss-selector-parser` | 7.1.6 (2 cópias) | 7.2.1 | #87 |

O #87 só atinge a linha 7 do `postcss-selector-parser`; a cópia 6.1.6 está fora da faixa vulnerável. Os alertas fecham no GitHub quando o `package-lock.json` chegar à `main`.

As versões são as que o Dependabot propôs nos PRs #47 a #51. Aqueles PRs falhavam no `npm ci`, porque tiravam do `package-lock.json` o `yaml` 2.9.1; aqui ele foi mantido.

**Aceitos (5):** #66 (crítico), #76, #79, #82 e #84, pela mesma regra da ADR-004: não atrapalham a produção. Seguem abertos no GitHub. A correção deles depende da troca do Create React App pelo Vite (#22).

## Consequências

- O critério 9 do [`MVP.md`](../MVP.md) volta a "Atende" em 25/12/2026.
- O risco fica no computador de quem desenvolve e no CI. Rode o `npm start` só em `localhost`.

## Quando revisar

- Na troca pelo Vite (#22).
- Se algum desses pacotes aparecer em `npm ls --omit=dev`.
- Se surgir alerta novo: ele não entra aqui.

## Nota de 27/12/2026

A [ADR-006](ADR-006-vite-no-lugar-do-create-react-app.md) troca o `react-scripts` pelo Vite. Quando ela chegar à `main`, os alertas desta ADR saem, e nenhum aceite de risco daqui continua necessário.
