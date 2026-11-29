# Playwright BDD Framework

End-to-end UI test automation framework built with **Playwright** and **Cucumber (BDD)** in JavaScript, using the **Page Object Model**.

It contains two suites:

- **6thstreet.com**: BDD feature files plus Playwright specs covering login, search, PLP/PDP, cart and payment flows on [en-ae.6thstreet.com](https://en-ae.6thstreet.com/).
- **Practice / End-to-End specs**: Playwright specs against the Rahul Shetty Academy demo apps (UI basics, special locators, child windows/tabs, full order flow).

## Tech stack

| Tool | Purpose |
| --- | --- |
| [@playwright/test](https://playwright.dev/) | Browser automation and test runner |
| [@cucumber/cucumber](https://github.com/cucumber/cucumber-js) | BDD with Gherkin feature files |
| allure-playwright | Allure reporting for Playwright specs |
| multiple-cucumber-html-reporter | HTML dashboard for Cucumber runs |
| GitHub Actions | CI on push and pull request |

## Project structure

```
├── .github/workflows/playwright.yml   # CI pipeline
├── 6S_pageObject/                     # Page objects for 6thstreet.com
│   ├── HomePage.js, LoginPage.js, SearchPage.js
│   ├── PLPPage.js, PDPPage.js, CartPage.js
│   └── ShippingPage.js, PaymentPage.js
├── pageObject/                        # Page objects for the Rahul Shetty Academy client app
│   └── POManager.js                   # Page object manager for these pages
├── manager/PageObjectManager.js       # Page object manager for 6thstreet pages
├── CommonHelper/
│   ├── CommonMethod.js                # Shared helper methods
│   ├── LocatorBuilder.js              # Locator utilities
│   └── ReportHelper.js                # Generates the multi-cucumber HTML report
├── tests/
│   ├── features/login.feature         # Gherkin scenarios
│   ├── stepDefinition/                # Step definitions
│   ├── support/Hooks.js               # Browser setup/teardown, screenshot on failure
│   ├── 6sScript/6s.spec.js            # Playwright spec for 6thstreet
│   └── End2End/                       # Practice and end-to-end Playwright specs
├── utils/logger.js                    # Winston logger
├── cucumber.json                      # Cucumber configuration
└── playwright.config.js               # Playwright configuration
```

## Prerequisites

- [Node.js](https://nodejs.org/) LTS (18 or newer)
- Google Chrome. The Cucumber hooks launch the browser with `channel: 'chrome'`.

## Setup

```bash
git clone https://github.com/shobhitsharma5577/PlaywrightBDDFramework.git
cd PlaywrightBDDFramework
npm install
npx playwright install
```

## Running tests

### Cucumber (BDD)

| Command | Description |
| --- | --- |
| `npm test` | Run the feature files configured in `cucumber.json`, then generate the multi-cucumber HTML report |
| `npm run cucumberParallelTest` | Run Cucumber scenarios with 10 parallel workers |
| `npm run cucumberreport` | Run in parallel and write `cucumber-report.html` |

Run a single tag:

```bash
npx cucumber-js --tags @SignIn
```

### Playwright specs

| Command | Description |
| --- | --- |
| `npm run fulltest` | Run all Playwright specs under `tests/` |
| `npm run smoke` | Run specs tagged `@smoke` |
| `npm run regression` | Run specs tagged `@regression` |

Run one spec file:

```bash
npx playwright test tests/6sScript/6s.spec.js
```

## Reports

| Report | Location | How to open |
| --- | --- | --- |
| Playwright HTML | `playwright-report/` | `npx playwright show-report` |
| Allure | `allure-results/` | `npx allure serve allure-results` (needs the Allure CLI) |
| Cucumber HTML | `test-results/cucumber-report.html` | Open in a browser |
| Cucumber JSON | `test-results/cucumber-report.json` | Input for other reporters |
| Multi-cucumber dashboard | `test-results/multi_html.html` | Open in a browser |

Playwright records a trace, screenshots and video for every test (see `playwright.config.js`). Cucumber attaches a full-page screenshot to any failed step.

## Configuration

**`playwright.config.js`**
- Browser: Chromium, headed (`headless: false`)
- Base URL: `https://en-ae.6thstreet.com/women.html`
- Test timeout 40s, expect timeout 5s
- Locale `en-US` with a Dubai geolocation
- On CI: 2 retries, 1 worker, and `test.only` is forbidden

**`cucumber.json`**
- Feature paths and step-definition files to load
- Retries once for scenarios tagged `@flaky`
- Writes progress-bar, HTML and JSON output

## Writing a new BDD scenario

1. Add a scenario to a `.feature` file in `tests/features/`.
2. Implement its steps in `tests/stepDefinition/`, getting pages from `this.pomanager` (created in `Hooks.js`).
3. Add any new page class to `6S_pageObject/` and register it in `manager/PageObjectManager.js`.
4. If you add a new feature or step file, add its path to `cucumber.json`.

## CI

`.github/workflows/playwright.yml` runs on every push and pull request to `main`/`master`. It installs dependencies and browsers, runs `npx playwright test`, and uploads `playwright-report/` as a build artifact that is kept for 30 days.

## Note

`utils/logger.js` uses `winston`, `moment` and `fs-extra`, which are not listed in `package.json`. Install them before using the logger:

```bash
npm install --save-dev winston moment fs-extra
```
