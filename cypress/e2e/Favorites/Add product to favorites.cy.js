// cypress/e2e/Favorites/exercise-11-add-to-favorites-logged-in.cy.js

describe('11 - Favorites | Add product to favorites (logged in)', () => {
  const productName = 'Claw Hammer 16oz';
  const productUrl = '/product/prod-1';

  const login = () => {
    cy.visit('/auth/login');

    cy.get('input[type="email"]').should('be.visible').clear()
      .type('admin@automationcamp.org');

    cy.get('input[type="password"]').should('be.visible').clear()
      .type('welcome01', { log: false });

    cy.contains('button', /^sign in$/i).should('be.enabled').click();

    cy.location('pathname', { timeout: 10000 })
      .should('not.include', '/auth/login');
  };

  beforeEach(() => {
    cy.session('customer', login, {
      validate() {
        cy.visit('/account/favorites');
        cy.location('pathname', { timeout: 10000 }).should('eq', '/account/favorites');
      },
    });
  });

  it('Verify logged-in user can add to favorites (handling duplicate adds)', () => {
    // 1) برو به صفحه محصول
    cy.visit(productUrl);
    cy.contains('h1', productName, { timeout: 10000 }).should('be.visible');

    // 2) API مربوط به favorites را intercept کن
    cy.intercept('POST', '/api/favorites').as('addFavoriteApi');
    cy.intercept('GET', '/api/favorites').as('getFavoritesApi');

    // 3) روی دکمه favorite کلیک کن
    cy.get('[data-id="product-info"]').within(() => {
      cy.get('[data-id="btn-toggle-favorite"]')
        .should('be.visible')
        .and('not.be.disabled')
        .click({ force: true });
    });

    // 4) پاسخ POST /api/favorites را هندل کن (شامل 409)
    cy.wait('@addFavoriteApi', { timeout: 15000 }).then(({ response }) => {
      const status = response.statusCode;
      expect([200, 201, 204, 409]).to.include(status);
    });

    // 5) برو به صفحه favorites
    cy.visit('/account/favorites');
    cy.location('pathname', { timeout: 10000 }).should('eq', '/account/favorites');

    // 6) پاسخ GET /api/favorites را بپذیر (هم 200 و هم 304 اوکی است)
    cy.wait('@getFavoritesApi', { timeout: 15000 }).then(({ response }) => {
      expect([200, 304]).to.include(response.statusCode);
    });

    // 7) چک کن محصول در لیست دیده می‌شود
    cy.contains(productName, { timeout: 10000 }).should('be.visible');
  });
});
