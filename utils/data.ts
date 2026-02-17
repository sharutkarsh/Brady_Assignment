import * as path from 'path';
import * as fs from 'fs';

const BASE_URL = 'https://www.epexspot.com/en/market-results';

export function buildMarketUrl(date: string): string {
    const url = new URL(BASE_URL);
    url.searchParams.set('market_area', 'GB');
    url.searchParams.set('delivery_date', date);
    url.searchParams.set('modality', 'Continuous');
    url.searchParams.set('data_mode', 'table');
    url.searchParams.set('product', '30');
    return url.toString();
}

export function shiftDateISO(date: string, dayDelta: number): string {
    const parsed = new Date(`${date}T00:00:00Z`);
    if (Number.isNaN(parsed.getTime())) {
        throw new Error(`Invalid date "${date}" (expected YYYY-MM-DD).`);
    }
    parsed.setUTCDate(parsed.getUTCDate() + dayDelta);
    return parsed.toISOString().split('T')[0];
}

export function getRandomDateLastYearISO(): string {
    const today = new Date();
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(today.getFullYear() - 1);
    const startMs = oneYearAgo.getTime();
    const endMs = today.getTime();
    const randomMs = startMs + Math.floor(Math.random() * (endMs - startMs + 1));
    const randomDate = new Date(randomMs);
    return randomDate.toISOString().split('T')[0];
}

export function buildCsvPath(baseDir: string, date: string): string {
    const folder = path.join(baseDir, 'CSV Scrapped data results');
    fs.mkdirSync(folder, { recursive: true }); // ensure target directory exists
    return path.join(folder, `market_results_${date}.csv`);
}
