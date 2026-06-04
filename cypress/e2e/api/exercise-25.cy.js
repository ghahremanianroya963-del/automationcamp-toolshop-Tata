describe('API Testing - Place Order (Authenticated)', () => {

  let token;
  let productId;
  let cartId;

  it('Exercise 25: POST place order', () => {

    cy.request({
      method: 'POST',
      url: '/api/users/login',
      body: {
        email: 'admin@automationcamp.org',
        password: 'welcome01'
      }
    })
    .then((loginResponse) => {

      expect(loginResponse.status).to.eq(200);
      token = loginResponse.body.access_token;

      // 2️⃣ Get a valid product
      return cy.request({
        method: 'GET',
        url: '/api/products'
      });
    })

    .then((productResponse) => {

      expect(productResponse.status).to.eq(200);

      const products = Array.isArray(productResponse.body)
        ? productResponse.body
        : productResponse.body.data || productResponse.body.products;

      expect(products).to.be.an('array').and.not.be.empty;

      productId = products[0].id;

      return cy.request({
        method: 'POST',
        url: '/api/carts',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
    })

    .then((cartResponse) => {

      expect(cartResponse.status).to.be.oneOf([200, 201]);
      cartId = cartResponse.body.id;

      return cy.request({
        method: 'POST',
        url: `/api/carts/${cartId}`,
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: {
          product_id: productId,
          quantity: 1
        }
      });
    })

    .then((addResponse) => {

      expect(addResponse.status).to.be.oneOf([200, 201]);

      return cy.request({
        method: 'POST',
        url: '/api/invoices',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: {
          cart_id: cartId,
          address: {
            street: "Main Street 1",
            city: "Berlin",
            postal_code: "10115",
            country: "Germany"
          },
          payment: {
            method: "credit_card",
            card_number: "4111111111111111",
            expiry: "12/30",
            cvv: "123"
          }
        }
      });
    })

    .then((invoiceResponse) => {

      expect(invoiceResponse.status).to.eq(201);

      expect(invoiceResponse.body).to.have.property('id');
      expect(invoiceResponse.body).to.have.property(
        'status',
        'AWAITING_FULFILLMENT'
      );

      cy.log('Order successfully placed ✅');

    });

  });

});
