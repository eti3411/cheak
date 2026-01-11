

import HeaderSearchPage from '../pages/headerSearch.page';

describe('Google Search Tests', () => {

  it('should search for "Cypress"', () => {
    const headerSearch = new HeaderSearchPage();
    headerSearch.search('Cypress');
  });

  it('should search for "JavaScript"', () => {
    const headerSearch = new HeaderSearchPage();
    headerSearch.search('JavaScript');
  });

});
