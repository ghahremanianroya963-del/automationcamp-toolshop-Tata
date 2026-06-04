describe('API Testing - Add to Favorites', () => {

  let token;
  let productId;

  it('Exercise 26: POST add to favorites', () => {

    cy.request({
      method: 'POST',
      url: '/api/users/login',
      body: {
        email: 'admin@automationcamp.org',
        password: 'welcome01'
      }
    }).then((loginResponse) => {

      expect(loginResponse.status).to.eq(200);
      token = loginResponse.body.access_token;

      return cy.request('GET', '/api/products');
    })

    .then((productResponse) => {

      expect(productResponse.status).to.eq(200);

      const products = Array.isArray(productResponse.body)
        ? productResponse.body
        : productResponse.body.data || productResponse.body.products;

      productId = products[0].id;

      return cy.request({
        method: 'POST',
        url: '/api/favorites',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: {
          product_id: productId
        },
        failOnStatusCode: false
      });

    })

    .then((favResponse) => {

      expect([200, 201, 409]).to.include(favResponse.status);

      return cy.request({
        method: 'GET',
        url: '/api/favorites',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

    })

    .then((listResponse) => {

      expect(listResponse.status).to.eq(200);

      const favorites = Array.isArray(listResponse.body)
        ? listResponse.body
        : listResponse.body.data || listResponse.body.favorites;

      const item = favorites.find(
        f => f.product_id === productId || f.id === productId
      );

      expect(item).to.exist;

    });

  });

});
