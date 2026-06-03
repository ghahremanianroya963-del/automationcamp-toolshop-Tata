describe('Admin Panel - Brand Management', () => {
  
  beforeEach(() => {
    // ۱. رفتن به صفحه لاگین درست
    cy.visit('/auth/login');

    // ۲. لاگین با اطلاعات ادمین
    cy.get('[data-testid="email"]').type('admin@automationcamp.org');
    cy.get('[data-testid="password"]').type('welcome01');
    cy.get('[data-testid="login-submit"]').click();

    // اطمینان از خروج از صفحه لاگین
    cy.url().should('not.include', '/auth/login');
  });

  it('Verify admin can add a brand', () => {
    // ۳. تولید یک نام برند یکتا (مثلاً: Samsung-1717420)
    const uniqueBrandName = `Samsung-${Date.now()}`;

    // ۴. رفتن به منوی برندها
    cy.get('[data-testid="nav-brands"]').click();

    // ۵. کلیک روی دکمه افزودن
    cy.get('[data-testid="add-brand"]').click();

    // ۶. وارد کردن نام برند یکتا
    cy.get('[data-testid="brand-name"]').type(uniqueBrandName);

    // ۷. کلیک روی دکمه Create
    cy.get('[data-testid="submit-brand"]').click();

    // ۸. تایید نهایی: بررسی اینکه نام دقیق در لیست ظاهر شده است
    cy.contains(uniqueBrandName).should('be.visible');
  });
});
