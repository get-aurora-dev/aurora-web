"use client";

import { Check, X } from "lucide-react";
import "./system-tower.css";

const faces = ["front", "back", "left", "right", "top", "bottom"];

type State =
  "waiting" | "landing" | "running" | "idle" | "broken" | "falling" | "sunk";

/** One complete system: a cube that glows while it is the one running. */
function Block({ level, state }: { level: number; state: State }) {
  return (
    <div
      className="tower-block"
      data-state={state}
      style={{ "--level": level } as React.CSSProperties}
    >
      {faces.map((face) => (
        <div key={face} className={`tower-face tower-face--${face}`}>
          {face === "front" && <img src="/aurora-logo-white.svg" alt="" />}
          {face === "right" &&
            (state === "broken" || state === "falling" ? (
              <X strokeWidth={3} />
            ) : (
              <Check strokeWidth={3} />
            ))}
        </div>
      ))}
    </div>
  );
}

/** How long each act lasts: settled, good update, bad update, trouble. */
export const towerPace = (step: number) => [2200, 2400, 1300, 800][step % 4];

/** Whether the scene is currently about rolling back. */
export const isRollingBack = (step: number) => step > 0 && (step % 4) % 3 === 0;

/**
 * Updates land on top of the tower and take over. A bad one falls off again,
 * and the system below it simply carries on. Every fourth step the story
 * starts over, one block further up.
 */
export function SystemTower({ step }: { step: number }) {
  const round = Math.floor(step / 4);
  const act = step % 4;
  const updated = act > 0;

  const systems: [string, number, State][] = [
    [`good-${round}`, 0, updated ? "sunk" : "idle"],
    [`good-${round + 1}`, updated ? 0 : 1, act === 0 ? "running" : "idle"],
    [
      `good-${round + 2}`,
      1,
      act === 0 ? "waiting" : act === 1 ? "landing" : "idle",
    ],
    [`bad-${round}`, 2, act < 2 ? "waiting" : act === 2 ? "landing" : "broken"],
  ];
  if (round > 0 && act === 0) systems.push([`bad-${round - 1}`, 2, "falling"]);

  return (
    <div aria-hidden className="tower">
      <div className="tower__scene">
        {systems.map(([key, level, state]) => (
          <Block key={key} level={level} state={state} />
        ))}
      </div>
    </div>
  );
}
