/**
 * Posts a submission to a Google Form from the server.
 *
 * Google answers 200 only when the response was recorded; a missing required
 * answer or a dropdown value that isn't one of the form's options comes back
 * as 400. Either way the visitor's browser never talks to Google directly.
 */
import logger from '@/lib/logger.server';

const TIMEOUT_MS = 10_000;

export async function submitGoogleForm(
	formId: string,
	answers: Record<number, string | undefined>,
): Promise<boolean> {
	const body = new URLSearchParams();

	for (const [entryId, value] of Object.entries(answers)) {
		if (value) {
			body.append(`entry.${entryId}`, value);
		}
	}

	try {
		const response = await fetch(`https://docs.google.com/forms/d/e/${formId}/formResponse`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(TIMEOUT_MS),
		});

		if (response.status !== 200) {
			logger.warn(`Google Form ${formId} rejected a submission: HTTP ${response.status}`);
		}

		return response.status === 200;
	} catch (error) {
		logger.error(`Google Form ${formId} could not be reached`, error);

		return false;
	}
}
