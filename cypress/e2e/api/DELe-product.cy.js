describe('API Testing - Delete Product (Admin)', () => {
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
     
      expect(response.status).to.eq(200);
      if (!response.body || !response.body.access_token) {
        
        cy.log('Login Response Body:', JSON.stringify(response.body));
        throw new Error('Login failed: access_token not found in response body.');
      }
      authToken = response.body.access_token; 
      cy.log('Admin logged in successfully. Token obtained.');

      
      return cy.request('/api/products');
    }).then((productsResponse) => {
      
      cy.log('Response from /api/products:', JSON.stringify(productsResponse.body));

      
      if (productsResponse.status !== 200) {
         throw new Error(`Failed to retrieve products. Status code: ${productsResponse.status}. Response body: ${JSON.stringify(productsResponse.body)}`);
      }

      
      if (!productsResponse.body || !Array.isArray(productsResponse.body.data) || productsResponse.body.data.length === 0) {
      
        throw new Error('No products found or response structure is invalid. Cannot proceed with delete test.');
      }

    
      targetProductId = productsResponse.body.data[0].id;
      cy.log('Product to be deleted ID:', targetProductId); 
    });
  });

  it('Exercise 21: DELETE product and verify deletion', () => {
   
    if (!targetProductId) {
      
      throw new Error('Target Product ID was not set. Check the before hook and API response.');
    }

    
    cy.request({
      method: 'DELETE',
      url: `/api/products/${targetProductId}`, 
      headers: {
        Authorization: `Bearer ${authToken}`
      }
    }).then((deleteResponse) => {
      
      expect(deleteResponse.status).to.be.oneOf([200, 204]);
      cy.log(`Product with ID ${targetProductId} deleted successfully. Status: ${deleteResponse.status}`);

      
      cy.request({
        url: `/api/products/${targetProductId}`, 
        failOnStatusCode: false 
      }).then((getResponse) => {
        expect(getResponse.status).to.eq(404); 
        cy.log(`GET request for deleted product ${targetProductId} returned status 404, as expected.`);
      });
    });
  });
});
