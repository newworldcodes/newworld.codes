import ProductRow from "./product-row";
import { products } from "./products";
import SectionLabel from "./section-label";

/** The full product catalogue, used on the home page and the 404 page. */
export default function ProductsSection() {
	const platforms = [...new Set(products.flatMap((p) => p.platforms))];

	return (
		<section id="products" className="scroll-mt-4 border-t border-border">
			<div className="mx-auto w-full max-w-[1440px] px-4 md:px-12">
				<div className="flex items-center justify-between py-3.5 md:py-4.5">
					<SectionLabel title="Products" count={products.length} />
					<p className="type-micro hidden text-slate md:block">{platforms.join(" · ")}</p>
				</div>
				{products.map((p) => (
					<ProductRow key={p.slug} product={p} />
				))}
			</div>
		</section>
	);
}
