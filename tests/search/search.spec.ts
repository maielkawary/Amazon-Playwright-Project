import { test, expect } from '@playwright/test';

test('Search By Enter', async ({ page }) => {
  await page.goto('https://www.amazon.eg/');
  await page.getByRole('searchbox', { name: 'Search Amazon.eg' }).click();
  await page.keyboard.type('laptop');
  await page.keyboard.press('Enter');
});

test('Search By autocomplete', async ({ page }) => {
  await page.goto('https://www.amazon.eg/');
  await page.getByRole('searchbox', { name: 'Search Amazon.eg' }).click();
  await page.keyboard.type('lap');
  var autocompleteResult = await page.locator("#sac-autocomplete-results-container");
  await autocompleteResult.waitFor({ state: 'visible' });
  const randomNum = Math.floor(Math.random() * (await autocompleteResult.getByRole("button").count()));
  const Result = await autocompleteResult.getByRole("button").filter({hasText: /laptop/i}).nth(randomNum);
  await Result?.click();
  await page.waitForLoadState('domcontentloaded');
  await expect(page).toHaveURL(/laptop/);
});

test('Search By autocomplete no result', async ({ page }) => {
  await page.goto('https://www.amazon.eg/');
  await page.getByRole('searchbox', { name: 'Search Amazon.eg' }).click();
  await page.keyboard.type('q');
  const autocompleteResult = await page.locator("#sac-autocomplete-results-container");
  await autocompleteResult.waitFor({ state: 'visible' });
  while(await autocompleteResult.isVisible()) {
    await page.keyboard.type('q');
  }  
  await page.keyboard.press('Enter');
  await page.waitForLoadState('domcontentloaded');
  await expect(page.locator('body')).toHaveText(/No result/);
});

test('Clear Recent Searches ', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://www.amazon.eg/');
  await page.getByRole('searchbox', { name: 'Search Amazon.eg' }).click();
  await page.keyboard.type('lap');
  const autocompleteResult = await page.locator("#sac-autocomplete-results-container");
  await autocompleteResult.waitFor({ state: 'visible' });
  const count = await autocompleteResult.getByRole("button").count();
  const Result = await autocompleteResult.getByRole("button").filter({hasText: 'laptop'});
  console.log("Search Result Count: " + await Result.nth(2).textContent());
  console.log("Search Result Count: " + count);
  for (let i = 0; i < count; i++) {
    await page.getByRole('searchbox', { name: 'Search Amazon.eg' }).clear();
    await page.keyboard.type('lap');
    await Result.nth(i)?.click();
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/laptop/);
    console.log("Search Result: " + i);
  }

  do{
    await page.getByRole('searchbox', { name: 'Search Amazon.eg' }).click();
    await page.getByRole('searchbox', { name: 'Search Amazon.eg' }).clear();
    await page.getByRole("button", {name: "Delete"}).first().click();
    await console.log("done");
  }
  while(await autocompleteResult.isVisible())

  await autocompleteResult.waitFor({ state: 'hidden' });
  await page.waitForTimeout(1000);
  
});