describe('GovMap - intercept real network requests', () => {
  it('should intercept 3 real requests and verify status 200', () => {
   
    cy.intercept('GET', '**/openlayers-conversion.service-1b855353.js').as('openlayersJS')
    cy.intercept('GET', '**/MeasureSurfaceToolMobile-93d94f7b.js').as('measureToolJS')
    cy.intercept('GET', '**/api/layers-catalog/catalog*').as('layersCatalogAPI')
    cy.visit('https://www.gov.il/he/government-service-branches')
    cy.wait('@openlayersJS').its('response.statusCode').should('eq', 200)
    cy.wait('@measureToolJS').its('response.statusCode').should('eq', 200)
    cy.wait('@layersCatalogAPI').its('response.statusCode').should('eq', 200)
  })
})