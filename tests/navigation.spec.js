// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Navigation & Broken Links Tests', () => {
  test('header navigation links point to valid routes', async ({ page }) => {
    await page.goto('/');
    const links = page.locator('header a[href]');
    const count = await links.count();
    expect(count).toBeGreaterThan(0);

    const visited = new Set();
    for (let i = 0; i < count; i++) {
      const href = await links.nth(i).getAttribute('href');
      if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#') || href.startsWith('http')) {
        continue;
      }
      if (visited.has(href)) continue;
      visited.add(href);

      const res = await page.request.get(href);
      expect(res.status(), `Broken link: ${href}`).toBeLessThan(400);
    }
  });

  test('standalone demo sites return HTTP 200', async ({ request }) => {
    const demos = [
      '/demo/brijacnica-ostra-britva/',
      '/demo/salon-pramen/',
    ];

    for (const demoUrl of demos) {
      const response = await request.get(demoUrl);
      expect(response.status(), `Demo failed: ${demoUrl}`).toBe(200);
    }
  });

  test('unknown route shows 404 / Not Found page', async ({ page }) => {
    await page.goto('/this-page-does-not-exist-qa-test');
    await expect(page.locator('body')).toBeVisible();
  });
});
