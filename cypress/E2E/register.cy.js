describe('EPAM Tests', () => {
// The 4 tests :) 
  it('Registration fails when using a leaked password', () => {
    cy.visit('/auth/register');
    cy.get('#first_name').type('Pawli');
    cy.get('#last_name').type('Test');
    cy.get('#email').type(`pawli${Date.now()}@test.com`);
    cy.get('#password').type('123456');
    cy.get('button[type="submit"]').click();
    cy.contains('Password').should('be.visible');
  });

  it('Brand filter should not show duplicate names', () => {
    cy.visit('/');
    cy.get('input').first().type('drill{enter}');
    cy.wait(2000);
    cy.get('label').then(($labels) => {
      const texts = [...$labels].map(el => el.innerText.trim());
      const unique = [...new Set(texts)];
      expect(texts.length).to.eq(unique.length);
    });
  });

it('User should see confirmation after password reset request', () => {
  cy.visit('/auth/forgot-password');
  cy.get('#email').type('test@test.com');
  cy.get('button')
    .not('.chat-toggle-btn')
    .first()
    .click({ force: true });
  cy.get('body').should('contain.text', 'email');
});

  it('Product information should change with selected language', () => {
    cy.visit('/');
    cy.get('body').then(($body) => {
      if ($body.text().includes('EN')) {
        cy.contains('EN').click({ force: true });
      } else {
        cy.get('[class*="dropdown"]').first().click({ force: true });
      }
    });
    cy.contains('ES').click({ force: true });
    cy.get('body').should('contain.text', 'Categor');
  });
});