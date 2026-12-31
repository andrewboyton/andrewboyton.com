/**
 * Real lead tracking.
 *
 * Fires Google Analytics `generate_lead` and, for enquiries, the Google Ads
 * conversion. It is called once, from the thank-you page, and only when the
 * visitor arrived there straight after a form saved successfully (see
 * lead-handoff.ts). Visiting /thank-you directly, refreshing it or going back
 * to it never counts as a lead.
 *
 * No personal data (name, email, phone, message text) is ever sent to Google.
 * Only the form name, the service/audience category, the page path and a
 * random one-off ID are sent. Google Consent Mode v2 (default-denied, updated
 * by the cookie banner) governs whether the pings are cookieless or not.
 */

/**
 * Google Ads conversion action. To point the site at a different conversion
 * action (for example a new one made for the latest campaign), change these
 * two values to the ones Google Ads shows under Goals → Conversions →
 * the action → Tag setup → "Use Google tag" → event snippet (send_to).
 */
export const ADS_CONVERSION_ID = 'AW-18483136453';
export const ADS_CONVERSION_LABEL = 'JFAOCKTH97QdEMWPue1E';

type Gtag = (...args: unknown[]) => void;

export type LeadDetails = {
	/** Stable label identifying which form was submitted. */
	formName: string;
	/** `enquiry` counts as an Ads conversion; `masterclass` interest does not. */
	kind: 'enquiry' | 'masterclass';
	/** Service category chosen by the visitor, if any. */
	service?: string;
	/** Audience category, if any. */
	audience?: string;
	/** Page the form was on. */
	formPage?: string;
	/** One-off ID so Google Ads can drop a duplicate of the same lead. */
	transactionId?: string;
};

/** Send the lead (and, for enquiries, the Ads conversion) to Google. */
export function trackLead(lead: LeadDetails): void {
	if (typeof window === 'undefined') return;

	const gtag = (window as Window & { gtag?: Gtag }).gtag;
	if (typeof gtag !== 'function') return;

	gtag('event', 'generate_lead', {
		form_name: lead.formName,
		lead_type: lead.kind,
		service: lead.service,
		audience: lead.audience,
		form_page: lead.formPage,
		page_path: window.location.pathname,
	});

	if (lead.kind !== 'enquiry') return;

	gtag('event', 'conversion', {
		send_to: `${ADS_CONVERSION_ID}/${ADS_CONVERSION_LABEL}`,
		transaction_id: lead.transactionId,
	});
}

export default trackLead;
