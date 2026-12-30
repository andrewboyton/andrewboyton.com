/**
 * Internal links for the articles written in Google Docs: three hand-picked
 * articles to read next, and the service page that matches the subject.
 *
 * Keyed by web address (the Sheet's "Web address"). An article with no entry
 * still works: it simply shows no "Further reading" and no extra service link.
 * Picks that aren't published are left out automatically. The line under each
 * pick is the article's own Summary, so there is no extra wording to maintain.
 * (Built-in articles set their picks in their own page components.)
 */
export type RelatedService = { to: string; label: string };

type Related = { further: string[]; service: RelatedService };

const COUPLES: RelatedService = { to: '/couples-counselling', label: 'couples counselling' };
const INDIVIDUAL: RelatedService = { to: '/individual-therapy', label: 'individual therapy' };
const specialism = (slug: string, label: string): RelatedService => ({ to: `/specialisms/${slug}`, label });

export const RELATED: Record<string, Related> = {
	'what-his-mothers-fear-taught-him-about-love': {
		further: ['emotional-contagion-relationships-leamington-spa', 'the-ripple-effect', 'being-real-in-therapy'],
		service: specialism('trauma-and-post-traumatic-growth', 'therapy for trauma'),
	},
	'falling-in-love-and-building-a-loving-relationship': {
		further: ['flawed-just-like-you', 'before-a-relationship-can-begin', 'relationships-under-threat'],
		service: COUPLES,
	},
	'relationships-under-threat': {
		further: ['falling-in-love-and-building-a-loving-relationship', 'very-slowly-then-all-at-once', 'relational-intelligence'],
		service: COUPLES,
	},
	'relational-intelligence': {
		further: ['before-a-relationship-can-begin', 'rules-of-relationship', 'the-first-act-of-leadership'],
		service: INDIVIDUAL,
	},
	'before-a-relationship-can-begin': {
		further: ['rules-of-relationship', 'relational-intelligence', 'falling-in-love-and-building-a-loving-relationship'],
		service: COUPLES,
	},
	'thick-as-thieves-loyalty-in-relationships': {
		further: ['very-slowly-then-all-at-once', 'rules-of-relationship', 'the-chloroform-effect'],
		service: COUPLES,
	},
	'the-first-act-of-leadership': {
		further: ['relational-intelligence', 'the-ripple-effect', 'the-most-dangerous-words'],
		service: specialism('leadership-and-organisational-culture', 'counselling for people in leadership'),
	},
	'why-i-made-a-girl-who-doesnt-exist': {
		further: ['the-signal-nobody-should-miss', 'what-his-mothers-fear-taught-him-about-love', 'the-ripple-effect'],
		service: specialism('abuse-and-coercive-dynamics', 'counselling after abuse and coercive control'),
	},
	'rules-of-relationship': {
		further: ['relational-intelligence', 'before-a-relationship-can-begin', 'the-most-complex-thing-two-people-ever-build'],
		service: COUPLES,
	},
	'very-slowly-then-all-at-once': {
		further: ['thick-as-thieves-loyalty-in-relationships', 'the-most-dangerous-words', 'the-chloroform-effect'],
		service: COUPLES,
	},
	'walk-and-talk-therapy-leamington-spa': {
		further: ['being-real-in-therapy', 'is-therapy-worth-the-investment', 'is-therapy-working'],
		service: { to: '/walk-and-talk-therapy', label: 'walk and talk therapy in Leamington Spa' },
	},
	'the-chloroform-effect': {
		further: ['key-things-to-include-when-disclosing-infidelity', 'why-individual-sessions-in-couples-therapy', 'very-slowly-then-all-at-once'],
		service: COUPLES,
	},
	'the-signal-nobody-should-miss': {
		further: ['walking-on-eggshells-in-a-relationship', 'why-i-made-a-girl-who-doesnt-exist', 'why-individual-sessions-in-couples-therapy'],
		service: specialism('abuse-and-coercive-dynamics', 'counselling after abuse and coercive control'),
	},
	'why-individual-sessions-in-couples-therapy': {
		further: ['the-most-dangerous-words', 'the-chloroform-effect', 'is-therapy-working'],
		service: COUPLES,
	},
	'flawed-just-like-you': {
		further: ['falling-in-love-and-building-a-loving-relationship', 'the-most-dangerous-words', 'thick-as-thieves-loyalty-in-relationships'],
		service: COUPLES,
	},
	'the-most-dangerous-words': {
		further: ['flawed-just-like-you', 'why-individual-sessions-in-couples-therapy', 'walking-on-eggshells-in-a-relationship'],
		service: COUPLES,
	},
	'the-ripple-effect': {
		further: ['being-real-in-therapy', 'what-his-mothers-fear-taught-him-about-love', 'the-first-act-of-leadership'],
		service: INDIVIDUAL,
	},
	'being-real-in-therapy': {
		further: ['touch-boundaries-and-contracts', 'the-ripple-effect', 'walk-and-talk-therapy-leamington-spa'],
		service: INDIVIDUAL,
	},
};
