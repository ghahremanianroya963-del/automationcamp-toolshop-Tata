describe('API Testing - Create Cart and Add Item', () => {

  let cartId;
  let productId;

  it('Exercise 24: POST create cart and add item', () => {

    cy.request('GET', '/api/products')
      .then((productResponse) => {

        expect(productResponse.status).to.eq(200);

        let products;

        if (Array.isArray(productResponse.body)) {
          products = productResponse.body;
        }

        else if (Array.isArray(productResponse.body.data)) {
          products = productResponse.body.data;
        }

        else if (Array.isArray(productResponse.body.products)) {
          products = productResponse.body.products;
        }

        else {
          throw new Error('Products array not found in response');
        }

        expect(products.length).to.be.greaterThan(0);

        productId = products[0].id;

        return cy.request({
          method: 'POST',
          url: '/api/carts'
        });
      })

      .then((cartResponse) => {

        expect(cartResponse.status).to.be.oneOf([200, 201]);

        cartId = cartResponse.body.id;

        return cy.request({
          method: 'POST',
          url: `/api/carts/${cartId}`,
          body: {
            product_id: productId,
            quantity: 2
          }        });
      })

      .then((addResponse) => {

        expect(addResponse.status).to.be.oneOf([200, 201]);

        return cy.request({
          method: 'GET',
          url: `/api/carts/${cartId}`
        });
      })

      .then((cartResponse) => {

        expect(cartResponse.status).to.eq(200);

        const item = cartResponse.body.items.find(
          i => i.product_id === productId
        );

        expect(item).to.exist;
        expect(item.quantity).to.eq(2);

        cy.log('Product successfully added ✅');
      });

  });

});
