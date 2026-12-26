import variants from '@/content/image-variants.json';

/**
 * A plain <img> that adds smaller versions of the site's large photos.
 *
 * For images listed in src/content/image-variants.json, the browser gets a
 * srcset (480w, 800w and the original) plus a `sizes` hint, so phones and
 * standard screens download a smaller file. Any other image renders exactly
 * as a normal <img>. A `sizes` passed in by the page wins over the default. To add an image, create `<name>-480w.webp` and
 * `<name>-800w.webp` next to it in public/ and add an entry to the JSON.
 */
const Img = ({ src, srcSet, sizes, ...rest }) => {
	// A srcSet with a single candidate adds nothing, so the variants replace it.
	const hasOwnSet = typeof srcSet === 'string' && srcSet.includes(',');
	const variant = !hasOwnSet && typeof src === 'string' ? variants[src] : undefined;

	if (!variant) {
		return <img src={src} srcSet={srcSet} sizes={sizes} {...rest} />;
	}

	const base = src.replace(/\.webp$/, '');
	const largest = variant.widths[variant.widths.length - 1];
	const set = variant.widths.map(w => `${w === largest ? src : `${base}-${w}w.webp`} ${w}w`).join(', ');

	return <img src={src} srcSet={set} sizes={sizes ?? variant.sizes} {...rest} />;
};

export default Img;
