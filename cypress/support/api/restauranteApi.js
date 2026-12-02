// Chamadas à API (json-server) usadas para validar o back-end durante os cenários
class RestauranteApi {
  validarRestaurante(id) {
    this._validarGet(`/api/restaurants/${id}`)
  }

  validarMenu(id) {
    this._validarGet(`/api/restaurants/${id}/menu`)
  }

  _validarGet(url) {
    cy.request(url).then(response => {
      expect(response.status).to.eq(200)
      expect(response).to.have.property('headers')
      expect(response).to.have.property('duration')
    })
  }
}

export default new RestauranteApi()
