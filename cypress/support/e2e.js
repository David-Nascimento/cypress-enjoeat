// Setup global carregado antes de cada spec
import './commands'
import 'allure-cypress'

Cypress.ElementSelector.defaults({
  selectorPriority: ['data-cy', 'data-test', 'data-testid', 'id', 'class', 'attributes', 'tag', 'nth-child'],
})

// A aplicação Angular dispara exceções que não afetam os cenários
Cypress.on('uncaught:exception', () => false)
