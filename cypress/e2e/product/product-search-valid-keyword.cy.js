// cypress/e2e/product/product-search-valid-keyword.cy.js

describe('Product', () => {
  it('Product search with valid keyword', () => {
    const keyword = 'hammer';

    cy.intercept('GET', '**/api/products**').as('getProducts');

    cy.visit('/');
    cy.contains(/all products/i).should('be.visible');
    cy.wait('@getProducts');

    // سرچ با Enter (چون دکمه سرچ ممکن است متن نداشته باشد)
    cy.get('input[type="search"], input[placeholder*="Search" i]')
      .first()
      .clear()
      .type(`${keyword}{enter}`);

    cy.wait('@getProducts');

    // انتظار: محصولات مرتبط نمایش داده شوند
    cy.contains(/claw hammer/i).should('be.visible');

    // و مطمئن شو حداقل یک محصول آمده
    cy.contains('button', /^add$/i).should('have.length.at.least', 1);
  });
});
