describe('Aliases and custom commands', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/actions')
  })

  it('edits the same email field using an alias', () => {
    cy.get('#email1').as('emailField')
    cy.get('@emailField').type('first@example.com')
    cy.get('@emailField').should('have.value', 'first@example.com')
    cy.get('@emailField').clear()
    cy.get('@emailField').type('updated@example.com')
    cy.get('@emailField').should('have.value', 'updated@example.com')
  })

  it('submits a coupon using a reusable command', () => {
    cy.submitCoupon('HALFOFF')
    cy.get('form.action-form').next()
      .should('be.visible')
      .and('contain.text', 'Your form has been submitted!')
  })
})
