import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import StatItem from "@/components/common/stat-item";
import { numbersSection } from "@/config/home-data";

// "dtss in numbers" — the counters strip that used to sit under the hero
const NumbersSection = () => {
  const { eyebrow, title, description, items } = numbersSection;

  return (
    <Section id="numbers" dark>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <Reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-4">
        {items.map((stat) => (
          <StatItem key={stat.label} {...stat} light className="bg-ink p-6" />
        ))}
      </Reveal>
    </Section>
  );
};

export default NumbersSection;
