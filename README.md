# Enjoeat – Automação de testes com Cypress

Projeto de automação E2E para a aplicação **Enjoeat** (simulador de pedidos de restaurante), utilizando **Cypress 15** com **Cucumber** (BDD) e **Allure** para relatórios.

---

## Pré-requisitos

- **Node.js 22** ou superior
- **npm**
- **Java 8+** (apenas para gerar o relatório Allure)

---

## Estrutura do projeto

```
cypress-enjoeat/
├── cypress/
│   ├── config/                  # Configuração por ambiente (homol.json, ...)
│   ├── e2e/
│   │   └── pedido/              # Features agrupadas por funcionalidade
│   │       └── concluirPedido.feature
│   ├── fixtures/
│   │   └── restaurantes/        # Massa de dados dos cenários (breadBakery.json)
│   └── support/
│       ├── api/                 # Chamadas e validações de API (cy.request)
│       ├── elements/            # Seletores, um arquivo por tela
│       ├── pages/               # Page Objects, um por tela (home, restaurante, carrinho)
│       ├── step_definitions/    # commonSteps, <feature>Steps e hooks
│       ├── utils/               # Funções auxiliares (screenshot com data)
│       ├── commands.js          # Comandos customizados
│       └── e2e.js               # Setup global do suporte
├── enjoeat/                     # Aplicação sob teste (Express + json-server)
│   ├── api/db.json
│   ├── dist/
│   └── server.js
├── .cypress-cucumber-preprocessorrc.json   # Configuração do Cucumber
├── cypress.config.js            # Configuração do Cypress (plugins, ambiente)
├── package.json
└── README.md
```

> `screenshots/`, `videos/`, `downloads/`, `reports/`, `allure-results/` e `allure-report/` são gerados na execução e ficam fora do Git.

### Convenções

| Camada | Regra |
|--------|-------|
| `elements/` | Só seletores. Nada de `cy.*` aqui. |
| `pages/` | Ações e validações de UI de **uma** tela, usando os seletores de `elements/`. |
| `api/` | Requisições e validações de back-end. |
| `fixtures/` | Dados esperados (nomes, textos, valores) em vez de strings fixas no código. |
| `step_definitions/` | Apenas orquestram pages/api; sem seletores. Um arquivo `<feature>Steps.js` por feature. |
| `e2e/<funcionalidade>/` | Uma pasta por funcionalidade do sistema. |

---

## Instalação

```bash
npm run setup
```

Instala as dependências dos testes e da aplicação `enjoeat`.

---

## Executando os testes

| Comando | Descrição |
|--------|-----------|
| `npm test` | Sobe a aplicação, roda todos os testes em modo headless e derruba a aplicação ao final. |
| `npm run test:smoke` | Igual ao anterior, só cenários `@smoke`. |
| `npm start` | Sobe apenas a aplicação em `http://localhost:3000`. |
| `npm run cy:open` | Abre o Cypress (modo interativo) no Chrome. Requer a aplicação no ar. |
| `npm run cy:run` | Roda os testes headless. Requer a aplicação no ar. |
| `npm run cy:run:headed` | Roda os testes com o Chrome visível. Requer a aplicação no ar. |

**Para desenvolver:** deixe `npm start` rodando em um terminal e use `npm run cy:open` em outro.

### Ambientes

O arquivo de ambiente é escolhido pela variável `ambiente` (padrão: `homol`) e lido de `cypress/config/<ambiente>.json`:

```bash
npx cypress run --env ambiente=homol,tags=@smoke
```

---

## Cucumber (BDD)

Usa o [`@badeball/cypress-cucumber-preprocessor`](https://github.com/badeball/cypress-cucumber-preprocessor), configurado em `.cypress-cucumber-preprocessorrc.json`.

| Pasta / arquivo | Uso |
|-----------------|-----|
| `cypress/e2e/<funcionalidade>/*.feature` | Features em Gherkin |
| `cypress/support/step_definitions/*.js` | Implementação dos steps |
| `cypress/support/step_definitions/hooks.js` | `Before` / `After` dos cenários |
| `cypress/support/step_definitions/commonSteps.js` | Steps reutilizáveis entre features |

Os steps **não são globais**: importe o que usar.

```js
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
```

> Não existe função `And`: um passo `And` no Gherkin é implementado com `Given`, `When` ou `Then`.

### Tags

```gherkin
@smoke @concluirPedido
Feature: Concluir pedido
```

```bash
npx cypress run --env tags=@smoke
npx cypress run --env "tags=@smoke and not @wip"
```

### Como adicionar uma nova feature

1. Crie `cypress/e2e/<funcionalidade>/minhaFeature.feature` em Gherkin.
2. Adicione os seletores da tela em `cypress/support/elements/` e as ações em `cypress/support/pages/`.
3. Coloque a massa de dados em `cypress/fixtures/`.
4. Crie `cypress/support/step_definitions/minhaFeatureSteps.js`, importando `Given/When/Then`, apenas chamando pages/api.
5. Para hooks por tag, use `Before({ tags: '@minhaTag' }, () => { ... })` em `hooks.js`.

---

## Relatórios

| Relatório | Onde | Como |
|-----------|------|------|
| Cucumber HTML | `cypress/reports/cucumber-report.html` | Gerado automaticamente a cada `cypress run`. |
| Cucumber JSON | `cypress/reports/cucumber-report.json` | Gerado automaticamente (integração com outras ferramentas). |
| Allure | `allure-report/` | `npm run allure:gerar` e `npm run allure:abrir` (requer Java). |

---

## Cenários

- **pedido/concluirPedido.feature** – Acesso à página inicial, seleção do restaurante *Bread & Bakery* e conclusão de um pedido.

---

## Tecnologias

- **Cypress** 15 – Automação E2E
- **@badeball/cypress-cucumber-preprocessor** – BDD com Cucumber
- **@bahmutov/cypress-esbuild-preprocessor** + **esbuild** – Bundler dos specs
- **allure-cypress** – Relatórios Allure
- **cypress-on-fix** – Permite que Cucumber e Allure compartilhem eventos do Cypress
- **start-server-and-test** – Sobe a aplicação antes dos testes

---

## Autor

David Halison · QA Analyst
