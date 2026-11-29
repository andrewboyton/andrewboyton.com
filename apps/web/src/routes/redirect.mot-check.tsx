import { redirect } from 'react-router';

export function loader() {
	return redirect('/mental-health-mot', { status: 301 });
}

export default function Component() {
	return null;
}
