# Calculadora

[![CI](https://github.com/douglasabnovato/calculadora/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/douglasabnovato/calculadora/actions/workflows/ci.yml)

Calculadora para o navegador, feita em React. Funciona com o mouse e com o teclado, mostra os números em português e tem tema claro (Vivo) e escuro (Dark).

**Use agora:** [calculadora-thema.netlify.app](https://calculadora-thema.netlify.app/)

<p align="center">
  <img alt="Calculadora no tema claro (Vivo), com a conta 12 × 3 no visor" src="./.github/tela-2026-12-25.png" width="300">
  <img alt="Calculadora no tema escuro (Dark), com a mesma conta no visor" src="./.github/tela-2026-12-25-dark.png" width="300">
</p>

Projeto de estudo. O que ele precisa cumprir, com a prova de cada item, está em [docs/MVP.md](docs/MVP.md).

## O que ela faz

- Soma, subtrai, multiplica e divide, uma operação depois da outra: `2 + 3 × 4` dá 20.
- Calcula porcentagem como as calculadoras de bolso: `50 + 10 %` dá 55.
- Troca o sinal, apaga o último dígito e repete a última operação com `=`.
- Avisa quando a conta não existe, como a divisão por zero.
- Copia o resultado pelo botão no visor.
- Segue o tema do seu sistema e lembra a sua escolha.

### Atalhos do teclado

| Tecla | O que faz |
|---|---|
| `0` a `9`, `,` ou `.` | Digita o número |
| `+` `-` `*` `/` | Escolhe a operação |
| `Enter` ou `=` | Mostra o resultado |
| `%` | Porcentagem |
| `F9` | Troca o sinal (a tecla ±) |
| `Backspace` | Apaga o último dígito |
| `Esc` ou `Delete` | Limpa tudo |
| `Ctrl+C` | Copia o resultado |

## Como rodar

Você precisa do Git e do Node 22.12 ou mais novo.

```bash
git clone https://github.com/douglasabnovato/calculadora.git
cd calculadora
npm ci
```

Depois, abra a calculadora em http://localhost:3000:

```bash
npm start
```

Esse comando ocupa o terminal. Para parar, use Ctrl+C.

## Como testar

Regras de cálculo e tela, com o Jest:

```bash
npm test -- --watchAll=false
```

No navegador, com o Playwright. O teste usa o site montado, por isso o build vem antes. O segundo comando baixa o Chromium e só é preciso uma vez:

```bash
npm run build
npx playwright install chromium
npm run test:e2e
```

Os mesmos testes rodam no [CI](https://github.com/douglasabnovato/calculadora/actions/workflows/ci.yml) a cada mudança.

## Tecnologias

- **React 18**, com o Create React App.
- **CSS puro**, com variáveis para os dois temas.
- **Jest e Testing Library** nas regras e na tela.
- **Playwright e axe** no navegador, com teclado e acessibilidade.
- **GitHub Actions** no CI e **Netlify** na hospedagem gratuita.

## Decisões principais

- **A regra de cálculo fica fora da tela.** É uma máquina de estados em [`src/core/calculator.js`](src/core/calculator.js), uma função pura que se testa sem abrir a página.
- **Sem `eval`.** Cada operação é calculada por código próprio.
- **Teclado e leitor de tela desde o começo.** As teclas têm nome falado, o foco é visível e o visor anuncia o resultado.
- **Os alertas de segurança das ferramentas de desenvolvimento foram aceitos por escrito**, porque não chegam ao site: [ADR-004](docs/adr/ADR-004-alertas-de-desenvolvimento-aceitos.md) e [ADR-005](docs/adr/ADR-005-alertas-de-desenvolvimento-de-dezembro.md).

O desenho completo e as outras decisões estão em [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

## Próximos passos

- [#22](https://github.com/douglasabnovato/calculadora/issues/22) Trocar o Create React App pelo Vite, o que tira os alertas das ferramentas de desenvolvimento.
- [#33](https://github.com/douglasabnovato/calculadora/issues/33) Conferir com um leitor de tela real.
- [#19](https://github.com/douglasabnovato/calculadora/issues/19) Mostrar o histórico das últimas contas.
- [#18](https://github.com/douglasabnovato/calculadora/issues/18) Publicar só depois de o CI passar na `main`.
- [#30](https://github.com/douglasabnovato/calculadora/issues/30) Exigir o teste no navegador antes de cada merge na `main`.

## Documentação

| Documento | O que tem |
|---|---|
| [MVP.md](docs/MVP.md) | Os critérios do projeto, com a prova e a data de cada um |
| [ARQUITETURA.md](docs/ARQUITETURA.md) | Estrutura, máquina de estados e decisões |
| [DEPLOY.md](docs/DEPLOY.md) | Como o site é publicado |
| [PLANO-DE-ACAO.md](docs/PLANO-DE-ACAO.md) | O plano de cada ciclo |
| [HISTORICO.md](docs/HISTORICO.md) | O que já foi feito, por fase |

## Licença

[MIT](LICENSE).

---

Feito por Douglas A B Novato · [LinkedIn](https://www.linkedin.com/in/douglasabnovato/). Nasceu no curso React + Redux, da Cod3r.
