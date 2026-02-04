/// <reference types="cypress" />
// Steps específicos da feature concluirPedido (Given/When/Then/And são globais)

import page from "../pages/concluirPedidoPage";
import utils from "../utils";

// "que eu acesso a pagina de apresentação" está em commonSteps.js (reutilizável)

When("acessar o restaurante Bread & Bakery", () => {
    page.restauranteBreadBakery()
})

Then('a pagina do restaurante é carregada', () => {
    page.pageBreadBakery()
})

And('eu fecho um pedido', () => {
    page.fecharPedido()
    utils.screenshot()
})