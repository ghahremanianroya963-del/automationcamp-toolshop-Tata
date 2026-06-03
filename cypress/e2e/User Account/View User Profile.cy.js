describe('User Account - View User Profile', () => {

    it('Verify user can view their profile', () => {
        // ۱. ورود به سیستم
        cy.visit('/auth/login');
        cy.get('[data-testid="email"]').type('customer@automationcamp.org');
        cy.get('[data-testid="password"]').type('welcome01');
        cy.get('[data-testid="login-submit"]').click();

        // ۲. اطمینان از خروج از صفحه لاگین
        cy.url().should('not.include', '/auth/login');
        
        // ۳. رفتن به صفحه پروفایل
        cy.visit('/account/profile');

        // ۴. بررسی مقادیر فیلدها (بر اساس دیتای واقعی در تصویر شما)
        cy.get('[data-testid="first-name"]').should('have.value', 'Jane');
        cy.get('[data-testid="last-name"]').should('have.value', 'Doe');
        cy.get('[data-testid="email"]').should('have.value', 'customer@automationcamp.org');
        cy.get('[data-testid="phone"]').should('have.value', '+1-555-100-0001');
        cy.get('[data-testid="dob"]').should('have.value', '1990-05-15');

        // ۵. بررسی فیلدهای آدرس (با فرض وجود در ادامه فرم)
        cy.get('[data-testid="street"]').should('have.value', '456 Main Street');
        cy.get('[data-testid="city"]').should('have.value', 'Springfield');
        cy.get('[data-testid="postal-code"]').should('have.value', '62701');
        cy.get('[data-testid="country"]').should('have.value', 'US');

        // ۶. بررسی دکمه ذخیره و عنوان صفحه
        cy.get('[data-testid="update-profile"]').should('be.visible');
        cy.contains('Change Password').should('be.visible');
    });

});
