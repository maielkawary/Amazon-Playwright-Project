import { test, expect } from '@playwright/test';
import {AmazonHomePage} from '../pages/AmazonHomePage';

let amazonHomePage: AmazonHomePage;

test.beforeEach(async ({ page }) => {
  amazonHomePage = new AmazonHomePage(page);
  //await page.goto(amazonHomePage.pageUrl);
});

test('Search By Enter', async () => {
  await amazonHomePage.searchByProductName(amazonHomePage.searchProduct);
  // need to assert that it has been searched
});

test('Search By autocomplete', async () => {
  await amazonHomePage.searchByProductName(amazonHomePage.searchProductWithAutocomplete, false);
  await amazonHomePage.clickOnAutoCompleteResultRandomly();
  await amazonHomePage.checkPageUrlContains(amazonHomePage.searchProduct);
});

test('No Result Found after search', async ({ page }) => {
  await amazonHomePage.searchByProductName(amazonHomePage.searchProductNoResult); 
  await amazonHomePage.checkNoResultTextIsVisible();
});

test('Clear Recent Searches ', async ({ page }) => {
  test.setTimeout(120000);
  await amazonHomePage.searchByAutoCompleteMultipleTimes(
    amazonHomePage.searchProductWithAutocomplete, 
    amazonHomePage.maxNumberOfAutoCompleteResults);
  await amazonHomePage.clearRecentSearches();
  await amazonHomePage.checkRecentSearchesCleared();
  
});