describe('API Testing - Update Product (Admin)', () => {
  let authToken = '';
  let targetProductId = '';

  before(() => {
  
    cy.request({
      method: 'POST',
      url: '/api/users/login',
      body: {
        email: 'admin@automationcamp.org',
        password: 'welcome01'
      }
    }).then((response) => {
      authToken = response.body.access_token;

      return cy.request('/api/products');
    }).then((productsResponse) => {
      targetProductId = productsResponse.body.data[0].id;
      cy.log('Target Product ID:', targetProductId);
    });
  });

  it('Exercise 20: PUT update product and verify changes', () => {
    const updatedName = `Updated Product ${Date.now()}`;
    const updatedPrice = 99.99;

    cy.request({
      method: 'PUT',
      url: `/api/products/${targetProductId}`,
      headers: {
        Authorization: `Bearer ${authToken}`
      },
      body: {
        name: updatedName,
        price: updatedPrice,
      }
    }).then((putResponse) => {
      expect(putResponse.status).to.eq(200);
      expect(putResponse.body).to.have.property('name', updatedName);
      
      cy.request(`/api/products/${targetProductId}`).then((getResponse) => {
        expect(getResponse.body.name).to.eq(updatedName);
        expect(Number(getResponse.body.price)).to.eq(updatedPrice);
      });
    });
  });
});
