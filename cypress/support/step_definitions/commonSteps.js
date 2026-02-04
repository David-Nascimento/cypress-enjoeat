/// <reference types="cypress" />
/**
 * Steps reutilizáveis entre várias features.
 * Use este arquivo para Given/When/Then genéricos (ex.: visitar URL, validar título).
 */

import page from "../pages/concluirPedidoPage";

Given("que eu estou na página inicial do Enjoeat", () => {
  cy.visit("/");
  page.paginaInicial();
});

Given("que eu acesso a pagina de apresentação", () => {
  cy.visit("/");
  page.paginaInicial();
});
