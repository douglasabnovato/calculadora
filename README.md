# Calculadora

[![CI](https://github.com/douglasabnovato/calculadora/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/douglasabnovato/calculadora/actions/workflows/ci.yml)

Calculadora para o navegador, feita em React. Funciona com o mouse e com o teclado, mostra os números em português e tem tema claro e escuro.

**Use agora:** [calculadora-thema.netlify.app](https://calculadora-thema.netlify.app/)

<p align="center">
  <img alt="Calculadora no computador, no tema claro, com a conta 12 × 3 no visor" src="./.github/tela-computador-2026-12-26.jpg" width="460">
  <img alt="Calculadora no celular, a 375 px, no tema claro, com a mesma conta" src="./.github/tela-celular-2026-12-26.jpg" width="180">
  <img alt="Calculadora no celular, no tema escuro, com a mesma conta" src="./.github/tela-escura-2026-12-26.jpg" width="180">
</p>

*Telas do site no ar em 26/12/2026.*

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

## Navegadores

A calculadora funciona a partir do Chrome 111, do Edge 111, do Firefox 114 e do Safari 16.4, todos de 2023. É o [alvo padrão do Vite 8](https://vite.dev/guide/build.html#browser-compatibility). Num navegador que não consegue abrir a calculadora, aparece um aviso para recarregar a página ou atualizar o navegador.

## Como rodar

Você precisa do Git e do Node 22.22.2 ou mais novo.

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

O servidor só atende este computador; quem está na mesma rede não o vê. Enquanto ele estiver ligado, evite abrir sites desconhecidos.

## Como testar

Regras de cálculo e tela, com o Vitest:

```bash
npm test
```

No navegador, com o Playwright. O teste usa o site montado, por isso o build vem antes. O segundo comando baixa o Chromium e só é preciso uma vez:

```bash
npm run build
npx playwright install chromium
npm run test:e2e
```

Os mesmos testes rodam no [CI](https://github.com/douglasabnovato/calculadora/actions/workflows/ci.yml) a cada mudança.

## Tecnologias

- **React 18**, com o Vite.
- **CSS puro**, com variáveis para os dois temas.
- **Vitest e Testing Library** nas regras e na tela.
- **Playwright e axe** no navegador, com teclado e acessibilidade.
- **GitHub Actions** no CI e **Netlify** na hospedagem gratuita.

## Decisões principais

- **A regra de cálculo fica fora da tela.** É uma máquina de estados em [`src/core/calculator.js`](src/core/calculator.js), uma função pura que se testa sem abrir a página.
- **Sem `eval`.** Cada operação é calculada por código próprio.
- **Teclado e leitor de tela desde o começo.** As teclas têm nome falado, o foco é visível e o visor anuncia o resultado.
- **Vite no lugar do Create React App.** A troca tirou todos os alertas de segurança das ferramentas de desenvolvimento, sem mudar nenhuma tela. O motivo e as medidas estão na [ADR-006](docs/adr/ADR-006-vite-no-lugar-do-create-react-app.md).

O desenho completo e as outras decisões estão em [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

## O que aprendi

- **Separar a conta da tela.** As regras da calculadora ficam em `src/core/calculator.js`, e os componentes só mostram o resultado. Assim, a conta é testada sem abrir o navegador.
- **Testar o caminho da pessoa, não só a função.** Além dos testes de unidade, um teste no navegador faz a conta como um usuário faria. Ele roda antes de cada mudança chegar à principal.
- **Acessibilidade se mede.** O axe achou um erro que o olho não via: a tecla AC era lida com um nome diferente do que está escrito nela.
- **Nem todo alerta de segurança chega ao site.** Separar os pacotes de desenvolvimento baixou a auditoria do que é publicado de 43 alertas para 0. Trocar a ferramenta de build zerou também o resto.
- **O que eu faria diferente:** começaria com o Vite, e não com o Create React App. A troca, feita depois, mexeu em build, testes e lint de uma vez.

**Futuro do projeto:** continua como projeto de estudo (decisão de 25/12/2026).

## Próximos passos

- [#33](https://github.com/douglasabnovato/calculadora/issues/33) Conferir com um leitor de tela real.
- [#19](https://github.com/douglasabnovato/calculadora/issues/19) Mostrar o histórico das últimas contas.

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
