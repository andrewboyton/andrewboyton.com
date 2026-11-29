import React from 'react';

/**
 * No-op Seo component.
 *
 * The archived SPA rendered <Seo .../> inside each page to emit canonical,
 * OpenGraph and Twitter tags via react-helmet. Under React Router framework
 * mode, that metadata is owned by the route module's `meta` export (built
 * with `seo()` from `@/lib/seo`), so this component renders nothing. It is
 * kept only so the staged page components' <Seo .../> calls do not break.
 */
const Seo = () => null;

export default Seo;
