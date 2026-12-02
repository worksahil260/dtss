// Builds a URL for an image shipped in the build, under public/images.
//
// Why not a plain "/images/..." string: the site is deployed under a sub-path
// (/dtss/demo/ today, possibly / later), and a root-relative path would 404
// everywhere except the domain root. BASE_URL comes from `base` in
// vite.config.js, so these follow the deployment wherever it moves.
//
// Use this for the real DTSS photography. dtssImage() still exists for the
// assets that remain on dtss.in — service icons, client logo strips and the
// compliance PDFs.
const siteImage = (path) => `${import.meta.env.BASE_URL}images/${path}`;

export default siteImage;
