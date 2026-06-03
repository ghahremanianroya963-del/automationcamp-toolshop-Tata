describe('Admin - Add Brand', () => {

  it('Admin can add a new brand', () => {

    cy.visit('/login')

    cy.get('#email').type('admin@automationcamp.org')
    cy.get('#password').type('password123')
    cy.get('button[type="submit"]').click()

    cy.visit('/admin/brands')

    cy.contains('Add Brand').click()

    const brandName = 'TestBrand' + Date.now()

    cy.get('input[name="name"]').type(brandName)
    cy.contains('Save').click()

    cy.contains(brandName).should('be.visible')

  })

})
