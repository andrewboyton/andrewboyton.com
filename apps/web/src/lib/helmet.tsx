import { Children, isValidElement } from 'react';
import type { ReactNode } from 'react';

/**
 * Renders JSON-LD `<script type="application/ld+json">` children inline.
 *
 * The archived SPA used `react-helmet` to push `<title>`, meta and JSON-LD
 * into the document head from inside each page component. Under React Router
 * framework mode, `<title>`, meta description, canonical URL and Open Graph /
 * Twitter tags are owned by the route module's `meta` export (built with
 * `seo()` from `@/lib/seo`), so those Helmet entries are redundant and
 * intentionally dropped here.
 *
 * The JSON-LD structured data, however, is still authored inside each
 * component. Search engines parse JSON-LD wherever it appears in the HTML
 * (head or body), so this shim renders only the `application/ld+json`
 * `<script>` children inline. That keeps structured data in the
 * server-rendered HTML before any JavaScript runs, without duplicating the
 * head metadata the route `meta` already provides.
 */
function isJsonLdScript(child: ReactNode): boolean {
	if (!isValidElement(child)) {
		return false;
	}

	if (child.type !== 'script') {
		return false;
	}

	const props = child.props as { type?: string };

	return props.type === 'application/ld+json';
}

export function Helmet({ children }: { children?: ReactNode }) {
	const scripts = Children.toArray(children).filter(isJsonLdScript);

	return <>{scripts}</>;
}

export default Helmet;
