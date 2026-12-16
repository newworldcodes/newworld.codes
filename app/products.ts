/**
 * The New World Code catalogue. Every page, the sitemap, llms.txt and the
 * structured data read from this list, so adding a product is one entry here.
 *
 * `appStoreId` is the numeric id from the App Store URL (…/id1234567890).
 * Leave it undefined until the listing is live: the site then shows the
 * product as coming soon instead of linking to a store page that 404s.
 */

export type Status = "live" | "review" | "development";

export type Platform = "iPhone" | "iPad" | "Apple Watch" | "Mac" | "Android" | "Wear OS";

export type Product = {
	slug: string;
	name: string;
	/** One line: what it is, for cards and meta descriptions. */
	tagline: string;
	/** Two or three sentences, quotable on their own. */
	summary: string;
	status: Status;
	platforms: Platform[];
	/** schema.org applicationCategory. */
	category: string;
	/** Free to download. Undefined when pricing isn't settled. */
	free?: boolean;
	/** Up-front price, for paid apps. Amount as a string, e.g. "0.99". */
	price?: { amount: string; currency: "GBP" | "USD" };
	appStoreId?: string;
	appStoreUrl?: string;
	googlePlayId?: string;
	/** Has its own route in app/<slug> instead of the shared product page. */
	customPage?: boolean;
	/** The product's own website, when it has one. */
	website?: string;
	/** Its own support page, when it has one. Otherwise support is the product's page here. */
	supportUrl?: string;
	/** Minimum OS, shown on the product page. */
	requirements?: string;
	accent: string;
	/** `headline` is the benefit-led line, for pages that lead with one. */
	features: { title: string; headline?: string; body: string }[];
	faqs: { q: string; a: string }[];
	/** What the app does with your data, in a sentence. Detail is in /privacy. */
	privacy: string;
	screenshot?: { src: string; alt: string };
	/** A product-specific policy that takes precedence over the company one. */
	privacyUrl?: string;
	termsUrl?: string;
	/** When the product page's content last changed (YYYY-MM-DD). */
	dateModified: string;
};

export const products: Product[] = [
	{
		slug: "melodist-studio",
		name: "Melodist Studio",
		tagline: "Music tools for phone and tablet that work offline and need no account.",
		summary:
			"Melodist Studio makes music apps for iPhone, iPad and Android. Its first, Melodist Composer, is a free tab editor that opens Guitar Pro, MIDI and MusicXML files and keeps every version of a song. Liza, an on-device music theory assistant, is in development.",
		status: "live",
		platforms: ["iPhone", "iPad", "Android"],
		category: "MultimediaApplication",
		free: true,
		appStoreId: "6757950909",
		appStoreUrl:
			"https://apps.apple.com/gb/app/melodist-composer-tab-editor/id6757950909",
		googlePlayId: "studio.melodist.composer",
		website: "https://melodist.studio",
		supportUrl: "https://melodist.studio/support",
		customPage: true,
		accent: "#3b82f6",
		features: [
			{ title: "Tab editor", body: "Melodist Composer: guitar, bass, ukulele and drum tabs." },
			{ title: "Every version kept", body: "Branching history, so nothing is overwritten." },
			{ title: "Guitar Pro, MIDI, MusicXML", body: "Opens the files you already have." },
			{ title: "Offline", body: "Songs stay on your device." },
		],
		faqs: [],
		privacy:
			"Songs stay on your device. The apps send crash reports and install attribution, and purchases go through RevenueCat, Apple and Google. Full detail is in Melodist Studio's own privacy policy.",
		screenshot: {
			src: "/melodist-studio/header.jpg",
			alt: "Melodist Composer on iPhone: the song list, a song's tracks and the tab editor, beside the Melodist wave icon on a deep indigo background.",
		},
		privacyUrl: "https://melodist.studio/privacy",
		termsUrl: "https://melodist.studio/terms",
		dateModified: "2026-12-15",
	},
	{
		slug: "sway",
		name: "Sway",
		tagline: "Bilateral light, soothing sound and breath, for when your body needs to settle.",
		summary:
			"Sway is a quiet place to slow down on iPhone, Apple Watch, Android and Wear OS. A soft light eases from side to side, a warm binaural drone hums beneath it, and a breath pacer slows you down, with every change fading in rather than snapping. Everything stays on your devices.",
		status: "live",
		appStoreId: "6845481581",
		// No storefront in the path, so visitors land in their own country's store.
		appStoreUrl: "https://apps.apple.com/app/sway-bilateral-calm/id6845481581",
		googlePlayId: "codes.newworld.sway",
		// The slash matches the "#app" id in that site's own structured data.
		website: "https://sway-binaural.com/",
		customPage: true,
		platforms: ["iPhone", "Apple Watch", "Android", "Wear OS"],
		price: { amount: "4.99", currency: "GBP" },
		category: "HealthApplication",
		requirements: "iOS 18 or later · watchOS 11 or later · Android 11 or later · Wear OS 3 or later",
		accent: "#a8c7b8",
		features: [
			{
				title: "Bilateral light",
				headline: "A light to rest your eyes on.",
				body: "A soft glowing orb moves from side to side at the pace you set. Use sets to follow it for 30 to 60 seconds, let it fade, and tap to bring it back when you're ready.",
			},
			{
				title: "Sound that fits",
				headline: "Sound to sink into, in a key you choose.",
				body: "A warm drone, a deep bass note, overtones and a soft arpeggio that drifts from ear to ear in time with the light. Pick the key and mode you like. Headphones recommended.",
			},
			{
				title: "Breath pacer",
				headline: "A breath to follow, so you don't have to count.",
				body: "A gentle guide at around five and a half breaths a minute, on its own or inside a session.",
			},
			{
				title: "Pull me back",
				headline: "One tap to slow everything down.",
				body: "Pull me back gradually slows the light, lowers the sound and eases the breath pacer, all together. It's there for when you don't want to fiddle with settings.",
			},
			{
				title: "On your wrist",
				headline: "A nudge from your watch, if you want one.",
				body: "Follow the light or the breath on Apple Watch or Wear OS. If you choose, Sway can notice when your heart rate rises while you're still and offer to slow things down. The thresholds are yours to set. It isn't health monitoring.",
			},
			{
				title: "No jolts",
				headline: "Nothing jolts you.",
				body: "Light, sound and breath all fade in and out. The one exception is flicker mode, which flashes by design and stays off unless you turn it on.",
			},
		],
		faqs: [
			{
				q: "What is Sway?",
				a: "Sway is an app for slowing down, on iPhone, Apple Watch, Android and Wear OS. It combines a slow side-to-side light, a soft layered sound and a breath pacer, which you can use together or on their own.",
			},
			{
				q: "Do I need headphones?",
				a: "They're recommended. Sway's binaural drone plays a slightly different tone in each ear, and the arpeggio moves between ears with the light, which only comes across fully on headphones.",
			},
			{
				q: "Does Sway work with Apple Health or Health Connect?",
				a: "Yes. With your permission it reads heart rate, heart rate variability, resting heart rate and respiratory rate from Apple Health on iPhone, or Health Connect on Android, to learn your resting range. It can also save your time as Mindful Minutes or mindfulness sessions. That data never leaves your devices.",
			},
			{
				q: "What is flicker mode?",
				a: "An optional mode that flashes the phone's light, for use through closed eyes, between 3 and 12 times a second. Flashing light can trigger seizures in people with photosensitive epilepsy, sometimes with no history of it. Don't use it if you or a close family member have had seizures, or if you're under 18. It is off by default, and the app asks you to confirm a safety notice before it appears. On Android it needs Android 13 or later and a phone whose light can dim.",
			},
			{
				q: "Is Sway on Android?",
				a: "Yes. Sway runs on Android phones and Wear OS watches, with the same light, sound, breath pacer and Pull me back as on iPhone and Apple Watch.",
			},
			{
				q: "Is Sway a treatment or a therapy?",
				a: "No. Sway is a personal wellbeing tool, not a medical device. It doesn't diagnose or treat anything and isn't a substitute for professional care.",
			},
		],
		privacy:
			"Sway collects no data. It has no account, no analytics and no network access, and the health data it reads from Apple Health or Health Connect never leaves your phone and watch.",
		screenshot: {
			src: "/sway/header.jpg",
			alt: "Sway on Android and iPhone: the sound settings, the home screen and a session with the bilateral light, on a dark night-blue background.",
		},
		dateModified: "2026-12-16",
	},
	{
		slug: "pacer",
		name: "Pacer",
		tagline: "A running cadence metronome for iPhone, Apple Watch and Android.",
		summary:
			"Pacer keeps your running cadence steady with a click and a haptic tap at the steps per minute you choose. It plays over your music or podcasts without pausing them, and keeps time on your wrist with Apple Watch or Wear OS.",
		status: "live",
		platforms: ["iPhone", "Apple Watch", "Android", "Wear OS"],
		price: { amount: "1.99", currency: "GBP" },
		appStoreId: "6802674068",
		// No storefront in the path, so visitors land in their own country's store.
		appStoreUrl: "https://apps.apple.com/app/pacer-run-cadence/id6802674068",
		// The Android app is built but its Play listing isn't public yet. Set
		// googlePlayId: "codes.newworld.pacer" once it is, to show the badge, and
		// change the "Is Pacer on Android?" answer below.
		category: "HealthApplication",
		requirements:
			"iOS 26.5 or later · watchOS 26.5 or later · Android 8.0 or later · Wear OS 3 or later",
		accent: "#f97316",
		features: [
			{
				title: "Set your cadence",
				body: "Type a pace or slide anywhere from 40 to 240 steps per minute, or tap a preset for 160, 170 or 180.",
			},
			{
				title: "Plays over your music",
				body: "The click mixes with Apple Music, Spotify, YouTube Music or a podcast instead of pausing it, and has its own volume.",
			},
			{
				title: "Feel the beat",
				body: "A haptic tap on every step, on your phone or your wrist, for when you'd rather not hear it.",
			},
			{
				title: "On your wrist",
				body: "The Apple Watch and Wear OS apps keep tapping with your wrist down, and stay in sync with your phone: change the pace on one and the other follows.",
			},
			{
				title: "Know what to aim for",
				body: "Rough targets for ground contact time and vertical oscillation at your chosen cadence, as a guide to your form.",
			},
		],
		faqs: [
			{
				q: "What is Pacer?",
				a: "Pacer is a metronome for runners. It clicks and taps at a steady number of steps per minute so you can hold or build your running cadence.",
			},
			{
				q: "Will Pacer stop my music?",
				a: "No. Pacer plays its click alongside Apple Music, Spotify, podcasts and other audio without pausing them.",
			},
			{
				q: "Does Pacer work on Apple Watch?",
				a: "Yes. The Apple Watch app taps on every beat, keeps running with your wrist down, and syncs pace, volume and start and stop with your iPhone.",
			},
			{
				q: "Is Pacer on Android?",
				a: "Coming soon. Pacer for Android phones and Wear OS watches is in review at Google Play. It has the same cadence range, presets and sounds, and the haptic tap keeps going in your pocket with the screen off.",
			},
			{
				q: "What cadence should I run at?",
				a: "Many runners aim for around 170 to 180 steps per minute, but the right number depends on you. Pacer's presets of 160, 170 and 180 are a starting point.",
			},
		],
		privacy:
			"Pacer collects no data. It needs no account, has no analytics, and your phone and watch share only your settings, through Apple's or Google's own watch connection.",
		screenshot: {
			src: "/pacer/header.jpg",
			alt: "Pacer on Android, iPhone and Apple Watch, each showing 170 steps per minute, beside the gold running-figure icon on a navy background.",
		},
		dateModified: "2026-12-15",
	},
	{
		slug: "md-book",
		name: "MD Book",
		tagline: "A Markdown book reader and editor for the Mac.",
		summary:
			"MD Book opens a folder of Markdown files and treats it as a book, with chapters, a table of contents and previous and next navigation. You can read it, edit it in a live WYSIWYG editor or in plain source, and export a chapter or the whole book to HTML, PDF or EPUB.",
		status: "review",
		platforms: ["Mac"],
		category: "ProductivityApplication",
		requirements: "macOS 15.6 or later",
		accent: "#a855f7",
		features: [
			{
				title: "Books, not just files",
				body: "Open any folder of Markdown. If it has an mdBook SUMMARY.md, MD Book follows its chapters, parts and reading order; otherwise it uses the folder tree.",
			},
			{
				title: "Edit how you like",
				body: "A WYSIWYG editor that hides Markdown syntax until your cursor reaches it, a monospaced source editor, or the source beside a rendered preview.",
			},
			{
				title: "Tables that fit",
				body: "Wide tables wrap their cells to fit the window, and reformat into aligned source when you edit them.",
			},
			{
				title: "Export to HTML, PDF and EPUB",
				body: "Export one chapter or the whole book. HTML is a single self-contained file, and links between chapters become links within the book.",
			},
			{
				title: "Search the whole book",
				body: "Find in Project searches every file, ignoring case and accents, and jumps straight to the match.",
			},
			{
				title: "Your files, untouched",
				body: "Edits autosave to your own files, in the encoding they were written in. If another app changes a file, MD Book asks before overwriting anything.",
			},
		],
		faqs: [
			{
				q: "What is MD Book?",
				a: "MD Book is a Mac app for reading and editing books and documentation written in Markdown. It opens a folder, shows its chapters in a sidebar and lets you edit, search and export them.",
			},
			{
				q: "Does MD Book work with mdBook projects?",
				a: "Yes. It reads SUMMARY.md from the folder root, from book.toml's src setting or from src/, including numbered, nested and draft chapters and parts.",
			},
			{
				q: "Which Markdown features does it support?",
				a: "CommonMark and GitHub-flavoured Markdown, including tables, task lists, footnotes, inline and block maths, emoji shortcodes and syntax highlighting for around 20 languages.",
			},
			{
				q: "Can I export to PDF or EPUB?",
				a: "Yes. File, Export can save a chapter or a whole book as HTML, PDF or EPUB 3, and you can print from any chapter.",
			},
			{
				q: "Does MD Book upload my documents?",
				a: "No. MD Book has no account and no analytics. Your files stay where they are on your Mac.",
			},
		],
		privacy:
			"MD Book collects no data. Your files stay on your Mac. If a document links to an image on the web, the image is fetched directly from the site that hosts it.",
		dateModified: "2026-11-19",
	},
];

export function product(slug: string) {
	const found = products.find((p) => p.slug === slug);
	if (!found) throw new Error(`Unknown product: ${slug}`);
	return found;
}

/** The product's page on this site. Sister sites are linked from there. */
export function productUrl(p: Product) {
	return `/${p.slug}`;
}

export function appStoreUrl(p: Product) {
	if (p.appStoreUrl) return p.appStoreUrl;
	if (!p.appStoreId) return undefined;
	return `https://apps.apple.com/app/id${p.appStoreId}`;
}

export function googlePlayUrl(p: Product) {
	return p.googlePlayId
		? `https://play.google.com/store/apps/details?id=${p.googlePlayId}`
		: undefined;
}

export const statusLabel: Record<Status, string> = {
	live: "Available now",
	review: "Coming soon",
	development: "In development",
};

const currencySymbol = { GBP: "£", USD: "$" } as const;

/** "Free", "£0.99", or undefined when there is no settled price. */
export function priceLabel(p: Product) {
	if (p.price) return `${currencySymbol[p.price.currency]}${p.price.amount}`;
	if (p.free) return "Free";
	return undefined;
}

export const platformList = (p: Product) => p.platforms.join(" · ");
