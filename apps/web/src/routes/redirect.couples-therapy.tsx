import { redirect } from 'react-router';

export function loader() {
	return redirect('/couples-counselling', { status: 301 });
}

export default function Component() {
	return null;
}
