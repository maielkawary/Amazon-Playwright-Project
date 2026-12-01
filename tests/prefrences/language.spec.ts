import { test, expect } from '@playwright/test';


test('ChangeLanguage Click submit', async ({ page }) => {
  await page.goto('https://www.amazon.eg/');

  await page.locator("#nav-tools").locator('#icp-nav-flyout').click();
  await page.locator("#international-customer-select-preferences-form").locator('label:has-text("AR")').click();
  await page.locator("#icp-save-button").locator('input[type="submit"]').click();
  await page.waitForLoadState('domcontentloaded');
  await expect(page.locator("#nav-tools").locator('#icp-nav-flyout')).toContainText('AR');

});

test('ChangeLanguage Click cancel', async ({ page }) => {
  await page.goto('https://www.amazon.eg/');

  await page.locator("#nav-tools").locator('#icp-nav-flyout').click();
  await page.locator("#international-customer-select-preferences-form").locator('label:has-text("AR")').click();
  await page.locator("#icp-cancel-button").click();
  await page.waitForLoadState('domcontentloaded');
  await expect(page.locator("#nav-tools").locator('#icp-nav-flyout')).toContainText('EN');

});

test('ChangeLanguage AllButton', async ({ page }) => {
  await page.goto('https://www.amazon.eg/');

  await page.locator("#nav-main").locator('#nav-hamburger-menu').click();
  const closeMenu = page.getByRole('button', { name: 'Close Menu' }).first(); 
  await expect.soft(closeMenu).toBeVisible();
  await page.locator("a#hmenu-icp-language").first().click();
  await page.waitForLoadState('domcontentloaded');
  await page.locator("#international-customer-select-preferences-form").locator('label:has-text("AR")').click();
  await page.locator("#icp-save-button").locator('input[type="submit"]').click();
  await page.waitForLoadState('domcontentloaded');
  await expect(page.locator("#nav-tools").locator('#icp-nav-flyout')).toContainText('AR');


});

test('ChangeLanguage ArrowDown', async ({ page }) => {
  await page.goto('https://www.amazon.eg/');
  const expandLanguage = page.locator("#icp-nav-flyout").getByRole('button', {name: 'Expand to Change Language or Country'}).first();
  await expandLanguage.click();
  const arabicOption = page.getByRole('link', { name: 'العربية - AR' }); 
  await arabicOption.waitFor({ state: 'visible' });
  await expect(arabicOption).toBeVisible();
  await arabicOption.click();

  await expect(page.locator("#nav-tools").locator('#icp-nav-flyout')).toContainText('AR');
  await page.waitForLoadState('domcontentloaded');
  await page.locator("#nav-tools").locator('#icp-nav-flyout').hover();
  const englishOption = page.getByRole('link', { name: 'English - EN' });
  await englishOption.waitFor({ state: 'visible' });
  await expect(englishOption).toBeVisible();
  await englishOption.click();

  await expect(page.locator("#nav-tools").locator('#icp-nav-flyout')).toContainText('EN');
});

test('ChangeLanguage hover', async ({ page }) => {
  await page.goto('https://www.amazon.eg/');
  const expandLanguage = page.locator("#icp-nav-flyout").getByRole('button', {name: 'Expand to Change Language or Country'}).first();
  await expandLanguage.hover();
  await page.waitForLoadState('domcontentloaded');
  const arabicOption = page.getByRole('link', { name: 'العربية - AR' }); 
  await arabicOption.waitFor({ state: 'visible' });
  await expect(arabicOption).toBeVisible();
  await arabicOption.click();

  await expect(page.locator("#nav-tools").locator('#icp-nav-flyout')).toContainText('AR');
  await page.waitForLoadState('domcontentloaded');
  await page.locator("#nav-tools").locator('#icp-nav-flyout').hover();
  await page.waitForTimeout(2000);
  const englishOption = page.getByRole('link', { name: 'English - EN' });
  await englishOption.waitFor({ state: 'visible' });
  await expect(englishOption).toBeVisible();
  await englishOption.click();

  await expect(page.locator("#nav-tools").locator('#icp-nav-flyout')).toContainText('EN');
});
