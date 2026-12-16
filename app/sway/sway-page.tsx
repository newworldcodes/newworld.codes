import Image from "next/image";
import Link from "next/link";
import { priceLabel, product } from "../products";
import SectionLabel from "../section-label";
import StoreBadges from "../store-badges";
import {
	EMAIL,
	anchorId,
	breadcrumb,
	faqPage,
	jsonLdProps,
	softwareApplication,
} from "../structured-data";
import { quotes, type Angle } from "./angles";
import styles from "./sway.module.css";

const wrap = "mx-auto w-full max-w-[1440px] px-4 md:px-12";
const band = `${wrap} py-10 md:py-20`;

const promises = [
	"No subscription.",
	"No account.",
	"No tracking or analytics.",
	"No network access at all.",
	"Your health data stays on your phone and watch.",
];

export default function SwayPage({ angle }: { angle: Angle }) {
	const p = product("sway");
	const site = p.website!;
	const host = new URL(site).hostname;

	return (
		<div style={{ "--accent": p.accent } as React.CSSProperties}>
			<script {...jsonLdProps({ "@context": "https://schema.org", ...softwareApplication(p) })} />
			<script {...jsonLdProps(breadcrumb(p.name, "/sway"))} />
			<script {...jsonLdProps(faqPage("/sway", p.faqs))} />

			<main>
				{/* Hero */}
				<section
					className={`${wrap} grid items-center gap-10 py-10 md:gap-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]`}
				>
					<div className="flex flex-col gap-5 md:gap-7">
						<div className="flex items-center gap-2">
							<span className="h-2 w-2 rounded-[999px] bg-accent" aria-hidden="true" />
							<p className="type-micro-sm md:type-micro text-muted">{p.name}</p>
						</div>
						<h1 className="type-display-md md:type-display-xl max-w-[800px] text-balance text-fg">
							{angle.headline}
						</h1>
						<p className="type-title max-w-[620px] leading-[1.5] text-muted">{angle.subhead}</p>
						<StoreBadges product={p} />
						<p className="type-body">
							<a href={site} className="inline-link">
								See more at {host} →
							</a>
						</p>
					</div>
					<div className={styles.night} aria-hidden="true">
						<div className={styles.track}>
							<div className={styles.orb} />
						</div>
					</div>
				</section>

				{/* What's different */}
				<section className="border-t border-border bg-surface-alt">
					<div className={band}>
						<div className="grid gap-5 lg:grid-cols-2 lg:gap-16">
							<h2 className="type-display-md md:type-display-lg text-balance text-fg">
								Not just breathing. Light and sound that move together.
							</h2>
							<p className="type-title max-w-[620px] leading-[1.6] text-muted">
								A glowing orb moves slowly from side to side for your eyes to follow, while
								the sound drifts between your ears in time with it. That side-to-side rhythm
								is what makes Sway different. There&apos;s a breath pacer in there too, at
								around five and a half breaths a minute.
							</p>
						</div>
						{p.screenshot && (
							<figure className="mt-10 overflow-hidden rounded-md border border-border md:mt-16">
								<Image
									src={p.screenshot.src}
									alt={p.screenshot.alt}
									width={2400}
									height={1350}
									sizes="(min-width: 1440px) 1344px, 100vw"
									className="h-auto w-full"
								/>
							</figure>
						)}
					</div>
				</section>

				{/* Story */}
				<section className="border-t border-border">
					<div className={`${band} grid gap-5 md:grid-cols-[220px_minmax(0,1fr)] md:gap-12`}>
						<h2 className="type-title text-fg">Why I made Sway</h2>
						<div className="type-title flex max-w-[620px] flex-col gap-5 font-medium leading-[1.7] text-fg">
							<p>I built Sway for myself.</p>
							<p>
								I needed something to reach for when my body wouldn&apos;t settle and
								thinking my way calm wasn&apos;t working, when breathing exercises felt like
								one more thing to fail at. I couldn&apos;t find it, so I made it.
							</p>
							<p>
								No subscription. No account. Nothing leaving your devices. Just the thing I
								wished existed, for the moments I needed it.
							</p>
							<p className="text-muted">
								Dave,{" "}
								<Link href="/about" className="inline-link">
									New World Code
								</Link>
							</p>
							<p>
								<a href="https://dav3.co/blog/building-sway" className="inline-link">
									Read the full story on Dave&apos;s blog
								</a>
							</p>
						</div>
					</div>
				</section>

				{/* Features */}
				<section className="border-t border-border bg-surface-alt">
					<div className={band}>
						<SectionLabel title="What you get" className="mb-6 md:mb-10" />
						<ul className="grid gap-x-12 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
							{p.features.map((f) => (
								<li key={f.title} className="flex flex-col gap-2 md:gap-3">
									<h3 className="type-title text-fg">{f.headline ?? f.title}</h3>
									<p className="type-body leading-[1.7] text-muted">{f.body}</p>
								</li>
							))}
						</ul>
					</div>
				</section>

				{/* Sway's own site */}
				<section className="border-t border-border">
					<div className={`${band} grid items-center gap-6 lg:grid-cols-2 lg:gap-16`}>
						<h2 className="type-display-md md:type-display-lg text-balance text-fg">
							Sway has its own site.
						</h2>
						<div className="flex flex-col items-start gap-5">
							<p className="type-title max-w-[620px] leading-[1.6] text-muted">
								It&apos;s the best place to see what&apos;s new. Version 1.1 adds slowly
								opening pictures behind the light, sessions you can keep or share as a link,
								and one quiet reminder a day if you&apos;d like it.
							</p>
							<a
								href={site}
								className="type-label flex h-12 items-center justify-center rounded-md bg-fg px-5 text-bg transition-opacity hover:opacity-85"
							>
								Continue to {host} →
							</a>
						</div>
					</div>
				</section>

				{/* Flicker: kept apart from the features so the warning can't be missed */}
				<section id="flicker" className="scroll-mt-6 border-t border-border">
					<div className={`${band} grid gap-6 lg:grid-cols-2 lg:gap-16`}>
						<div className="flex flex-col gap-3">
							<h2 className="type-display text-fg">Flicker mode</h2>
							<p className="type-body max-w-[560px] leading-[1.7] text-muted">
								Optional, and hidden by default. It flashes the phone&apos;s light for use
								through closed eyes, between 3 and 12 times a second, alongside the sound. The
								light fades in and out, and the binaural beat can lock to the same rate. You
								have to turn it on in settings and confirm a safety notice before it appears.
							</p>
						</div>
						<div
							role="note"
							aria-labelledby="flicker-warning"
							className="flex flex-col gap-3 rounded-md border-2 border-fg p-5 md:p-7"
						>
							<h3 id="flicker-warning" className="type-title text-fg">
								Photosensitivity warning
							</h3>
							<p className="type-body leading-[1.7] text-fg">
								Flashing light can trigger seizures in people with photosensitive epilepsy,
								sometimes with no history of it.
							</p>
							<p className="type-body leading-[1.7] text-fg">
								Don&apos;t use flicker mode if you or a close family member have had seizures,
								or if you&apos;re under 18. If you feel unwell while using it, stop straight
								away.
							</p>
						</div>
					</div>
				</section>

				{/* Price and privacy */}
				<section className={styles.stance}>
					<div className={`${band} grid gap-8 lg:grid-cols-2 lg:gap-16`}>
						<div className="flex flex-col gap-5">
							<h2 className="type-display-md md:type-display-xl text-balance">
								{priceLabel(p)}. Once. That&apos;s it.
							</h2>
							<p className="type-title max-w-[560px] leading-[1.6]">
								No free trial that bills you later. Pay once and it&apos;s yours. I think
								that&apos;s how this should work.
							</p>
							<p className="type-body">UK price. Your store shows it in your own currency.</p>
						</div>
						<div className="flex flex-col gap-5">
							<ul className="type-title flex flex-col">
								{promises.map((x) => (
									<li key={x} className={styles.promise}>
										{x}
									</li>
								))}
							</ul>
							<p className="type-body">
								<Link href="/privacy#sway" className="underline underline-offset-4">
									Read exactly what Sway handles, and why
								</Link>
							</p>
						</div>
					</div>
				</section>

				{quotes.length > 0 && (
					<section className="border-b border-border">
						<div className={band}>
							<SectionLabel title="From people who use it" className="mb-6 md:mb-10" />
							<ul className="grid gap-x-12 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
								{quotes.map((x) => (
									<li key={x.text}>
										<figure className="flex flex-col gap-3">
											<blockquote className="type-title leading-[1.5] text-fg">{x.text}</blockquote>
											<figcaption className="type-body text-muted">{x.name}</figcaption>
										</figure>
									</li>
								))}
							</ul>
						</div>
					</section>
				)}

				{/* Questions */}
				<section>
					<div className={band}>
						<SectionLabel title="Questions" className="mb-6 md:mb-10" />
						<div className="grid gap-x-12 gap-y-8 md:grid-cols-2 lg:gap-x-16">
							{p.faqs.map((faq) => (
								<div key={faq.q} className="flex flex-col gap-2">
									<h3 id={anchorId(faq.q)} className="type-title scroll-mt-6 text-fg">
										{faq.q}
									</h3>
									<p className="type-body max-w-[560px] leading-[1.7] text-muted">{faq.a}</p>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* Download */}
				<section className="border-t border-border bg-surface-alt">
					<div className={`${band} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
						<div className="flex flex-col gap-6">
							<h2 className="type-display-md md:type-display-lg text-fg">Get Sway.</h2>
							<StoreBadges product={p} />
							<p className="type-body leading-[1.7] text-muted">
								Needs {p.requirements!.split(" · ").join(", ")}.
							</p>
						</div>
						<div className="type-body flex max-w-[560px] flex-col gap-4 leading-[1.7] text-muted">
							<p className="text-fg">
								Sway is a self-guided wellbeing tool. It is not a medical device or a therapy.
								It doesn&apos;t diagnose or treat anything, and it isn&apos;t a substitute for
								professional care. If you&apos;re in crisis, please contact your local emergency
								services or a crisis line.
							</p>
							<p>
								Questions or feedback? Email{" "}
								<a href={`mailto:${EMAIL}?subject=Sway`} className="inline-link">
									{EMAIL}
								</a>{" "}
								or visit{" "}
								<Link href="/support" className="inline-link">
									support
								</Link>
								.
							</p>
						</div>
					</div>
				</section>
			</main>
		</div>
	);
}
