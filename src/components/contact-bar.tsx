import Link from "next/link";
import { WhatsApp } from "./icons";
import { bookingHref, whatsappHref } from "@/config/site";

/** WhatsApp click-to-chat. Phones: a slim bar at the bottom with the booking button. Larger screens: one round button. */
export function ContactBar() {
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-ivory/95 p-3 backdrop-blur md:hidden">
        <Link href={bookingHref} className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-navy px-4 text-[0.95rem] font-medium text-on-navy" data-track="cta-bar">
          Book a 30-minute conversation
        </Link>
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" data-track="whatsapp-bar" className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal text-on-navy">
          <WhatsApp className="h-6 w-6" />
        </a>
      </div>
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        data-track="whatsapp-float"
        className="fixed bottom-6 right-6 z-30 hidden h-14 w-14 items-center justify-center rounded-full bg-teal text-on-navy shadow-[var(--shadow)] transition-transform hover:-translate-y-0.5 md:inline-flex"
      >
        <WhatsApp className="h-7 w-7" />
      </a>
    </>
  );
}
