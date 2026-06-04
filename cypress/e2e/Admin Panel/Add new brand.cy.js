describe('Add New Brand E2E Test', () => {
  it('should log in and add a new brand with a unique name/slug', () => {
  
    const uniqueTimestamp = Date.now();
    const brandName = `Unique Brand ${uniqueTimestamp}`;
    const brandSlug = `unique-brand-${uniqueTimestamp}`; 

    cy.visit('/auth/login');

   
    cy.get('[data-testid="email"]').type('admin@automationcamp.org');
    cy.get('[data-testid="password"]').type('welcome01');
    cy.get('[data-testid="login-submit"]').click();

   
    cy.url().should('not.include', '/auth/login');

  
    cy.visit('/admin/brands');

  
    cy.get('[data-testid="add-brand"]').click();

  
    cy.get('[data-testid="brand-name"]').type(brandName);


    cy.get('[data-testid="submit-brand"]').click();


    cy.contains(brandName).should('be.visible');
  });
});
