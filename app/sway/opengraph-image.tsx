import { ogImage } from "../og";
import { platformList, product } from "../products";
import { defaultAngle } from "./angles";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
	const p = product("sway");
	return ogImage({
		eyebrow: `${p.name} · ${platformList(p)}`,
		title: defaultAngle.headline,
		accent: p.accent,
	});
}
