describe('Practice forms and controls', () => {
  it('saves a food preference and displays confirmation', () => {
    cy.visit('/practice-test-exceptions/')
    cy.get('#row1').within(() => {
      cy.contains('button', 'Edit').click()
      cy.get('input').clear().type('Pasta')
      cy.contains('button', 'Save').click()
      cy.get('input').should('be.disabled').and('have.value', 'Pasta')
    })
    cy.get('#confirmation').should('be.visible').and('have.text', 'Row 1 was saved')
  })

  it('sorts the courses alphabetically using the dropdown', () => {
    cy.visit('/practice-test-table/')
    cy.get('#sortBy').select('Course Name').should('have.value', 'col_course')
    cy.get('tbody td[data-col="course"]:visible').should(($cells) => {
      const names = Array.from($cells, (cell) => cell.textContent.trim())
      expect(names.length).to.be.greaterThan(1)
      expect(names).to.deep.equal([...names].sort((a, b) => a.localeCompare(b)))
    })
  })
})
