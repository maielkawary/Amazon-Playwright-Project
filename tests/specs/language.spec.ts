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

test('Change Language From Nav Bar with submit', async () => {
  await homePageNavBar.performanceIconNavBar.click();
  await homePageNavBar.changeLanguageTo(homePageNavBar.AR, true);
  await homePageNavBar.checkLanguageInNavBar(homePageNavBar.AR);
});

test('Change Language From Nav Bar with cancel', async () => {
  await homePageNavBar.performanceIconNavBar.click();
  await homePageNavBar.changeLanguageTo(homePageNavBar.AR, false);
  await homePageNavBar.checkLanguageInNavBar(homePageNavBar.EN);
});

test('Change Language From AllButton', async () => {
  await homePageNavBar.allButtonMenu.click();
  await homePageNavBar.languageInAllMenu.click();
  await homePageNavBar.changeLanguageTo(homePageNavBar.AR, true);
  await homePageNavBar.checkLanguageInNavBar(homePageNavBar.AR);

});

test('Change Language From ArrowDown', async () => {
  await homePageNavBar.arrowDownLanguageOption.click();
  await homePageNavBar.changeLanguageTo(homePageNavBar.AR, true);
  await homePageNavBar.checkLanguageInNavBar(homePageNavBar.AR);
  
});

test('Change Language From Nav Bar by hover', async () => {
  await homePageNavBar.performanceIconNavBar.hover();
  await homePageNavBar.changeLanguageTo(homePageNavBar.AR, true);
  await homePageNavBar.checkLanguageInNavBar(homePageNavBar.AR);
  
});
