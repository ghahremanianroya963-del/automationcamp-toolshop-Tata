describe('API Testing - Protected Endpoint Without Token', () => {

  it('Exercise 27: Should return 401 when no Authorization header is sent', () => {

    cy.request({
      method: 'GET',
      url: '/api/users/me',
      failOnStatusCode: false   
    })
    .then((response) => {

      expect(response.status).to.eq(401);

      expect(response.body).to.have.property('message');



    });

  });

});
