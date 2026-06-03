describe('API Testing - Products', () => {
  
  it('Exercise 18: GET all products and verify structure', () => {
    // ارسال درخواست GET به API محصولات
    cy.request({
      method: 'GET',
      url: '/api/products', // آدرس API (اگر baseUrl تنظیم شده باشد)
      failOnStatusCode: false // اجازه می‌دهد حتی اگر خطا داد تست ادامه یابد تا وضعیت را چک کنیم
    }).then((response) => {
      
      // ۱. بررسی کد وضعیت (باید 200 باشد)
      expect(response.status).to.eq(200);

      // ۲. بررسی اینکه پاسخ شامل ویژگی data است و یک آرایه می‌باشد (برای Pagination)
      expect(response.body).to.have.property('data');
      expect(response.body.data).to.be.an('array');

      // ۳. بررسی ساختار اولین محصول در لیست (id, name, price)
      if (response.body.data.length > 0) {
        const product = response.body.data[0];
        
        expect(product).to.have.property('id');
        expect(product).to.have.property('name');
        expect(product).to.have.property('price');
        
        // چک کردن نوع داده‌ها (اختیاری)
        expect(product.name).to.be.a('string');
        expect(product.price).to.be.a('number');
      }
    });
  });

});
