// Translates an API record into the shape the public components already expect.
//
// The two differ in one place that matters and several that do not. The API
// exposes the resolved asset as `coverImage` (a VIRTUAL that prefers an
// uploaded file over the legacy URL — see the backend's _content-mixin), while
// every card and hero in this app reads `image`. Renaming here, once, is why
// none of the presentational components had to change.
//
// Everything else — slug, title, tag, readTime, excerpt, sections, sector,
// summary, keyDetails, scope, transformations — is already named identically
// on both sides, because the tables were modelled on this config.

const withImage = (record) =>
  record && {
    ...record,
    image: record.coverImage || record.coverImageUrl || record.image || null,
  };

export const toBlog = withImage;
export const toCaseStudy = withImage;

// The list endpoints answer { currentPage, totalPages, totalCount, data: [] }.
// Returning undefined rather than [] when the payload is not that shape keeps
// usePublicContent on its fallback instead of blanking the page — an empty
// array is indistinguishable from "the API really has nothing".
export const toList = (payload, map = withImage) =>
  Array.isArray(payload?.data) ? payload.data.map(map) : undefined;

// --------------------------------------------------------------------------
// Types whose config shape and API shape genuinely differ
// --------------------------------------------------------------------------

// Gallery. The config groups photos by year with { year, label, images: [{src,
// alt}] }; the API models each year as an album with { year, title, images:
// [{image, altText}] }. The page keys its year tabs off `label` and its <img>
// off `src`, so both are mapped rather than changing five render sites.
export const toGalleryYear = (album) =>
  album && {
    year: String(album.year ?? album.title ?? ""),
    label: album.title || String(album.year ?? ""),
    images: (album.images || []).map((image) => ({
      src: image.image || image.imageUrl,
      alt: image.altText || image.caption || album.title || "",
    })),
  };

// Sampark. `cover` and `file` in the config; `coverImage` and `pdf` on the API
// — both of which are the backend's resolved-asset virtuals, so an uploaded
// PDF wins over the legacy dtss.in URL without the page knowing.
export const toSamparkIssue = (issue) =>
  issue && {
    ...issue,
    cover: issue.coverImage || issue.coverImageUrl || issue.cover || null,
    file: issue.pdf || issue.pdfUrl || issue.file || null,
  };

// Job openings need no mapping at all — title, industry, location and
// experience are named identically on both sides. Declared anyway so every
// page reads the same way and the next field to diverge has an obvious home.
export const toVacancy = (role) => role;
