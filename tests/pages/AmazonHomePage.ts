import {expect, type Locator, type Page} from '@playwright/test';

export class AmazonHomePage {
//====================================locators=========================================
readonly page: Page;
readonly searchBox: Locator;
readonly brandHeading: Locator;
readonly brandSection: Locator;
readonly clearButtonBrandSection: Locator;
readonly priceSection: Locator;
readonly priceMax: Locator;
readonly priceMin: Locator;
readonly clearPriceRange_bt: Locator;
readonly resultsHeading: Locator;
readonly minPriceFilter: Locator;
readonly priceList: Locator;
readonly autoCompleteResultsContainer: Locator;
readonly noResultText: Locator;
readonly autoCompleteResultsList: Locator;
readonly xIconForAutoCompleteResults: Locator;
//====================================variables=========================================
readonly pageUrl: string = 'https://www.amazon.eg/';
readonly searchProduct: string = 'laptop';
readonly searchProductNoResult: string = 'qwertyuiopasdfghjkkjld';
readonly searchProductWithAutocomplete: string = 'lap';
readonly brandNames: string[] = ['HP', 'Lenovo'];
readonly setMinPrice: number = 40;
readonly setMaxPrice: number = 100;
readonly maxNumberOfAutoCompleteResults: number = 10;
//====================================constructor=======================================
constructor(page: Page) {
    this.page = page;
    this.searchBox = page.getByRole('searchbox', { name: 'Search Amazon.eg' });
    this.brandHeading = page.getByRole('heading', {name: /^Brands$/});
    this.brandSection = page.locator("#brandsRefinements");
    this.clearButtonBrandSection = this.brandSection.getByText('Clear');
    this.priceSection =  page.locator("#priceRefinements");
    this.priceMax = page.locator("#priceRefinements").getByRole('slider', {name: 'Maximum price'});
    this.priceMin = page.locator("#priceRefinements").getByRole('slider', {name: 'Minimum price'});
    this.clearPriceRange_bt = this.priceSection.getByRole("link").locator('span', {hasText: "Reset price range"});
    this.resultsHeading = page.locator('[data-component-type="s-search-result"]').locator('h2');
    this.minPriceFilter = this.priceSection.getByText(/^Up to/);
    this.priceList = page.locator('[data-component-type="s-search-result"]').locator('[data-cy="price-recipe"]').locator('.a-price-whole');
    this.autoCompleteResultsContainer = page.locator("#sac-autocomplete-results-container")
    this.autoCompleteResultsList = this.autoCompleteResultsContainer.getByRole("button").filter({hasText: /laptop/i});
    this.noResultText = page.locator('body').getByText(/No result/);
    this.xIconForAutoCompleteResults = this.autoCompleteResultsContainer.getByRole("button", {name: "Delete"});
}
//====================================methods=========================================
//------------------------------------Actions-----------------------------------------
async searchByProductName( productName:string, enterKey:boolean = true){
    await this.page.goto(this.pageUrl);
    await this.searchBox.click();
    await this.page.keyboard.type(productName);
    if (enterKey) {
        await this.page.keyboard.press('Enter');
    }
}

async applyBrandFilters(brandNames:string[]){
    await this.brandHeading.waitFor({state: 'visible'});
    for (const brandName of brandNames) {
        const brandFilterLink = this.page.getByRole('link', { name: `Apply the filter ${brandName} to narrow` });
        await brandFilterLink.click();
    }
}

async clearBrandFilters(){
    await this.brandHeading.waitFor({state: 'visible'});
    await this.clearButtonBrandSection.click();
}

async applyPriceRange(setMinPrice: number, setMaxPrice: number){
    await this.priceSection.waitFor({state: 'visible'});
    await this.priceMax.fill(setMaxPrice.toString());
    await this.priceMin.fill(setMinPrice.toString());
}
async clearPriceRange(){
    await this.priceSection.waitFor({state: 'visible'});
    await this.clearPriceRange_bt.click();
}

async getResultsHeading(){
    await this.brandSection.waitFor({state: 'visible'});
    return await this.resultsHeading.allInnerTexts();
}

async getResultsPrice(){
    await this.priceSection.waitFor({state: 'visible'});
    return await this.priceList.allInnerTexts();
}

async getMinPriceUptoFilterText(){
    const MinPriceText = await this.minPriceFilter.innerText();
    //regex is copied from chatgpt to get the number only 
    const MinPriceNumber = Number(MinPriceText.match(/[\d,]+/)?.[0].replace(/,/g, ''));
    return MinPriceNumber;
}

async clickOnAutoCompleteResultRandomly(){
    await this.autoCompleteResultsContainer.waitFor({ state: 'visible' });
    const randomNum = Math.floor(Math.random() * (await this.autoCompleteResultsContainer.getByRole("button").count()));
    const Result = await this.autoCompleteResultsContainer.getByRole("button").filter({hasText: /laptop/i}).nth(randomNum);
    await Result?.click();
}

async searchByAutoCompleteMultipleTimes(productName:string, times:number){
    
    for (let i = 0; i < times; i++) {
        await this.searchByProductName(productName, false);
        await this.autoCompleteResultsContainer.waitFor({ state: 'visible' });
        await this.autoCompleteResultsList.nth(i)?.click();
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.page).toHaveURL(/laptop/);
    }
}

async clearRecentSearches(){
    do{
    await this.searchBox.click();
    await this.searchBox.clear();
    await this.xIconForAutoCompleteResults.first().click();
    }
    while(await this.autoCompleteResultsContainer.isVisible())
}


//------------------------------------Assertions--------------------------------------
async checkFiltersHaveBeenApplied(brandNames:string[]){
    for (const brandName of brandNames) {
        const removeFilterLink = this.page.getByRole('link', { name: `Remove the filter ${brandName} to` });
        await expect(removeFilterLink).toContainText(brandName);
    }
}

async checkFiltersHaveBeenCleared(){
    await expect(this.clearButtonBrandSection).toBeHidden();
}

async CheckAllResultsAreFilteredByBrand(resultsHeading: string[]){
    const ResutlsAfterUpper = resultsHeading.every(async (heading)=>{
        return await heading.toUpperCase().includes('HP');
    });
    await expect(ResutlsAfterUpper).toBe(true);
}

async CheckAllResultsAreFilteredByPrice(pricesList: string[], MinPriceNumberUpTo: number){
    const IsMatching = pricesList.every((price) =>{
    //regex is copied from Chatgpt to remove all characters and to convert it to number
    return Number(price.replace(/[,\n]/g, '')) <= MinPriceNumberUpTo;
    })
    await expect(IsMatching).toBe(true);
}

async checkPageUrlContains(searchProduct: string){
    await expect(this.page).toHaveURL(new RegExp(searchProduct, 'i'));//regex is copied from Chatgpt
}

async checkNoResultTextIsVisible(){
    await expect(this.noResultText).toBeVisible();
}

async checkRecentSearchesCleared(){
    await expect(this.xIconForAutoCompleteResults.first()).toBeHidden();
}

}