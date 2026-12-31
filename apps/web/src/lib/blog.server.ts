/**
 * Blog posts written in Google Docs and listed in the blog Sheet (see
 * src/config/blog.ts).
 *
 * Both the list and each post are cached in memory for a few minutes. If
 * Google can't be reached, the last good copy is used; if there has never
 * been one, the list falls back to the bundled snapshot (built-in articles
 * still show either way).
 */
import {
	BLOG_PATH,
	BLOG_REFRESH_SECONDS,
	BLOG_SHEET_ID,
	BLOG_SHEET_TAB,
	INSIGHTS_OPENINGS,
	INSIGHTS_SECTIONS,
	RENAMED_SECTIONS,
	RESERVED_SLUGS,
	type BlogPostMeta,
	type InsightsOpening,
} from '@/config/blog';
import snapshot from '@/content/blog-posts.json';
import { cleanDocHtml, type CleanPost } from '@/lib/blog-html.server';
import logger from '@/lib/logger.server';
import { byHeading, fetchSheetRows } from '@/lib/sheet-csv.server';

const MAX_DOC_BYTES = 3_000_000;
const ttl = BLOG_REFRESH_SECONDS * 1000;
/** After a failed fetch, wait this long before asking Google again. */
const RETRY_AFTER_MS = 60_000;

let indexFailedAt = 0;
const docFailedAt = new Map<string, number>();

let indexCache: { posts: BlogPostMeta[]; at: number } | null = null;
const postCache = new Map<string, { post: CleanPost; at: number }>();

export function slugify(text: string): string {
	return text
		.toLowerCase()
		.normalize('NFKD')
		.replace(/[̀-ͯ]/g, '')
		.replace(/['’]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 80)
		.replace(/-+$/g, '');
}

/** Pulls the Doc ID out of a Google Doc link, or returns '' if there isn't one. */
export function docIdFrom(link: string): string {
	return /docs\.google\.com\/document\/d\/([\w-]{20,})/.exec(link)?.[1] ?? '';
}

/** Accepts the Sheet's dates as YYYY-MM-DD (or DD/MM/YYYY), else ''. */
export function isoDate(value: string): string {
	const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
	const uk = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value);
	const [y, m, d] = iso ? [iso[1], iso[2], iso[3]] : uk ? [uk[3], uk[2].padStart(2, '0'), uk[1].padStart(2, '0')] : [];

	if (!y) {
		return '';
	}

	const date = new Date(`${y}-${m}-${d}T00:00:00Z`);

	return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== `${y}-${m}-${d}` ? '' : `${y}-${m}-${d}`;
}

/** The Sheet's optional Category, matched to an Insights section whatever its capitals; '' if it isn't one. */
export function sectionFrom(value: string): string {
	const v = value.trim().toLowerCase();
	return INSIGHTS_SECTIONS.find(s => s.toLowerCase() === v) ?? RENAMED_SECTIONS[v] ?? '';
}

/** The Sheet's optional Opening; blank or unknown means reflective (brief v2). */
export function openingFrom(value: string): InsightsOpening {
	const v = value.trim().toLowerCase() as InsightsOpening;
	return INSIGHTS_OPENINGS.includes(v) ? v : 'reflective';
}

/** Turns the Sheet's rows into posts. Rows marked No, or missing a title or Doc, are skipped. */
export function rowsToPosts(rows: string[][]): BlogPostMeta[] {
	const [header = [], ...body] = rows;
	const cell = byHeading(header);
	const seen = new Set<string>();
	const posts: BlogPostMeta[] = [];

	for (const row of body) {
		const show = cell(row, 'show').toLowerCase();
		const title = cell(row, 'title');
		const docId = docIdFrom(cell(row, 'google doc link'));

		if ((show !== 'yes' && show !== 'preview') || !title || !docId) {
			continue;
		}

		const slug = slugify(cell(row, 'web address') || title);

		if (!slug || RESERVED_SLUGS.has(slug) || seen.has(slug)) {
			logger.warn(`Blog Sheet: skipped "${title}" because its web address "${slug}" is empty or already used`);
			continue;
		}

		seen.add(slug);
		posts.push({
			slug,
			to: `${BLOG_PATH}/${slug}`,
			title,
			summary: cell(row, 'summary'),
			date: isoDate(cell(row, 'date')),
			topic: cell(row, 'topic'),
			image: /^https:\/\//.test(cell(row, 'image url')) || cell(row, 'image url').startsWith('/') ? cell(row, 'image url') : '',
			imageAlt: cell(row, 'image description'),
			section: sectionFrom(cell(row, 'category')) || undefined,
			opening: openingFrom(cell(row, 'opening')),
			portrait: /^https:\/\//.test(cell(row, 'portrait')) || cell(row, 'portrait').startsWith('/') ? cell(row, 'portrait') : undefined,
			docId,
			preview: show === 'preview',
			seoTitle: cell(row, 'seo title') || undefined,
			metaDescription: cell(row, 'meta description') || undefined,
			cover: cell(row, 'cover').toLowerCase() === 'yes' || undefined,
		});
	}

	return posts.sort((a, b) => b.date.localeCompare(a.date));
}

/** Every post in the Sheet marked Yes or Preview, newest first. */
export async function getPostIndex(): Promise<BlogPostMeta[]> {
	if (indexCache && Date.now() - indexCache.at < ttl) {
		return indexCache.posts;
	}

	if (Date.now() - indexFailedAt < RETRY_AFTER_MS) {
		return indexCache?.posts ?? (snapshot as BlogPostMeta[]);
	}

	try {
		const posts = rowsToPosts(await fetchSheetRows(BLOG_SHEET_ID, BLOG_SHEET_TAB));

		indexCache = { posts, at: Date.now() };

		return posts;
	} catch (error) {
		indexFailedAt = Date.now();
		logger.warn(`Blog Sheet unavailable, using ${indexCache ? 'last good copy' : 'snapshot'}: ${String(error)}`);

		return indexCache?.posts ?? (snapshot as BlogPostMeta[]);
	}
}

/** Published posts only (Show = Yes), for the Blog page and the sitemap. */
export async function getPublishedPosts(): Promise<BlogPostMeta[]> {
	return (await getPostIndex()).filter(post => !post.preview);
}

async function fetchDoc(docId: string): Promise<CleanPost> {
	const response = await fetch(`https://docs.google.com/document/d/${docId}/export?format=html`, {
		signal: AbortSignal.timeout(10000),
		redirect: 'follow',
	});
	const type = response.headers.get('content-type') ?? '';
	const length = Number(response.headers.get('content-length') ?? 0);

	// A private Doc redirects to a sign-in page rather than exporting.
	if (!response.ok || !type.includes('text/html') || new URL(response.url).hostname !== 'docs.google.com' || length > MAX_DOC_BYTES) {
		throw new Error(`HTTP ${response.status} ${type} ${response.url}`);
	}

	const html = await response.text();

	if (html.length > MAX_DOC_BYTES) {
		throw new Error('Doc too large');
	}

	return cleanDocHtml(html);
}

/** A link-shared Google Doc as cleaned HTML, from the cache when fresh, or null if it can't be read. */
export async function getDoc(docId: string, label: string): Promise<CleanPost | null> {
	const cached = postCache.get(docId);

	if (cached && Date.now() - cached.at < ttl) {
		return cached.post;
	}

	if (Date.now() - (docFailedAt.get(docId) ?? 0) < RETRY_AFTER_MS) {
		return cached?.post ?? null;
	}

	try {
		const post = await fetchDoc(docId);

		postCache.set(docId, { post, at: Date.now() });

		return post;
	} catch (error) {
		docFailedAt.set(docId, Date.now());
		logger.warn(`Doc for "${label}" unavailable${cached ? ', using last good copy' : ''}: ${String(error)}`);

		return cached?.post ?? null;
	}
}

/** One post by its web address, with its cleaned content, or null if there is none. */
export async function getPost(slug: string): Promise<{ meta: BlogPostMeta; post: CleanPost } | null> {
	const meta = (await getPostIndex()).find(p => p.slug === slug);
	const post = meta ? await getDoc(meta.docId, slug) : null;

	return meta && post ? { meta, post } : null;
}
