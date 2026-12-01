import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const AccordionItem = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className="border-b border-ink/10">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-6 py-5 text-left"
      >
        <span className="text-base font-semibold md:text-lg">{question}</span>
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-ink/15">
          {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
        </span>
      </button>
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <p className="overflow-hidden text-sm leading-relaxed text-ink/70 md:text-base">
          <span className="block pb-5">{answer}</span>
        </p>
      </div>
    </div>
  );
};

export default AccordionItem;
