import type { Route } from './+types/recommended-books';
import { seo } from '@/lib/seo';
import RecommendedBooksPage from '@/components/RecommendedBooksPage';

export type Book = {
	id: string;
	title: string;
	author: string;
	topics: string[];
	cover_url: string;
	amazon_url: string;
	why: string;
	best_for: string;
	featured: boolean;
	sort_order: number;
	created: string;
	updated: string;
};

const POCKETBASE_URL =
	process.env.POCKETBASE_URL || 'http://localhost:8090';

/**
 * Fetches the books collection server-side so the full reading list, titles,
 * authors, recommendation text and Amazon links are present in the HTML before
 * any JavaScript runs. The collection is public-read, so this needs no auth.
 */
export async function loader(): Promise<{
	books: Book[];
	fetchError: boolean;
}> {
	try {
		const res = await fetch(
			`${POCKETBASE_URL}/api/collections/books/records?sort=sort_order,created&perPage=200`,
		);

		if (!res.ok) {
			throw new Error(`books fetch failed: ${res.status} ${res.statusText}`);
		}

		const data = (await res.json()) as { items?: Book[] };

		return { books: data.items ?? [], fetchError: false };
	} catch {
		return { books: [], fetchError: true };
	}
}

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Recommended Books on Relationships & Therapy | Andrew Boyton',
		description:
			'Recommended books on therapy, marriage, relationships and personal growth, curated by Andrew Boyton for clients in Leamington Spa and online.',
	});
}

export default function RecommendedBooks({
	loaderData,
}: Route.ComponentProps) {
	return <RecommendedBooksPage books={loaderData.books} fetchError={loaderData.fetchError} />;
}
