import { cn } from "@/lib/utils";

const Container = ({ className, children }) => {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 md:px-8", className)}>
      {children}
    </div>
  );
};

export default Container;
