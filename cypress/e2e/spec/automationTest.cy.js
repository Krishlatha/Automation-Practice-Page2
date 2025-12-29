import automationTestPage from "../pom/automationTestPage";

describe('Automation Testing Practice', () => {
  let automationTestData

  before(() => {
    cy.fixture('/automationTestData.json').then((mydata) => {
      automationTestData = mydata
    });
  });

  beforeEach(() => {
    cy.visit('https://testautomationpractice.blogspot.com/')
  });

 
  it('Validate the Automation Testing Practice URL', () => {
    cy.url().should('eq', automationTestData.URL);
  });

  it('validate the Page title on Automation Testing Practice', () => {
    automationTestPage.validateTitlePage();
  });

  it('Verify GUI Elements link is visible on Automation Testing Practice', () => {
    automationTestPage.verifyGuiElementsLinkVisible();
  });

  it('Should fill customer form with valid details including gender and random days on Automation Testing Practice', () => {
    automationTestPage.fillCustomerFormDetails(automationTestData);
  });

  it('Should select a date from the date picker on Automation Testing Practice',()=>{
    automationTestPage.selectRandomDateFromDatePicker();
  });

  it('Should select a date from the second date picker on Automation Testing Practice',()=>{
    automationTestPage.selectRandomSecondDateUsingDropdown();
  });

  it('Should select a date range on Automation Testing Practice',()=>{
    automationTestPage.selectRandomDateRange();
    automationTestPage.validateDateRangeResultIsVisible();
  });

















})

