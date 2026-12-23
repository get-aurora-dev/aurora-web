"use client";

import { usePauseOffscreen } from "@/components/motion";
import { useRef } from "react";
import "./glorp.css";

// One line per act of the animation in glorp.css; the first closes the loop.
const lines = [
  "Deploying Linux to your machine, please wait...",
  "The penguin is putting up a fight...",
  "Linux deployed. *burp*",
  "Oops, wrong machine. Rolling back...",
  "Hey! Come back here!",
  "Deploying Linux to your machine, please wait...",
];

/** Glorp tries to deploy a penguin. It does not go well. */
export default function Glorp() {
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);

  return (
    <div ref={ref} className="glorp">
      <div className="glorp__status">
        <div className="glorp__lines">
          {lines.map((line, i) => (
            <p key={i} aria-hidden={i > 0}>
              {line}
            </p>
          ))}
        </div>
      </div>
      <div
        role="img"
        aria-label="Linux being sucked up by an alien ship"
        className="glorp__scene"
      >
        <svg aria-hidden viewBox="0 0 900 900" className="glorp__ship">
          <defs>
            {/* Runs square to the beam's slanted end, so all of it fades out. */}
            <linearGradient
              id="glorp-beam"
              gradientUnits="userSpaceOnUse"
              x1="340"
              y1="477"
              x2="260"
              y2="807"
            >
              <stop offset="0" stopColor="#4dfaff" stopOpacity="0.75" />
              <stop offset="1" stopColor="#4dfaff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            className="glorp__beam"
            d="M290 430 505 490 435 850 85 765z"
            fill="url(#glorp-beam)"
          />
        </svg>
        <img src="/glorp-penguin.webp" alt="" className="glorp__penguin" />
        <img src="/glorp-ship.webp" alt="" className="glorp__ship" />
      </div>
    </div>
  );
}
