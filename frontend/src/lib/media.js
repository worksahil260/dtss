// Aspect ratio for the side image in the two-column "copy + image" layout.
//
// Used by the intro block (industry, service and IFM overview sections), the
// homepage about / FAQ / SIS Group sections, and the alternating feature rows.
// Defined once so the ratio can be changed site-wide in a single edit instead
// of hunting through five components.
//
// PORTRAIT ON DESKTOP, LANDSCAPE BELOW IT.
//
// The portrait frame exists to sit beside a column of text. Below `lg` the grid
// collapses to one column, so there is no side image any more — the photo
// stacks above the copy, and a full-width portrait then runs to 55% of a phone
// screen before the reader reaches a single word. Landscape keeps it to about
// 250px there.
//
// NOTE ON CROPPING: the supplied photography is 700x500 (landscape) and these
// frames use object-cover, so the portrait crop keeps roughly the middle 54% of
// each image. Centre-weighted shots survive this well; a photo whose subject
// sits off to one side would need re-cropping, or a portrait original.
//
// The literal strings matter: Tailwind scans source files for class names, so
// these must stay plain strings rather than being assembled at runtime.
export const SIDE_IMAGE_ASPECT = "aspect-[4/3] lg:aspect-[3/4]";
