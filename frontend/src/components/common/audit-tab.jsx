import { Link, useLocation } from "react-router-dom";
import frontend_paths from "@/config/frontend-route-paths";
import { trackCtaClick } from "@/utils/gtm";

// Sticky "Book a free facility audit" tab pinned to the right edge, matching
// the one on dtss.in.
//
// It is a link to the contact form rather than a form of its own. Every other
// audit CTA on the site already points at /contact#form, and a second form
// floating over the page would mean two places a lead can arrive from, two
// sets of validation, and a duplicate <form> on all 45 pages for a crawler to
// make sense of. One form, reached from everywhere.
//
// NOT SHOWN ON THE CONTACT PAGE. A tab inviting you to go to the page you are
// already on is noise, and it would sit on top of the form it points at.
const AuditTab = () => {
  const { pathname } = useLocation();

  if (pathname.startsWith(frontend_paths.CONTACT)) return null;

  return (
    <Link
      to={`${frontend_paths.CONTACT}#form`}
      // Reported separately from the in-page CTAs: this one is always on
      // screen, so knowing whether the sticky tab or the page button earns the
      // click is the whole point of measuring it.
      onClick={() => trackCtaClick("Book a free facility audit", `sticky_tab:${pathname}`, `${frontend_paths.CONTACT}#form`)}
      // The visible text is already the label, but it is rotated — aria-label
      // keeps the announcement in normal reading order for a screen reader.
      aria-label="Book a free facility audit"
      className={[
        // Pinned to the middle of the right edge. z-40 sits under the mobile
        // nav drawer (z-50) so the tab can never cover an open menu.
        "fixed top-1/2 right-0 z-40 -translate-y-1/2",
        // Vertical text. writing-mode rotates the glyphs properly rather than
        // transform:rotate, which would rotate the box and break the hit area.
        "[writing-mode:vertical-rl]",
        "flex items-center gap-2 rounded-l-lg bg-brand py-3 px-3",
        "text-[11px] font-bold tracking-[0.18em] text-ink uppercase",
        "shadow-[0_8px_30px_-10px_rgba(11,17,32,0.5)]",
        "transition-[padding,background-color] duration-200",
        "hover:bg-brand-dark hover:pr-4",
        // Keyboard users get the same visible affordance as mouse users.
        "focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:outline-none",
        // Hidden on small screens: at 375px wide this covers content and sits
        // where a thumb scrolls. Mobile already has the CTA in the header and
        // at the foot of every page.
        "hidden md:flex",
      ].join(" ")}
    >
      Book a free facility audit
    </Link>
  );
};

export default AuditTab;
