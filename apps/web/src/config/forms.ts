/**
 * The Google Forms that receive the site's form submissions.
 *
 * Visitors only ever see the site's own branded forms. The server posts each
 * submission to the matching Google Form, which stores it in a linked Google
 * Sheet in Andrew's Google Workspace and emails him a notification.
 *
 * `id` is the form's public ID (the part after /forms/d/e/ in its link) and each
 * number is a question's `entry.` ID. If a question is renamed in Google Forms
 * its ID stays the same; if a question is deleted and re-added, its new ID must
 * be copied here. Dropdown answers must match the Google Form's options exactly.
 *
 * Editor links (for Andrew):
 * - Enquiries:   https://docs.google.com/forms/d/1ygEcCvd8SVx3AmaQ7vZUSxkRBZp9j5Elg97-YQTJnXg/edit
 * - Masterclass: https://docs.google.com/forms/d/1wbJKkF3qk850iGBPNqpiKpwpF40PBFeH9YDNvjPWuUk/edit
 */

export const ENQUIRY_FORM = {
	id: '1FAIpQLSf-tb6M7BecQWOB6Dh68BexxJxTpX-OgxCRhGGh7gXES7FaKg',
	entries: {
		name: 1966900542,
		email: 106665554,
		phone: 2018070598,
		service: 663451544,
		format: 523208505,
		message: 161655226,
		page: 1096130894,
		source: 312943289,
	},
	options: {
		service: ['Counselling', 'Psychotherapy', 'Couples counselling', 'Group therapy', 'Not sure yet', 'General enquiry'],
		format: ['Leamington Spa', 'Online', 'Either'],
	},
} as const;

export const MASTERCLASS_FORM = {
	id: '1FAIpQLSeNn4L3lb-zHaOBt64XNz4jx2fy-9hdwUXabTPTM1Q1YG_R4A',
	entries: {
		firstName: 417612012,
		email: 1228597559,
		ageRange: 866020236,
		format: 1272579020,
		question: 2128985848,
		marketingConsent: 767829467,
	},
	options: {
		ageRange: ['40 to 44', '45 to 49', '50 to 54', '55 to 59', 'Prefer not to say'],
		format: ['In person (Leamington Spa)', 'Online', 'Either'],
	},
} as const;
