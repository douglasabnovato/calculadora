# ADR-006 — Vite no lugar do Create React App

- **Data:** 27/12/2026
- **Situação:** em vigor na `main` desde 31/12/2026, às 19h29 (PR #63, issue #22)
- **Substitui:** a parte do `react-scripts` 5 na ADR-002. A ADR-004 e a ADR-005 ficam como registro: os alertas delas saem com o `react-scripts`.

## Contexto

O time do React descontinuou o Create React App em fevereiro de 2025. Os 24 alertas do Dependabot abertos em 27/12/2026 vinham todos do `react-scripts`, e 11 deles não tinham correção enquanto ele ficasse.

## Decisão

| Antes | Agora |
|---|---|
| `react-scripts` 5 | Vite 8, em `vite.config.mjs` |
| Jest | Vitest 5, com os mesmos 51 testes |
| Lint dentro do build | ESLint 9, em `eslint.config.mjs`, chamado antes do build (`prebuild`) |
| `overrides` no `package.json` | Saiu: não é mais preciso |
| `scripts/iniciar.js` | Saiu: o Vite já atende só este computador |

- O site continua em `build/`, com caminhos relativos. A Netlify e o CI não mudam.
- O CSS continua dentro do `index.html`, pelo `scripts/inline-css.js`.
- Arquivos com tela usam `.jsx`, porque o Vite só lê JSX nessa extensão.

## O que foi medido (27/12/2026, no computador)

| Medida | Antes | Depois |
|---|---|---|
| Pacotes no `package-lock.json` | 1.468 | 426 |
| `npm audit`, com os pacotes de desenvolvimento | com alertas | 0 vulnerabilidades |
| JavaScript do site, com gzip | 48,1 kB | 47,6 kB |
| `index.html`, com gzip | 2,7 kB | 2,8 kB |
| LCP, mediana de 5 no Lighthouse 12.8.2, perfil móvel | 1,50 s | 1,50 s |
| FCP no mesmo teste | 0,75 s | 1,05 s sem o ajuste abaixo |

- **24 telas iguais, pixel a pixel:** 3 larguras, 2 temas, com conta, com erro e sem JavaScript.
- **FCP:** o `scripts/inline-css.js` baixa a prioridade do JavaScript, como o build antigo fazia. Com isso, em outra rodada, a mediana ficou em 0,88 s antes e 0,93 s depois.

## Consequências

- **Node:** passa a pedir 22.22.2 ou mais novo, por causa do `jsdom` 31. O CI e a Netlify usam a versão 22 mais nova.
- **Navegadores:** o site passa a ser montado para Chrome 111, Edge 111, Firefox 114 e Safari 16.4 ou mais novos, o [alvo padrão do Vite 8](https://vite.dev/guide/build.html#browser-compatibility). O Create React App usava uma lista mais antiga (`>0.2%`). Versões anteriores podem funcionar, mas não foram testadas. Se a calculadora não montar, um aviso aparece no alto da página, dois segundos depois de ela carregar.
- **Testes:** `npm test` roda uma vez e termina. O `--watchAll=false` saiu.
