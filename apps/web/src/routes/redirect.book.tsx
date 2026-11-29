import { redirect } from 'react-router';

export function loader() {
	return redirect('/contact', { status: 301 });
}

export default function Component() {
	return null;
}
