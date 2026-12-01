import { test, expect, Page } from '@playwright/test';

const SearchFunc = async (page:Page, productName:string) => {
    await page.goto('https://www.amazon.eg/');
    await page.getByRole('searchbox', { name: 'Search Amazon.eg' }).click();
    await page.keyboard.type(productName);
    await page.keyboard.press('Enter');
}


test('Filter after search', async ({ page }) => {
  await SearchFunc(page, "laptop");
  //await page.waitForLoadState("domcontentloaded")
  const BrandHeading = page.getByRole('heading', {name: /^Brands$/});
  await BrandHeading.waitFor({state: 'visible'});
  await page.getByRole('link', { name: 'Apply the filter HP to narrow' }).click();
  await page.getByRole('link', { name: 'Apply the filter Lenovo to narrow results' }).click();
  
  await expect(page.getByRole('link', { name: 'Remove the filter HP to' })).toContainText('HP');
  await expect(page.getByRole('link', { name: 'Remove the filter Lenovo to' })).toContainText('Lenovo');  

});

test('Filter after search clearButton', async ({ page }) => {
  await SearchFunc(page, 'laptop');
  const BrandSection = page.locator("#brandsRefinements");
  const BrandHeading = page.getByRole('heading', {name: /^Brands$/});
  await BrandHeading.waitFor({state: 'visible'});
  await page.getByRole('link', { name: 'Apply the filter HP to narrow' }).click();
  await page.getByRole('link', { name: 'Apply the filter Lenovo to narrow results' }).click();
  await BrandHeading.waitFor({state: 'visible'});
  await BrandSection.getByText('Clear').click();
  
  await expect(BrandSection.getByText('Clear')).toBeHidden();
});

test('Filter Price range', async ({ page }) => {
  await SearchFunc(page, 'laptop');

  const PriceSection = page.locator("#priceRefinements");
  const PriceMax = PriceSection.getByRole('slider', {name: 'Maximum price'});
  const PriceMin = PriceSection.getByRole('slider', {name: 'Minimum price'});
  await PriceSection.waitFor({state: 'visible'});
  await PriceMax.fill('100');
  await PriceMin.fill('40');

});

test('Filter Price range clear', async ({ page }) => {
  await SearchFunc(page, 'laptop');

  const PriceSection = page.locator("#priceRefinements");
  const PriceMax = PriceSection.getByRole('slider', {name: 'Maximum price'});
  const PriceMin = PriceSection.getByRole('slider', {name: 'Minimum price'});
  const ClearPrice = PriceSection.getByRole("link").locator('span', {hasText: "Reset price range"});
  await PriceSection.waitFor({state: 'visible'});
  await PriceMax.fill('100');
  await PriceMin.fill('40');
  console.log(await ClearPrice.count());
  

});

test('Filter Check results after filtering brand ', async ({ page }) => {
  await SearchFunc(page, 'laptop');
  const BrandSection = page.locator("#brandsRefinements");
  await BrandSection.waitFor({state: 'visible'});
  await page.getByRole('link', { name: 'Apply the filter HP to narrow' }).click();
  await BrandSection.waitFor({state: 'visible'});
  const ResultsHeading = await page.locator('[data-component-type="s-search-result"]').locator('h2').allInnerTexts();
  
  const IsMatching = ResultsHeading.every((heading)=>{
    return heading.toUpperCase().includes('HP');
  });
  //const ResultsCount = await Results.count();
  await expect(IsMatching).toBe(true);

});

test('Filter Check results after filtering price', async ({ page }) => {
   await SearchFunc(page, 'laptop');

  const PriceSection = page.locator("#priceRefinements");
  const MinPriceFilter = PriceSection.getByText(/^Up to/);
  const MinPriceText = await MinPriceFilter.innerText();
  //regex is copied from chatgpt to get the number only 
  const MinPriceNumber = Number(MinPriceText.match(/[\d,]+/)?.[0].replace(/,/g, ''));


  await MinPriceFilter.click();
  await PriceSection.waitFor({state: 'visible'});
  const PricesList = await page.locator('[data-component-type="s-search-result"]')
    .locator('[data-cy="price-recipe"]')
    .locator('.a-price-whole').allInnerTexts();

  const IsMatching = PricesList.every((price) =>{
    //regex is copied from Chatgpt to remove all characters and to convert it to number
    return Number(price.replace(/[,\n]/g, '')) <= MinPriceNumber;
  })

  await expect(IsMatching).toBe(true);
  
});