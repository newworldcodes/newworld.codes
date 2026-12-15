import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { angles } from "../angles";
import { swayMetadata } from "../metadata";
import SwayPage from "../sway-page";

export const dynamicParams = false;

type Props = { params: Promise<{ angle: string }> };

export function generateStaticParams() {
	return angles.map((a) => ({ angle: a.slug }));
}

const find = async (params: Props["params"]) => {
	const { angle } = await params;
	return angles.find((a) => a.slug === angle);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const angle = await find(params);
	return angle ? swayMetadata(angle) : {};
}

export default async function Page({ params }: Props) {
	const angle = await find(params);
	if (!angle) notFound();
	return <SwayPage angle={angle} />;
}
