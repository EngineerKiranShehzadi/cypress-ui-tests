describe('Actions page assertions', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/actions')
  })

  it('displays the email field', () => {
    cy.get('#email1').should('be.visible')
  })

  it('shows the exact coupon label', () => {
    cy.get('label[for="couponCode1"]').should('have.text', 'Coupon Code')
  })

  it('uses a password input to mask typed characters', () => {
    cy.get('#password1').should('have.attr', 'type', 'password')
  })

  it('removes the popover after the second click', () => {
    cy.get('.action-btn').click()
    cy.get('.popover-content').should('be.visible')
    cy.get('.action-btn').click()
    cy.get('.popover-content').should('not.exist')
  })
})
