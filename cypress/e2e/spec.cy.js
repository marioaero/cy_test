describe('Test Login Unified', () => {

  let setToken;
  before(() => {
    cy.fixture('token.json').then((Token) => {
      setToken = Token;
    });
  });

  Cypress.Commands.add('loginToApp', () => {
    cy.visit('https://internal.myenterprise.telkomsel.com');

    cy.contains('div', 'Sign In').click();
    cy.wait(5000);
    cy.origin('https://login.microsoftonline.com', { args: { setToken } }, ({ setToken }) => {
      cy.get('input[type="email"]').type(setToken.email);
      cy.get('input[type="submit"]').click();
      cy.wait(5000);
    });

    // cy.origin('https://identity.telkomsel.co.id', { args: { setToken } }, ({ setToken }) => {
      cy.get('input[id="username"]').type(setToken.username);
      cy.get('input[id="password"]').type(setToken.password);
      cy.wait(2000);
      cy.get('input[type="submit"]').click();
      cy.wait(10000);
      cy.get('body').then(($body) => {       
        if ($body.find('div.section').length > 0) {        
          cy.get('.section input[type="radio"]')
            .eq(setToken.approvalIBM - 1) // Convert to 0-indexed
            .check()
            .should('be.checked')
        cy.wait(1000);
        cy.get('input[type="submit"]').click();
        cy.wait(1000);
        cy.wait(10000);
        } else {
          cy.wait(10000);
        }
      })
    // });

    cy.origin('https://login.microsoftonline.com', () => {
      cy.wait(1000);
      cy.get('input[type="submit"]').click();
    });

  
    cy.wait(5000);
    
  });

  it('passes', () => {
    cy.session('mySession', () => {
      cy.loginToApp();
    });
    for(let i = 0; i<=23000 ;i++){
    cy.visit('https://internal.myenterprise.telkomsel.com');
    cy.wait(4000);


    // when expired session login 1 hour
    cy.get('body').then(($body) => {
      if ($body.find('div.ContentWrapper-commons-service__sc-t9jb4-2.gMulNz.modalContent').length > 0) {
        // Click OK button if modal is present
        cy.get('button.BaseButton-commons-service__sc-mc0uij-0.Contained-commons-service__sc-mc0uij-1.jzPrGl')
          .contains('OK')
          .click();
        cy.contains('div', 'Sign In').click();
        cy.wait(5000);
      }else 
          if ($body.find('.WelcomeToTelkomsel-shell__sc-1gmqrav-17').length > 0) {
            // Click OK button if modal is present
            cy.contains('div', 'Sign In').click();
            cy.wait(5000);
          }
        })
        
      
    // Simpan LOCAL_STORAGE ke file JSON
    cy.window().then((window) => {
      const localStorageData = {};
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        localStorageData[key] = window.localStorage.getItem(key);
      }
      cy.writeFile('cypress/fixtures/local_storage.json', localStorageData);
    });

    cy.wait(3610000);
    // cy.wait(10000);
    cy.reload();
  }
  });
})
