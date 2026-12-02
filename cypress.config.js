const { defineConfig } = require('cypress')
const cypressOnFix = require('cypress-on-fix')
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor')
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor')
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild')
const { allureCypress } = require('allure-cypress/reporter')

module.exports = defineConfig({
  e2e: {
    specPattern: 'cypress/e2e/**/*.feature',
    supportFile: 'cypress/support/e2e.js',
    defaultCommandTimeout: 10000,
    viewportWidth: 1200,
    viewportHeight: 800,

    async setupNodeEvents(cypressOn, config) {
      // Permite que Cucumber e Allure registrem os mesmos eventos (after:spec, etc.)
      const on = cypressOnFix(cypressOn)

      await addCucumberPreprocessorPlugin(on, config)
      on('file:preprocessor', createBundler({ plugins: [createEsbuildPlugin(config)] }))
      allureCypress(on, config, { resultsDir: 'allure-results' })

      // Ambiente: cypress/config/<ambiente>.json (padrão: homol)
      // Ex.: npx cypress run --env ambiente=homol
      const ambiente = config.env.ambiente || 'homol'
      const envFile = require(`./cypress/config/${ambiente}.json`)

      // Mescla sem apagar variáveis passadas por linha de comando (ex.: tags)
      config.env = { ...envFile, ...config.env }
      config.baseUrl = envFile.baseUrl

      return config
    },
  },
})
