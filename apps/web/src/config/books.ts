/**
 * The recommended books and audiobooks are managed in a Google Sheet in
 * Andrew's Drive: "Recommended books - andrewboyton.com", tab "Books".
 * https://docs.google.com/spreadsheets/d/1ojpMm7BLYpHASOyWYlFaqpblY-SB6AMPcnkLfTwIya0/edit
 *
 * The site reads it as CSV (the Sheet must be viewable by anyone with the link)
 * and refreshes every few minutes. If the Sheet can't be read, the page shows
 * the copy in src/content/books.json instead, so it is never empty.
 */
export const BOOKS_SHEET_ID = '1ojpMm7BLYpHASOyWYlFaqpblY-SB6AMPcnkLfTwIya0';
export const BOOKS_SHEET_TAB = 'Books';
export const BOOKS_REFRESH_SECONDS = 5 * 60;

/** Topic filters, in the order they appear on the page. */
export const BOOK_TOPICS = [
	'Therapy',
	'Marriage & Couples',
	'Relationships',
	'Personal Growth',
	'Transactional Analysis',
	'Attachment',
	'Anxiety',
	'Trauma',
	'Divorce & Co-parenting',
	'Neurodiversity',
	'Leadership',
] as const;

/** Andrew's Amazon Associates tag, added to Amazon UK links that don't carry it. */
export const AMAZON_ASSOCIATE_TAG = 'andrewboyton-21';

/** The page for Andrew's own book. Its words live in a Google Doc linked from the books Sheet. */
export const BOOK_PAGE_PATH = '/love-lust-and-leadership';

export type BookFormat = 'book' | 'audiobook';

export type Book = {
	id: string;
	format: BookFormat;
	title: string;
	author: string;
	topics: string[];
	topPick: boolean;
	why: string;
	bestFor: string;
	link: string;
	cover: string;
	coverAlt: string;
	/** Sheet "Page": 'yes' (live), 'preview' (link only, hidden from Google) or ''. */
	page?: 'yes' | 'preview' | '';
	/** Sheet "Page Doc link": ID of the Google Doc with the page's words. */
	pageDocId?: string;
	/** Sheet "Subtitle": shown under the title on the book's page. */
	subtitle?: string;
};
