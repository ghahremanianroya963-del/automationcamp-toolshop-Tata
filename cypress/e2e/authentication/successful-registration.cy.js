describe('Authentication', () => {
  it('Successful user registration', () => {
    const uniqueEmail = `user_${Date.now()}@automationcamp.org`;

    cy.visit('/auth/register');

    cy.contains('label', /first name/i)
      .parent()
      .find('input')
      .type('Test');

    cy.contains('label', /last name/i)
      .parent()
      .find('input')
      .type('User');

    cy.contains('label', /email address/i)
      .parent()
      .find('input')
      .type(uniqueEmail);

    cy.contains('label', /^password/i)
      .parent()
      .find('input')
      .type('welcome01');

    cy.contains('label', /confirm password/i)
      .parent()
      .find('input')
      .type('welcome01');

    cy.contains('label', /^phone$/i)
      .parent()
      .find('input')
      .type('09120000000');

    cy.contains('label', /date of birth/i)
      .parent()
      .find('input')
      .type('1995-01-01');

    cy.contains('button', /create account/i).click();

    cy.url().should('include', '/account/profile');
  });
});
