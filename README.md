# Amazon.eg Automation Testing Project

## Project Overview

This is a personal test automation project focused on automating common user journeys on Amazon.eg using Playwright and TypeScript. The tests are structured using the Page Object Model (POM).

## Technologies

* Playwright
* TypeScript
* Node.js

## Framework Features

* **Page Object Model:** Page locators and actions are kept in page classes, separate from the test scenarios, to improve readability, reuse and maintenance.
* **Playwright Configuration:** The `playwright.config.ts` file was updated to manage test execution settings in one place.
* **Test Reports:** Playwright reports are used to review test results and investigate failures.

## Automated Test Scenarios

* Product search
* Search autocomplete
* Change language
* Change region
* Product filtering
* Search results validation

## Running the Tests

```bash
npm install
npx playwright install
npx playwright test
```

To open the HTML report:

```bash
npx playwright show-report
```

## Limitations

API testing is not included in this project. I was not able to use Amazon.eg APIs for these scenarios, so the tests focus on UI automation.

## AI Assistance & Learning Approach

AI tools (e.g., ChatGPT) were used as learning and development aids throughout this project.

* Code snippets copied or adapted from AI-generated responses are explicitly marked with comments in the relevant files.
* The remaining implementation was developed through my own work, practice, and small coding exercises.
* AI was mainly used to support understanding, explore solutions, and overcome technical challenges.

The project reflects my hands-on learning process and ongoing development of Playwright and TypeScript automation skills.
