import { expect, test } from '@playwright/test';
import { MarketPage } from '../pages/MarketPage';
import { buildCsvPath, getRandomDateLastYearISO } from '../utils/data';

test.use({
    viewport: { width: 1280, height: 800 },
    userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    locale: 'en-GB',
    timezoneId: 'Europe/London',
    extraHTTPHeaders: {
        'Accept-Language': 'en-GB,en;q=0.9',
    },
});

test.describe('EPEX SPOT Market Data', () => {
    test('Scrape market data and save to CSV', async ({ page }) => {
        const marketPage = new MarketPage(page);
        const date = getRandomDateLastYearISO();
        const csvPath = buildCsvPath(__dirname, date);

        console.log(`Scraping EPEX SPOT for date: ${date}`);

        // Step 1: Open the target date and ensure the page is ready
        await marketPage.navigateTo(date);

        // Step 2: Collect the first four data columns from the results table
        const data = await marketPage.scrapeMarketData();
        expect(data.length).toBeGreaterThan(0);

        // Step 3: Put scraped rows to CSV
        await marketPage.saveToCsv(data, csvPath);

        console.log(`Saved ${data.length} rows -> ${csvPath}`);
    });
});
