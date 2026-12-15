import type { Metadata } from "next";
import { product } from "../products";
import { SITE } from "../structured-data";
import type { Angle } from "./angles";

export function swayMetadata(angle: Angle): Metadata {
	const p = product("sway");
	const title = angle.slug
		? `${p.name}: ${angle.headline.replace(/\.$/, "")}`
		: `${p.name}: ${p.tagline.replace(/\.$/, "")}`;
	const description = angle.slug ? angle.subhead : p.summary;
	// Every angle is the same page underneath, so search engines get one URL.
	const canonical = `${SITE}/sway`;
	const url = angle.slug ? `${canonical}/${angle.slug}` : canonical;
	return {
		title: { absolute: `${title} | New World Code` },
		description,
		alternates: { canonical },
		openGraph: { title, description, url, type: "website" },
		twitter: { card: "summary_large_image", title, description },
		itunes: { appId: p.appStoreId!, appArgument: canonical },
	};
}
