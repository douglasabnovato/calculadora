# ADR-005 — Aceitar os 11 alertas de desenvolvimento de dezembro

- **Situação:** Aceita.
- **Data:** 25/12/2026.
- **Decisão do responsável, repassada pelo Líder em 25/12/2026:** "Aceitar os 11"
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

Aceitar os 11, pela mesma regra da ADR-004: não atrapalham a produção. Os alertas seguem abertos no GitHub. A correção de verdade é trocar o Create React App pelo Vite (#22).

## Melhoria possível

Seis dos 11 têm correção dentro da faixa que os pacotes pais já aceitam: #60, #61, #64, #71, #77 e #87. O #87 só atinge a linha 7 do `postcss-selector-parser`; a cópia 6.1.6 está fora da faixa vulnerável. Atualizar só o `package-lock.json` resolveria os seis, sem versão maior. Fica como melhoria, junto da #22, e não foi feita agora.

Em 25/12/2026, o Dependabot abriu um PR para cada pacote desses (#47 a #51), direto para a `main`. Os cinco estão com o CI vermelho, porque o `package-lock.json` gerado perdeu o `yaml@2.9.1` e o `npm ci` para.

Os outros cinco, com o crítico (#66), dependem da troca do Create React App pelo Vite (#22).

## Consequências

- O critério 9 do [`MVP.md`](../MVP.md) volta a "Atende" em 25/12/2026.
- O risco fica no computador de quem desenvolve e no CI. Rode o `npm start` só em `localhost`.

## Quando revisar

- Na troca pelo Vite (#22).
- Se algum desses pacotes aparecer em `npm ls --omit=dev`.
- Se surgir alerta novo: ele não entra aqui.
