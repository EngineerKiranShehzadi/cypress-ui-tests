describe('Practice login', () => {
  function signIn() {
    // Public demo credentials printed on the practice page.
    cy.get('#username').type('student')
    cy.get('#password').type('Password123', { log: false })
    cy.get('#submit').click()
  }

  it('opens the signed-in page with valid credentials', () => {
    cy.visit('/practice-test-login/')
    signIn()
    cy.location('pathname').should('eq', '/logged-in-successfully/')
    cy.get('h1').should('be.visible').and('have.text', 'Logged In Successfully')
    cy.screenshot('successful-login')
  })

  it('shows an error for a wrong password', () => {
    cy.visit('/practice-test-login/')
    cy.get('#username').type('student')
    cy.get('#password').type('incorrectPassword')
    cy.get('#submit').click()
    cy.get('#error').should('be.visible').and('have.text', 'Your password is invalid!')
  })

  it('validates the username when both fields are empty', () => {
    cy.visit('/practice-test-login/')
    cy.get('#username').should('have.value', '')
    cy.get('#password').should('have.value', '')
    cy.get('#submit').click()
    cy.get('#error').should('be.visible').and('have.text', 'Your username is invalid!')
  })

  it('shows an enabled Submit button', () => {
    cy.visit('/practice-test-login/')
    cy.get('#submit').should('be.visible').and('be.enabled').and('have.text', 'Submit')
  })

  it('returns to the login page after logout', () => {
    cy.visit('/practice-test-login/')
    signIn()
    cy.contains('a', 'Log out').click()
    cy.location('pathname').should('eq', '/practice-test-login/')
    cy.get('#username').should('be.visible')
    cy.get('#password').should('be.visible')
  })
})
