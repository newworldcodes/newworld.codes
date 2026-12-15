import { ogImage } from "../../og";
import { platformList, product } from "../../products";
import { angles } from "../angles";

export const dynamic = "force-static";
export const dynamicParams = false;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
	return angles.map((a) => ({ angle: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ angle: string }> }) {
	const { angle } = await params;
	const p = product("sway");
	return ogImage({
		eyebrow: `${p.name} · ${platformList(p)}`,
		title: angles.find((a) => a.slug === angle)!.headline,
		accent: p.accent,
	});
}
