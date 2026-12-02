import { carrinhoElements as el } from '../elements/carrinhoElements'

class CarrinhoPage {
  validarItem(item, quantidade = 1) {
    cy.get(el.corpoCarrinho).then(carrinho => {
      expect(carrinho).to.not.be.empty
      expect(carrinho).to.have.length(1)
      expect(carrinho).to.be.contain(`(${quantidade}x) ${item.nome}`)
      expect(carrinho).to.be.contain('Total:')
    })
  }

  fecharPedido() {
    cy.get(el.btnFecharPedido).click()
  }
}

export default new CarrinhoPage()
