/**
 * Reads the recommended books from the Google Sheet (see src/config/books.ts),
 * caching the result in memory. Falls back to the last good copy, then to the
 * bundled snapshot, so the page always has books to show.
 */
import { BOOKS_REFRESH_SECONDS, BOOKS_SHEET_ID, BOOKS_SHEET_TAB, type Book } from '@/config/books';
import snapshot from '@/content/books.json';
import logger from '@/lib/logger.server';

const SHEET_CSV_URL = `https://docs.google.com/spreadsheets/d/${BOOKS_SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(BOOKS_SHEET_TAB)}`;

type Source = 'sheet' | 'cache' | 'snapshot';

let cache: { books: Book[]; at: number } | null = null;

/** Parses CSV text (quoted fields, escaped quotes, newlines inside quotes). */
export function parseCsv(text: string): string[][] {
	const rows: string[][] = [];
	let row: string[] = [];
	let field = '';
	let quoted = false;

	for (let i = 0; i < text.length; i += 1) {
		const char = text.charAt(i);

		if (quoted) {
			if (char === '"' && text.charAt(i + 1) === '"') {
				field += '"';
				i += 1;
			} else if (char === '"') {
				quoted = false;
			} else {
				field += char;
			}
		} else if (char === '"') {
			quoted = true;
		} else if (char === ',') {
			row.push(field);
			field = '';
		} else if (char === '\n' || char === '\r') {
			if (char === '\r' && text.charAt(i + 1) === '\n') {
				i += 1;
			}

			row.push(field);
			rows.push(row);
			row = [];
			field = '';
		} else {
			field += char;
		}
	}

	if (field || row.length) {
		row.push(field);
		rows.push(row);
	}

	return rows;
}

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
		}));
}

const snapshotBooks = (): Book[] =>
	(snapshot as Omit<Book, 'id'>[]).map((book, i) => ({ ...book, id: `${i}-snapshot` }));

export async function getBooks(): Promise<{ books: Book[]; source: Source }> {
	if (cache && Date.now() - cache.at < BOOKS_REFRESH_SECONDS * 1000) {
		return { books: cache.books, source: 'cache' };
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
		logger.warn(`Books Sheet unavailable, using ${cache ? 'last good copy' : 'snapshot'}: ${String(error)}`);

		return cache ? { books: cache.books, source: 'cache' } : { books: snapshotBooks(), source: 'snapshot' };
	}
}
