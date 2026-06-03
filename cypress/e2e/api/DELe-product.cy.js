describe('API Testing - Delete Product (Admin)', () => {
  let authToken = '';
  let targetProductId = ''; // This variable will hold the dynamic product ID

  before(() => {
    // 1. Login as admin to get the token
    cy.request({
      method: 'POST',
      url: '/api/users/login',
      body: {
        email: 'admin@automationcamp.org',
        password: 'welcome01'
      }
    }).then((response) => {
      // Assert status code for login
      expect(response.status).to.eq(200);
      if (!response.body || !response.body.access_token) {
        // Log the response body for debugging if login fails
        cy.log('Login Response Body:', JSON.stringify(response.body));
        throw new Error('Login failed: access_token not found in response body.');
      }
      authToken = response.body.access_token; // Store the token
      cy.log('Admin logged in successfully. Token obtained.');

      // 2. Get the list of products to find a valid ID for deletion
      return cy.request('/api/products');
    }).then((productsResponse) => {
      // Log the entire response body for debugging purposes
      cy.log('Response from /api/products:', JSON.stringify(productsResponse.body));

      // Check if the request for products was successful
      if (productsResponse.status !== 200) {
         throw new Error(`Failed to retrieve products. Status code: ${productsResponse.status}. Response body: ${JSON.stringify(productsResponse.body)}`);
      }

      // Robust check for products data: ensure body exists, data is an array, and it's not empty
      if (!productsResponse.body || !Array.isArray(productsResponse.body.data) || productsResponse.body.data.length === 0) {
        // If no products are found or response structure is invalid, fail the test.
        throw new Error('No products found or response structure is invalid. Cannot proceed with delete test.');
      }

      // *** CRITICAL FIX: Extract the ID dynamically ***
      targetProductId = productsResponse.body.data[0].id;
      cy.log('Product to be deleted ID:', targetProductId); // Log the actual dynamic ID
    });
  });

  it('Exercise 21: DELETE product and verify deletion', () => {
    // Ensure targetProductId has been set correctly in the before hook
    if (!targetProductId) {
      // This error should ideally not be reached if the before hook is correctly implemented and throws errors.
      throw new Error('Target Product ID was not set. Check the before hook and API response.');
    }

    // 3. Send the DELETE request using the dynamically fetched product ID
    cy.request({
      method: 'DELETE',
      url: `/api/products/${targetProductId}`, // *** Use the dynamically fetched targetProductId ***
      headers: {
        Authorization: `Bearer ${authToken}`
      }
    }).then((deleteResponse) => {
      // Assert that the deletion was successful (usually 200 or 204)
      expect(deleteResponse.status).to.be.oneOf([200, 204]);
      cy.log(`Product with ID ${targetProductId} deleted successfully. Status: ${deleteResponse.status}`);

      // 4. Try to GET the deleted product and verify it's not found
      cy.request({
        url: `/api/products/${targetProductId}`, // *** Use the dynamically fetched targetProductId ***
        failOnStatusCode: false // Important: Allow the test to continue if 404 is returned
      }).then((getResponse) => {
        expect(getResponse.status).to.eq(404); // Expect 404 Not Found
        cy.log(`GET request for deleted product ${targetProductId} returned status 404, as expected.`);
      });
    });
  });
});
