describe('Admin Panel - Brand Management', () => {
  
  beforeEach(() => {
  
    cy.visit('/auth/login');

   
    cy.get('[data-testid="email"]').type('admin@automationcamp.org');
    cy.get('[data-testid="password"]').type('welcome01');
    cy.get('[data-testid="login-submit"]').click();


    cy.url().should('not.include', '/auth/login');
  });

  it('Verify admin can add a brand', () => {
  
    const uniqueBrandName = `Samsung-${Date.now()}`;

    
    cy.get('[data-testid="nav-brands"]').click();

  
    cy.get('[data-testid="add-brand"]').click();

   
    cy.get('[data-testid="brand-name"]').type(uniqueBrandName);


    cy.get('[data-testid="submit-brand"]').click();

  
    cy.contains(uniqueBrandName).should('be.visible');
  });
});
