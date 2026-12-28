# Playwright API Testing Framework

A custom API testing framework built with [Playwright](https://playwright.dev/) and TypeScript. It provides a fluent request builder, typed fixtures, status code validation, and custom assertions that attach the recent API activity to every failure.

The tests run against the **Conduit** API (`https://conduit-api.bondaracademy.com/api`), a practice blogging application by Bondar Academy.

> 🚧 **Work in progress.** I am building this project while following Bondar Academy's Playwright API testing course. This README describes the complete framework I am working towards; the [Roadmap](#roadmap) shows what is implemented and what is still planned.

## Example

```ts
import { test } from '../../utils/fixtures'
import { expect } from '../../utils/custom-expect'

test('GET all Articles', async ({ api }) => {
    const response = await api
        .path('/articles')
        .params({ limit: 10, offset: 0 })
        .getRequest(200)

    expect(response.articles.length).shouldBeLessThanOrEqual(10)
})
```

## Features

**Available now**

- **Fluent interface:** chain `url()`, `path()`, `params()`, `headers()` and `body()`, then send with `getRequest()`, `postRequest()`, `putRequest()` or `deleteRequest()`.
- **Status code validation:** each request method takes the expected status and fails with the request and response details if it differs.
- **Clean state:** the request handler resets its fields after each request, so nothing leaks into the next one.
- **Custom assertions:** `shouldEqual` and `shouldBeLessThanOrEqual` add the recent API logs to the failure message.
- **Fixtures:** `api` and `config` are injected into each test.
- **Environment configuration:** `TEST_ENV` selects the test user.

**Planned**

- **Automatic authorization:** obtain the token once per worker and add it to requests without repeating it in each test.
- **Schema validation:** check responses against JSON Schemas, with automatic schema generation.
- **Test data management:** reusable request payloads, generated data and data-driven tests.
- **Environment variables:** move credentials out of the source code.
- **UI and API tests** in a single framework.

## Getting started

You need [Node.js](https://nodejs.org/) (LTS) and npm.

```bash
git clone https://github.com/juanpablo-hm/playwright-api-testing.git
cd playwright-api-testing
npm install
```

These are API-only tests, so no Playwright browsers need to be installed.

## Running the tests

```bash
npx playwright test                    # all tests
npx playwright test tests/framework    # only the tests that use the framework
npx playwright test tests/basic        # only the plain Playwright tests
npx playwright show-report             # open the HTML report
```

To select an environment, set `TEST_ENV` to `qa` or `prod`. If it is not set, the default configuration is used:

```bash
TEST_ENV=qa npx playwright test
```

All environments currently use the same API URL; only the test user changes. The `qa` and `prod` users are examples and must exist in the application for the login to work.

## Project structure

```text
├── api-test-config.ts          # API URL and test user per environment
├── playwright.config.ts        # Playwright configuration
├── tests/
│   ├── basic/                  # Tests using Playwright's built-in request API
│   └── framework/              # The same kind of tests using the custom framework
└── utils/
    ├── custom-expect.ts        # Custom assertions
    ├── fixtures.ts             # api and config fixtures
    ├── logger.ts               # Records requests and responses
    └── request-handler.ts      # Fluent request builder
```

`tests/basic` and `tests/framework` are kept side by side to compare plain Playwright with the custom framework.

## Roadmap

### Framework

- [x] Fluent interface, fixtures and URL builder
- [x] GET, POST, PUT and DELETE requests
- [x] Custom logger
- [x] Status code validator
- [x] Custom assertions
- [x] API configuration file
- [x] Request handler cleanup
- [ ] Authorization helper
- [ ] Automatic authorization with Playwright workers
- [ ] Playwright configuration file
- [ ] Reporting improvements

### Schema validation

- [ ] Schema reader and validator
- [ ] Schema assertion
- [ ] Schema generation
- [ ] Additional data formats

### Test management

- [ ] Request payload management
- [ ] Test data generation
- [ ] Data-driven testing
- [ ] Environment variables
- [ ] UI and API tests in a single framework

## Acknowledgements

Based on the Playwright API testing course by [Bondar Academy](https://www.bondaracademy.com/).
