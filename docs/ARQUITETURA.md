# Arquitetura alvo — Calculadora (calcAPP)

## 1. Visão C4

| Nível | Elemento | Descrição |
|---|---|---|
| Contexto | Pessoa → calcAPP | SPA estática, sem back-end e sem dados pessoais |
| Contêiner | SPA React 18 (Vite 8) | Hospedada de graça na Netlify, com a pasta `build/` ([DEPLOY.md](DEPLOY.md)) |
| Componentes | `App` → `Header`, `Calculator`, `Footer`; `Calculator` → `Display`, `Button` | `Calculator` só despacha ações para a FSM |

```mermaid
flowchart LR
  UI[Calculator.jsx<br/>clique e teclado] -->|dispatch ação| R[useReducer]
  R --> FSM[core/calculator.js<br/>reducer puro]
  FSM -->|novo estado| UI
  UI --> D[Display<br/>output aria-live]
```

## 2. Estrutura de pastas

```
src/
├── core/
│   ├── calculator.js        FSM pura: reducer, compute, formatNumber, keyToAction
│   ├── calculator.test.js   30 testes da máquina de estados
│   ├── clipboard.js         cópia do resultado, com erro claro sem a Clipboard API
│   └── clipboard.test.js    3 testes da cópia
├── main/
│   ├── Calculator.jsx       componente de função com useReducer + teclado
│   └── Calculator.test.jsx  14 testes de interface e teclado
├── components/              Button, Display (acessíveis), Header (aria-pressed), Footer
├── App.jsx                  tema com preferência do sistema + localStorage
├── App.test.jsx             4 testes de tema e layout
└── index.jsx                React 18 (createRoot)
```

São 51 testes no Vitest. Os 13 testes no navegador, com axe, ficam em `e2e/`.

## 3. Modelo de estado (máquina de estados finita)

Estado: `{ phase, display, accumulator, operator, lastOperator, lastOperand, error }`. O visor é **sempre string** (fonte única de verdade); números só existem dentro de `compute`.

```mermaid
stateDiagram-v2
  [*] --> first
  first --> first: dígito / vírgula / ⌫
  first --> operator: operador
  operator --> operator: outro operador (substitui)
  operator --> second: dígito / vírgula
  operator --> result: =
  second --> second: dígito / vírgula / ⌫
  second --> operator: operador (calcula e encadeia)
  second --> result: =
  second --> error: ÷ 0 ou estouro
  result --> first: dígito / vírgula (nova conta)
  result --> operator: operador (continua do resultado)
  result --> result: = (repete a última operação)
  error --> first: dígito / vírgula
  first --> [*]: AC
```

Regras numéricas:

- **Precisão:** resultado arredondado a 12 algarismos significativos (`toPrecision(12)`), o que corrige o erro de ponto flutuante IEEE 754 (0,1 + 0,2 = 0,3).
- **Faixa:** acima de 10¹² ou abaixo de 10⁻⁹, notação científica; `Infinity` vira erro "Resultado muito grande".
- **Entrada:** no máximo 12 algarismos.

## 4. Contrato de teclado

| Tecla | Ação |
|---|---|
| `0`–`9` | Dígito |
| `,` ou `.` | Vírgula decimal |
| `+` `-` `*` `/` (e `x`) | Operador |
| `Enter` ou `=` | Igual |
| `Backspace` | Apagar último dígito |
| `Esc` ou `Delete` | Limpar tudo (AC) |
| `%` | Percentual |
| `F9` | Trocar sinal |
| `Ctrl+C` (ou `Cmd+C`) sem texto selecionado | Copiar o resultado; com texto selecionado, a cópia é do navegador |

## 5. Decisões de arquitetura (ADR)

### ADR-001 — FSM pura fora do React

- **Decisão:** toda regra em `core/calculator.js` como função `(estado, ação) → estado`, usada com `useReducer`.
- **Consequência:** os 30 testes da máquina de estados rodam sem renderizar nada; a UI fica só com apresentação e eventos.

### ADR-002 — React 18 e react-scripts 5 (a parte do react-scripts foi substituída pela ADR-006)

- **Decisão:** atualizar de CRA 4 / React 17 para CRA 5 / React 18, removendo `--openssl-legacy-provider`.
- **Consequência:** roda em Node 18+ sem flags. (Desde 26/12/2026, o `package.json` pede Node 20 ou mais novo, e o README pede o 22.12 ou mais novo.) A regra de lint `react-app/jest` foi retirada porque o `eslint-plugin-jest` resolvido na instalação atual quebra o build; os testes continuam rodando no Jest normalmente.

### ADR-003 — Clique do mouse não rouba o foco

- **Decisão:** as teclas da calculadora usam `onMouseDown` com `preventDefault`.
- **Consequência:** quem clica em "3" e aperta Enter recebe "=" em vez de repetir o "3"; quem navega por Tab continua focando e acionando as teclas normalmente.

### ADR-004 — Aceitar os alertas de desenvolvimento do Dependabot

Registrada em arquivo próprio: [`adr/ADR-004-alertas-de-desenvolvimento-aceitos.md`](adr/ADR-004-alertas-de-desenvolvimento-aceitos.md). Os 21 alertas presos ao `react-scripts` 5.0.1 não chegam ao site (16/11/2026).

### ADR-005 — Alertas de desenvolvimento de dezembro

Registrada em arquivo próprio: [`adr/ADR-005-alertas-de-desenvolvimento-de-dezembro.md`](adr/ADR-005-alertas-de-desenvolvimento-de-dezembro.md). Dos 11 alertas que surgiram depois da ADR-004, 6 foram corrigidos no `package-lock.json` e 5 foram aceitos; nenhum chega ao site (25/12/2026).

### ADR-006 — Vite no lugar do Create React App

Registrada em arquivo próprio: [`adr/ADR-006-vite-no-lugar-do-create-react-app.md`](adr/ADR-006-vite-no-lugar-do-create-react-app.md). Tira os alertas da ADR-004 e da ADR-005, com as mesmas telas e a mesma pasta `build/` (27/12/2026).

## 6. Fora do escopo

- Memória (M+/M−) e calculadora científica.

## 7. Ainda não feito

- Histórico de contas (#19).
