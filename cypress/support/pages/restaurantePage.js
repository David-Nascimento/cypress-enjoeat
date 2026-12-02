import { restauranteElements as el } from '../elements/restauranteElements'

class RestaurantePage {
  selecionarPrimeiroRestaurante(restaurante) {
    cy.get(el.titulo).should('exist')

    cy.get(el.cardPrimeiroRestaurante).then(card => {
      expect(card).to.be.contain(restaurante.nome)
      expect(card).to.be.contain(restaurante.avaliacao)
      expect(card).to.be.contain(restaurante.categoria)
      expect(card).to.be.contain(restaurante.tempoEntrega)
    }).click()
  }

  validarDetalhes(restaurante) {
    cy.get(el.detalhes).then(detalhe => {
      expect(detalhe).to.be.contain('Categoria')
      expect(detalhe).to.be.contain(restaurante.categoria)
      expect(detalhe).to.be.contain('Descrição')
      expect(detalhe).to.be.contain(restaurante.descricao)
      expect(detalhe).to.be.contain(restaurante.chamada)
      expect(detalhe).to.be.contain('Horários')
      expect(detalhe).to.be.contain(restaurante.horario)
    })
  }

  adicionarPrimeiroItemAoCarrinho(item) {
    cy.get(el.primeiroItemMenu).then(card => {
      expect(card).to.be.contain(item.nome)
      expect(card).to.be.contain(item.descricao)
      expect(card).to.have.length(1)
      expect(card).to.be.contain('Adicionar')
    }).find(el.btnAdicionarAoCarrinho).click().should('have.text', ' Adicionar')

    cy.get(el.snackbar).should('contain', `Você adicionou o item ${item.nome}`)
  }
}

export default new RestaurantePage()
