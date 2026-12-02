// Turns a site_images `resolved` value into a URL the browser can actually load.
//
// The column holds three different shapes, and each needs a different base:
//
//   "https://dtss.in/img/x.jpg"   an absolute URL — artwork still hosted on the
//                                 old site. Already loadable, pass it through.
//
//   "images/industries/x.jpg"     a default that ships in the build, stored
//                                 WITHOUT a leading slash on purpose: the site
//                                 is deployed under a sub-path (/dtss/demo/
//                                 today) and the database must not hard-code
//                                 it, or moving the deployment would break
//                                 every row. The frontend knows its own base,
//                                 so it is the right place to add it.
//
//   "/dtss/api/v1/files/7/raw"    an uploaded override, served by the API. The
//                                 path is root-relative to the *backend*, which
//                                 in development is a different origin
//                                 (:3000) from the frontend (:5173). Resolving
//                                 it against the page would ask Vite for a file
//                                 only Express can serve.
//
// Without this, a relative default resolves against the current directory —
// from /dtss/demo/admin/site-images that becomes /dtss/demo/admin/images/...
// and 404s, which is why the admin thumbnails need it most.
const apiOrigin = (() => {
  try {
    return new URL(import.meta.env.VITE_API_URL, window.location.origin).origin;
  } catch {
    // VITE_API_URL missing or malformed — same-origin is the safest guess, and
    // the API calls themselves will have failed long before an image does.
    return window.location.origin;
  }
})();

const resolveImageUrl = (value) => {
  if (!value) return null;
  if (/^(https?:)?\/\//i.test(value) || value.startsWith("data:")) return value;
  if (value.startsWith("/")) return `${apiOrigin}${value}`;
  return `${import.meta.env.BASE_URL}${value}`;
};

export default resolveImageUrl;
