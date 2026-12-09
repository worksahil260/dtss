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
// HEIGHT IS CAPPED TO THE VIEWPORT ON DESKTOP. A ratio alone derives height from
// column width, which ignores how much screen there actually is: at 3:4 the
// column is 568px wide and the frame came out 757px tall, overflowing the
// usable height once browser chrome and the taskbar are subtracted.
//
// The cap is in vh rather than rem on purpose. The container maxes out at
// 1280px, so past that width the column stops growing and a fixed rem cap would
// override the ratio at every desktop size, leaving the aspect class decorative.
// A vh cap engages only when the screen is genuinely short: the frame keeps its
// portrait shape on a tall monitor and gives height back on a laptop.
// object-cover handles the crop whenever the cap wins.
//
// The literal strings matter: Tailwind scans source files for class names, so
// these must stay plain strings rather than being assembled at runtime.
export const SIDE_IMAGE_ASPECT = "aspect-[4/3] lg:aspect-[4/5] lg:max-h-[70vh]";

// Framing for a DIAGRAM OR INFOGRAPHIC in that same side slot.
//
// SIDE_IMAGE_ASPECT above crops with object-cover, which is right for
// photography — a face or a machine survives losing its edges. A graphic does
// not: the SIS "market leader" artwork carries a headline across the top and
// six ranking columns out to both margins, so a portrait cover crop clipped
// "A TRUE" and cut the outer columns off entirely.
//
// So: the artwork's own 7:5 ratio (700x500, the house size), object-contain so
// nothing is ever cut, and a white plate because these are drawn on white and
// would otherwise show a seam against a tinted section. No hover zoom either —
// scaling small type just makes it blurry.
export const SIDE_GRAPHIC_FRAME = "aspect-[7/5] w-full object-contain bg-white";
