describe('Admin Panel - Add Product', () => {

  it('Admin can add a new product', () => {

    // 1️⃣ Login as admin
    cy.visit('/auth/login');
    cy.get('[data-testid="email"]').type('admin@automationcamp.org');
    cy.get('[data-testid="password"]').type('welcome01');
    cy.get('[data-testid="login-submit"]').click();

    // اطمینان از موفق بودن لاگین
    cy.url().should('not.include', '/auth/login');

    // 2️⃣ Navigate to /admin/products
    cy.visit('/admin/products');

    // ساخت نام یکتا برای جلوگیری از Duplicate
    const productName = `Test-Product-${Date.now()}`;

    // 3️⃣ Click Add Product
    cy.get('[data-testid="add-product"]').click();

    // 4️⃣ Fill all required fields
    cy.get('[data-testid="product-name"]').type(productName);
    cy.get('[data-testid="product-description"]').type('High quality industrial product.');
    cy.get('[data-testid="product-price"]').type('199');
    cy.get('[data-testid="product-stock"]').type('10');

    cy.get('[data-testid="product-category"]').select('Hand Tools');
    cy.get('[data-testid="product-brand"]').select('ForgeFlex');

    // 5️⃣ Save
    cy.get('[data-testid="submit-product"]').click();

    // ✅ Assertion
    cy.contains(productName).should('be.visible');
  });

});
