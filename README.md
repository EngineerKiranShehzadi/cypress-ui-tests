# Cypress UI tests

Task 1 includes nine functional tests on [Practice Test Automation](https://practicetestautomation.com/). They use the site's public demo account and run independently. No registration or personal credentials are needed.

## Run locally

Install Node.js 22 with npm and Git. The first install downloads Cypress and its bundled Electron browser. Keep an internet connection available for the live website.

```sh
git clone https://github.com/EngineerKiranShehzadi/cypress-ui-tests.git
cd cypress-ui-tests
npm ci
npm test
```

To watch tests in the Cypress app, run `npm run cy:open`, choose **E2E Testing**, select a browser, and click a spec. To run just the login tests in the terminal, use `npm test -- --spec "cypress/e2e/task1/login.cy.js"`.

## Task 1 - Functional testing

| Spec | Required cases | Bonus cases |
| --- | --- | --- |
| [Login](cypress/e2e/task1/login.cy.js) | Valid credentials open the signed-in page. A wrong password displays an error. Empty fields trigger username validation. | Check the Submit button, capture a screenshot, and log out. |
| [Navigation](cypress/e2e/task1/navigation.cy.js) | Follow the Practice menu link and check the URL and heading. Visit Practice and Test Table in sequence and verify both headings. | |
| [Form](cypress/e2e/task1/form.cy.js) | Edit the food field, save Pasta, and verify the confirmation and saved value. | Sort by Course Name and verify the displayed order. |

Each Task 1 test uses `cy.visit()`, `cy.get()`, and chained `.should()` assertions. The tests also use `cy.contains()` to locate controls by visible text.

## Task 2 - Assertions, aliases and custom commands

Six tests use the [Cypress Kitchen Sink Actions page](https://example.cypress.io/commands/actions). Both specs use a `beforeEach()` hook to visit the page before every test.

After running `npm ci`, use `npm run test:task2` for Task 2 only, `npm run test:task1` for Task 1 only, or `npm test` for both.

| Exercise | What the test checks |
| --- | --- |
| [Visibility](cypress/e2e/task2/assertions.cy.js) | The email field passes `should('be.visible')`. |
| Exact text | The coupon label passes `should('have.text', 'Coupon Code')`. |
| Attribute | The password field passes `should('have.attr', 'type', 'password')`. |
| Negative assertion | The popover appears on the first click and passes `should('not.exist')` after the second. |
| [Alias](cypress/e2e/task2/commands.cy.js) | The test saves the email field with `.as('emailField')`, then reuses `cy.get('@emailField')` to clear, edit and check its value. |
| [Custom command](cypress/support/commands.js) | `cy.submitCoupon('HALFOFF')` fills and submits the form. The test checks the visible confirmation. |

### Reflection

I found it tricky to make the negative assertion prove that the popover actually closed. A check for an absent popover could pass even if the first click never opened it. I added a visibility check immediately after the first click. Then I clicked the button again and used `should('not.exist')` to verify that the popover disappeared. This sequence lets me tell which click failed without adding a fixed delay.

## Run evidence

[All 15 tests passed on GitHub Actions](https://github.com/EngineerKiranShehzadi/cypress-ui-tests/actions/runs/50852729180).

![Combined Task 1 and Task 2 terminal summary](docs/both-tasks.png)

### Original Task 1 run

![Cypress terminal summary](docs/terminal.png)

The login test uses `cy.screenshot()` to save the signed-in page under `cypress/screenshots/`. Cypress also captures failures during headless runs. These files are regenerated on each run.

The [GitHub Actions workflow](.github/workflows/tests.yml) runs the suite on Ubuntu. Open a run under **Actions** and download **cypress-results** for its terminal screenshot, log, exit status, and browser screenshots.

[Verified run with all nine tests passing](https://github.com/EngineerKiranShehzadi/cypress-ui-tests/actions/runs/50850095327) | [Successful login screenshot](docs/successful-login.png)

