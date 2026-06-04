describe('API Testing - User Login', () => {

  it('Exercise 22: POST user login', () => {
    cy.request({
      method: 'POST',
      url: '/api/users/login',
      body: {
        email: 'admin@automationcamp.org',
        password: 'welcome01'
      }
    }).then((response) => {

      expect(response.status).to.eq(200);

      expect(response.body).to.have.property('access_token');
      expect(response.body.access_token)
        .to.be.a('string')
        .and.not.be.empty;

      expect(response.body).to.have.property('user');
      expect(response.body.user)
        .to.include.all.keys('id', 'email', 'role');

      expect(response.body.user.email)
        .to.eq('admin@automationcamp.org');

      cy.log('Login successful and token received.');
    });
  });

});
