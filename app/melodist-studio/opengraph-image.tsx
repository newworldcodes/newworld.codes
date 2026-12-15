import { ogImage } from "../og";
import { platformList, product } from "../products";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
	const p = product("melodist-studio");
	return ogImage({
		eyebrow: `${p.name} · ${platformList(p)}`,
		title: p.tagline,
		accent: p.accent,
	});
}
