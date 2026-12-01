import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// splits "3,500+" into { number: 3500, decimals: 0, suffix: "+", grouped: true }
const parseStat = (value) => {
  const match = String(value).match(/^([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const raw = match[1];
  const number = Number(raw.replace(/,/g, ""));
  if (Number.isNaN(number)) return null;
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  return { number, decimals, suffix: match[2], grouped: raw.includes(",") };
};

const formatStat = (number, { decimals, grouped }) =>
  grouped
    ? number.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    : number.toFixed(decimals);

// counts a numeric stat up from zero the first time it scrolls into view
const useCountUp = (value, duration = 1400) => {
  const ref = useRef(null);
  const [display, setDisplay] = useState(() => {
    const parsed = parseStat(value);
    return parsed ? formatStat(0, parsed) + parsed.suffix : value;
  });

  useEffect(() => {
    const parsed = parseStat(value);
    const node = ref.current;
    if (!parsed || !node) {
      setDisplay(value);
      return undefined;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return undefined;
    }

    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(formatStat(parsed.number * eased, parsed) + parsed.suffix);
          if (progress < 1) frame = requestAnimationFrame(tick);
          else setDisplay(value);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return { ref, display };
};

const StatItem = ({ value, label, light = false, className }) => {
  const { ref, display } = useCountUp(value);

  return (
    <div ref={ref} className={cn("flex flex-col gap-1", className)}>
      <span className="text-3xl font-semibold tracking-tight tabular-nums md:text-4xl">{display}</span>
      <span className={cn("text-sm", light ? "text-white/60" : "text-ink/60")}>{label}</span>
    </div>
  );
};

export default StatItem;
