import ArrowLink from "./arrow-link";
import SmartLink from "./smart-link";

// card with image on top: used by industries, services and resources
//
// `h-full` matters: these cards are usually wrapped in a <Reveal> that is the
// actual grid item. The grid stretches Reveal to the tallest row, but without
// h-full the card inside only grows to its own content — so a card with two
// lines of copy ends up visibly shorter than its neighbour with three, and the
// "Explore" links sit at different heights across a row.
const ImageCard = ({ image, imageAlt, tag, title, description, linkLabel = "Explore", href = "#" }) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-ink/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_20px_50px_-30px_rgba(11,17,32,0.45)]">
      <SmartLink href={href} className="aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden="true">
        <img
          src={image}
          alt={imageAlt || title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </SmartLink>
      <div className="flex flex-1 flex-col gap-3 p-6">
        {tag && (
          <span className="text-xs font-semibold tracking-[0.15em] uppercase text-brand-dark">
            {tag}
          </span>
        )}
        <h3 className="text-xl font-semibold leading-snug">{title}</h3>
        <p className="text-sm leading-relaxed text-ink/70">{description}</p>
        <ArrowLink href={href} label={linkLabel} className="mt-auto pt-2" />
      </div>
    </article>
  );
};

export default ImageCard;
