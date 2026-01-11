describe('Services Page Test', () => {
  it('should click "לזימון תור" on each service', () => {
    // אם צריך, קודם מבקרים בעמוד
    cy.visit('https://www.gov.il/') // כאן לשים את ה-URL של העמוד שלך

    cy.get('.service p-4 my-16px d-flex justify-content-between ng-tns-c2371968370-0 ng-star-inserted')
      .each(($service) => {
        cy.wrap($service)
          .contains('button', 'לזימון תור')
          .click()

        cy.url().should('include', 'appointment')

        cy.go('back')
      })
  })
})
