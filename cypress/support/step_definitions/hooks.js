/// <reference types="cypress" />
/**
 * Hooks do Cucumber – executados antes/depois dos cenários.
 * Use para login global, limpeza de estado, screenshots em falha, etc.
 */

const { Before, After } = require("cypress-cucumber-preprocessor/steps");

Before(function () {
  // Exemplo: garantir que a sessão está limpa ou que a baseUrl está pronta
  // cy.clearLocalStorage();
  // cy.clearCookies();
});

After(function () {
  // Exemplo: screenshot ao final do cenário (útil com Allure)
  // cy.screenshot();
});

// Hook apenas para cenários com determinada tag (ex.: @comLogin)
// Before({ tags: '@comLogin' }, function () {
//   cy.login('usuario', 'senha');
// });
