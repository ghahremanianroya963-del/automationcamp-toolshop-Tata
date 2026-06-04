describe('API Testing - Brands with Authentication', () => {
  let authToken = '';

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
      
      authToken = response.body.access_token; 
      cy.log('Token received:', authToken);
    });
  });

  it('Exercise 19: POST Create a new brand', () => {
    const uniqueId = Date.now();
    const brandName = `Brand API ${uniqueId}`;
    const brandSlug = `brand-api-${uniqueId}`;

    cy.request({
      method: 'POST',
      url: '/api/brands',
      headers: {
        Authorization: `Bearer ${authToken}`
      },
      body: {
        name: brandName,
        slug: brandSlug
      }
    }).then((response) => {
  
      expect(response.status).to.be.oneOf([200, 201]); 
      expect(response.body).to.have.property('name', brandName);
      expect(response.body).to.have.property('slug', brandSlug);
    });
  });
});
