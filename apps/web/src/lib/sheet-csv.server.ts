/**
 * Reads a Google Sheet tab as CSV through Google's public "gviz" endpoint.
 * The Sheet must be shared as "Anyone with the link can view"; a private
 * Sheet answers with a sign-in page, which is reported as an error.
 */

/** Parses CSV text (quoted fields, escaped quotes, newlines inside quotes). */
export function parseCsv(text: string): string[][] {
	const rows: string[][] = [];
	let row: string[] = [];
	let field = '';
	let quoted = false;

	for (let i = 0; i < text.length; i += 1) {
		const char = text.charAt(i);

		if (quoted) {
			if (char === '"' && text.charAt(i + 1) === '"') {
				field += '"';
				i += 1;
			} else if (char === '"') {
				quoted = false;
			} else {
				field += char;
			}
		} else if (char === '"') {
			quoted = true;
		} else if (char === ',') {
			row.push(field);
			field = '';
		} else if (char === '\n' || char === '\r') {
			if (char === '\r' && text.charAt(i + 1) === '\n') {
				i += 1;
			}

			row.push(field);
			rows.push(row);
			row = [];
			field = '';
		} else {
			field += char;
		}
	}

	if (field || row.length) {
		row.push(field);
		rows.push(row);
	}

	return rows;
}


/** Fetches one tab of a link-shared Sheet and returns its rows. */
export async function fetchSheetRows(sheetId: string, tab: string): Promise<string[][]> {
	const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tab)}`;
	const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
	const type = response.headers.get('content-type') ?? '';

	if (!response.ok || !type.includes('csv')) {
		throw new Error(`HTTP ${response.status} ${type}`);
	}

	return parseCsv(await response.text());
}

/** Reads cells by column heading (case-insensitive) rather than position. */
export function byHeading(header: string[]) {
	const index = new Map(header.map((name, i) => [name.trim().toLowerCase(), i]));

	return (row: string[], name: string) => (row[index.get(name.toLowerCase()) ?? -1] ?? '').trim();
}
