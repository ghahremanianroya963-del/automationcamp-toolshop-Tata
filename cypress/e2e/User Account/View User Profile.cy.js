describe('User Account - View User Profile', () => {

    it('Verify user can view their profile', () => {
        cy.visit('/auth/login');
        cy.get('[data-testid="email"]').type('customer@automationcamp.org');
        cy.get('[data-testid="password"]').type('welcome01');
        cy.get('[data-testid="login-submit"]').click();

        cy.url().should('not.include', '/auth/login');
        
        cy.visit('/account/profile');

        cy.get('[data-testid="first-name"]').should('have.value', 'Jane');
        cy.get('[data-testid="last-name"]').should('have.value', 'Doe');
        cy.get('[data-testid="email"]').should('have.value', 'customer@automationcamp.org');
        cy.get('[data-testid="phone"]').should('have.value', '+1-555-100-0001');
        cy.get('[data-testid="dob"]').should('have.value', '1990-05-15');

        cy.get('[data-testid="street"]').should('have.value', '456 Main Street');
        cy.get('[data-testid="city"]').should('have.value', 'Springfield');
        cy.get('[data-testid="postal-code"]').should('have.value', '62701');
        cy.get('[data-testid="country"]').should('have.value', 'US');

        cy.get('[data-testid="update-profile"]').should('be.visible');
        cy.contains('Change Password').should('be.visible');
    });

});
