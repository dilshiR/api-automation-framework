# API Automation Framework

A scalable API automation framework built with Playwright, TypeScript, and Zod.

## Tech Stack

- Playwright
- TypeScript
- Zod
- Node.js
- GitHub Actions

## Project Structure

```text
api-automation-framework/
│
├── api/
│   └── ProductsApi.ts
│
├── fixtures/
│   └── apiFixtures.ts
│
├── schemas/
│   └── productSchema.ts
│
├── test-data/
│   └── authData.ts
│
├── types/
│   └── product.ts
│
├── tests/
│   ├── products.spec.ts
│   ├── auth.spec.ts
│   └── authenticated.spec.ts
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── playwright.config.ts
├── package.json
└── README.md
```

## Test Coverage

### Products
- Get product by ID
- Get invalid product ID
- Search products using query parameters
- Create product
- Update product price
- Delete product
- Product response schema validation

### Authentication
- Login with valid credentials
- Login with invalid credentials
- Authenticated API request using Bearer token

## Framework Features

- Playwright APIRequestContext
- Reusable API client
- Custom Playwright fixtures
- Authentication fixture
- Test data separation
- TypeScript type definitions
- Zod runtime schema validation
- Positive and negative API testing
- HTTP status and header validation
- HTML test reporting
- GitHub Actions CI/CD

## Running the Tests

Install dependencies:

```bash
npm ci
```

Run API tests:

```bash
npm run test:api
```

Run TypeScript type checking:

```bash
npm run typecheck
```

Open the Playwright report:

```bash
npm run report
```

## CI/CD

GitHub Actions automatically runs the API test suite on:

- Push to main or master
- Pull requests targeting main or master

The pipeline performs:

- Dependency installation
- TypeScript type checking
- API test execution
- Playwright report generation

## Purpose

This project demonstrates practical API automation engineering using reusable architecture, fixtures, authentication handling, schema validation, TypeScript, and CI/CD.