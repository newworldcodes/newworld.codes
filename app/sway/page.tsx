import { defaultAngle } from "./angles";
import { swayMetadata } from "./metadata";
import SwayPage from "./sway-page";

export const metadata = swayMetadata(defaultAngle);

export default function Page() {
	return <SwayPage angle={defaultAngle} />;
}
