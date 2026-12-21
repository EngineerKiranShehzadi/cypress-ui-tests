describe('Site navigation', () => {
  it('opens Practice from the main menu', () => {
    cy.visit('/practice-test-login/')
    cy.get('#menu-primary-items').contains('a', 'Practice').click()
    cy.location('pathname').should('eq', '/practice/')
    cy.get('h1').should('be.visible').and('have.text', 'Practice')
  })

  it('shows the correct headings on two successive visits', () => {
    cy.visit('/practice/')
    cy.get('h1').should('be.visible').and('have.text', 'Practice')
    cy.visit('/practice-test-table/')
    cy.get('h1').should('be.visible').and('have.text', 'Test Table')
  })
})
