describe('Product', () => {
  it('Filter products by category (Power Tools)', () => {
    cy.visit('/');


    cy.viewport(1280, 720);

    cy.get('[data-testid="category-power-tools"]').click();

    cy.location('search').should('include', 'category_id=cat-6');
    cy.contains(/power tools/i).should('be.visible');
  });
});
