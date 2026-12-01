import { useState } from "react";
import { ChevronDown, Download, FileText } from "lucide-react";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import { cn } from "@/lib/utils";

// accordion of document groups; each file opens the pdf hosted on dtss.in
const DocumentsBlock = ({ eyebrow, title, description, groups = [], className }) => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section className={cn("border-t border-ink/10", className)}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <Reveal className="divide-y divide-ink/10 rounded-xl border border-ink/10 bg-white">
        {groups.map((group, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={group.title}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
              >
                <span className="flex items-center gap-3 text-base font-semibold md:text-lg">
                  <FileText className="size-4 text-brand-dark" />
                  {group.title}
                  <span className="text-xs font-medium text-ink/45">({group.files.length})</span>
                </span>
                <ChevronDown className={cn("size-4 shrink-0 transition-transform", isOpen && "rotate-180")} />
              </button>
              <div
                className={cn(
                  "grid transition-[grid-template-rows] duration-300",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden">
                  <ul className="grid gap-2 px-6 pb-5 sm:grid-cols-2">
                    {group.files.map((file) => (
                      <li key={file.label}>
                        <a
                          href={file.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group/file flex items-center justify-between gap-3 rounded-lg border border-ink/10 bg-neutral-50 px-4 py-3 text-sm font-medium transition-colors hover:border-brand hover:bg-brand/10"
                        >
                          {file.label}
                          <Download className="size-4 shrink-0 text-ink/40 transition-colors group-hover/file:text-brand-dark" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </Reveal>
    </Section>
  );
};

export default DocumentsBlock;
