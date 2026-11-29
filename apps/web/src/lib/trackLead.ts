/**
 * Real lead tracking.
 *
 * Fires Google Analytics `generate_lead` and Google Ads `conversion` events,
 * but ONLY after an enquiry/booking form has saved successfully to PocketBase.
 * Call this from the `.then()` / success branch of a `pb.collection(...).create()`
 * call — never on page load, never on validation errors.
 *
 * No personal data (name, email, phone, message text) is ever sent to Google.
 * Only the form name, the service/audience category, and the page path are
 * transmitted. Google Consent Mode v2 (default-denied, updated by the cookie
 * banner) governs whether the pings are cookieless or personalised.
 */

const ADS_CONVERSION_ID = 'AW-18483136453';
const ADS_CONVERSION_LABEL = 'JFAOCKTH97QdEMWPue1E';

type Gtag = (...args: unknown[]) => void;

/**
 * Send lead + conversion events after a successful form submission.
 *
 * @param formName  Stable label identifying which form was submitted.
 * @param service   Optional service category chosen by the visitor.
 * @param audience  Optional audience category chosen by the visitor.
 */
export function trackLead(formName: string, service?: string, audience?: string): void {
	if (typeof window === 'undefined') return;

	const gtag = (window as Window & { gtag?: Gtag }).gtag;
	if (typeof gtag !== 'function') return;

	gtag('event', 'generate_lead', {
		form_name: formName,
		service,
		audience,
		page_path: window.location.pathname,
	});

	gtag('event', 'conversion', {
		send_to: `${ADS_CONVERSION_ID}/${ADS_CONVERSION_LABEL}`,
	});
}

export default trackLead;
