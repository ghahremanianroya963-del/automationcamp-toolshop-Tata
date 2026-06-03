describe('API Testing - User Login', () => {

  it('Exercise 22: POST user login', () => {
    cy.request({
      method: 'POST',
      url: '/api/users/login',
      body: {
        email: 'customer@automationcamp.org',
        password: 'welcome01'
      }
    }).then((response) => {
      // بررسی وضعیت پاسخ که باید 200 باشد
      expect(response.status).to.eq(200);

      // بررسی فیلد access_token
      expect(response.body).to.have.property('access_token');
      
      // بررسی اطلاعات کاربر در پاسخ
      expect(response.body).to.have.property('user');
      expect(response.body.user).to.have.property('id');
      expect(response.body.user).to.have.property('email', 'customer@automationcamp.org');
      expect(response.body.user).to.have.property('role');
      
      cy.log('Login successful and token received.');
    });
  });

});
