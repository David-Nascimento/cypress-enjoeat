/// <reference types="cypress" />
/**
 * Hooks do Cucumber – executados antes/depois de cada cenário.
 * Use para login global, limpeza de estado, screenshots em falha, etc.
 */
import { Before, After } from '@badeball/cypress-cucumber-preprocessor'

Before(() => {
  // Ex.: cy.clearLocalStorage(); cy.clearCookies();
})

After(() => {
  // Ex.: cy.screenshot();
})

// Hook apenas para cenários com determinada tag (ex.: @comLogin)
// Before({ tags: '@comLogin' }, () => {
//   cy.login('usuario', 'senha')
// })
