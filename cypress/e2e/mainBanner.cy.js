describe('Replace mainBanner data', () => {
    it('should replace mainBanner content', () => {
     
      cy.intercept('GET', 'https://www.w3schools.com/howto/howto_css_cards.asp', (req) => {
        req.continue((res) => {

          res.body = res.body.replace('Card 1', 'My New Main Banner');
        });
      }).as('getPageData');
  
      cy.visit('https://www.w3schools.com/howto/howto_css_cards.asp');

      cy.wait('@getPageData');

      cy.get('.card').first().should('contain.text', 'My New Main Banner');
    });
  });
  