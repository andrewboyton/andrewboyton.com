import type { BlogListing } from '@/config/blog';

/**
 * Insights as a monthly magazine. Every published article belongs to the issue
 * for the month of its date, so a new month makes a new issue by itself.
 *
 * Each issue's cover story: the article marked Cover = Yes in the Sheet for
 * that month; otherwise the one named here; otherwise the newest with a photo.
 */
const COVER_STORIES: Record<string, string> = {
	'2026-11': 'key-things-to-include-when-disclosing-infidelity',
};

/** Where to hold the crop when a wide photo is used as a tall cover. */
const COVER_FOCUS: Record<string, string> = {
	'key-things-to-include-when-disclosing-infidelity': '62% 50%',
};

/** What the next issue will lead with, shown on its cover until it is out. */
const COMING: Record<string, { title: string; line: string }> = {
	'2027-01': {
		title: 'We just want to go back to how it was',
		line: 'When you still love each other but life has changed the two of you.',
	},
};

/**
 * Andrew's letter for each issue, by month ('2027-01'): short paragraphs, the
 * first set larger. A letter goes in only once Andrew has read and approved it.
 */
const LETTERS: Record<string, string[]> = {};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export type Issue = {
	id: string;
	number: number;
	month: string;
	year: string;
	stories: BlogListing[];
	cover: BlogListing | null;
	focus: string;
	letter: string[];
	/** Set on the issue that isn't out yet. */
	coming?: { title: string; line: string } | null;
	upcoming: boolean;
};

const nextMonth = (id: string) => {
	const [y, m] = id.split('-').map(Number);
	return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`;
};

const named = (id: string) => ({ id, year: id.slice(0, 4), month: MONTHS[Number(id.slice(5, 7)) - 1] });

/** Issues oldest first, followed by the next one, which isn't out yet. */
export function issuesFrom(posts: BlogListing[]): Issue[] {
	const byMonth = new Map<string, BlogListing[]>();
	for (const post of [...posts].sort((a, b) => b.date.localeCompare(a.date))) {
		const id = post.date.slice(0, 7);
		if (/^\d{4}-(0[1-9]|1[0-2])$/.test(id)) byMonth.set(id, [...(byMonth.get(id) ?? []), post]);
	}
	const ids = [...byMonth.keys()].sort();
	if (!ids.length) return [];

	const issues: Issue[] = ids.map((id, i) => {
		const stories = byMonth.get(id) ?? [];
		const cover = stories.find(p => p.cover) ?? stories.find(p => p.slug === COVER_STORIES[id]) ?? stories.find(p => p.portrait) ?? stories.find(p => p.image) ?? null;
		return {
			...named(id),
			number: i + 1,
			// The cover story opens the index.
			stories: cover ? [cover, ...stories.filter(p => p !== cover)] : stories,
			cover,
			focus: (cover && COVER_FOCUS[cover.slug]) || '50% 40%',
			letter: LETTERS[id] ?? [],
			upcoming: false,
		};
	});
	const next = nextMonth(ids[ids.length - 1]);
	issues.push({ ...named(next), number: ids.length + 1, stories: [], cover: null, focus: '', letter: LETTERS[next] ?? [], coming: COMING[next] ?? null, upcoming: true });
	return issues;
}
