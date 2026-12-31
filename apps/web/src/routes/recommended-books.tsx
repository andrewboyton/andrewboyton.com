import type { Route } from './+types/recommended-books';
import { seo } from '@/lib/seo';
import { getBooks } from '@/lib/books.server';
import RecommendedBooksPage from '@/components/RecommendedBooksPage';

/** Books come from Andrew's Google Sheet, rendered on the server so the full list is in the HTML. */
export async function loader() {
	const { books } = await getBooks();

	return { books };
}

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Recommended Books on Relationships & Therapy | Andrew Boyton',
		description:
			'Recommended books and audiobooks on therapy, marriage, relationships and personal growth, curated by Andrew Boyton for clients in Leamington Spa and online.',
	});
}

export default function RecommendedBooks({ loaderData }: Route.ComponentProps) {
	return <RecommendedBooksPage books={loaderData.books} />;
}
