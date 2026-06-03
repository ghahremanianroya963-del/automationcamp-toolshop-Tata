// cypress/e2e/Shopping+Cart/remove-cart-item.cy.js

describe('Exercise 10 - Remove product from cart', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit('http://localhost:5173/');
  });

  it('adds a product to cart and removes it from checkout', () => {
    const productName = 'Claw Hammer 16oz';

    // 1) برو صفحه محصول
    cy.contains(productName).click();

    // 2) فقط Add to Cart مربوط به محصول اصلی (نه Related Products)
    cy.get('[data-id="product-info"]').within(() => {
      cy.contains('button', /add to cart/i).click();
      // یا اگر حتما می‌خواهی data-testid:
      // cy.get('[data-testid="add-to-cart-btn"]').first().click();
    });

    // 3) تایید سبد پر شده
    cy.get('span[data-id="cart-count"]').should('have.text', '1');

    // 4) برو Checkout
    cy.get('a[data-testid="nav-cart"]').click();
    cy.get('[data-id="page-checkout"]').should('be.visible');

    // 5) حذف آیتم از سبد
    cy.get('[data-testid="cart-item"]').first().within(() => {
      // حالت استاندارد تمرین‌ها:
      cy.get('[data-id="btn-remove-cart-item"]').click({ force: true });
      // اگر این selector وجود نداشت، این خط را جایگزین کن:
      // cy.contains('button', '×').click({ force: true });
    });

    // 6) تایید خالی شدن سبد
    cy.contains(/your cart is empty/i).should('be.visible');

    // badge ممکن است 0 شود یا کلاً حذف شود؛ هر دو را پوشش می‌دهیم
    cy.get('body').then($body => {
      if ($body.find('span[data-id="cart-count"]').length) {
        cy.get('span[data-id="cart-count"]').should('have.text', '0');
      } else {
        cy.get('span[data-id="cart-count"]').should('not.exist');
      }
    });
  });
});
