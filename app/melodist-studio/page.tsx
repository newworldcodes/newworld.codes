import type { Metadata } from "next";
import Image from "next/image";
import { product } from "../products";
import SectionLabel from "../section-label";
import StoreBadges from "../store-badges";
import { SITE, breadcrumb, jsonLdProps, softwareApplication } from "../structured-data";

const p = product("melodist-studio");
const site = p.website!;
const host = new URL(site).hostname;
const url = `${SITE}/${p.slug}`;
const title = `${p.name}: ${p.tagline.replace(/\.$/, "")}`;

export const metadata: Metadata = {
	title: { absolute: `${title} | New World Code` },
	description: p.summary,
	alternates: { canonical: url },
	openGraph: { title, description: p.summary, url, type: "website" },
	twitter: { card: "summary_large_image", title, description: p.summary },
	itunes: { appId: p.appStoreId! },
};

const apps = [
	{
		name: "Melodist Composer",
		status: "Available now · free to start",
		body: "A tab editor for guitar, bass, ukulele and drums. It opens your Guitar Pro, MIDI and MusicXML files, plays every part back and keeps every version of a song. Free for up to five songs, then £9.99 once for as many as you like. No subscription.",
		href: `${site}/composer`,
		released: true,
	},
	{
		name: "Liza",
		status: "In development",
		body: "A music theory assistant. Ask why a chord progression sounds sad and it will explain, working entirely on your device.",
		href: `${site}/liza`,
		released: false,
	},
];

/**
 * A stop on the way to melodist.studio. The two sites share a design, so
 * going straight there looks like this site's menu changing for no reason.
 */
export default function MelodistPage() {
	return (
		<div style={{ "--accent": p.accent } as React.CSSProperties}>
			<script {...jsonLdProps({ "@context": "https://schema.org", ...softwareApplication(p) })} />
			<script {...jsonLdProps(breadcrumb(p.name, `/${p.slug}`))} />

			<main>
				<section className="mx-auto grid w-full max-w-[1440px] items-center gap-8 px-4 py-10 md:gap-16 md:px-12 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
					<div className="flex flex-col gap-5 md:gap-7">
						<div className="flex items-center gap-2">
							<span className="h-2 w-2 rounded-[999px] bg-accent" aria-hidden="true" />
							<p className="type-micro-sm md:type-micro text-muted">{p.name}</p>
						</div>
						<h1 className="type-display-md md:type-display-lg max-w-[760px] text-balance text-fg">
							{p.tagline}
						</h1>
						<p className="type-title max-w-[620px] leading-[1.5] text-muted">
							Melodist Studio is the name I make music apps under. There are two: Melodist
							Composer, which you can get today, and Liza, which I&apos;m still building.
						</p>
					</div>

					{/* The hand-over */}
					<div className="flex flex-col gap-4 rounded-lg border border-border-strong bg-surface-alt p-5 md:p-7">
						<h2 className="type-display text-balance text-fg">Melodist has its own site.</h2>
						<p className="type-body leading-[1.7] text-muted">
							It looks a lot like this one, because I made both, but the menu is all about
							Melodist: the apps, guides and support. You can get back here from your
							browser&apos;s back button.
						</p>
						<a
							href={site}
							className="type-label flex h-12 items-center justify-center rounded-md bg-fg px-5 text-bg transition-opacity hover:opacity-85"
						>
							Continue to {host} →
						</a>
					</div>
				</section>

				<section className="border-t border-border bg-surface-alt">
					<div className="mx-auto w-full max-w-[1440px] px-4 py-10 md:px-12 md:py-20">
						{p.screenshot && (
							<figure className="mb-10 overflow-hidden rounded-md border border-border md:mb-16">
								<Image
									src={p.screenshot.src}
									alt={p.screenshot.alt}
									width={2400}
									height={1350}
									priority
									sizes="(min-width: 1440px) 1344px, 100vw"
									className="h-auto w-full"
								/>
							</figure>
						)}
						<SectionLabel title="The apps" count={apps.length} className="mb-6 md:mb-10" />
						<ul className="grid gap-x-16 gap-y-10 md:grid-cols-2">
							{apps.map((app) => (
								<li key={app.name} className="flex flex-col items-start gap-3">
									<h3 className="type-display text-fg">{app.name}</h3>
									<p className="type-micro-sm text-muted">{app.status}</p>
									<p className="type-body max-w-[560px] leading-[1.7] text-muted">{app.body}</p>
									<a href={app.href} className="type-body inline-link">
										{app.name} on {host} →
									</a>
									{app.released && (
										<div className="pt-3">
											<StoreBadges product={{ ...p, name: app.name }} />
										</div>
									)}
								</li>
							))}
						</ul>
					</div>
				</section>
			</main>
		</div>
	);
}
