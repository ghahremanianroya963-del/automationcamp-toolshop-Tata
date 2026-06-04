describe('Admin Panel - Disable User Account E2E Test', () => {
  const adminEmail = 'admin@automationcamp.org';
  const adminPassword = 'welcome01'; 
  const userToDisableEmail = 'roya.tata@gmail.com';
  const userToDisablePassword = 'A@123456'; 

  it('should allow admin to disable a user account', () => {
  
    cy.visit('/auth/login');
    cy.get('[data-testid="email"]').type(adminEmail);
    cy.get('[data-testid="password"]').type(adminPassword);
    cy.get('[data-testid="login-submit"]').click();
    cy.url().should('not.include', '/auth/login'); 

  
    cy.get('[data-testid="nav-users"]').click(); 
    cy.url().should('include', '/admin/users');

 
    cy.contains('td', userToDisableEmail).parent('tr').find('[data-testid="edit-user"]').click(); 

  
    cy.get('[data-testid="enabled"]').uncheck(); 


    cy.get('[data-testid="submit-user"]').click(); 
  
    cy.get('[data-testid="sign-out-button"]').click(); 
    cy.url().should('include', '/auth/login'); 

  
    cy.visit('/auth/login'); 
    cy.get('[data-testid="email"]').type(userToDisableEmail);
    cy.get('[data-testid="password"]').type(userToDisablePassword);
    cy.get('[data-testid="login-submit"]').click();

  
    cy.url().should('include', '/auth/login'); 

  });
});
