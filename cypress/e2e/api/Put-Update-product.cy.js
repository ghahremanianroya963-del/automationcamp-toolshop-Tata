describe('API Testing - Update Product (Admin)', () => {
  let authToken = '';
  let targetProductId = '';

  before(() => {
    // ۱. دریافت توکن ادمین
    cy.request({
      method: 'POST',
      url: '/api/users/login',
      body: {
        email: 'admin@automationcamp.org',
        password: 'welcome01'
      }
    }).then((response) => {
      authToken = response.body.access_token;

      // ۲. دریافت لیست محصولات برای پیدا کردن یک ID معتبر
      return cy.request('/api/products');
    }).then((productsResponse) => {
      // انتخاب ID اولین محصول موجود در لیست
      targetProductId = productsResponse.body.data[0].id;
      cy.log('Target Product ID:', targetProductId);
    });
  });

  it('Exercise 20: PUT update product and verify changes', () => {
    const updatedName = `Updated Product ${Date.now()}`;
    const updatedPrice = 99.99;

    // ۳. ارسال درخواست PUT با ID واقعی
    cy.request({
      method: 'PUT',
      url: `/api/products/${targetProductId}`,
      headers: {
        Authorization: `Bearer ${authToken}`
      },
      body: {
        name: updatedName,
        price: updatedPrice,
        // برخی APIها فیلدهای دیگر را هم اجباری می‌دانند، 
        // اگر خطا داد، فیلدهایی مثل description یا category_id را اضافه کنید.
      }
    }).then((putResponse) => {
      expect(putResponse.status).to.eq(200);
      expect(putResponse.body).to.have.property('name', updatedName);
      
      // ۴. تایید نهایی با GET
      cy.request(`/api/products/${targetProductId}`).then((getResponse) => {
        expect(getResponse.body.name).to.eq(updatedName);
        expect(Number(getResponse.body.price)).to.eq(updatedPrice);
      });
    });
  });
});
