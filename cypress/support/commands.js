Cypress.Commands.add('submitCoupon', (code) => {
  cy.get('#couponCode1').clear().type(code)
  cy.get('form.action-form').submit()
})
