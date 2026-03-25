describe('Header Functionality', () => {

  beforeEach(() => {
    cy.visit('https://jupiter.cloud.planittesting.com/#/shop');
  });

  it('Verify navigation links', () => {
    cy.contains('Home').click();
    cy.url().should('include', '#/');

    cy.contains('Shop').click();
    cy.url().should('include', '#/shop');

    cy.contains('Contact').click();
    cy.url().should('include', '#/contact');
  });

  it('Verify header names', () => {
    cy.contains('Home').should('be.visible');
    cy.contains('Shop').should('be.visible');
    cy.contains('Contact').should('be.visible');
  });

});