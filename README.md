Origin Energy Pricing Flow Automation
Overview
This project automates a realistic web UI flow for Origin Energy pricing and plan comparison, validating:
    - Address search functionality
    - Plan filtering (Electricity/Gas)
    - Plan display validation
    - Referral link redirection
    - Verification of domain handoff
    - Branding and tracking parameter validation
The framework follows the Page Object Model (POM) design pattern for maintainability and scalability.

The solution prioritizes:
    - Clean design
    - Maintainability
    - Stable selectors
    - Deterministic waits
    - Clear validation of business behavior (not brittle UI details)

Test Scenario Covered
Origin Energy Pricing Referral Flow
File: originPricing.spec.js
Test Steps:
    1. Open Origin pricing page
    2. Search and select an address
    3. Validate plans are displayed
    4. Uncheck Electricity filter
    5. Verify only Gas plans are shown
    6. Click first available plan
    7. Validate:
        - Redirected domain matches expected referral domain
        - User has left Origin domain
        - Required referral parameter exists in URL
        - Branding is visible on referral page
        - Referral network request was triggered

Setup to run locally:
1. Install Dependencies
npm install
npx playwright install
2. Run Tests
npx playwright test
or
npx playwright test --headed
3. Open HTML Report
npx playwright show-report

Reports are generated in:
/playwright-report
/reports/results.xml
/reports/results.json

Tools:
    - Playwright (JavaScript)
    - Node.js
    - Playwright Test Runner
    - HTML + JUnit + JSON reporting

Why Playwright-Javascript?
Playwright was chosen because it:
    - Handles new tabs and navigation reliably
    - Provides built-in auto-waiting (reduces flakiness)
    - Supports network interception
    - Reporting
    - Runs tests in parallel
Using JavaScript:
    - Makes debugging easier in browser dev tools
    - Aligns with the execution model of the app
    - Reduces mental context switching
    - For a take-home task, speed and clarity matter.
You can focus on:
    Page Object structure
    Stable selectors
    Business-driven assertions
    Config-driven design

AI was used to:
    - Refine locator strategies
    - Improve referral validation logic
    - Strengthen resilience patterns

Known Limitations
    - Relies on live Origin production site (subject to UI changes)
    - EnergyMadeEasy website behavior may vary
    - No network mocking currently implemented
    - Accessibility checks not included (optional enhancement)

Future Improvements
If extended further, I would add:
    - Network mocking for failure scenarios
    - Axe accessibility checks
    - CI pipeline (GitHub Actions)
    - Docker container for headless CI runs
    - Screenshot/video artifacts in CI
    - Retry strategy based on error type
    - Cross-browser matrix execution
    - Different configurations for various test types (e.g., development, staging, production, or UI vs. API tests) by using multiple .env (using dotenv)