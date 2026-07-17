"use client";

import * as React from "react";
import { animate, useInView } from "motion/react";

/**
 * Animated number counter. If the value contains non-numeric characters
 * (e.g. "1200+", "99.9%", "24/7"), it renders the label as-is without counting.
 */
export function StatCounter({ value }: { value: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const match = value.match(/^(\d[\d,]*\.?\d*)(.*)$/);
  const numeric = match ? parseFloat(match[1].replace(/,/g, "")) : null;
  const suffix = match ? match[2] : "";
  const decimals = match && match[1].includes(".") ? 1 : 0;

  const [display, setDisplay] = React.useState(numeric === null ? value : "0");

  React.useEffect(() => {
    if (!inView || numeric === null) return;
    const controls = animate(0, numeric, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate(latest) {
        setDisplay(
          latest.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }) + suffix
        );
      },
    });
    return () => controls.stop();
  }, [inView, numeric, suffix, decimals]);

  return <span ref={ref}>{numeric === null ? value : display}</span>;
}
