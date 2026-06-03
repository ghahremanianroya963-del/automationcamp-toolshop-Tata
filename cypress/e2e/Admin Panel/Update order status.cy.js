describe('Update Order Status E2E Test', () => {
  it('should allow admin to change order status to SHIPPED', () => {
    // 1. Login as admin
    cy.visit('/auth/login');
    cy.get('[data-testid="email"]').type('admin@automationcamp.org');
    cy.get('[data-testid="password"]').type('welcome01');
    cy.get('[data-testid="login-submit"]').click();
    cy.url().should('not.include', '/auth/login');

    // 2. Navigate to /admin/orders
    cy.get('[data-testid="nav-orders"]').click();
    cy.url().should('include', '/admin/orders');

    // 3. Click on the "View" link of the first order
    cy.get('[data-testid="view-order"]').first().click();

    // 4. Change status to "SHIPPED"
    // Assuming 'SHIPPED' is the correct value attribute for the option.
    // If not, adjust 'SHIPPED' to the actual value (e.g., 'shipped').
    cy.get('[data-testid="status-select"]').select('SHIPPED');

    // 5. Click the "Update Status" button which also acts as Save
    cy.get('[data-testid="update-status"]').click();

    // 6. Verify the order status is updated to SHIPPED
    // Using the data-id from the file context to check the displayed status.
    // Added a timeout for robustness.
    cy.get('[data-id="order-status-badge"]').should('contain', 'SHIPPED', { timeout: 10000 });
  });
});
