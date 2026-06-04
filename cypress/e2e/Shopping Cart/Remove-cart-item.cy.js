// cypress/e2e/Shopping+Cart/remove-cart-item.cy.js

describe('Exercise 10 - Remove product from cart', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit('http://localhost:5173/');
  });

  it('adds a product to cart and removes it from checkout', () => {
    const productName = 'Claw Hammer 16oz';

    cy.contains(productName).click();

    cy.get('[data-id="product-info"]').within(() => {
      cy.contains('button', /add to cart/i).click();

    });

    cy.get('span[data-id="cart-count"]').should('have.text', '1');

    cy.get('a[data-testid="nav-cart"]').click();
    cy.get('[data-id="page-checkout"]').should('be.visible');

    cy.get('[data-testid="cart-item"]').first().within(() => {
      cy.get('[data-id="btn-remove-cart-item"]').click({ force: true });

    });

    cy.contains(/your cart is empty/i).should('be.visible');

  
    cy.get('body').then($body => {
      if ($body.find('span[data-id="cart-count"]').length) {
        cy.get('span[data-id="cart-count"]').should('have.text', '0');
      } else {
        cy.get('span[data-id="cart-count"]').should('not.exist');
      }
    });
  });
});
