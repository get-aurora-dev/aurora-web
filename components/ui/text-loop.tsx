"use client";

import { useAnimating } from "@/components/motion";
import { cn } from "@/lib/utils";
import { Children, type ReactNode, useEffect, useRef, useState } from "react";

/** Shows its children one after another, every two seconds. */
export function TextLoop({
  children,
  className,
}: {
  children: ReactNode[];
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const animating = useAnimating(ref);
  const [index, setIndex] = useState(0);
  const items = Children.toArray(children);

  useEffect(() => {
    if (!animating) return;
    const id = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % items.length);
    }, 2000);
    return () => {
      clearInterval(id);
    };
  }, [animating, items.length]);

  return (
    <div ref={ref} className={cn("whitespace-nowrap", className)}>
      <div
        key={index}
        className="motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in motion-safe:slide-in-from-bottom-5"
      >
        {items[index]}
      </div>
    </div>
  );
}
