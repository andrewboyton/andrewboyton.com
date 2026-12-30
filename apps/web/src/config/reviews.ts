/**
 * "What clients say" reviews are managed in a Google Sheet in Andrew's Drive:
 * "Client reviews - andrewboyton.com", tab "Reviews".
 * https://docs.google.com/spreadsheets/d/1njZJ5DEVxqU9GeUSrQ7FvwlXGFUg1Qt-jPXQdt2Vfeo/edit
 *
 * Only rows with Show = Yes appear, in Order, with first names only. "Quote" is
 * the short version in the carousel; "Full review" and "Heading" (words taken
 * from the review) are used on /testimonials.
 *
 * A weekly scheduled task compares the Sheet with Google. It adds new reviews as
 * Show = Check, which keeps them off the site until Andrew says yes, and updates
 * the tab "Google" (Rating, Reviews, Checked) that the rating line is built from.
 *
 * The site reads it as CSV (the Sheet must be viewable by anyone with the link)
 * and refreshes every few minutes. If the Sheet can't be read, the site shows
 * BUILT_IN_REVIEWS instead, so the section is never empty.
 */
export const REVIEWS_SHEET_ID = '1njZJ5DEVxqU9GeUSrQ7FvwlXGFUg1Qt-jPXQdt2Vfeo';
export const REVIEWS_SHEET_TAB = 'Reviews';
export const GOOGLE_RATING_TAB = 'Google';
export const REVIEWS_REFRESH_SECONDS = 5 * 60;

/** Andrew's Google reviews, opened by "Read all reviews on Google". */
export const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps?cid=2287656094746966563';

/** The rating line disappears if the weekly check hasn't run for this long, so it can't go stale. */
export const RATING_MAX_AGE_DAYS = 21;

export type GoogleRating = {
	rating: string;
	count: number;
	/** ISO date of the last check. */
	checked: string;
};

export type Review = {
	id: string;
	quote: string;
	/** The whole review, for /testimonials. Falls back to the quote. */
	full: string;
	/** A few words from the review, used as its heading on /testimonials. */
	heading: string;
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
		full: 'Great advice, professional and straight to the point - just what was needed.',
		heading: 'Straight to the point',
		name: 'Chris',
		about: 'Counselling client',
		date: 'September 2026',
		stars: 5,
	},
];
