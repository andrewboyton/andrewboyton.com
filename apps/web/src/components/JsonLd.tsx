import { Children, isValidElement } from 'react';
import type { ReactNode } from 'react';

/**
 * Renders a page's schema.org structured data inline, as
 * `<script type="application/ld+json">` children.
 *
 * Page titles, descriptions, canonical URLs and social tags belong in each
 * route's `meta` export (built with `seo()` from `@/lib/seo`). This component
 * only carries JSON-LD, and ignores any other child so nothing else can leak
 * into the page body by mistake. Search engines read JSON-LD anywhere in the
 * server-rendered HTML.
 */
const isJsonLdScript = (child: ReactNode): boolean =>
	isValidElement(child)
	&& child.type === 'script'
	&& (child.props as { type?: string }).type === 'application/ld+json';

export default function JsonLd({ children }: { children?: ReactNode }) {
	return <>{Children.toArray(children).filter(isJsonLdScript)}</>;
}
