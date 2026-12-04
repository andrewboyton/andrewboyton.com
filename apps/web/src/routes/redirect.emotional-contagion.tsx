import { redirect } from 'react-router';

/** The slug from the original brief, without /insights, sends people to the article. */
export function loader() {
	return redirect('/insights/emotional-contagion-relationships-leamington-spa', { status: 301 });
}

export default function Component() {
	return null;
}
