import { cn } from "@/lib/utils";
import { type PropsWithChildren, useRef } from "react";

interface SpotlightCardProps extends PropsWithChildren {
  className?: string;
  spotlightColor?: `rgba(${number}, ${number}, ${number}, ${number})`;
}

/** A card with a soft light following the pointer, without re-rendering. */
export default function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(255, 255, 255, 0.25)",
}: SpotlightCardProps) {
  const light = useRef<HTMLDivElement>(null);

  return (
    <div
      onMouseMove={({ currentTarget, clientX, clientY }) => {
        const { left, top } = currentTarget.getBoundingClientRect();
        light.current?.style.setProperty("--x", `${clientX - left}px`);
        light.current?.style.setProperty("--y", `${clientY - top}px`);
      }}
      className={cn(
        "group/spotlight relative overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900 p-8",
        className,
      )}
    >
      <div
        ref={light}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-focus-within/spotlight:opacity-60 group-hover/spotlight:opacity-60"
        style={{
          background: `radial-gradient(circle at var(--x, 50%) var(--y, 50%), ${spotlightColor}, transparent 80%)`,
        }}
      />
      {children}
    </div>
  );
}
