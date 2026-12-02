import { homeElements as el } from '../elements/homeElements'

class HomePage {
  acessar() {
    cy.visit('/')
  }

  validarPaginaInicial() {
    cy.title().should('be.equals', 'Enjoeat | Angular')
    cy.get(el.paragrafo).should('contain', 'Delivery pra qualquer fome:')
    cy.get(el.btnRestaurantes).should('contain', 'Restaurante')

    // Barra do topo
    cy.get(el.menuRestaurantes).should('have.text', 'Restaurantes')
    cy.get(el.menuSobre).should('have.text', 'Sobre')
  }

  irParaRestaurantes() {
    cy.get(el.btnRestaurantes).click()
  }
}

export default new HomePage()
