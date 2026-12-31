/** Title and description length rules for pages whose text comes from the Blog Sheet. */

const TITLE_SUFFIX = ' | Andrew Boyton';
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

/**
 * Google cuts titles at roughly 60 characters. Use the Sheet's "SEO title" if
 * given; otherwise add " | Andrew Boyton" only when it still fits.
 */
export function pageTitle(post: { title: string; seoTitle?: string }): string {
	if (post.seoTitle) {
		return post.seoTitle;
	}

	return post.title.length + TITLE_SUFFIX.length <= TITLE_MAX ? `${post.title}${TITLE_SUFFIX}` : post.title;
}

/** Trims a description to Google's ~160 characters at a word boundary. */
export function clampDescription(text: string): string {
	const clean = text.replace(/\s+/g, ' ').trim();

	if (clean.length <= DESCRIPTION_MAX) {
		return clean;
	}

	const cut = clean.slice(0, DESCRIPTION_MAX - 1);

	return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '')}…`;
}
