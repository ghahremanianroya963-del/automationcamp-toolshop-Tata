describe('Admin Panel - Add Product', () => {

  it('Admin can add a new product', () => {

   
    cy.visit('/auth/login');
    cy.get('[data-testid="email"]').type('admin@automationcamp.org');
    cy.get('[data-testid="password"]').type('welcome01');
    cy.get('[data-testid="login-submit"]').click();

   
    cy.url().should('not.include', '/auth/login');

  
    cy.visit('/admin/products');


    const productName = `Test-Product-${Date.now()}`;


    cy.get('[data-testid="add-product"]').click();

    cy.get('[data-testid="product-name"]').type(productName);
    cy.get('[data-testid="product-description"]').type('High quality industrial product.');
    cy.get('[data-testid="product-price"]').type('199');
    cy.get('[data-testid="product-stock"]').type('10');

    cy.get('[data-testid="product-category"]').select('Hand Tools');
    cy.get('[data-testid="product-brand"]').select('ForgeFlex');

  
    cy.get('[data-testid="submit-product"]').click();

   
    cy.contains(productName).should('be.visible');
  });

});
