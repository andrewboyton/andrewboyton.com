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
