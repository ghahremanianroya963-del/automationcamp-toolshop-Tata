describe('Product', () => {
  it('Filter products by category (Power Tools)', () => {
    cy.visit('/');

    // پنل فیلترها روی بعضی viewportها hidden است
    // پس یا viewport را desktop کن، یا دکمه Filters را باز کن.
    cy.viewport(1280, 720);

    // حالا باید visible شود
    cy.get('[data-testid="category-power-tools"]').click();

    cy.location('search').should('include', 'category_id=cat-6');
    cy.contains(/power tools/i).should('be.visible');
  });
});
