describe('Admin Panel - Disable User Account E2E Test', () => {
  const adminEmail = 'admin@automationcamp.org';
  const adminPassword = 'welcome01'; // Assuming admin password
  const userToDisableEmail = 'roya.tata@gmail.com';
  const userToDisablePassword = 'A@123456'; // Password provided by user

  it('should allow admin to disable a user account', () => {
    // 1. Login as admin
    cy.visit('/auth/login');
    cy.get('[data-testid="email"]').type(adminEmail);
    cy.get('[data-testid="password"]').type(adminPassword);
    cy.get('[data-testid="login-submit"]').click();
    cy.url().should('not.include', '/auth/login'); // Verify successful login

    // 2. Navigate to /admin/users
    cy.get('[data-testid="nav-users"]').click(); // Found selector
    cy.url().should('include', '/admin/users');

    // 3. Find the user and click 'Edit'
    // This approach finds the table row containing the target email, then finds the edit button within that row.
    cy.contains('td', userToDisableEmail).parent('tr').find('[data-testid="edit-user"]').click(); // Using selector from DevTools inspection

    // 4. Set account to disabled
    // The checkbox is currently checked (enabled). We need to uncheck it.
    // If it's a toggle, the logic might be different (e.g., click to toggle state).
    // Assuming it's a checkbox and we need to uncheck it.
    cy.get('[data-testid="enabled"]').uncheck(); // Uncheck the 'enabled' checkbox

    // 5. Save the changes
    cy.get('[data-testid="submit-user"]').click(); // Found selector for update button
    // Optionally, verify a success message if available after saving
    // cy.contains('User updated successfully').should('be.visible');

    // 6. Logout from admin account
    cy.get('[data-testid="sign-out-button"]').click(); // Assuming a sign-out button exists
    cy.url().should('include', '/auth/login'); // Verify logout

    // 7. Attempt to login as the disabled user
    cy.visit('/auth/login'); // Go back to login page
    cy.get('[data-testid="email"]').type(userToDisableEmail);
    cy.get('[data-testid="password"]').type(userToDisablePassword);
    cy.get('[data-testid="login-submit"]').click();

    // 8. Verify the user account is disabled and login fails
    // *** NEED Selector/Text for the error message ***
    // Example: If the error message is "Your account has been disabled." and has data-testid="login-error-message"
    // cy.get('[data-testid="login-error-message"]').should('be.visible').and('contain', 'Your account has been disabled.');

    // Alternative verification: Check if we are still on the login page or redirected back.
    cy.url().should('include', '/auth/login'); // Expect to stay on login page if login fails
    // Or check for a specific error message if you find its selector.
    // For now, we assume staying on login page indicates failure.
  });
});
