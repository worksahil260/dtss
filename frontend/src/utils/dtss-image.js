// Legacy imagery still served from the existing dtss.in asset folder.
//
// THE www MATTERS. The bare domain 302s to www for every path, so
// "https://dtss.in/img/x.jpg" costs an extra round trip on every page load —
// and worse, several social crawlers will not follow a redirect for an
// og:image and simply drop the preview thumbnail. Point straight at the host
// that answers 200.
const DTSS_ASSET_BASE = "https://www.dtss.in/";

// builds an absolute url for an image / pdf that lives under dtss.in
// (paths may contain spaces, so they are uri-encoded)
const dtssImage = (path) => `${DTSS_ASSET_BASE}${encodeURI(path)}`;

export default dtssImage;
