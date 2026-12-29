import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import {
	acceptAllCookies,
	CookieConsentCategory,
	hasConsentDecision,
	isConsentGranted,
	onCookiePreferencesRequested,
	rejectOptionalCookies,
	saveConsent,
} from '@/lib/cookie-consent';

export default function CookieBanner() {
	const [isOpen, setIsOpen] = useState(false);
	const [isCustomizing, setIsCustomizing] = useState(false);
	const [choices, setChoices] = useState({
		analytics: false,
		marketing: false,
		platformAnalytics: false,
	});

	useEffect(() => {
		setIsOpen(!hasConsentDecision());

		return onCookiePreferencesRequested(() => {
			setChoices({
				analytics: isConsentGranted(CookieConsentCategory.Analytics),
				marketing: isConsentGranted(CookieConsentCategory.Marketing),
				platformAnalytics: isConsentGranted(CookieConsentCategory.PlatformAnalytics),
			});
			setIsCustomizing(true);
			setIsOpen(true);
		});
	}, []);

	if (!isOpen) return null;

	const close = (save) => {
		save();
		setIsCustomizing(false);
		setIsOpen(false);
	};

	return (
		<div
			role="dialog"
			aria-modal="false"
			aria-label="Cookie consent"
			className="pointer-events-none fixed inset-x-0 bottom-0 z-[100] flex justify-center px-4 pb-4 sm:pb-6"
		>
			<div className="pointer-events-auto w-full max-w-xl bg-primary text-primary-foreground shadow-2xl rounded-sm border border-white/10">
				<div className="p-6 sm:p-7">
					<h2 className="font-serif text-xl tracking-wide mb-3">Cookies on this site</h2>
					<p className="text-sm leading-relaxed text-primary-foreground/80">
						We use cookies to enhance your browsing experience, serve personalised ads or content,
						and analyse our traffic. By clicking &ldquo;Accept All&rdquo;, you consent to our use of cookies.
					</p>

					{isCustomizing && (
						<div className="mt-5 space-y-4">
							<label className="flex items-start gap-3">
								<input
									type="checkbox"
									checked={choices.analytics}
									onChange={(e) => setChoices({ ...choices, analytics: e.target.checked })}
									className="mt-0.5 accent-[hsl(var(--accent))]"
								/>
								<span className="text-sm">
									<span className="block font-medium">Analytics</span>
									<span className="block text-primary-foreground/60">
										The site&rsquo;s own visitor statistics.
									</span>
								</span>
							</label>
							<label className="flex items-start gap-3">
								<input
									type="checkbox"
									checked={choices.marketing}
									onChange={(e) => setChoices({ ...choices, marketing: e.target.checked })}
									className="mt-0.5 accent-[hsl(var(--accent))]"
								/>
								<span className="text-sm">
									<span className="block font-medium">Marketing</span>
									<span className="block text-primary-foreground/60">
										Ad measurement and personalised ads.
									</span>
								</span>
							</label>
							<label className="flex items-start gap-3">
								<input
									type="checkbox"
									checked={choices.platformAnalytics}
									onChange={(e) => setChoices({ ...choices, platformAnalytics: e.target.checked })}
									className="mt-0.5 accent-[hsl(var(--accent))]"
								/>
								<span className="text-sm">
									<span className="block font-medium">Platform analytics</span>
									<span className="block text-primary-foreground/60">
										Hostinger uses Amplitude to understand and improve how the site works.
									</span>
								</span>
							</label>
						</div>
					)}

					{!isCustomizing && (
						<p className="mt-3 text-xs text-primary-foreground/60">
							You can manage your choices at any time via &ldquo;Cookie settings&rdquo; in the footer.
						</p>
					)}

					<div className="mt-6 flex flex-col sm:flex-row gap-2.5">
						<button
							type="button"
							onClick={() => close(rejectOptionalCookies)}
							className="flex-1 rounded-none border border-white/25 px-4 py-2.5 text-[12px] tracking-[0.18em] uppercase text-primary-foreground/85 hover:bg-white/10 transition-colors font-medium"
						>
							Reject optional
						</button>
						{isCustomizing ? (
							<button
								type="button"
								onClick={() => close(() => saveConsent(choices))}
								className="flex-1 rounded-none bg-accent px-4 py-2.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium"
							>
								Save choices
							</button>
						) : (
							<button
								type="button"
								onClick={() => setIsCustomizing(true)}
								className="flex-1 rounded-none border border-white/25 px-4 py-2.5 text-[12px] tracking-[0.18em] uppercase text-primary-foreground/85 hover:bg-white/10 transition-colors font-medium"
							>
								Customize
							</button>
						)}
						<button
							type="button"
							onClick={() => close(acceptAllCookies)}
							className="flex-1 rounded-none bg-accent px-4 py-2.5 text-[12px] tracking-[0.18em] uppercase text-white hover:bg-accent/85 transition-colors font-medium"
						>
							Accept All
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
