/**
 * Hands a successful form submission over to the thank-you page.
 *
 * A form calls `goToThankYou()` only after /api/enquiry has saved the
 * enquiry. It leaves a short-lived note in sessionStorage and moves to
 * /thank-you, which reads the note once (`takePendingLead()`), fires the
 * analytics and Ads events, and deletes it. So:
 *  - the conversion fires once per real submission;
 *  - opening /thank-you directly, refreshing or going back counts nothing;
 *  - no personal details are stored or put in the address.
 */
import { trackLead, type LeadDetails } from '@/lib/trackLead';

const STORAGE_KEY = 'ab_pending_lead';
/** A note older than this is ignored (the visitor wandered off and came back). */
const MAX_AGE_MS = 30 * 60 * 1000;

type PendingLead = Omit<LeadDetails, 'transactionId'> & { id: string; savedAt: number };

const newId = (): string => {
	try {
		return crypto.randomUUID();
	} catch {
		return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
	}
};

type Navigate = (to: string) => void;

/** Call after the form has saved. Moves the visitor to /thank-you. */
export function goToThankYou(navigate: Navigate, lead: Omit<LeadDetails, 'transactionId' | 'formPage'>): void {
	const pending: PendingLead = {
		...lead,
		formPage: window.location.pathname,
		id: newId(),
		savedAt: Date.now(),
	};

	try {
		window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(pending));
	} catch {
		// Storage blocked (some private modes): count the lead now instead.
		trackLead({ ...pending, transactionId: pending.id });
	}

	const kind = lead.kind === 'masterclass' ? '?type=masterclass' : '';
	navigate(`/thank-you${kind}`);
	window.scrollTo(0, 0);
}

/**
 * Reads and deletes the pending note. Returns it when it is recent enough,
 * otherwise null. Safe to call more than once: only the first call gets it.
 */
export function takePendingLead(): LeadDetails | null {
	let raw: string | null = null;

	try {
		raw = window.sessionStorage.getItem(STORAGE_KEY);
		window.sessionStorage.removeItem(STORAGE_KEY);
	} catch {
		return null;
	}

	if (!raw) return null;

	try {
		const pending = JSON.parse(raw) as PendingLead;
		if (!pending?.id || Date.now() - pending.savedAt > MAX_AGE_MS) return null;
		const { id, savedAt: _savedAt, ...rest } = pending;

		return { ...rest, transactionId: id };
	} catch {
		return null;
	}
}
