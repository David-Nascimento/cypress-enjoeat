// Gera um screenshot nomeado com data e hora (ex.: 2026-12-01_18-55-07)
const pad = n => String(n).padStart(2, '0')

export function screenshotComData(prefixo = '') {
  const d = new Date()
  const data = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
  const hora = `${pad(d.getHours())}-${pad(d.getMinutes())}-${pad(d.getSeconds())}`

  cy.screenshot(`${prefixo}${data}_${hora}`)
}
