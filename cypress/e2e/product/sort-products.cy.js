describe('Product Sorting', () => {
  it('Sorts products by price (Low to High)', () => {
    // 1. Navigate to the home page
    cy.visit('/'); // Assuming '/' is your homepage

    // 2. Select "Price (Low - High)" from the sort dropdown
    // Use the data-testid 'sort-select' to target the dropdown
    cy.get('[data-testid="sort-select"]').select('Price Low-High');

    // 3. Verify product order
    // Wait for the sorting to apply and products to re-render
    cy.wait(1000); // Adjust wait time if necessary

    // Get all the visible product prices
    cy.get('[data-testid="product-price"]').then(($prices) => {
      const prices = $prices.map((index, el) => Cypress.$(el).text()).get();

      // Extract numeric values from prices (e.g., remove '$', ',', etc.)
      const numericPrices = prices.map(price => parseFloat(price.replace(/[^0-9.]/g, '')));

      // Verify that the prices are in ascending order
      for (let i = 0; i < numericPrices.length - 1; i++) {
        expect(numericPrices[i]).to.be.at.most(numericPrices[i + 1]);
      }

      // Optional: Log the sorted prices for debugging
      cy.log('Sorted Prices (Low to High):', numericPrices);
    });
  });
});
