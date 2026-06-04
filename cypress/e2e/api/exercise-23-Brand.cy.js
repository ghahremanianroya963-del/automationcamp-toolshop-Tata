describe('API Testing - Create Brand (Admin)', () => {

  let token;

  before(() => {
   
    cy.request({
      method: 'POST',
      url: '/api/users/login',
      body: {
        email: 'admin@automationcamp.org',
        password: 'welcome01'
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      token = response.body.access_token;
    });
  });

  it('Exercise 23: POST create brand (Admin)', () => {

    cy.request({
      method: 'POST',
      url: '/api/brands',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: {
        name: 'Test Brand Cypress'
      }
    }).then((response) => {

    
      expect(response.status).to.eq(201);

   
      expect(response.body).to.have.property('id');
      expect(response.body).to.have.property('name', 'Test Brand Cypress');

      cy.log('Brand created successfully');
    });

  });

});
