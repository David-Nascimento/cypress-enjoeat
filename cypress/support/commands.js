// Comandos customizados do Cypress
// Documentação: https://on.cypress.io/custom-commands

// Clica em um elemento e valida a mensagem do alert disparado
Cypress.Commands.add('clickAlert', (locator, message) => {
  cy.on('window:alert', msg => {
    expect(msg).to.be.equal(message)
  })
  cy.get(locator).click()
})
