/**
 * The practice's core facts, defined once.
 *
 * Every page, form message, footer and structured-data block reads its contact
 * details and address from here, so a change (a new phone number, a new room)
 * is made in this file and shows everywhere at once. Keep this file the single
 * source of truth: don't type these values into page components.
 */
import { mailtoHref, telHref } from '@/lib/contact-links';

const PHONE = '+447343055940';
const EMAIL = 'enquiries@andrewboyton.com';

export const SITE = {
	name: 'Andrew Boyton',
	url: 'https://andrewboyton.com',
	/** Year private practice began (as a student under supervision). */
	practiceSince: 2005,
} as const;

export const CONTACT = {
	/** International format, no spaces: for schema.org and `tel:` links. */
	phone: PHONE,
	/** How the number is shown to people. */
	phoneDisplay: '+44 7343 055940',
	telHref: telHref(PHONE),
	/** Public enquiries address, used on the site and in structured data. */
	email: EMAIL,
	mailtoHref: mailtoHref({ email: EMAIL }),
	/**
	 * WhatsApp chat with the practice mobile, with a short opening message
	 * filled in. The text says nothing about why someone wants help, so
	 * nothing personal is put in the link.
	 */
	whatsappHref: `https://wa.me/${PHONE.replace('+', '')}?text=${encodeURIComponent(
		"Hello Andrew, I'd like to arrange a free initial conversation.",
	)}`,
} as const;

const STREET = '19 Binswood Street';
const LOCALITY = 'Leamington Spa';
const POSTCODE = 'CV32 5RW';
const LINE = `${STREET}, ${LOCALITY}, ${POSTCODE}`;

export const ADDRESS = {
	room: 'Top Floor, Therapy Room',
	street: STREET,
	locality: LOCALITY,
	region: 'Warwickshire',
	postcode: POSTCODE,
	country: 'GB',
	/** "19 Binswood Street, Leamington Spa, CV32 5RW" */
	line: LINE,
	/** "Top Floor, Therapy Room, 19 Binswood Street, Leamington Spa, CV32 5RW" */
	lineWithRoom: `Top Floor, Therapy Room, ${LINE}`,
	mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(LINE)}&output=embed`,
} as const;

/** schema.org PostalAddress for structured data. */
export const POSTAL_ADDRESS = {
	'@type': 'PostalAddress',
	streetAddress: STREET,
	addressLocality: LOCALITY,
	addressRegion: 'Warwickshire',
	postalCode: POSTCODE,
	addressCountry: 'GB',
} as const;

/** Main towns named across the site as easy to reach (the full 20-mile list is on /leamington-spa-counselling). */
export const NEARBY_TOWNS = ['Warwick', 'Kenilworth', 'Coventry', 'Stratford-upon-Avon', 'Rugby', 'Solihull'] as const;

/** One line used wherever the site says where sessions happen. */
export const AREAS_LINE =
	'Face to face in Leamington Spa, easy to reach from Warwick, Kenilworth, Coventry, Stratford-upon-Avon, Rugby and Solihull. Online across the UK.';

/** schema.org areaServed for face-to-face only services: Leamington Spa and the nearby towns. */
export const LOCAL_AREA_SERVED = [
	{ '@type': 'City', name: 'Leamington Spa' },
	...NEARBY_TOWNS.map(name => ({ '@type': 'City', name })),
];

/** schema.org areaServed: the local towns, plus the UK for online sessions. */
export const AREA_SERVED = [...LOCAL_AREA_SERVED, { '@type': 'Country', name: 'United Kingdom' }];

/** Major towns within about 20 miles of 19 Binswood Street (straight-line), shown on /leamington-spa-counselling. */
export const TOWN_GROUPS = [
	{ label: 'Within about 10 miles', towns: ['Warwick', 'Whitnash', 'Kenilworth', 'Southam', 'Coventry', 'Stratford-upon-Avon', 'Henley-in-Arden'] },
	{ label: 'Within about 20 miles', towns: ['Rugby', 'Solihull', 'Bedworth', 'Alcester', 'Nuneaton', 'Daventry', 'Shipston-on-Stour', 'Redditch', 'Lutterworth', 'Banbury', 'Hinckley', 'Atherstone'] },
] as const;
