/**
 * Sends one of the site's forms to /api/enquiry, which records it in Google Forms.
 * Resolves on success; rejects with a readable message otherwise.
 */
type EnquiryPayload = {
	kind: 'enquiry';
	name: string;
	email: string;
	phone?: string;
	service?: string;
	format?: string;
	message?: string;
	source?: string;
	website?: string;
};

type MasterclassPayload = {
	kind: 'masterclass';
	firstName: string;
	email: string;
	ageRange?: string;
	format?: string;
	question?: string;
	marketingConsent?: boolean;
	website?: string;
};

export async function submitForm(payload: EnquiryPayload | MasterclassPayload): Promise<void> {
	const response = await fetch('/api/enquiry', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ ...payload, page: window.location.pathname }),
	});

	if (!response.ok) {
		const { error } = await response.json().catch(() => ({ error: '' }));

		throw new Error(error || 'Your message could not be sent.');
	}
}
