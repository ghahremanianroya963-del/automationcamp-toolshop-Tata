// cypress/e2e/Shopping Cart/update-quantity-in-cart.cy.js

describe('9 - Shopping Cart: Update quantity in cart', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit('http://localhost:5173/');
  });

  it('updates quantity to 3 and recalculates total correctly', () => {
    const productName = 'Claw Hammer 16oz';

    cy.contains(productName).click();
    cy.get('[data-id="product-info"]')
      .filter((i, el) => Cypress.$(el).text().includes(productName))
      .first()
      .within(() => {
        cy.get('[data-testid="add-to-cart-btn"]').click();
      });

    cy.get('span[data-id="cart-count"]').should('have.text', '1');

    cy.visit('http://localhost:5173/checkout');
    cy.get('[data-id="page-checkout"]').should('be.visible');

    cy.get('[data-testid="cart-item"]').first().as('cartItem');

    cy.get('@cartItem').within(() => {
      cy.contains('button', '+').click();
      cy.contains('button', '+').click();

      cy.contains(/^3$/).should('be.visible');
    });

    cy.get('[data-id="cart-item-total"]').first().should('contain', '$38.97');

    cy.get('span[data-id="cart-count"]').should('have.text', '3');
  });
});
