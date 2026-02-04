# Enjoeat – Automação de testes com Cypress

Projeto de automação E2E para a aplicação **Enjoeat** (simulador de pedidos de restaurante), utilizando **Cypress** com **Cucumber** (BDD), **Allure** para relatórios e **cypress-xpath**.

---

## Pré-requisitos

- **Node.js** (recomendado: LTS 18 ou superior)
- **npm** (já incluso no Node.js)

---

## Estrutura do projeto

```
cypress-enjoeat/
├── cypress/
│   ├── config/           # Configurações por ambiente (ex.: homol.json)
│   ├── fixtures/         # Dados estáticos (users, profile, etc.)
│   ├── integration/      # Features Cucumber (.feature)
│   ├── plugins/          # Plugins do Cypress
│   ├── support/
│   │   ├── elements/     # Seletores e elementos de tela
│   │   ├── pages/        # Page Objects
│   │   ├── step_definitions/  # Steps dos cenários BDD
│   │   └── ...           # commands, utils, index
│   └── videos/           # Gravações dos testes
├── enjoeat/              # Aplicação sob teste (servidor + front)
│   ├── api/              # Mock API (json-server)
│   ├── dist/             # Build estático da aplicação
│   └── server.js         # Servidor Express
├── cypress.json          # Configuração global do Cypress
├── package.json
└── README.md
```

---

## Configuração do ambiente

1. **Instalar dependências** (na raiz do projeto):

   ```bash
   npm install
   ```

2. **Subir a aplicação Enjoeat** (necessário para rodar os testes):

   Na raiz do projeto:

   ```bash
   npm run start
   ```

   Ou, dentro da pasta da aplicação:

   ```bash
   cd enjoeat
   npm install   # apenas na primeira vez
   npm start
   ```

   O servidor sobe por padrão em `http://localhost:3000` (confirme em `enjoeat/server.js` ou na saída do terminal).

---

## Executando os testes

| Comando | Descrição |
|--------|-----------|
| `npm run cy:open` | Abre o **Cypress Test Runner** (modo interativo). |
| `npm run ci` | Executa os testes em modo **headless** (sem interface). |
| `npm run runHeaded` | Executa os testes com **Chrome visível** (headed). |

**Recomendação:** deixe a aplicação rodando (`npm run start`) em um terminal e, em outro, use `npm run cy:open` para desenvolver e debugar os cenários.

---

## Cucumber (BDD)

### Estrutura

| Pasta / arquivo | Uso |
|-----------------|-----|
| `cypress/integration/*.feature` | Features em Gherkin |
| `cypress/support/step_definitions/*.js` | Implementação dos steps (Given/When/Then) |
| `cypress/support/step_definitions/hooks.js` | Before/After globais |
| `cypress/support/step_definitions/commonSteps.js` | Steps reutilizáveis entre features |
| `cypress/support/pages/` | Page Objects usados nos steps |

### Tags

Use tags nas features para filtrar execução:

```gherkin
@smoke @concluirPedido
Feature: Concluir pedido
  Scenario: ...
```

Rodar apenas cenários com uma tag (no terminal):

```bash
npm run ci -- --env tags=@smoke
```

### Como adicionar uma nova feature

1. Crie `cypress/integration/minhaFeature.feature` em Gherkin (com tags se quiser).
2. Crie `cypress/support/step_definitions/minhaFeatureStep.js` e implemente os steps com `Given`, `When`, `Then`, `And` (globais – não é preciso importar).
3. Reutilize Page Objects em `cypress/support/pages/` e steps comuns em `commonSteps.js`.
4. Para hooks por tag: em `hooks.js` use `Before({ tags: '@minhaTag' }, function () { ... })`.

### Relatório Cucumber JSON

Com a configuração em `package.json`, o relatório é gerado em `cypress/reports/cucumber.json` (útil para Allure e outras ferramentas).

---

## Cenários de exemplo

- **concluirPedido.feature** – Acesso à página inicial, seleção do restaurante *Bread & Bakery* e conclusão de um pedido.

---

## Tecnologias

- **Cypress** 8.4 – Automação E2E  
- **cypress-cucumber-preprocessor** – BDD com Cucumber  
- **@shelex/cypress-allure-plugin** – Relatórios Allure  
- **cypress-xpath** – Suporte a seletores XPath  
- **cypress-audit** – Auditorias (ex.: Lighthouse)

---

## Configuração do Cypress

Principais opções em `cypress.json`:

- `defaultCommandTimeout`: 10000 ms  
- `viewportWidth` / `viewportHeight`: 1200×800  
- `experimentalStudio`: habilitado  

A **baseUrl** e variáveis por ambiente podem estar em `cypress/config/` (ex.: `homol.json`).

---

## Problemas conhecidos

### "Cypress verification timed out" no Windows

Na primeira execução o Cypress pode estourar o tempo de verificação (30 s). Foi aumentado para 90 s em `node_modules/cypress/lib/tasks/verify.js` (constante `VERIFY_TEST_RUNNER_TIMEOUT_MS`). Se após um `npm install` o erro voltar, edite de novo esse valor (ex.: `90000`) ou:

- Adicione a pasta do Cypress às **exceções do antivirus** (ex.: `%LOCALAPPDATA%\Cypress`).
- Feche outros programas pesados e tente de novo.

---

## Autor

David Halison · QA Analyst
