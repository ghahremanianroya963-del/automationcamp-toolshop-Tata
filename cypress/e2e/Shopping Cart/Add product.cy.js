// cypress/e2e/shopping_cart.cy.js

describe('Shopping Cart - Guest User', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit('http://localhost:5173/');
  });

  it('should allow a guest user to add a product to the cart', () => {
    cy.contains('Claw Hammer 16oz').click();


    cy.get('[data-id="product-info"]')
      .filter((index, element) => {
        return Cypress.$(element).text().includes('Claw Hammer 16oz');
      })
      .first() 
      .within(() => { 
        cy.get('[data-testid="add-to-cart-btn"]').click();
      });


    cy.get('span[data-id="cart-count"]').should('contain', '1');
  });
});
