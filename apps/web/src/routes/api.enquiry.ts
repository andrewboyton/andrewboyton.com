/**
 * POST /api/enquiry — receives the site's forms and forwards them to Google Forms.
 *
 * Body: { kind: 'enquiry' | 'masterclass', ...fields, website }
 * `website` is a honeypot: real visitors never see or fill it, so a filled one
 * is answered with success and dropped.
 */
import { apiError, json, readJsonBody, withApi } from '@/lib/api.server';
import { clientIdentifier, createRateLimiter } from '@/lib/rate-limit.server';
import { submitGoogleForm } from '@/lib/google-forms.server';
import { ENQUIRY_FORM, MASTERCLASS_FORM } from '@/config/forms';

type Body = Record<string, unknown>;

const allowSubmission = createRateLimiter({ maxRequests: 5, windowSeconds: 10 * 60 });
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (value: unknown, max: number): string =>
	typeof value === 'string' ? value.trim().slice(0, max) : '';

/** Returns the option only if the Google Form has it, so Google never rejects the answer. */
const option = <T extends readonly string[]>(value: string, options: T): string | undefined =>
	options.find(candidate => candidate.toLowerCase() === value.toLowerCase());

const SERVICE_ALIASES: Record<string, string> = {
	'general enquiry': 'General enquiry',
	group: 'Group therapy',
};

const AGE_RANGES: Record<string, string> = {
	'40-44': '40 to 44',
	'45-49': '45 to 49',
	'50-54': '50 to 54',
	'55-59': '55 to 59',
	'prefer-not-to-say': 'Prefer not to say',
};

const MASTERCLASS_FORMATS: Record<string, string> = {
	'in-person': 'In person (Leamington Spa)',
	online: 'Online',
	either: 'Either',
};

function enquiryAnswers(body: Body) {
	const name = text(body.name, 200);
	const email = text(body.email, 254);

	if (!name || !EMAIL_PATTERN.test(email)) {
		return null;
	}

	const service = text(body.service, 60);
	const { entries, options } = ENQUIRY_FORM;

	return {
		[entries.name]: name,
		[entries.email]: email,
		[entries.phone]: text(body.phone, 40),
		[entries.service]: option(SERVICE_ALIASES[service.toLowerCase()] ?? service, options.service),
		[entries.format]: option(text(body.format, 40), options.format),
		[entries.message]: text(body.message, 3000),
		[entries.page]: text(body.page, 200),
		[entries.source]: text(body.source, 200),
	};
}

function masterclassAnswers(body: Body) {
	const firstName = text(body.firstName, 100);
	const email = text(body.email, 254);

	if (!firstName || !EMAIL_PATTERN.test(email)) {
		return null;
	}

	const { entries } = MASTERCLASS_FORM;

	return {
		[entries.firstName]: firstName,
		[entries.email]: email,
		[entries.ageRange]: AGE_RANGES[text(body.ageRange, 40)],
		[entries.format]: MASTERCLASS_FORMATS[text(body.format, 40)],
		[entries.question]: text(body.question, 3000),
		[entries.marketingConsent]: body.marketingConsent === true ? 'Yes' : 'No',
	};
}

export const action = withApi(async ({ request }) => {
	if (request.method !== 'POST') {
		return apiError(405, 'Method not allowed');
	}

	if (!(await allowSubmission(clientIdentifier(request)))) {
		return apiError(429, 'Too many submissions. Please try again in a few minutes.');
	}

	const body = await readJsonBody<Body>(request);

	if (text(body.website, 200)) {
		return json({ ok: true });
	}

	const isMasterclass = body.kind === 'masterclass';
	const answers = isMasterclass ? masterclassAnswers(body) : enquiryAnswers(body);

	if (!answers) {
		return apiError(400, 'Please add your name and a valid email address.');
	}

	const recorded = await submitGoogleForm(isMasterclass ? MASTERCLASS_FORM.id : ENQUIRY_FORM.id, answers);

	return recorded ? json({ ok: true }) : apiError(502, 'Your message could not be sent.');
});

export const loader = withApi(async () => apiError(405, 'Method not allowed'));
