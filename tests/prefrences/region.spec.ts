import { test, expect } from '@playwright/test';


test('ChangeRegion ArrowDown submit', async ({ page }) => {
  await page.goto('https://www.amazon.eg/');
  const expandLanguage = page.locator("#icp-nav-flyout").getByRole('button', {name: 'Expand to Change Language or Country'}).first();
  await expandLanguage.click();
  await page.locator("#icp-flyout-mkt-change").getByText('Change country/region.').click();
  await page.locator("#icp-dropdown-selected-item-prompt").click();
  await page.getByRole('option', { name: 'France' }).click();
  await page.getByRole('button', { name: 'Go to website' }).click();
  //just copied from chatgpt///////////////////////////
  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('button', { name: 'Go to website' }).click()
    ]);
  /////////////////////////////////////////////////////
  await newPage.locator("#icp-nav-flyout").getByRole('button', {name: 'Expand to Change Language or Country'}).first().click();
  await expect(newPage.getByText('You are shopping on Amazon.fr')).toContainText('Amazon.fr');

});

test('ChangeRegion ArrowDown Cancel', async ({ page }) => {
  await page.goto('https://www.amazon.eg/');
  const expandLanguage = page.locator("#icp-nav-flyout").getByRole('button', {name: 'Expand to Change Language or Country'}).first();
  await expandLanguage.click();
  await page.locator("#icp-flyout-mkt-change").getByText('Change country/region.').click();
  await page.locator("#icp-dropdown-selected-item-prompt").click();
  await page.getByRole('option', { name: 'France' }).click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.locator("#icp-nav-flyout").getByRole('button', {name: 'Expand to Change Language or Country'}).first().click();
  await expect(page.getByText('You are shopping on Amazon.eg')).toBeVisible();

});

test('ChangeRegion hover', async ({ page }) => {
  await page.goto('https://www.amazon.eg/');
  const expandLanguage = page.locator("#icp-nav-flyout").getByRole('button', {name: 'Expand to Change Language or Country'}).first();
  await expandLanguage.hover();
  await page.locator("#icp-flyout-mkt-change").getByText('Change country/region.').click();
  await page.locator("#icp-dropdown-selected-item-prompt").click();
  await page.getByRole('option', { name: 'France' }).click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.locator("#icp-nav-flyout").getByRole('button', {name: 'Expand to Change Language or Country'}).first().click();
  await expect(page.getByText('You are shopping on Amazon.eg')).toBeVisible();

  await page.locator("#icp-flyout-mkt-change").getByText('Change country/region.').click();
  await page.locator("#icp-dropdown-selected-item-prompt").click();
  await page.getByRole('option', { name: 'France' }).click();
  await page.getByRole('button', { name: 'Go to website' }).click();
  //just copied from chatgpt///////////////////////////
  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('button', { name: 'Go to website' }).click()
    ]);
  /////////////////////////////////////////////////////
  await newPage.locator("#icp-nav-flyout").getByRole('button', {name: 'Expand to Change Language or Country'}).first().click();
  await expect(newPage.getByText('You are shopping on Amazon.fr')).toContainText('Amazon.fr');

});

test('ChangeRegion AllButton', async ({ page }) => {
  await page.goto('https://www.amazon.eg/');
  await page.locator("#nav-main").locator('#nav-hamburger-menu').click();
  const closeMenu = page.getByRole('button', { name: 'Close Menu' }).first(); 
  await expect(closeMenu).toBeVisible();

  await page.getByRole('link', { name: 'Choose a country/region for shopping. The current selection is Egypt.' }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.locator("#icp-dropdown-selected-item-prompt").click();
  await page.getByRole('option', { name: 'France' }).click();
  await page.getByRole('button', { name: 'Go to website' }).click();
  //just copied from chatgpt///////////////////////////
  const [newPage] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('button', { name: 'Go to website' }).click()
    ]);
  /////////////////////////////////////////////////////
  await newPage.locator("#icp-nav-flyout").getByRole('button', {name: 'Expand to Change Language or Country'}).first().click();
  await expect(newPage.getByText('You are shopping on Amazon.fr')).toContainText('Amazon.fr');

});
