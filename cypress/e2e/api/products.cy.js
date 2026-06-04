describe('API Testing - Products', () => {
  
  it('Exercise 18: GET all products and verify structure', () => {

    cy.request({
      method: 'GET',
      url: '/api/products', 
      failOnStatusCode: false 
    }).then((response) => {
      
      expect(response.status).to.eq(200);

      expect(response.body).to.have.property('data');
      expect(response.body.data).to.be.an('array');

      if (response.body.data.length > 0) {
        const product = response.body.data[0];
        
        expect(product).to.have.property('id');
        expect(product).to.have.property('name');
        expect(product).to.have.property('price');
        
        expect(product.name).to.be.a('string');
        expect(product.price).to.be.a('number');
      }
    });
  });

});
