import React from 'react';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import BookIntroBanner from '@/components/BookIntroBanner';
import { formatDate } from '@/lib/format-date';

/**
 * A blog post written in Google Docs. `html` has already been cleaned on the
 * server (src/lib/blog-html.server.ts): only safe tags and attributes remain.
 */
const BlogPostPage = ({ post, html, words }) => {
	const minutes = Math.max(1, Math.round(words / 200));
	const date = formatDate(post.date);

	return (
		<div>
			{post.preview && (
				<p className="bg-accent/15 border-b border-accent/40 px-6 py-3 text-center text-sm text-primary">
					Preview: only people with this link can see this post. Set Show to Yes in the Blog posts Sheet to publish it.
				</p>
			)}

			<section className="border-b border-border/60 bg-secondary/40">
				<div className="mx-auto max-w-[50rem] px-5 sm:px-8 pt-16 pb-12">
					<Link
						to="/insights"
						className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-accent transition-colors mb-8"
					>
						<ArrowLeft size={14} /> Back to the blog
					</Link>
					<p className="text-xs uppercase tracking-[0.28em] text-accent mb-5">
						Blog{post.topic ? ` · ${post.topic}` : ''}
					</p>
					<h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] text-primary leading-[1.08]">{post.title}</h1>
					{post.summary && <p className="mt-6 text-lg text-foreground/75 leading-relaxed">{post.summary}</p>}
					<div className="mt-7 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
						<Link to="/about" className="hover:text-accent transition-colors">By Andrew Boyton</Link>
						{date && (
							<>
								<span className="h-3 w-px bg-border" aria-hidden="true" />
								<time dateTime={post.date}>{date}</time>
							</>
						)}
						<span className="h-3 w-px bg-border" aria-hidden="true" />
						<span>{minutes} min read</span>
					</div>
				</div>
			</section>

			<article className="mx-auto max-w-[50rem] px-5 sm:px-8 py-16">
				{post.image && (
					<img
						src={post.image}
						alt={post.imageAlt}
						width={1200}
						height={675}
						className="mb-12 aspect-[16/9] w-full object-cover"
					/>
				)}
				<div className="blog-content" dangerouslySetInnerHTML={{ __html: html }} />
			</article>

			<BookIntroBanner />
		</div>
	);
};

export default BlogPostPage;
