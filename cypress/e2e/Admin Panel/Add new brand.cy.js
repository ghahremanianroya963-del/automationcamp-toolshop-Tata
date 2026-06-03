describe('Add New Brand E2E Test', () => {
  it('should log in and add a new brand with a unique name/slug', () => {
    // Generate a unique name and slug for this test run
    const uniqueTimestamp = Date.now();
    const brandName = `Unique Brand ${uniqueTimestamp}`;
    const brandSlug = `unique-brand-${uniqueTimestamp}`; // Assuming slug generation logic matches this format

    // 1. Visit the login page
    cy.visit('/auth/login');

    // 2. Fill in login credentials and submit
    cy.get('[data-testid="email"]').type('admin@automationcamp.org');
    cy.get('[data-testid="password"]').type('welcome01');
    cy.get('[data-testid="login-submit"]').click();

    // 3. Verify successful login
    cy.url().should('not.include', '/auth/login');

    // 4. Navigate to the brands page
    cy.visit('/admin/brands');

    // 5. Click the "Add Brand" button
    cy.get('[data-testid="add-brand"]').click();

    // 6. Fill in the brand name with the unique name
    cy.get('[data-testid="brand-name"]').type(brandName);

    // 7. Optional: If the slug field is editable and you need to ensure uniqueness,
    //    you might need to uncomment and adjust this line.
    //    First, find the correct data-testid for the slug input field.
    // cy.get('[data-testid="slug-field"]').clear().type(brandSlug);

    // 8. Click the "Create" button using the correct data-testid
    cy.get('[data-testid="submit-brand"]').click();

    // 9. Verify the brand was added using the unique name
    // This check is more reliable now because the name is unique.
    cy.contains(brandName).should('be.visible');
  });
});
