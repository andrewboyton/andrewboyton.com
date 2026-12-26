/**
 * "What clients say" reviews are managed in a Google Sheet in Andrew's Drive:
 * "Client reviews - andrewboyton.com", tab "Reviews".
 * https://docs.google.com/spreadsheets/d/1njZJ5DEVxqU9GeUSrQ7FvwlXGFUg1Qt-jPXQdt2Vfeo/edit
 *
 * Only rows with Show = Yes appear, in Order. Andrew copies in reviews he is
 * happy to show (first name only); nothing is pulled from Google automatically.
 *
 * The site reads it as CSV (the Sheet must be viewable by anyone with the link)
 * and refreshes every few minutes. If the Sheet can't be read, the site shows
 * BUILT_IN_REVIEWS instead, so the section is never empty.
 */
export const REVIEWS_SHEET_ID = '1njZJ5DEVxqU9GeUSrQ7FvwlXGFUg1Qt-jPXQdt2Vfeo';
export const REVIEWS_SHEET_TAB = 'Reviews';
export const REVIEWS_REFRESH_SECONDS = 5 * 60;

/** Andrew's Google reviews, opened by "Read all reviews on Google". */
export const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps?cid=2287656094746966563';

export type Review = {
	id: string;
	quote: string;
	name: string;
	about: string;
	date: string;
	stars: number;
};

/** Used when the Sheet can't be read: the review already on the site before the carousel. */
export const BUILT_IN_REVIEWS: Review[] = [
	{
		id: 'built-in-chris',
		quote: 'Great advice, professional and straight to the point - just what was needed.',
		name: 'Chris',
		about: 'Counselling client',
		date: 'September 2026',
		stars: 5,
	},
];
