import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { getSeo } from "@/config/seo-data";
import { pushPageView } from "@/utils/gtm";

// Fires a page_view on every client-side route change.
//
// The site is a single-page app, so after the first load the browser never
// requests another document and GTM's automatic page view never fires again.
// Without this, every session would be recorded as one page view of whatever
// the visitor landed on.
//
// ---------------------------------------------------------------------------
// WHY THE TITLE COMES FROM getSeo() AND NOT document.title
// ---------------------------------------------------------------------------
//
// The obvious implementation reads document.title on route change. It is also
// wrong here, and wrong in a way that looks fine in testing: <SEO /> sets the
// title inside a useEffect, and effect order between two sibling components is
// not something to rely on. Read document.title at the wrong moment and every
// page view is reported under the PREVIOUS page's title — the paths are right,
// the titles are off by one, and nobody notices for months.
//
// Resolving the title from the same function <SEO /> uses removes the race
// rather than papering over it with a timeout.

const usePageViewTracking = () => {
  const { pathname, search, hash } = useLocation();

  // Guards against double-firing. Two things would otherwise cause it:
  // React 19 StrictMode runs effects twice in development, and a change to
  // only the hash (#form, from the contact CTAs) re-runs this effect without
  // the page having changed.
  const lastTracked = useRef(null);

  useEffect(() => {
    if (lastTracked.current === pathname) return;
    lastTracked.current = pathname;

    const { title, canonical } = getSeo(pathname);

    pushPageView({
      path: `${pathname}${search}`,
      title,
      // The canonical rather than window.location.href: it is the absolute,
      // environment-correct URL for this route, so staging and production
      // report the same shape and query strings never fragment the report.
      location: canonical,
    });
  }, [pathname, search, hash]);
};

export default usePageViewTracking;
