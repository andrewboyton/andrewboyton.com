/**
 * Independent practitioners Andrew works alongside, shown on /associates.
 *
 * To add someone, add one entry. Only use facts the associate has agreed to.
 *   name     Their name as they use it professionally.
 *   role     What they do, in their own words (sentence case).
 *   format   Where they work, e.g. "Online" or "Leamington Spa and online".
 *   bio      Optional. One or two sentences, approved by the associate.
 *   photo    Optional. Path to a square image in the site's public folder,
 *            named to the image library convention (e.g.
 *            /cassia-haywood-intimacy-coach-associate-portrait.webp).
 *            With no photo, the frame shows their initials.
 *   website  Optional. Their own website, opened in a new tab.
 */

/** @typedef {{ slug: string, name: string, role: string, format: string, bio?: string, photo?: string, website?: string }} Associate */

/** @type {Associate[]} */
export const ASSOCIATES = [
	{
		slug: 'cassia-haywood',
		name: 'Cassia Haywood',
		role: 'Intimacy coach',
		format: 'Online',
	},
];
