import { useLocation } from "react-router-dom";
import { trackCtaClick } from "@/utils/gtm";

// Floating WhatsApp button, bottom-right.
//
// THE NUMBER COMES FROM THE ENVIRONMENT, not from site-data.js, because it is
// the one piece of contact detail that is likely to be redirected per
// deployment — a staging build pointing at a test handset, production at the
// real sales line — and because changing it should not require a code edit.
//
//   VITE_WHATSAPP_NUMBER    digits only, country code, no "+" or spaces
//   VITE_WHATSAPP_MESSAGE   optional pre-filled first message
//
// Both live in .env.staging and .env.production (tracked), and are documented
// in .env.example.

// wa.me accepts digits only. A number pasted as "+91 90049 96868" is the
// obvious mistake, and wa.me's failure mode is a generic "phone number shared
// via url is invalid" page rather than an error anyone would connect back to
// the env file — so strip it here instead of trusting the format.
const RAW_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "";
const NUMBER = RAW_NUMBER.replace(/\D/g, "");
const MESSAGE = import.meta.env.VITE_WHATSAPP_MESSAGE || "";

const WhatsAppButton = () => {
  const { pathname } = useLocation();

  // No number configured means no button, rather than a link to wa.me/ that
  // opens an error page.
  if (!NUMBER) return null;

  const href = MESSAGE
    ? `https://wa.me/${NUMBER}?text=${encodeURIComponent(MESSAGE)}`
    : `https://wa.me/${NUMBER}`;

  return (
    <a
      href={href}
      target="_blank"
      // noreferrer alongside noopener: this is an outbound link to a third
      // party and there is no reason to hand it the referring URL.
      rel="noopener noreferrer"
      aria-label="Chat with DTSS on WhatsApp"
      // Reported as cta_click, not as an outbound `click`, for two reasons.
      //
      // 1. GA4's Enhanced Measurement already fires `click` for outbound links
      //    automatically and is on by default — sending our own would count
      //    every tap twice.
      // 2. Commercially this competes with "Book a free facility audit" for
      //    the same intent, so it belongs in the same report rather than in a
      //    separate outbound-links list.
      //
      // The number itself is never sent: it is identical for every visitor, so
      // it would only put a business contact detail in a third party's logs.
      onClick={() => trackCtaClick("WhatsApp chat", `floating_button:${pathname}`, "whatsapp")}
      title="Chat with us on WhatsApp"
      className={[
        // Bottom-right, clear of the audit tab which sits centred on the same
        // edge. z-40 matches it, and both stay under the mobile nav (z-50).
        "fixed right-5 bottom-5 z-40",
        "flex size-14 items-center justify-center rounded-full",
        // WhatsApp brand green. Hard-coded rather than tokenised because it
        // identifies WhatsApp, not DTSS — it should not follow a rebrand.
        "bg-[#25D366] text-white",
        "shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)]",
        "transition-transform duration-200 hover:scale-110",
        "focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink focus-visible:outline-none",
      ].join(" ")}
    >
      {/* Inlined for the same reason as the footer social marks: lucide
          dropped brand icons at v1, and one path is not worth a dependency. */}
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-7" aria-hidden="true" focusable="false">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.896 9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.886-9.885 9.886m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.465 3.49" />
      </svg>
    </a>
  );
};

export default WhatsAppButton;
