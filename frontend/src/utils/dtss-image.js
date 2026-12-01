// all site imagery is served from the existing dtss.in asset folder
const DTSS_ASSET_BASE = "https://dtss.in/";

// builds an absolute url for an image / pdf that lives under dtss.in
// (paths may contain spaces, so they are uri-encoded)
const dtssImage = (path) => `${DTSS_ASSET_BASE}${encodeURI(path)}`;

export default dtssImage;
