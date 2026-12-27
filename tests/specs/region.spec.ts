import { test, expect } from '@playwright/test';
import {AmazonHomePage} from '../pages/AmazonHomePage';
import {HomePageNavBar} from '../pages/HomePageNavBar';

let amazonHomePage: AmazonHomePage;
let homePageNavBar: HomePageNavBar;

test.beforeEach(async ({ page }) => {
  amazonHomePage = new AmazonHomePage(page);
  homePageNavBar = new HomePageNavBar(page);
  //await page.goto(amazonHomePage.pageUrl);
});

test('ChangeRegion ArrowDown submit', async () => {
  await homePageNavBar.arrowDownLanguageOption.click();
  await homePageNavBar.changeCountyTo(homePageNavBar.France, true);
  await homePageNavBar.checkCountryInNavBar(homePageNavBar.fr);

});

test('ChangeRegion ArrowDown Cancel', async () => {
  await homePageNavBar.arrowDownLanguageOption.click();
  await homePageNavBar.changeCountyTo(homePageNavBar.France, false);
  await homePageNavBar.checkCountryInNavBar(homePageNavBar.eg);

});




