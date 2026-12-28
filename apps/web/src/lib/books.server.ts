/**
 * Reads the recommended books from the Google Sheet (see src/config/books.ts),
 * caching the result in memory. Falls back to the last good copy, then to the
 * bundled snapshot, so the page always has books to show.
 */
import { BOOKS_REFRESH_SECONDS, BOOKS_SHEET_ID, BOOKS_SHEET_TAB, type Book } from '@/config/books';
import snapshot from '@/content/books.json';
import { docIdFrom } from '@/lib/blog.server';
import logger from '@/lib/logger.server';
import { parseCsv } from '@/lib/sheet-csv.server';

export { parseCsv };

const SHEET_CSV_URL = `https://docs.google.com/spreadsheets/d/${BOOKS_SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(BOOKS_SHEET_TAB)}`;

type Source = 'sheet' | 'cache' | 'snapshot';

let cache: { books: Book[]; at: number } | null = null;
/** After a failed fetch, wait a minute before asking Google again. */
let failedAt = 0;

const pageStatus = (value: string): Book['page'] => {
	const v = value.trim().toLowerCase();

	return v === 'yes' || v === 'preview' ? v : '';
};

const yes = (value: string) => value.trim().toLowerCase() === 'yes';

/** Turns the Sheet's rows into books, by column heading, in the Sheet's Order. */
export function rowsToBooks(rows: string[][]): Book[] {
	const [header = [], ...body] = rows;
	const index = new Map(header.map((name, i) => [name.trim().toLowerCase(), i]));
	const cell = (row: string[], name: string) => (row[index.get(name) ?? -1] ?? '').trim();

	return body
		.map((row, i) => ({ row, order: Number(cell(row, 'order')) || (i + 1) * 10 }))
		.filter(({ row }) => cell(row, 'title') && cell(row, 'show').toLowerCase() !== 'no')
		.sort((a, b) => a.order - b.order)
		.map(({ row }, i) => ({
			id: `${i}-${cell(row, 'title').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
			format: cell(row, 'format').toLowerCase() === 'audiobook' ? 'audiobook' : 'book',
			title: cell(row, 'title'),
			author: cell(row, 'author'),
			topics: cell(row, 'topics').split(',').map(topic => topic.trim()).filter(Boolean),
			topPick: yes(cell(row, 'top pick')),
			why: cell(row, 'why i recommend'),
			bestFor: cell(row, 'best for'),
			link: cell(row, 'link'),
			cover: cell(row, 'cover image url'),
			coverAlt: cell(row, 'cover description'),
			page: pageStatus(cell(row, 'page')),
			pageDocId: docIdFrom(cell(row, 'page doc link')),
			subtitle: cell(row, 'subtitle'),
		}));
}

const snapshotBooks = (): Book[] =>
	(snapshot as Omit<Book, 'id'>[]).map((book, i) => ({ ...book, id: `${i}-snapshot` }));

export async function getBooks(): Promise<{ books: Book[]; source: Source }> {
	if (cache && Date.now() - cache.at < BOOKS_REFRESH_SECONDS * 1000) {
		return { books: cache.books, source: 'cache' };
	}

	if (Date.now() - failedAt < 60_000) {
		return cache ? { books: cache.books, source: 'cache' } : { books: snapshotBooks(), source: 'snapshot' };
	}

	try {
		const response = await fetch(SHEET_CSV_URL, { signal: AbortSignal.timeout(8000) });
		const type = response.headers.get('content-type') ?? '';

		// A private Sheet answers with a sign-in page (HTML), not CSV.
		if (!response.ok || !type.includes('csv')) {
			throw new Error(`HTTP ${response.status} ${type}`);
		}

		const books = rowsToBooks(parseCsv(await response.text()));

		if (books.length === 0) {
			throw new Error('no rows with a title');
		}

		cache = { books, at: Date.now() };

		return { books, source: 'sheet' };
	} catch (error) {
		failedAt = Date.now();
		logger.warn(`Books Sheet unavailable, using ${cache ? 'last good copy' : 'snapshot'}: ${String(error)}`);

		return cache ? { books: cache.books, source: 'cache' } : { books: snapshotBooks(), source: 'snapshot' };
	}
}

/** The book that has its own page (the first with a Page Doc link and Page set to Yes or Preview), or null. */
export async function getBookPage(): Promise<Book | null> {
	const { books } = await getBooks();

	return books.find(book => book.page && book.pageDocId) ?? null;
}
