import { useEffect, useRef, useState } from "react";

// Reads published content from the API, starting from what the page already
// has — the prerendered/static copy — rather than from nothing.
//
// WHY IT STARTS WITH A FALLBACK INSTEAD OF A SPINNER
//
// These pages are prerendered into static HTML, and that HTML is what social
// crawlers and the initial paint use. If the component began empty and filled
// in from a fetch, every visitor would see the page flash from content to
// blank to content, and a crawler that does not wait for XHR would index an
// empty list. Starting from the baked-in copy means the page is correct on
// first paint and merely becomes *fresher* when the API answers.
//
// WHY A FAILED FETCH IS SWALLOWED
//
// If the API is unreachable the visitor keeps seeing the prerendered content,
// which is a year of real marketing copy, not an error. A blog index is not
// worth breaking a page over. The error is still surfaced to callers that want
// it, and logged in dev so it is not invisible while developing.
//
// @param {() => Promise<any>} load      fetches and shapes the data
// @param {any}                fallback  what to show until (or instead of) it
// @param {Array}              deps      re-fetch when these change (e.g. a slug)
const usePublicContent = (load, fallback, deps = []) => {
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Held in a ref so changing the fallback (a different slug's static post)
  // does not retrigger the fetch on its own.
  const loadRef = useRef(load);
  loadRef.current = load;

  useEffect(() => {
    // The fallback belongs to this set of deps, so reset to it immediately —
    // otherwise navigating between two posts shows the previous post's body
    // until the new request lands.
    setData(fallback);
    setLoading(true);
    setError(null);

    // Guards against a slower earlier request overwriting a newer one, and
    // against setting state after the component is gone.
    let current = true;

    loadRef
      .current()
      .then((result) => {
        if (!current) return;
        // undefined means "the API had nothing to say" — keep the fallback.
        // null is meaningful: the record does not exist. Callers distinguish.
        if (result !== undefined) setData(result);
      })
      .catch((requestError) => {
        if (!current) return;
        setError(requestError);
        if (import.meta.env.DEV) {
          console.warn("[content] falling back to static copy:", requestError.message);
        }
      })
      .finally(() => {
        if (current) setLoading(false);
      });

    return () => {
      current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error };
};

export default usePublicContent;
