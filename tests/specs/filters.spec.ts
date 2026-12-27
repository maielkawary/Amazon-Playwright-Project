import { test, expect, Page } from '@playwright/test';
import {AmazonHomePage} from '../pages/AmazonHomePage';

let amazonHomePage: AmazonHomePage;

test.beforeEach(async ({ page }) => {
  amazonHomePage = new AmazonHomePage(page);
  //await page.goto(amazonHomePage.pageUrl);  already done in Config file
  await amazonHomePage.searchByProductName(amazonHomePage.searchProduct);
});


test('Filter by brand', async () => {
  await amazonHomePage.applyBrandFilters(amazonHomePage.brandNames);
  await amazonHomePage.checkFiltersHaveBeenApplied(amazonHomePage.brandNames);
});

test('Clear brand filters', async () => {
  await amazonHomePage.applyBrandFilters(amazonHomePage.brandNames);
  await amazonHomePage.clearBrandFilters();
  await amazonHomePage.checkFiltersHaveBeenCleared();
});

test('Filter Price range', async () => {
  await amazonHomePage.applyPriceRange(amazonHomePage.setMinPrice, amazonHomePage.setMaxPrice);
// need to assert that it has been applied
});

test('Clear price range filter', async () => {
  await amazonHomePage.applyPriceRange(amazonHomePage.setMinPrice, amazonHomePage.setMaxPrice);
  await amazonHomePage.clearPriceRange();
// need to assert that it has been cleared
});


test('Check results after filtering by brand', async () => {
  // I can use API in this but will check after finish page object model implementation
  await amazonHomePage.applyBrandFilters(['HP']);
  const Results = await amazonHomePage.getResultsHeading();// we can use API here 
  await amazonHomePage.CheckAllResultsAreFilteredByBrand(Results);
});

test('Check results after filtering by price', async () => {
  const MinPriceNumberUpTo = await amazonHomePage.getMinPriceUptoFilterText();
  await amazonHomePage.minPriceFilter.click();
  const PricesList = await amazonHomePage.getResultsPrice();
  await amazonHomePage.CheckAllResultsAreFilteredByPrice(PricesList, MinPriceNumberUpTo);
});