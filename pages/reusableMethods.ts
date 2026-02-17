import type { Locator, Page } from '@playwright/test';
import { MarketPageLocators } from './locators/MarketPageLocators';

// Wait for an XPath selector to become visible
export async function waitVisible(page: Page, xpath: string, timeout = 30000): Promise<void> {
    await page.waitForSelector(`xpath=${xpath}`, { state: 'visible', timeout });
}

// Click a locator if visible; swallow transient errors
export async function clickIfVisible(locator: Locator): Promise<void> {
    const page = locator.page();
    if (page.isClosed()) return;
    try {
        if (await locator.isVisible()) {
            await locator.click().catch(() => {});
        }
    } catch {
        // ignore if element vanishes or page closes mid-click
    }
}

// Wait for the table container and at least one row
export async function waitForRows(page: Page, locators: MarketPageLocators): Promise<void> {
    await waitVisible(page, MarketPageLocators.tableContainer, 15000);
    await locators.tableRowsLocator.first().waitFor({ state: 'visible', timeout: 30000 });
}

// Accept cookie banner buttons if present
export async function acceptCookies(locators: MarketPageLocators): Promise<void> {
    const candidates = [
        locators.cookieAllowAllBtn,
        locators.cookieOnlyNecessaryBtn,
    ];
    for (const btn of candidates) {
        await clickIfVisible(btn);
    }
}
