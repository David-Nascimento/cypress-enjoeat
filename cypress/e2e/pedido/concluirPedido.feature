@concluirPedido @smoke
Feature: Concluir pedido
  Eu como um usuário
  Quero acessar o restaurante Bread & Bakery
  Para fechar um pedido

  Scenario: Valida tela de apresentação e conclui pedido
    Given que eu acesso a pagina de apresentação
    When acessar o restaurante Bread & Bakery
    Then a pagina do restaurante é carregada
    And eu fecho um pedido