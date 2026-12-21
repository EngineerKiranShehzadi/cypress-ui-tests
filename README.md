# Cypress UI tests

Nine functional tests exercise [Practice Test Automation](https://practicetestautomation.com/). They use the site's public demo account and run independently. No registration or personal credentials are needed.

## Run locally

Install Node.js 22 with npm and Git. The first install downloads Cypress and its bundled Electron browser. Keep an internet connection available for the live website.

```sh
git clone https://github.com/EngineerKiranShehzadi/cypress-ui-tests.git
cd cypress-ui-tests
npm ci
npm test
```

To watch tests in the Cypress app, run `npm run cy:open`, choose **E2E Testing**, select a browser, and click a spec. To run just the login tests in the terminal, use `npm test -- --spec "cypress/e2e/login.cy.js"`.

## Coverage

| Spec | Required cases | Bonus cases |
| --- | --- | --- |
| [Login](cypress/e2e/login.cy.js) | Valid credentials open the signed-in page. A wrong password displays an error. Empty fields trigger username validation. | Check the Submit button, capture a screenshot, and log out. |
| [Navigation](cypress/e2e/navigation.cy.js) | Follow the Practice menu link and check the URL and heading. Visit Practice and Test Table in sequence and verify both headings. | |
| [Form](cypress/e2e/form.cy.js) | Edit the food field, save Pasta, and verify the confirmation and saved value. | Sort by Course Name and verify the displayed order. |

Each test uses `cy.visit()`, `cy.get()`, and chained `.should()` assertions. The tests also use `cy.contains()` to locate controls by visible text.

## Run evidence

![Cypress terminal summary](docs/terminal.png)

The login test uses `cy.screenshot()` to save the signed-in page under `cypress/screenshots/`. Cypress also captures failures during headless runs. These files are regenerated on each run.

The [GitHub Actions workflow](.github/workflows/tests.yml) runs the suite on Ubuntu. Open a run under **Actions** and download **cypress-results** for its terminal screenshot, log, exit status, and browser screenshots.

[Verified run with all nine tests passing](https://github.com/EngineerKiranShehzadi/cypress-ui-tests/actions/runs/50850095327) | [Successful login screenshot](docs/successful-login.png)
