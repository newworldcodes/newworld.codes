import type { Metadata } from "next";
import Link from "next/link";
import ProductsSection from "./products-section";

export const metadata: Metadata = {
	title: "Page not found",
	robots: { index: false },
};

export default function NotFound() {
	return (
		<>
			<main className="mx-auto w-full max-w-[1440px] px-4 md:px-12">
				<section className="flex max-w-[900px] flex-col gap-5 py-10 md:gap-6 md:pb-20 md:pt-24">
					<p className="type-micro-sm md:type-micro text-muted">404 · Page not found</p>
					<h1 className="type-display-md md:type-display-lg text-pretty text-fg">
						There&apos;s nothing at this address.
					</h1>
					<p className="type-title max-w-[680px] leading-[1.5] text-muted">
						The page may have moved, or the link may be wrong. Our apps are
						listed below, or you can start again from the home page.
					</p>
					<div className="flex flex-col gap-2.5 md:flex-row md:items-center md:gap-3">
						<Link
							href="/"
							className="type-label flex h-12 items-center justify-center rounded-md bg-accent px-3.5 text-accent-fg shadow-[var(--shadow-accent)] transition hover:brightness-105 active:brightness-95 md:h-auto md:py-3"
						>
							Go to the home page
						</Link>
						<Link
							href="/support"
							className="type-label flex h-12 items-center justify-center rounded-md border border-border px-3.5 text-fg transition-colors hover:bg-surface md:h-auto md:py-3"
						>
							Get support
						</Link>
					</div>
				</section>
			</main>
			<ProductsSection />
		</>
	);
}
