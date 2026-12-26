import type { ReactNode } from 'react';

/**
 * One question and answer. `a` is what the page shows (plain text or JSX
 * with links). When `a` is JSX, `text` must hold the same answer as plain
 * text: it is what goes into the FAQPage structured data, which has to match
 * the words a visitor can read on the page.
 */
export type FaqItem = {
	q: string;
	a: ReactNode;
	text?: string;
};

/** The plain-text answer for structured data. */
export function faqAnswerText(item: FaqItem): string {
	if (typeof item.a === 'string') return item.a;
	if (item.text) return item.text;
	throw new Error(`FAQ "${item.q}" has a JSX answer but no plain-text "text" for structured data`);
}

/** A stable anchor id for a question, so it can be linked to directly. */
export function faqId(q: string): string {
	return q
		.toLowerCase()
		.replace(/[’']/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 80);
}

/**
 * schema.org FAQPage built from the same items the page renders, so the
 * markup can never drift from the visible text. `pageUrl` lets each
 * question point at its own anchor on the page.
 */
export function faqSchema(items: FaqItem[], pageUrl?: string) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		...(pageUrl ? { url: pageUrl } : {}),
		mainEntity: items.map((item) => ({
			'@type': 'Question',
			name: item.q,
			...(pageUrl ? { url: `${pageUrl}#${faqId(item.q)}` } : {}),
			acceptedAnswer: { '@type': 'Answer', text: faqAnswerText(item) },
		})),
	};
}
