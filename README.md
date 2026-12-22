# Playwright E2E Tests – `adnanweb.space`

Automated end-to-end (E2E) test suite built with **Playwright** and **JavaScript** for verifying [adnanweb.space](https://adnanweb.space) and its embedded local-business demo sites.

## What Is Tested

- **Smoke & Page Load (`tests/smoke.spec.js`)**
  - Verifies HTTP status, visible content, page title, and zero console errors on the home page.
  - Checks accessibility of `/portfolio`, `/services`, `/about`, and `/contact`.
- **Navigation & Demo Links (`tests/navigation.spec.js`)**
  - Validates internal header links return non-error HTTP status codes.
  - Verifies standalone demo pages (`/demo/brijacnica-ostra-britva/` and `/demo/salon-pramen/`) respond with `200 OK`.
  - Checks handling of unknown routes (404 / Not Found page).
- **Responsive Layout (`tests/responsive.spec.js`)**
  - Runs on both **Desktop Chrome** and **Mobile Chrome (Pixel 5)** viewports.
  - Asserts there is no horizontal scroll overflow on the main site and demo pages.

## CI/CD

Configured with **GitHub Actions** (`.github/workflows/playwright.yml`) to run tests automatically on push, pull requests, manually (`workflow_dispatch`), and on a weekly schedule. Test reports are uploaded as workflow artifacts.

## Tech Stack

- **Test Framework:** Playwright (`@playwright/test`)
- **Language:** JavaScript (Node.js)
- **CI/CD:** GitHub Actions

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/adnanzukic/playwright-adnanweb-e2e.git
   cd playwright-adnanweb-e2e
   ```

2. **Install dependencies**
   ```bash
   npm install
   npx playwright install
   ```

3. **Run tests**
   ```bash
   npm test
   ```

4. **Run in headed / UI mode**
   ```bash
   npm run test:headed
   # or
   npm run test:ui
   ```

5. **View HTML report**
   ```bash
   npm run report
   ```

## Author

**Adnan Zukić** – [GitHub](https://github.com/adnanzukic) · [adnanweb.space](https://adnanweb.space)
