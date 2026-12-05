/** "2026-12-01" → "1 December 2026". Empty or invalid input gives ''. */
export function formatDate(iso: string): string {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
		return '';
	}

	return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	});
}
