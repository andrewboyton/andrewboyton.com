import type { Route } from './+types/insights.$slug';
import { isRouteErrorResponse } from 'react-router';
import { seo } from '@/lib/seo';
import { pageTitle, clampDescription } from '@/lib/seo-text';
import { getPost } from '@/lib/blog.server';
import { SITE } from '@/config/site';
import BlogPostPage from '@/components/BlogPostPage';
import NotFoundPage from '@/components/NotFoundPage';

export async function loader({ params }: Route.LoaderArgs) {
	const found = await getPost(params.slug);

	if (!found) {
		throw new Response(null, { status: 404 });
	}

	const { meta, post } = found;

	return { meta, html: post.html, words: post.words };
}

export function meta({ matches, location, loaderData }: Route.MetaArgs) {
	if (!loaderData) {
		return [{ title: 'Page not found | Andrew Boyton' }, { name: 'robots', content: 'noindex' }];
	}

	const { meta: post, words } = loaderData;
	const url = `${SITE.url}${post.to}`;
	const image = post.image ? (post.image.startsWith('/') ? `${SITE.url}${post.image}` : post.image) : undefined;

	return seo({ matches, location }, {
		title: pageTitle(post),
		description: clampDescription(
			post.metaDescription || post.summary || `${post.title}: an article by Andrew Boyton, counsellor and psychotherapist in Leamington Spa.`,
		),
		type: 'article',
		image,
		noindex: post.preview,
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'BlogPosting',
				headline: post.title,
				description: post.summary || undefined,
				...(post.date ? { datePublished: post.date } : {}),
				...(image ? { image } : {}),
				...(post.date ? { dateModified: post.date } : {}),
				wordCount: words,
				inLanguage: 'en-GB',
				...(post.section ? { articleSection: post.section } : {}),
				...(post.topic ? { keywords: post.topic } : {}),
				mainEntityOfPage: url,
				isPartOf: { '@type': 'Blog', name: 'Insights', url: `${SITE.url}/insights` },
				author: { '@type': 'Person', name: 'Andrew Boyton', url: `${SITE.url}/about`, jobTitle: 'Counsellor and Psychotherapist' },
				publisher: { '@type': 'Organization', name: 'Andrew Boyton', url: SITE.url },
			},
			{
				'@context': 'https://schema.org',
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
					{ '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE.url}/insights` },
					{ '@type': 'ListItem', position: 3, name: post.title, item: url },
				],
			},
		],
	});
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	if (isRouteErrorResponse(error) && error.status === 404) {
		return <NotFoundPage />;
	}

	throw error;
}

export default function BlogPost({ loaderData }: Route.ComponentProps) {
	return <BlogPostPage post={loaderData.meta} html={loaderData.html} words={loaderData.words} />;
}
