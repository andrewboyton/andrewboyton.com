import React from 'react';
import EditorialArticle from '@/components/EditorialArticle';

/**
 * A blog post written in Google Docs, shown on the shared editorial layout
 * (Dec 2026) so every post has the same structure: contents list built from
 * the Doc's headings, therapy invitation and author footer. `html` has already
 * been cleaned on the server (src/lib/blog-html.server.ts).
 */

const slugify = (text) =>
	text
		.replace(/<[^>]+>/g, '')
		.replace(/&[a-z#0-9]+;/gi, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
		.slice(0, 60) || 'section';

/** Give every <h2> an id and return the contents list. */
function withSectionIds(html) {
	const sections = [];
	const used = new Set();
	const out = html.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, (_match, _attrs, inner) => {
		let id = slugify(inner);
		while (used.has(id)) id = `${id}-x`;
		used.add(id);
		sections.push({ id, label: inner.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&rsquo;|&#39;/g, '’').trim() });
		return `<h2 id="${id}">${inner}</h2>`;
	});
	return { html: out, sections };
}

const BlogPostPage = ({ post, html, words, further, service }) => {
	const minutes = Math.max(1, Math.round(words / 200));
	const { html: body, sections } = withSectionIds(html);

	return (
		<EditorialArticle
			title={post.title}
			subtitle={post.summary}
			variant="magazine"
			opening={post.opening || 'reflective'}
			portrait={post.portrait}
			kicker={post.section || post.topic || 'Insights'}
			minutes={minutes}
			date={post.date}
			topic={post.topic ? { label: post.topic, to: service?.to } : undefined}
			further={further}
			service={service}
			hero={post.image}
			heroAlt={post.imageAlt}
			heroWidth={1200}
			heroHeight={600}
			heroPosition="object-center"
			sections={sections}
			notice={
				post.preview ? (
					<p className="bg-accent/15 border-b border-accent/40 px-6 py-3 text-center text-sm text-primary">
						Preview: only people with this link can see this post. Set Show to Yes in the Blog posts Sheet to publish it.
					</p>
				) : null
			}
		>
			<div className="blog-html" dangerouslySetInnerHTML={{ __html: body }} />
		</EditorialArticle>
	);
};

export default BlogPostPage;
