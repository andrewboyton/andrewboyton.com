import { redirect } from 'react-router';

export function loader() {
	return redirect('/services', { status: 301 });
}

export default function Component() {
	return null;
}
