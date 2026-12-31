/**
 * Reads the approved client reviews from the Google Sheet (see src/config/reviews.ts),
 * caching the result in memory. Falls back to the last good copy, then to the
 * built-in review, so "What clients say" always has something to show.
 */
import {
	BUILT_IN_REVIEWS,
	REVIEWS_REFRESH_SECONDS,
	REVIEWS_SHEET_ID,
	REVIEWS_SHEET_TAB,
	type Review,
} from '@/config/reviews';
import logger from '@/lib/logger.server';
import { fetchSheetRows } from '@/lib/sheet-csv.server';

let cache: { reviews: Review[]; at: number } | null = null;
/** After a failed fetch, wait a minute before asking Google again. */
let failedAt = 0;

const unquote = (text: string) => text.replace(/^["“'‘]+|["”'’]+$/g, '').trim();

/** Turns the Sheet's rows into reviews: Show = Yes and a Quote, sorted by Order. */
export function rowsToReviews(rows: string[][]): Review[] {
	const [header = [], ...body] = rows;
	const index = new Map(header.map((name, i) => [name.trim().toLowerCase(), i]));
	const cell = (row: string[], name: string) => (row[index.get(name) ?? -1] ?? '').trim();

	return body
		.map((row, i) => ({ row, order: Number(cell(row, 'order')) || (i + 1) * 10 }))
		.filter(({ row }) => cell(row, 'show').toLowerCase() === 'yes' && cell(row, 'quote') && cell(row, 'name'))
		.sort((a, b) => a.order - b.order)
		.map(({ row }, i) => {
			const stars = Math.round(Number(cell(row, 'stars')));

			return {
				id: `${i}-${cell(row, 'name').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
				// Quote marks are added by the page, so strip any typed into the Sheet.
				quote: unquote(cell(row, 'quote')),
				full: unquote(cell(row, 'full review') || cell(row, 'quote')),
				heading: unquote(cell(row, 'heading')),
				name: cell(row, 'name'),
				about: cell(row, 'about'),
				date: cell(row, 'date'),
				stars: stars >= 1 && stars <= 5 ? stars : 0,
			};
		});
}

export async function getReviews(): Promise<Review[]> {
	if (cache && Date.now() - cache.at < REVIEWS_REFRESH_SECONDS * 1000) {
		return cache.reviews;
	}

	if (Date.now() - failedAt < 60_000) {
		return cache ? cache.reviews : BUILT_IN_REVIEWS;
	}

	try {
		const reviews = rowsToReviews(await fetchSheetRows(REVIEWS_SHEET_ID, REVIEWS_SHEET_TAB));

		if (reviews.length === 0) {
			throw new Error('no rows with Show = Yes');
		}

		cache = { reviews, at: Date.now() };

		return reviews;
	} catch (error) {
		failedAt = Date.now();
		logger.warn(`Reviews Sheet unavailable, using ${cache ? 'last good copy' : 'built-in review'}: ${String(error)}`);

		return cache ? cache.reviews : BUILT_IN_REVIEWS;
	}
}
