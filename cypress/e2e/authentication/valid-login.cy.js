describe('Authentication', () => {
  it('Valid user login', () => {
    cy.visit('/auth/login');

    cy.get('input[type="email"]').type('customer@automationcamp.org');
    cy.get('input[type="password"]').type('welcome01');
    cy.contains('button', 'Sign in').click();

    cy.url().should('eq', `${Cypress.config('baseUrl')}/`);
    cy.get('header').should('be.visible');
  });
});
