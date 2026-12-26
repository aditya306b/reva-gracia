import Image from "next/image";
import { asset } from "@/config/site";

// Brand Book: horizontal lockup for the website header (min 220 px wide), full colour on light only;
// reversed lockup on navy (primary min 180 px). Never on busy photos. Files: public/brand/.
export function LogoHorizontal({ width = 232 }: { width?: number }) {
  return <Image src={asset("/brand/logo-horizontal.png")} alt="Reva Gracia" width={width} height={Math.round((width * 120) / 720)} priority unoptimized />;
}

export function LogoReversed({ width = 200 }: { width?: number }) {
  return <Image src={asset("/brand/logo-reversed.png")} alt="Reva Gracia, Grace in growth" width={width} height={Math.round((width * 427) / 560)} unoptimized />;
}
