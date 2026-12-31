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

/** Andrew's letter for each issue: short paragraphs, the first set larger. */
const LETTERS: Record<string, string[]> = {
	'2026-11': [
		'Is therapy worth the money? Would a therapist ever put a hand on your shoulder? What do you say when you\u2019ve had an affair and you\u2019ve decided to tell the truth?',
		'People bring me questions like these, usually after saying sorry for asking. There\u2019s nothing to be sorry for. They\u2019re good questions.',
		'So this first issue is three honest answers. They aren\u2019t the only answers. Take what\u2019s useful and leave the rest.',
	],
	'2026-12': [
		'Parenting\u2019s hard. Work\u2019s hard. Life\u2019s hard. Everything gets in the way. And then it\u2019s December, and we\u2019re all meant to feel close.',
		'A lot of this issue is about what doesn\u2019t get said. The question about the affair that stops being asked. The thing you nearly brought up over the washing-up. The quiet that looks like peace from the outside.',
		'I don\u2019t think most couples stop talking because they\u2019ve stopped caring. They\u2019re tired, and it never feels like the right time.',
		'If you only read one piece, read the cover story. Then ask someone how they are, and wait for the whole answer.',
	],
	'2027-01': [
		'It\u2019s a new year. And some of you are lying awake wondering whether you want to go into it together.',
		'I blame Disney, a bit. Every one of those films ends at the exact moment the bridge opens. The kiss, the wedding, the credits, happily ever after, and then nothing. Nobody shows you the bins, or the redundancy, or the Tuesday night when neither of you can find a kind word.',
		'I write about this in my book, Love, Lust, and Leadership. When it gets hard, we think we must have picked the wrong person. Sometimes we did. Often nobody ever showed us what happens after the credits.',
		'That\u2019s where I find the hope. If you were never shown how, some of it can still be learned. Not every couple stays together, and ending well matters too. But you don\u2019t have to decide in January.',
		'You can\u2019t go back to how it was. You can ask where you are today, and where you\u2019d both like to be. This month\u2019s cover story starts there.',
		'If you\u2019re frightened of your partner, that\u2019s different, and it isn\u2019t yours to fix. The National Domestic Abuse Helpline is free, day and night, on 0808 2000 247. In an emergency, call 999.',
	],
};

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
