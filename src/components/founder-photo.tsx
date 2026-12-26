import Image from "next/image";
import { asset, site } from "@/config/site";

/** The founder's photograph, or a clearly marked frame until it is supplied (set founder.photo in src/config/site.ts). */
export function FounderPhoto({ className = "" }: { className?: string }) {
  const { photo, name } = site.founder;
  if (!photo.placeholder && photo.value) {
    return (
      <div className={`relative overflow-hidden rounded-2xl bg-sand ${className}`}>
        <Image src={asset(photo.value)} alt={`${name}, founder of Reva Gracia`} fill sizes="(min-width: 768px) 360px, 90vw" className="object-cover" unoptimized />
      </div>
    );
  }
  return (
    <div data-placeholder="Founder photograph" className={`relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-navy/35 bg-sand text-center ${className}`}>
      <span aria-hidden className="font-serif text-6xl text-navy/70">HA</span>
      <span className="mt-3 px-4 text-sm text-muted">[Founder photograph]</span>
    </div>
  );
}
