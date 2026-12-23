"use client";

import type { CSSProperties } from "react";

const random = (min: number, max: number) => min + Math.random() * (max - min);

/** One shooting star; every round it starts from somewhere else. */
export function ShootingStars() {
  return (
    <span
      aria-hidden
      className="shooting-star"
      style={
        { "--x": "15%", "--y": "20%", "--angle": "25deg" } as CSSProperties
      }
      onAnimationIteration={({ currentTarget: { style } }) => {
        const left = Math.random() < 0.5;
        style.setProperty("--x", `${left ? random(0, 40) : random(60, 95)}%`);
        style.setProperty("--y", `${random(5, 45)}%`);
        style.setProperty(
          "--angle",
          `${left ? random(15, 45) : random(135, 165)}deg`,
        );
      }}
    />
  );
}
