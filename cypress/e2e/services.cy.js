import ServicesPage from '../pages/services.page';

describe('Services Page Tests', () => {

  it('should check all services URLs contain "w3schools"', () => {
    ServicesPage.visit();
    ServicesPage.checkAllServices();
  });

});



