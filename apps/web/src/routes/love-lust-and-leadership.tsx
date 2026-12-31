import type { Route } from './+types/love-lust-and-leadership';
import { isRouteErrorResponse } from 'react-router';
import { seo } from '@/lib/seo';
import { clampDescription } from '@/lib/seo-text';
import { getBookPage, getBooks } from '@/lib/books.server';
import { getDoc } from '@/lib/blog.server';
import { SITE } from '@/config/site';
import { BOOK_PAGE_PATH } from '@/config/books';
import BookPage from '@/components/BookPage';
import NotFoundPage from '@/components/NotFoundPage';

/**
 * The page for Andrew's book. He edits it himself: the words in a Google Doc,
 * and the subtitle, cover, buy link and Page switch (Yes / Preview / No) in the
 * books Sheet. Changes show within about 5 minutes.
 */
export async function loader() {
	const book = await getBookPage();

	if (!book?.pageDocId) {
		// The built-in list has no page settings, so when Google is down say "try later", not "gone".
		if ((await getBooks()).source === 'snapshot') {
			throw new Response(null, { status: 503 });
		}

		throw new Response(null, { status: 404 });
	}

	const doc = await getDoc(book.pageDocId, book.title);

	// If Google can't be reached and there is no saved copy, still show the book, without the Doc's words.
	return { book, html: doc?.html ?? '' };
}

/** The Doc's first paragraph doubles as the description Google shows. */
const firstParagraph = (html: string): string =>
	(/<p>([\s\S]*?)<\/p>/.exec(html)?.[1] ?? '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');

export function meta({ matches, location, loaderData }: Route.MetaArgs) {
	if (!loaderData) {
		return [{ title: 'Page not found | Andrew Boyton' }, { name: 'robots', content: 'noindex' }];
	}

	const { book, html } = loaderData;
	const cover = book.cover ? (book.cover.startsWith('/') ? `${SITE.url}${book.cover}` : book.cover) : undefined;

	return seo({ matches, location }, {
		title: `${book.title} | A Book by ${book.author}`,
		description: clampDescription(`${book.title}, a book by ${book.author}. ${firstParagraph(html)}`),
		image: cover,
		noindex: book.page !== 'yes',
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'Book',
				name: book.title,
				...(book.subtitle ? { alternativeHeadline: book.subtitle } : {}),
				author: { '@type': 'Person', name: book.author, url: `${SITE.url}/about` },
				inLanguage: 'en-GB',
				url: `${SITE.url}${BOOK_PAGE_PATH}`,
				...(cover ? { image: cover } : {}),
			},
			{
				'@context': 'https://schema.org',
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
					{ '@type': 'ListItem', position: 2, name: 'Recommended books', item: `${SITE.url}/recommended-books` },
					{ '@type': 'ListItem', position: 3, name: book.title, item: `${SITE.url}${BOOK_PAGE_PATH}` },
				],
			},
		],
	});
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	if (isRouteErrorResponse(error) && error.status === 404) {
		return <NotFoundPage />;
	}

	throw error;
}

export default function BookRoute({ loaderData }: Route.ComponentProps) {
	return <BookPage book={loaderData.book} html={loaderData.html} />;
}
