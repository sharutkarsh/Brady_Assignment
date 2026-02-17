import type { Page, Locator } from '@playwright/test';

export class MarketPageLocators {
    // XPath selectors
    // Page identity
    static readonly headingMarketResults = '//*[self::h1 or self::h2][contains(.,"Market Results")]';

    // Cookie banner buttons 
    static readonly cookieOnlyNecessary = '//button[contains(., "Only necessary")]';
    static readonly cookieAllowAll = '//button[contains(., "Allow all")]';

    // Table container and rows
    static readonly tableContainer = '//div[contains(@class,"table-body-continuous") or contains(@class,"table-container")]//table';
    static readonly tableRows = `${MarketPageLocators.tableContainer}//tbody//tr`;
    static readonly rowCells = './/td';
    static readonly humanCheckHeading = '//*[contains(text(),"Let\'s confirm you are human")]';
    static readonly humanCheckText = '//*[contains(text(),"Complete the security check")]';
    static readonly humanCheckBeginBtn = '//button[normalize-space()="Begin"]';

    // Playwright locators built from the selectors above
    readonly cookieOnlyNecessaryBtn: Locator;
    readonly cookieAllowAllBtn: Locator;
    readonly tableRowsLocator: Locator;
    readonly humanCheckHeadingLocator: Locator;
    readonly humanCheckTextLocator: Locator;
    readonly humanCheckBeginBtnLocator: Locator;

    constructor(page: Page) {
        this.cookieOnlyNecessaryBtn = page.locator(`xpath=${MarketPageLocators.cookieOnlyNecessary}`);
        this.cookieAllowAllBtn = page.locator(`xpath=${MarketPageLocators.cookieAllowAll}`);
        this.tableRowsLocator = page.locator(`xpath=${MarketPageLocators.tableRows}`);
        this.humanCheckHeadingLocator = page.locator(`xpath=${MarketPageLocators.humanCheckHeading}`);
        this.humanCheckTextLocator = page.locator(`xpath=${MarketPageLocators.humanCheckText}`);
        this.humanCheckBeginBtnLocator = page.locator(`xpath=${MarketPageLocators.humanCheckBeginBtn}`);
    }
}
