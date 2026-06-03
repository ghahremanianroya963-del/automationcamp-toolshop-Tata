describe('Exercise 12 - Submit contact form as guest (Toolshop)', () => {
  it('submits contact form successfully', () => {
    // Visit with FULL URL (manual)
    cy.visit('/contact')

    // Fill fields using stable data-testid selectors (from your DOM)
    cy.get('[data-testid="contact-name"]')
      .should('be.visible')
      .clear()
      .type('Automation Guest');

    cy.get('[data-testid="contact-email"]')
      .should('be.visible')
      .clear()
      .type('guest@example.com');

    cy.get('[data-testid="contact-subject"]')
      .should('be.visible')
      .clear()
      .type('Cypress contact form test');

    // Message (try contact-message first, otherwise fallback to first textarea)
    cy.get('body').then(($body) => {
      if ($body.find('[data-testid="contact-message"]').length) {
        cy.get('[data-testid="contact-message"]')
          .should('be.visible')
          .clear()
          .type('This is a guest message submitted by Cypress.');
      } else {
        cy.get('textarea')
          .first()
          .should('be.visible')
          .clear()
          .type('This is a guest message submitted by Cypress.');
      }
    });

    // Submit
    cy.get('[data-testid="contact-submit"]')
      .should('be.visible')
      .and('not.be.disabled')
      .click();

    // Success message (generic)
    cy.contains(/thank you|message sent|success|submitted|we have received/i, { timeout: 10000 })
      .should('be.visible');
  });
});
