/**
 * Turns a Google Doc's HTML export into clean, safe HTML for a blog post.
 *
 * Google's export is full of inline styles and generated classes. This keeps
 * only the structure a reader needs (headings, paragraphs, lists, links,
 * bold, italic, images, simple tables) and drops everything else, including
 * comments, footnotes, headers, footers and any script. The result is safe
 * to insert into the page because only the tags and attributes listed below
 * can survive.
 */
import sanitizeHtml from 'sanitize-html';

/** Image hosts Google uses for pictures inserted into a Doc. */
const IMAGE_HOSTS = ['googleusercontent.com'];

/** Our own site: links to it become relative so they stay on the site. */
const SITE_HOSTS = new Set(['andrewboyton.com', 'www.andrewboyton.com']);

type StyleFlags = { bold: boolean; italic: boolean };

/** Reads which generated classes mean bold or italic, from the <style> block. */
function classStyles(html: string): Map<string, StyleFlags> {
	const map = new Map<string, StyleFlags>();
	const style = /<style[^>]*>([\s\S]*?)<\/style>/i.exec(html)?.[1] ?? '';

	for (const [, name, body] of style.matchAll(/\.([\w-]+)\s*\{([^}]*)\}/g)) {
		map.set(name, flagsFrom(body));
	}

	return map;
}

function flagsFrom(css: string): StyleFlags {
	return {
		bold: /font-weight:\s*(700|bold)/i.test(css),
		italic: /font-style:\s*italic/i.test(css),
	};
}

/** Google wraps outgoing links in its redirector; take the real address out. */
export function unwrapLink(href: string): string | null {
	let url: URL;

	try {
		url = new URL(href, 'https://andrewboyton.com');
	} catch {
		return null;
	}

	if (/^(www\.)?google\.[a-z.]+$/.test(url.hostname) && url.pathname === '/url') {
		const target = url.searchParams.get('q');

		return target ? unwrapLink(target) : null;
	}

	if (url.protocol === 'mailto:' || url.protocol === 'tel:') {
		return url.href;
	}

	if (url.protocol !== 'https:' && url.protocol !== 'http:') {
		return null;
	}

	if (SITE_HOSTS.has(url.hostname)) {
		return `${url.pathname}${url.search}${url.hash}` || '/';
	}

	return url.href;
}

export type CleanPost = { html: string; words: number };

export function cleanDocHtml(raw: string): CleanPost {
	const classes = classStyles(raw);
	const spanFlags = (attribs: Record<string, string>): StyleFlags => {
		const flags = flagsFrom(attribs.style ?? '');

		for (const name of (attribs.class ?? '').split(/\s+/)) {
			const fromClass = classes.get(name);

			if (fromClass) {
				flags.bold ||= fromClass.bold;
				flags.italic ||= fromClass.italic;
			}
		}

		return flags;
	};

	// The Doc's own Title and Subtitle lines repeat what the Sheet provides.
	// Google marks them with a class in some exports and only with a large
	// font size in others.
	const withoutTitles = raw
		.replace(/<p\b[^>]*class="[^"]*\b(title|subtitle)\b[^"]*"[^>]*>[\s\S]*?<\/p>/gi, '')
		.replace(/<p\b[^>]*>(?:(?!<\/p>)[\s\S])*?font-size:\s*(2[4-9]|[3-9]\d)(\.\d+)?pt(?:(?!<\/p>)[\s\S])*?<\/p>/gi, '');

	const html = sanitizeHtml(withoutTitles, {
		allowedTags: [
			'h2', 'h3', 'h4', 'p', 'br', 'hr', 'ul', 'ol', 'li', 'a', 'strong', 'em',
			'blockquote', 'img', 'table', 'thead', 'tbody', 'tr', 'th', 'td',
		],
		allowedAttributes: {
			a: ['href', 'rel', 'target'],
			img: ['src', 'alt', 'loading', 'decoding'],
			ol: ['start'],
			td: ['colspan', 'rowspan'],
			th: ['colspan', 'rowspan'],
		},
		allowedSchemes: ['https', 'http', 'mailto', 'tel'],
		allowedSchemesByTag: { img: ['https'] },
		allowProtocolRelative: false,
		// Content of these is dropped entirely, not just the tags. Google puts
		// comments, footnotes, headers and footers in <div>s; <sup> holds the
		// markers that point to them.
		nonTextTags: ['style', 'script', 'textarea', 'option', 'noscript', 'title', 'head', 'div', 'sup'],
		transformTags: {
			// The post title is the page's only <h1>, so the Doc's headings move down a level.
			h1: 'h2',
			h2: 'h3',
			h3: 'h4',
			h4: 'h4',
			h5: 'h4',
			h6: 'h4',
			b: 'strong',
			i: 'em',
			span: (tagName, attribs) => {
				const { bold, italic } = spanFlags(attribs);

				// A plain span is dropped by the allow-list but its text is kept.
				return { tagName: bold ? 'strong' : italic ? 'em' : 'span', attribs: {} };
			},
			a: (tagName, attribs): sanitizeHtml.Tag => {
				const href = attribs.href ? unwrapLink(attribs.href) : null;

				if (!href) {
					// Kept without an address, then unwrapped below.
					return { tagName: 'a', attribs: {} as sanitizeHtml.Attributes };
				}

				const external = /^https?:\/\//.test(href);

				return {
					tagName: 'a',
					attribs: (external ? { href, rel: 'noopener noreferrer', target: '_blank' } : { href }) as sanitizeHtml.Attributes,
				};
			},
			img: (tagName, attribs) => ({
				tagName: 'img',
				attribs: { src: attribs.src ?? '', alt: attribs.alt ?? '', loading: 'lazy', decoding: 'async' },
			}),
		},
		exclusiveFilter: frame => {
			if (frame.tag === 'img') {
				return !isAllowedImage(frame.attribs.src);
			}

			return false;
		},
	});

	const tidy = html
		// Links whose address was unsafe or unreadable: keep the words only.
		.replace(/<a>([\s\S]*?)<\/a>/g, '$1')
		// Headings are already bold; Google repeats it on every heading's text.
		.replace(/<(h[234])>([\s\S]*?)<\/\1>/g, (_, tag: string, inner: string) => `<${tag}>${inner.replace(/<\/?strong>/g, '')}</${tag}>`)
		// Empty paragraphs, headings and formatting Google uses for spacing.
		.replace(/<(strong|em)>\s*<\/\1>/g, '')
		.replace(/<(p|h2|h3|h4|li)>\s*(<br \/>\s*)*<\/\1>/g, '');

	const text = sanitizeHtml(tidy, { allowedTags: [], allowedAttributes: {} });
	const words = text.split(/\s+/).filter(Boolean).length;

	return { html: withBlocks(withFigures(tidy.replace(/&nbsp;/g, ' '))).trim(), words };
}

function isAllowedImage(src: string | undefined): boolean {
	if (!src) {
		return false;
	}

	try {
		const { protocol, hostname } = new URL(src);

		return protocol === 'https:' && IMAGE_HOSTS.some(host => hostname === host || hostname.endsWith(`.${host}`));
	} catch {
		return false;
	}
}


/**
 * Picture shortcodes typed as their own paragraph in the Google Doc (mock-up of
 * 24 Dec 2026):
 *   [image: /file.webp | alt text | optional caption]
 *   [photo quote: /file.webp | alt text | a line already in the article]
 * The file must be one of the site's own images (a path starting with /) or a
 * Google-hosted https image. Anything else is left as the text that was typed.
 */
const SHORTCODE = /<p>\s*\[(image|photo quote|wide image):\s*([^\]|]+?)\s*\|\s*([^\]|]*?)\s*(?:\|\s*([^\]]*?)\s*)?\]\s*<\/p>/gi;

function figureSrc(src: string): string | null {
	const clean = src.replace(/<[^>]+>/g, '').trim();
	if (/^\/[a-z0-9][a-z0-9-]*\.(webp|jpe?g|png)$/i.test(clean)) return clean;
	return isAllowedImage(clean) ? clean : null;
}

function attr(value: string): string {
	return value.replace(/<[^>]+>/g, '').replace(/"/g, '&quot;').trim();
}

function srcset(src: string): string {
	const m = /^(\/[a-z0-9-]+)\.webp$/i.exec(src);
	return m ? ` srcset="${m[1]}-480w.webp 480w, ${m[1]}-800w.webp 800w, ${src} 1600w" sizes="(max-width: 1023px) 100vw, 1100px"` : '';
}

export function withFigures(html: string): string {
	return html.replace(SHORTCODE, (whole, kind: string, rawSrc: string, alt: string, extra?: string) => {
		const src = figureSrc(rawSrc);
		if (!src) return whole;
		const img = `<img src="${attr(src)}"${srcset(src)} alt="${attr(alt)}" loading="lazy" decoding="async"`;
		if (kind.toLowerCase() === 'wide image') {
			return `<figure class="mag-wide-figure">${img} width="1600" height="686" class="mag-wide-img" />${extra ? `<figcaption>${extra}</figcaption>` : ''}</figure>`;
		}
		if (kind.toLowerCase() === 'image') {
			return `<figure class="mag-inline-figure">${img} width="1600" height="1067" class="mag-inline-img" />${extra ? `<figcaption>${extra}</figcaption>` : ''}</figure>`;
		}
		if (!extra) return whole;
		return `<figure class="mag-photoquote">${img} width="1600" height="1000" class="mag-photoquote-img" /><blockquote class="mag-photoquote-text"><p>${extra}</p></blockquote></figure>`;
	});
}

/** Phone numbers and words that mark the style guide's safety signposting. */
const SAFETY = /\b999\b|0808 2000 247|116 123|NHS 111/;

/**
 * Designed blocks (magazine review, 27 Dec 2026). They change how the
 * article's own paragraphs are set, never the words:
 * - [margin quote: a line already in the article] becomes a pull quote in the
 *   right margin on wide screens (hidden from screen readers, which read the
 *   line in the text itself);
 * - an all-italic paragraph that gives safety numbers becomes a quiet ruled note;
 * - a run of short all-italic paragraphs (a partner's inner thoughts, a
 *   question to sit with) becomes one indented "voices" block;
 * - a list whose every item is a question becomes a numbered questions block.
 */
export function withBlocks(html: string): string {
	return html
		.replace(/<p>\s*\[margin quote:\s*([^\]]+?)\s*\]\s*<\/p>/gi, (_, line: string) => `<aside class="mag-sidequote" aria-hidden="true"><p>${line}</p></aside>`)
		.replace(/<p><em>((?:(?!<\/?p>).)*?)<\/em><\/p>/g, (whole, inner: string) => (SAFETY.test(inner) ? `<aside class="mag-safety" aria-label="Support"><p>${inner}</p></aside>` : whole))
		.replace(/(?:<p><em>(?:(?!<\/?p>|<\/em>).){1,240}<\/em><\/p>\s*)+/g, run => `<div class="mag-voices">${run.trim()}</div>`)
		.replace(/<ul>((?:\s*<li>(?:(?!<\/li>).)*\?\s*<\/li>)+\s*)<\/ul>/g, '<ul class="mag-questions">$1</ul>');
}
