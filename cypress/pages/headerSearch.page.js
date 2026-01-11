// cypress/pages/headerSearch.page.js

class HeaderSearchPage {
    search(term) {
      cy.visit('https://www.google.com');
      cy.get('input[name="q"]', { timeout: 15000 }) 
        .type(term, { force: true }); 
  
      cy.get('form').submit();
    }
  }
  
  export default HeaderSearchPage;
  