import CheckList from "@/components/common/check-list";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";

// definition-style list: bold label on the left, copy on the right (mirrors the home technology section).
// an item may carry its own `list` of bullets, rendered underneath the copy.
const ListBlock = ({ eyebrow, title, description, items = [], className }) => {
  return (
    <Section className={className}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <ul className="divide-y divide-ink/10 border-y border-ink/10">
        {items.map((item, index) => (
          <Reveal
            as="li"
            key={item.title}
            delay={index * 50}
            className="grid gap-2 py-6 sm:grid-cols-[220px_1fr] md:py-7"
          >
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <div>
              <p className="text-sm leading-relaxed text-ink/70 md:text-base">{item.description}</p>
              {item.list?.length > 0 && (
                <CheckList items={item.list} columns={item.list.length > 4 ? 2 : 1} className="mt-5" />
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
};

export default ListBlock;
