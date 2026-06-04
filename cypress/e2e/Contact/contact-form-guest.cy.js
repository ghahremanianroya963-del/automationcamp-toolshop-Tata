describe('Exercise 12 - Submit contact form as guest (Toolshop)', () => {
  it('submits contact form successfully', () => {
   
    cy.visit('/contact')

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

    cy.get('[data-testid="contact-submit"]')
      .should('be.visible')
      .and('not.be.disabled')
      .click();

    cy.contains(/thank you|message sent|success|submitted|we have received/i, { timeout: 10000 })
      .should('be.visible');
  });
});
