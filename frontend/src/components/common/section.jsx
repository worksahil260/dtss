import { cn } from "@/lib/utils";
import Container from "./container";

// page section wrapper: consistent vertical rhythm + optional dark theme
const Section = ({ id, dark = false, className, children }) => {
  return (
    <section
      id={id}
      className={cn(
        "py-16 md:py-24",
        dark ? "bg-ink text-white" : "bg-white text-ink",
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
};

export default Section;
