class ServicesPage {
  visit() {
    cy.visit('https://www.w3schools.com/howto/howto_css_cards.asp');
  }

  checkAllServices() {
    cy.get('.card').each(($el) => {
      cy.wrap($el).should('be.visible').click(); 

      cy.url().should('include', 'w3schools');
      cy.go('back');
      cy.get('.card').first().should('exist'); 
    });
  }
}

export default new ServicesPage();