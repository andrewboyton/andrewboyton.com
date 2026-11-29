/**
 * Bridges the site's cookie-consent module to Google Consent Mode v2.
 *
 * index.html sets a default-denied consent state so no analytics or
 * advertising cookies are set before the visitor decides. This module reads
 * the visitor's saved choice (and listens for later changes) and pushes the
 * matching `gtag('consent', 'update', ...)` so Google Analytics and Google Ads
 * storage follows the visitor's decision.
 *
 * The platform's own analytics (Amplitude) and any Meta Pixel are gated
 * separately by the platform based on the same consent cookie, so this module
 * only handles the Google tags loaded in index.html.
 */
import {
	getConsentCategories,
	CookieConsentCategory,
} from '@/lib/cookie-consent';

const CONSENT_EVENT = 'cc:onConsent';
const CONSENT_CHANGE_EVENT = 'cc:onChange';

/**
 * Push the current consent state to gtag. Safe to call before gtag.js has
 * loaded — arguments are queued on dataLayer and processed when it arrives.
 */
function syncGtag() {
	if (typeof window === 'undefined') return;

	const categories = getConsentCategories() || [];
	const granted = (cat) => (categories.includes(cat) ? 'granted' : 'denied');

	const gtag = window.gtag;
	if (typeof gtag !== 'function') return;

	gtag('consent', 'update', {
		ad_storage: granted(CookieConsentCategory.Marketing),
		ad_user_data: granted(CookieConsentCategory.Marketing),
		ad_personalization: granted(CookieConsentCategory.Marketing),
		analytics_storage: granted(CookieConsentCategory.Analytics),
		functionality_storage: 'granted',
		security_storage: 'granted',
	});
}

/**
 * Apply the saved consent on load and keep gtag in sync whenever the visitor
 * accepts, rejects or changes their preferences. Call once from the client
 * entry (main.jsx).
 */
export function initConsentSync() {
	if (typeof window === 'undefined') return;

	// Apply any saved decision as soon as the script runs.
	syncGtag();

	window.addEventListener(CONSENT_EVENT, syncGtag);
	window.addEventListener(CONSENT_CHANGE_EVENT, syncGtag);
}

export default initConsentSync;
