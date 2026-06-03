describe('Authentication', () => {
  it('Invalid login - wrong password', () => {
    cy.visit('/auth/login');

    cy.get('input[type="email"]').type('customer@automationcamp.org');
    cy.get('input[type="password"]').type('wrongPassword01');

    cy.contains('button', /sign in/i).click();

    cy.contains(/invalid credentials/i).should('be.visible');
  });
});
