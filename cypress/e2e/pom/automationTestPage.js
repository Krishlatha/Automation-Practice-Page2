class automationTestPage {


  get colourArrayElement() { return cy.get('select[id="colors"]'); }

  get userNameElement() { return cy.get('input[id="name"]'); }

  get userMailIdElement() { return cy.get('input[id="email"]'); }

  get userPhoneNumberElement() { return cy.get('input[placeholder="Enter Phone"]'); }

  get userAddressElement() { return cy.get('div [id="textarea"]'); }

  get dogOptionElement() { return cy.get('select[id="animals"]'); }

  get dateRangeResultText() { return cy.get('div.result');}


  //Drop Down Elements
  get countryDropdownElement() { return cy.get('select[id="country"]'); }

  get animalDropdownElement() { return cy.get('#animals'); }

  //Radio Button Elements
  get genderRadioElement() { return cy.get('label[for="male"]'); }

  //Check Box Elements
  get dayCheckboxElements() { return cy.get('input.form-check-input[type="checkbox"]'); }

  //Data Picker Elemenst 
  get dataPicker() { return cy.get('input[id="datepicker"]'); }

  get calander() { return cy.get('div[id="ui-datepicker-div"]'); }

  get navigateBack() { return cy.get('a.ui-datepicker-prev'); }

  get navigateForward() { return cy.get('a.ui-datepicker-next'); }

  get monthName() { return cy.get('div.ui-datepicker-title span:nth-child(1)'); }

  get yearName() { return cy.get('div.ui-datepicker-title span:nth-child(2)'); }

  get calanderDays() { return cy.get('table.ui-datepicker-calendar a.ui-state-default'); }

  //Data Picker Drop Down Elements

  get secondDataPicker() { return cy.get('input[id="txtDate"]'); }

  get secondCalander() { return cy.get('div[id="ui-datepicker-div"]'); }

  get monthDropdown() { return cy.get('div .ui-datepicker-month'); }

  get yearDropdown() { return cy.get('div .ui-datepicker-year'); }

  get secondCalanderDays() { return cy.get('table.ui-datepicker-calendar a.ui-state-default'); }

  //Select Range Data Picker

  get startDateInput() { return cy.get('div.date-picker-box input#start-date'); }

  get endDateInput() { return cy.get('div.date-picker-box input#end-date'); }

  get submitDateRangeButton() { return cy.get('div.date-picker-box button.submit-btn'); }



  //Function will start from below

  validateTitlePage() {
    cy.contains('h1', 'Automation Testing Practice').should('be.visible')
  }

  verifyGuiElementsLinkVisible() {
    cy.contains('a', 'GUI Elements').should('be.visible')
  }

  selectColour(expected) {
    this.colourArrayElement
      .scrollIntoView()
      .should('be.visible')
      .select(expected.COLOUR)
  }

  selectRandomDays(minDays = 4) {
    // Select random days (default = 4)
    this.dayCheckboxElements.then(($checkboxes) => {
      const shuffledDays = Cypress._.shuffle($checkboxes.toArray())
      const selectedDays = shuffledDays.slice(0, minDays)

      selectedDays.forEach((checkbox) => {
        cy.checkCheckbox(cy.wrap(checkbox))
      })
    })
  }

  selectDogFromAnimalsList(expected) {
    this.dogOptionElement
      .scrollIntoView()
      .should('be.visible')
      .select(expected.ANIMAL)

  }

  fillCustomerFormDetails(expected) {
    cy.setTextAndValidate(this.userNameElement, expected.USER_NAME)
    cy.setTextAndValidate(this.userMailIdElement, expected.USER_MAIL_ID)
    cy.setTextAndValidate(this.userPhoneNumberElement, expected.USER_PHONE_NO)
    cy.setTextAndValidate(this.userAddressElement, expected.USER_ADDRESS)
    this.genderRadioElement.click()
    cy.selectDropdown(this.countryDropdownElement, expected.COUNTRY_NAME)
    this.selectColour(expected)
    this.selectRandomDays()
    this.selectDogFromAnimalsList(expected)
  }

  //First set of Ramdom Date Picker 
  selectRandomDateFromDatePicker() {

  // Date range
  const startDate = new Date(2025, 0, 1)   // 01-Jan-2025
  const endDate   = new Date(2025, 11, 25) // 25-Dec-2025

  // Generate random date between range
  const randomDate = new Date(
    startDate.getTime() +
    Math.random() * (endDate.getTime() - startDate.getTime())
  )

  const targetDay = randomDate.getDate()
  const targetMonth = randomDate.toLocaleString('default', { month: 'long' })
  const targetYear = randomDate.getFullYear()

  // Open date picker
  this.dataPicker.click()
  this.calander.should('be.visible')

  // Navigate to required Month & Year
  const navigateToTarget = () => {
    this.monthName.invoke('text').then((uiMonth) => {
      this.yearName.invoke('text').then((uiYear) => {

        if (uiMonth !== targetMonth || Number(uiYear) !== targetYear) {
          this.navigateBack.click()
          navigateToTarget()
        }
      })
    })
  }

  navigateToTarget()

  // Select random date
  this.calanderDays
    .contains(targetDay)
    .should('be.visible')
    .click()

  // Optional log (very useful for debugging)
  cy.log(`Selected Date: ${targetDay}-${targetMonth}-${targetYear}`)
}


  // Second date picker - Random date selection using dropdowns
selectRandomSecondDateUsingDropdown() {

  // Define date range
  const startDate = new Date(2025, 0, 1)    // 01-Jan-2025
  const endDate   = new Date(2025, 11, 25)  // 25-Dec-2025

  // Generate random date
  const randomDate = new Date(
    startDate.getTime() +
    Math.random() * (endDate.getTime() - startDate.getTime())
  )

  const randomDay = randomDate.getDate()
  const randomMonth = randomDate.toLocaleString('default', { month: 'short' }) // Jan, Feb
  const randomYear = String(randomDate.getFullYear())

  // Open second date picker
  this.secondDataPicker.click()
  this.secondCalander.should('be.visible')

  // Select Month & Year from dropdowns
  this.monthDropdown.select(randomMonth)
  this.yearDropdown.select(randomYear)

  // Select random date
  this.secondCalanderDays
    .contains(randomDay)
    .should('be.visible')
    .click()

  // Optional log (recommended)
  cy.log(`Random Date Selected: ${randomDay}-${randomMonth}-${randomYear}`)
}


// Third data picker - Random date range selection
selectRandomDateRange() {

  // Define range: 01-Jan-2025 to 25-Dec-2025
  const minDate = new Date(2025, 0, 1)
  const maxDate = new Date(2025, 11, 25)

  // Generate random start date
  const randomStart = new Date(
    minDate.getTime() +
    Math.random() * (maxDate.getTime() - minDate.getTime())
  )

  // Generate random end date (after start date)
  const randomEnd = new Date(
    randomStart.getTime() +
    Math.random() * (maxDate.getTime() - randomStart.getTime())
  )

  // Convert to ISO format (YYYY-MM-DD)
  const toISO = (date) => date.toISOString().split('T')[0]

  const startDateISO = toISO(randomStart)
  const endDateISO = toISO(randomEnd)

  // Enter Start Date
  this.startDateInput
    .should('be.visible')
    .clear()
    .type(startDateISO)

  // Enter End Date
  this.endDateInput
    .should('be.visible')
    .clear()
    .type(endDateISO)

  // Submit date range
  this.submitDateRangeButton
    .should('be.enabled')
    .click()

  // Optional log (very useful)
  cy.log(`Random Date Range: ${startDateISO} to ${endDateISO}`)
}


validateDateRangeResultIsVisible() {
  this.dateRangeResultText.should('be.visible')
}




} export default new automationTestPage();
