describe('Product Sorting', () => {
  it('Sorts products by price (Low to High)', () => {
    cy.visit('/'); 

    cy.get('[data-testid="sort-select"]').select('Price Low-High');

  
    cy.wait(1000); 


    cy.get('[data-testid="product-price"]').then(($prices) => {
      const prices = $prices.map((index, el) => Cypress.$(el).text()).get();

   
      const numericPrices = prices.map(price => parseFloat(price.replace(/[^0-9.]/g, '')));

      for (let i = 0; i < numericPrices.length - 1; i++) {
        expect(numericPrices[i]).to.be.at.most(numericPrices[i + 1]);
      }

      cy.log('Sorted Prices (Low to High):', numericPrices);
    });
  });
});
