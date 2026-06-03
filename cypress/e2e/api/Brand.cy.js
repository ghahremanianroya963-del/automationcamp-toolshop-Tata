describe('API Testing - Brands with Authentication', () => {
  let authToken = '';

  before(() => {
    cy.request({
      method: 'POST',
      url: '/api/users/login', // تغییر مسیر از /api/auth/login به /api/users/login
      body: {
        email: 'admin@automationcamp.org',
        password: 'welcome01'
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      // توجه: اگر نام فیلد در پروژه شما متفاوت است (مثلاً token) آن را اصلاح کنید
      authToken = response.body.access_token; 
      cy.log('Token received:', authToken);
    });
  });

  it('Exercise 19: POST Create a new brand', () => {
    const uniqueId = Date.now();
    const brandName = `Brand API ${uniqueId}`;
    const brandSlug = `brand-api-${uniqueId}`;

    cy.request({
      method: 'POST',
      url: '/api/brands',
      headers: {
        Authorization: `Bearer ${authToken}`
      },
      body: {
        name: brandName,
        slug: brandSlug
      }
    }).then((response) => {
      // معمولاً برای POST موفق کد 201 برمی‌گردد
      expect(response.status).to.be.oneOf([200, 201]); 
      expect(response.body).to.have.property('name', brandName);
      expect(response.body).to.have.property('slug', brandSlug);
    });
  });
});
