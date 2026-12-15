/**
 * The openings for Sway's page. Each one gets a static route with the same
 * page below it, so a link or advert can point at a matching headline:
 * the first is /sway, the rest are /sway/<slug>.
 *
 * Describe the experience only. No conditions, treatment or outcome claims,
 * in the copy or in the slug.
 */
export type Angle = { slug?: string; headline: string; subhead: string };

export const defaultAngle: Angle = {
	headline: "For when your body won't settle.",
	subhead:
		"A slow light to follow, sound that moves with it and a breath to match. £4.99, once. No subscription, no account, no tracking.",
};

export const angles: (Angle & { slug: string })[] = [
	{
		slug: "sensory",
		headline: "Gentle light and sound, set the way your senses like it.",
		subhead:
			"Pace, brightness, key and volume are all yours to adjust, and every change fades in. £4.99, once. No subscription, no account, no tracking.",
	},
	{
		slug: "no-subscription",
		headline: "A calm app that doesn't want your money every month, or your data ever.",
		subhead:
			"£4.99, once. No subscription, no account, no tracking. Just a slow light to follow, sound that moves with it and a breath to match.",
	},
	{
		slug: "grounding",
		headline: "A side-to-side light and sound, for the moments in between.",
		subhead:
			"A slow light to follow, sound that drifts from ear to ear with it and a breath to match. £4.99, once. No subscription, no account, no tracking.",
	},
];

/**
 * Real quotes from real customers, with their permission. The section stays
 * off the page while this is empty. Don't use quotes that say Sway treated
 * or improved a condition: a quote counts as our claim too.
 */
export const quotes: { text: string; name: string }[] = [];
