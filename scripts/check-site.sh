#!/usr/bin/env bash
# Checks every important address on a deployed copy of the site.
#
#   scripts/check-site.sh https://andrewboyton.com
#   scripts/check-site.sh https://sage-greenyellow-wolf-31.hostingersite.com
#
# Pages must return 200, old addresses must redirect (301) to the right
# place, unknown addresses must return 404, and the production site must
# NOT send a noindex header. Prints one line per check and exits non-zero
# if anything fails. Needs only bash and curl.
set -u
base="${1:?Give the site address, e.g. https://andrewboyton.com}"
base="${base%/}"
fail=0

pages=(
	/ /about /approach /contact /counselling /couples-counselling /family-therapy /faq /fees
	/from-dating-to-relating /group-therapy /individual-therapy /insights
	/insights/is-therapy-working /insights/is-therapy-worth-the-investment
	/insights/key-things-to-include-when-disclosing-infidelity /insights/touch-boundaries-and-contracts
	/leamington-spa-counselling /media /mental-health-mot /modalities /online-therapy /packages
	/privacy /psychotherapy /recommended-books /services /sitemap /walk-and-talk-therapy
	/specialisms/abuse-and-coercive-dynamics /specialisms/addiction-and-recovery /specialisms/anxiety
	/specialisms/grief-and-loss /specialisms/identity-and-self-worth
	/specialisms/leadership-and-organisational-culture /specialisms/neurodivergence-autism-adhd
	/specialisms/personal-and-professional-transitions /specialisms/psychological-safety
	/specialisms/trauma-and-post-traumatic-growth /testimonials /associates /associates/kasia-hayward /sitemap.xml /robots.txt
)

# old address|where it must redirect
redirects=(
	"/book|/contact" "/getting-started|/contact" "/couples-therapy|/couples-counselling"
	"/mot-check|/mental-health-mot" "/coaching|/services" "/executive-coaching|/services"
	"/sleep-coaching|/services" "/projects/encol|/" "/about/|/about"
)

check() { # label, ok(0/1)
	if [ "$2" = 0 ]; then echo "ok    $1"; else echo "FAIL  $1"; fail=1; fi
}

for p in "${pages[@]}"; do
	code=$(curl -s -o /dev/null -w '%{http_code}' "$base$p")
	check "$code $p" "$([ "$code" = 200 ] && echo 0 || echo 1)"
done

for r in "${redirects[@]}"; do
	from="${r%%|*}"; to="${r##*|}"
	read -r code location < <(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "$base$from")
	expected="$base$to"
	check "$code $from -> ${location:-none}" "$([ "$code" = 301 ] && [ "${location%/}" = "${expected%/}" ] && echo 0 || echo 1)"
done

code=$(curl -s -o /dev/null -w '%{http_code}' "$base/this-page-does-not-exist")
check "$code unknown address returns 404" "$([ "$code" = 404 ] && echo 0 || echo 1)"

robots_header=$(curl -s -D - -o /dev/null "$base/" | tr -d '\r' | grep -i '^x-robots-tag:' || true)
case "$base" in
	https://andrewboyton.com|https://www.andrewboyton.com)
		check "production has no noindex header" "$([ -z "$robots_header" ] && echo 0 || echo 1)"
		sitemap_host=$(curl -s "$base/sitemap.xml" | grep -o '<loc>https://[^/<]*' | head -1)
		check "sitemap uses ${sitemap_host#<loc>}" "$([ "$sitemap_host" = '<loc>https://andrewboyton.com' ] && echo 0 || echo 1)"
		;;
	*)
		check "test host sends noindex ($robots_header)" "$([ -n "$robots_header" ] && echo 0 || echo 1)"
		;;
esac

echo
[ "$fail" = 0 ] && echo "All checks passed." || echo "Some checks FAILED."
exit "$fail"
