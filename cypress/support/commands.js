Cypress.Commands.add('validateElementText',(selector,expectedText)=>{
selector.should('contain.text',expectedText);
});

// Cypress.Commands.add('enterCredentials',(userName,userPassword)=>{
//     cy.get('#userid').clear().type(userName);
//     cy.get('#userpassword').clear().type(userPassword);
// });

Cypress.Commands.add('clickButton',(selector)=>{
    selector.click();
});

// Cypress.Commands.add('enterCustomerDetails',(userName,userMailId,userPhone,userAddress)=>{
//     cy.get('input[id="name"]').clear().type(userName);
//     cy.get('input[id="email"]').clear().type(userMailId);
//     cy.get('input[placeholder="Enter Phone"]').clear().type(userPhone);
//     cy.get('div [id="textarea"]').clear().type(userAddress);
// });

Cypress.Commands.add('checkCheckbox', (selector) => {
  selector.should('be.visible').check();
});

Cypress.Commands.add('selectDropdown', (selector, value) => {
  selector.should('be.visible').select(value);
});

Cypress.Commands.add('setTextAndValidate', (selector, value) => {
  selector
    .should('be.visible')
    .clear()
    .type(value)
    .invoke('val')
    .should('eq', value);
});


