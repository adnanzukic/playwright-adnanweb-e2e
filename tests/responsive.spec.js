// @ts-check
const { test, expect } = require('@playwright/test');

test.describe('Responsive Layout Tests', () => {
  test('no horizontal overflow on home page', async ({ page }) => {
    await page.goto('/');
    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    expect(hasOverflow, 'Page has horizontal scroll overflow').toBe(false);
  });

  test('demo pages render cleanly without overflow', async ({ page }) => {
    const demos = [
      '/demo/brijacnica-ostra-britva/',
      '/demo/salon-pramen/',
    ];

    for (const demoUrl of demos) {
      await page.goto(demoUrl);
      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      expect(hasOverflow, `Overflow detected on ${demoUrl}`).toBe(false);
    }
  });
});
