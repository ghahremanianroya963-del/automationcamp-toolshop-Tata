describe('Update Order Status E2E Test', () => {
  it('should allow admin to change order status to SHIPPED', () => {
  
    cy.visit('/auth/login');
    cy.get('[data-testid="email"]').type('admin@automationcamp.org');
    cy.get('[data-testid="password"]').type('welcome01');
    cy.get('[data-testid="login-submit"]').click();
    cy.url().should('not.include', '/auth/login');


    cy.get('[data-testid="nav-orders"]').click();
    cy.url().should('include', '/admin/orders');


    cy.get('[data-testid="view-order"]').first().click();

    cy.get('[data-testid="status-select"]').select('SHIPPED');


    cy.get('[data-testid="update-status"]').click();


    cy.get('[data-id="order-status-badge"]').should('contain', 'SHIPPED', { timeout: 10000 });
  });
});
