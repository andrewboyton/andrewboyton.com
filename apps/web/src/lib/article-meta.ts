import { seo } from '@/lib/seo';
import { SITE } from '@/config/site';
import { faqSchema, type FaqItem } from '@/lib/faq';

type ArticleInfo = {
	path: string;
	title: string;
	subtitle?: string;
	description: string;
	date?: string;
	hero?: string;
	faq?: FaqItem[];
};

/**
 * Page title, description, Open Graph image and structured data
 * (BlogPosting + BreadcrumbList) for an article on the shared editorial layout.
 */
export function articleMeta(args: Parameters<typeof seo>[0], article: ArticleInfo, seoTitle: string) {
	const url = `${SITE.url}${article.path}`;
	const image = article.hero ? `${SITE.url}${article.hero}` : undefined;

	return seo(args, {
		title: seoTitle,
		description: article.description,
		type: 'article',
		image: article.hero,
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'BlogPosting',
				headline: article.title,
				...(article.subtitle ? { alternativeHeadline: article.subtitle } : {}),
				description: article.description,
				...(article.date ? { datePublished: article.date } : {}),
				...(image ? { image } : {}),
				mainEntityOfPage: url,
				author: { '@type': 'Person', name: 'Andrew Boyton', url: `${SITE.url}/about`, jobTitle: 'Counsellor and Psychotherapist' },
				publisher: { '@type': 'Organization', name: 'Andrew Boyton', url: SITE.url },
			},
			{
				'@context': 'https://schema.org',
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
					{ '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE.url}/insights` },
					{ '@type': 'ListItem', position: 3, name: article.title, item: url },
				],
			},
			...(article.faq?.length ? [faqSchema(article.faq, url)] : []),
		],
	});
}
