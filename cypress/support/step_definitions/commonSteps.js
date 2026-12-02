/// <reference types="cypress" />
// Steps reutilizáveis entre features

import { Given } from '@badeball/cypress-cucumber-preprocessor'

import homePage from '../pages/homePage'

Given(/^que eu (?:acesso a pagina de apresentação|estou na página inicial do Enjoeat)$/, () => {
  homePage.acessar()
  homePage.validarPaginaInicial()
})
