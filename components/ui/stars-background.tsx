import { cn } from "@/lib/utils";

// Left, top and delay of the bright ones.
const bright = [
  [6, 18, 0],
  [14, 62, 2.4],
  [23, 9, 4.1],
  [31, 38, 1.2],
  [42, 78, 3.3],
  [49, 14, 5.2],
  [58, 47, 0.7],
  [66, 6, 2.9],
  [73, 70, 4.6],
  [81, 27, 1.8],
  [89, 54, 3.8],
  [95, 12, 5.6],
];

/** A tiled starry sky. `twinkle` adds a few bright ones that come and go. */
export function StarsBackground({
  className,
  twinkle = false,
}: {
  className?: string;
  twinkle?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn("stars pointer-events-none absolute inset-0", className)}
    >
      {twinkle &&
        bright.map(([left, top, delay]) => (
          <span
            key={left}
            className="star"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              animationDelay: `-${delay}s`,
            }}
          />
        ))}
    </div>
  );
}
