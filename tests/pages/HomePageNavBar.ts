import {expect, type Locator, type Page} from '@playwright/test';

export class HomePageNavBar {
//====================================locators=========================================
readonly page: Page;
readonly submitButton: Locator;
readonly cancelButton: Locator;
readonly languageAR_radioButton: Locator;
readonly languageEN_radioButton: Locator;
readonly performanceIconNavBar: Locator;
readonly allButtonMenu: Locator;
readonly closeMenuButton: Locator;
readonly languageInAllMenu: Locator;
readonly arrowDownLanguageOption: Locator;
readonly arabicOptionFromArrowDown: Locator;
readonly englishOptionFromArrowDown: Locator;
readonly changeCountryRegionButton: Locator;
readonly changeCountryDropdownList: Locator;
readonly countryFranceOption: Locator;

//====================================variables=========================================
readonly AR: string = 'AR';
readonly EN: string = 'EN';
readonly Egypt: string = 'Egypt';
readonly France: string = 'France';
readonly USA: string = 'United States';
readonly eg: string = 'eg';
readonly fr: string = 'fr';
//====================================constructor=======================================
constructor(page: Page) {
    this.page = page;
    this.submitButton = this.page.getByTestId("icp-save-button");
    this.cancelButton = this.page.getByTestId("icp-cancel-button");
    this.languageAR_radioButton = this.page.getByTestId("icp-lop-section").locator('span:has-text("AR")').first();
    this.languageEN_radioButton = this.page.getByTestId("icp-lop-section").locator('span:has-text("EN")').first();
    //this.languageAR_radioButton = this.page.locator("#international-customer-select-preferences-form").locator('label:has-text("AR")');
    //this.languageEN_radioButton = this.page.locator("#international-customer-select-preferences-form").locator('label:has-text("EN")');
    this.performanceIconNavBar = this.page.locator("#nav-tools").locator('#icp-nav-flyout');
    this.allButtonMenu = this.page.locator("#nav-main").locator('#nav-hamburger-menu');
    this.closeMenuButton = this.page.getByRole('button', { name: 'Close Menu' }).first();
    this.languageInAllMenu = this.page.locator("a#hmenu-icp-language").first();
    this.arrowDownLanguageOption = this.page.locator("#icp-nav-flyout").getByRole('button', {name: 'Expand to Change Language or Country'}).first();
    this.arabicOptionFromArrowDown = this.page.getByRole('link', { name: 'العربية - AR' });
    this.englishOptionFromArrowDown = this.page.getByRole('link', { name: 'English - EN' });
    this.changeCountryRegionButton = this.page.getByRole('link', { name: 'Change country/region' });
    this.changeCountryDropdownList = this.page.locator("#icp-dropdown-selected-item-prompt");
    this.countryFranceOption = this.page.getByRole('option', { name: 'France' });
}
//====================================methods=========================================
//------------------------------------Actions-----------------------------------------
async changeLanguageTo(language: string, submit: boolean = true) {
    await this.page.waitForLoadState('domcontentloaded');
    if (language === this.AR) {
        await this.languageAR_radioButton.click();
    } else if (language === this.EN) {
        await this.languageEN_radioButton.click();
    }
    if (submit) {
        await this.submitButton.click();
    } else {
        await this.cancelButton.click();
    }
    await this.page.waitForLoadState('domcontentloaded');
}

async changeCountyTo(country: string, submit: boolean = true) {
    await this.changeCountryRegionButton.click();
    await this.changeCountryDropdownList.click();
    await this.page.getByRole('option', { name: `${country}` }).click();
    if (submit) {
        await this.submitButton.click();
    } else {
        await this.cancelButton.click();
    }
}


//------------------------------------Assertions--------------------------------------
async checkLanguageInNavBar(expectedLanguage: string) {
    await expect(this.performanceIconNavBar).toContainText(expectedLanguage);       
}
async checkCountryInNavBar(expectedCountry: string, [newPage]: Page[] = []) {
    //just copied from chatgpt///////////////////////////
  [newPage] = await Promise.all([
    this.page.waitForEvent('popup'),
    this.page.getByRole('button', { name: 'Go to website' }).click()
    ]);
  /////////////////////////////////////////////////////
    await newPage.locator("#icp-nav-flyout").getByRole('button', {name: 'Expand to Change Language or Country'}).first().click();
    await expect(newPage.getByText(`You are shopping on Amazon.${expectedCountry}`)).toBeVisible();
}
}