// cypress/e2e/shopping_cart.cy.js

describe('Shopping Cart - Guest User', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit('http://localhost:5173/');
  });

  it('should allow a guest user to add a product to the cart', () => {
    // 2. Click on a product (e.g., Claw Hammer 16oz)
    cy.contains('Claw Hammer 16oz').click();

    // 3. Click "Add to Cart" button for the specific product
    // Find the SINGLE container for "Claw Hammer 16oz" and then click the button inside it.
    cy.get('[data-id="product-info"]')
      .filter((index, element) => {
        // Filter to find the element that actually contains the product title.
        return Cypress.$(element).text().includes('Claw Hammer 16oz');
      })
      .first() // Ensure we only select the first matching element.
      .within(() => { // Scope the search within this specific product container.
        cy.get('[data-testid="add-to-cart-btn"]').click();
      });

    // 4. Verify cart badge updates to show quantity "1"
    // Use the identified selector for the cart count.
    cy.get('span[data-id="cart-count"]').should('contain', '1');
  });
});
