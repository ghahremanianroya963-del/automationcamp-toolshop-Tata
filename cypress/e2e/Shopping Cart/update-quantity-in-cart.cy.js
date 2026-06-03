// cypress/e2e/Shopping Cart/update-quantity-in-cart.cy.js

describe('9 - Shopping Cart: Update quantity in cart', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit('http://localhost:5173/');
  });

  it('updates quantity to 3 and recalculates total correctly', () => {
    const productName = 'Claw Hammer 16oz';

    // 1) Add product
    cy.contains(productName).click();
    cy.get('[data-id="product-info"]')
      .filter((i, el) => Cypress.$(el).text().includes(productName))
      .first()
      .within(() => {
        cy.get('[data-testid="add-to-cart-btn"]').click();
      });

    cy.get('span[data-id="cart-count"]').should('have.text', '1');

    // 2) Go to checkout
    cy.visit('http://localhost:5173/checkout');
    cy.get('[data-id="page-checkout"]').should('be.visible');

    // 3) Scope to first cart item
    cy.get('[data-testid="cart-item"]').first().as('cartItem');

    // Increase quantity to 3 using + twice
    cy.get('@cartItem').within(() => {
      cy.contains('button', '+').click();
      cy.contains('button', '+').click();

      // 4) Verify quantity shown as text "3"
      // پیدا کردن المنتی که دقیقا متنش عدد 3 است (نه قیمت مثل 38.97)
      cy.contains(/^3$/).should('be.visible');
    });

    // 5) Verify total updated (row total for this item)
    cy.get('[data-id="cart-item-total"]').first().should('contain', '$38.97');

    // 6) Verify cart badge updated
    cy.get('span[data-id="cart-count"]').should('have.text', '3');
  });
});
