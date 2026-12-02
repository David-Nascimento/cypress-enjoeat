/// <reference types="cypress" />
// Steps da feature pedido/concluirPedido.feature

import { When, Then } from '@badeball/cypress-cucumber-preprocessor'
import homePage from '../pages/homePage'
import restaurantePage from '../pages/restaurantePage'
import carrinhoPage from '../pages/carrinhoPage'
import restauranteApi from '../api/restauranteApi'
import { screenshotComData } from '../utils/screenshot'
import restaurante from '../../fixtures/restaurantes/breadBakery.json'

When('acessar o restaurante Bread & Bakery', () => {
  homePage.irParaRestaurantes()
  restaurantePage.selecionarPrimeiroRestaurante(restaurante)
})

Then('a pagina do restaurante é carregada', () => {
  restauranteApi.validarRestaurante(restaurante.id)
  restauranteApi.validarMenu(restaurante.id)
  restaurantePage.validarDetalhes(restaurante)
})

// "And" no Gherkin reaproveita Given/When/Then — aqui é um Then
Then('eu fecho um pedido', () => {
  restaurantePage.adicionarPrimeiroItemAoCarrinho(restaurante.item)
  carrinhoPage.validarItem(restaurante.item)
  carrinhoPage.fecharPedido()
  screenshotComData('pedido_')
})
