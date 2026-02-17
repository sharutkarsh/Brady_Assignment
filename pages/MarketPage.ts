import type { Page } from '@playwright/test';
import { createObjectCsvWriter } from 'csv-writer';
import { buildMarketUrl } from '../utils/data';
import { MarketPageLocators } from './locators/MarketPageLocators';
import { acceptCookies, waitForRows, waitVisible } from './reusableMethods';

// Thin page object focused on orchestration; helpers live in reusableMethods.ts
export interface MarketData {
    low: string;
    high: string;
    last: string;
    weightAvg: string;
}

export class MarketPage {
    private readonly page: Page;
    private readonly locators: MarketPageLocators;

    constructor(page: Page) {
        this.page = page;
        this.locators = new MarketPageLocators(page);
    }

    // Open the target date and ensure the page headline renders
    async navigateTo(date: string): Promise<void> {
        try {
            await this.page.goto(buildMarketUrl(date), { waitUntil: 'domcontentloaded' });
            await this.page.waitForLoadState('networkidle', { timeout: 30000 });
            await waitVisible(this.page, MarketPageLocators.headingMarketResults, 10000);
        }
        catch {
            // One reload if the first render stalls
            await this.page.reload({ waitUntil: 'domcontentloaded' });
            await this.page.waitForLoadState('networkidle', { timeout: 30000 });
            await waitVisible(this.page, MarketPageLocators.headingMarketResults, 10000);
        }
    }

    // Pull the four required columns from the results table
    async scrapeMarketData(): Promise<MarketData[]> {
        // Ensure banner is handled and table is present
        await acceptCookies(this.locators);
        await waitForRows(this.page, this.locators);

        const rows = await this.locators.tableRowsLocator.all();
        const results: MarketData[] = [];

        for (const row of rows) {
            const cells = row.locator(`xpath=${MarketPageLocators.rowCells}`);
            if (await cells.count() < 4) continue;

            results.push({
                low: (await cells.nth(0).innerText()).trim(),
                high: (await cells.nth(1).innerText()).trim(),
                last: (await cells.nth(2).innerText()).trim(),
                weightAvg: (await cells.nth(3).innerText()).trim(),
            });
        }

        if (results.length === 0) {
            throw new Error('Table rendered but no rows were scraped.');
        }

        return results;
    }

    // Persist rows to CSV
    async saveToCsv(data: MarketData[], filePath: string): Promise<void> {
        const csvWriter = createObjectCsvWriter({
            path: filePath,
            header: [
                { id: 'low', title: 'Low' },
                { id: 'high', title: 'High' },
                { id: 'last', title: 'Last' },
                { id: 'weightAvg', title: 'Weight Avg' },
            ]
        });

        await csvWriter.writeRecords(data);
    }
}
