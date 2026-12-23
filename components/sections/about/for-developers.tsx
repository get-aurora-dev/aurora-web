"use client";

import { useMotionOff, usePauseOffscreen } from "@/components/motion";
import { TextLink } from "@/components/sections/about/keeps-working";
import {
  MakerTerminal,
  sceneLength,
  type Topic,
} from "@/components/sections/about/maker-terminal";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { type CSSProperties, useRef, useState } from "react";

const topics: { id: Topic; docs: string }[] = [
  { id: "code", docs: "https://docs.getaurora.dev/dx/aurora-dx-intro" },
  { id: "experiment", docs: "https://docs.getaurora.dev/dx/aurora-dx-intro" },
  { id: "tools", docs: "https://docs.getaurora.dev/guides/software" },
  { id: "ai", docs: "https://docs.getaurora.dev/guides/local-ai" },
];

export default function ForDevelopers() {
  const t = useTranslations("Makers");
  const docs = useTranslations("Docs-Community");
  const [active, setActive] = useState(0);
  const [chosen, setChosen] = useState(false);
  const motionOff = useMotionOff();
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref, 0.3);

  // Plays through the topics until the visitor picks one.
  const playing = !chosen && !motionOff;

  return (
    <section className="flex w-full max-w-(--breakpoint-xl) flex-col items-center gap-10 lg:gap-16">
      <div className="text-center">
        <h2 className="bg-linear-to-r from-aurora-blue to-aurora-lightorange bg-clip-text py-2 text-4xl font-bold text-transparent lg:text-7xl">
          {t("title")}
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-xl text-balance">
          {t("subtitle")}
        </p>
      </div>

      <div
        ref={ref}
        className="grid w-full items-center gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16"
      >
        <div className="min-w-0 lg:order-last">
          <MakerTerminal topic={topics[active].id} />
        </div>

        <div>
          <ul className="space-y-7">
            {topics.map(({ id }, i) => (
              <li key={id} className="group relative pl-6">
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-1 bg-white/10 transition-colors group-hover:bg-white/25"
                >
                  {i === active && (
                    <span
                      className={cn(
                        "block h-full bg-aurora-blue",
                        playing && "maker-progress",
                      )}
                      style={
                        { "--for": `${sceneLength(id)}ms` } as CSSProperties
                      }
                      onAnimationEnd={() => {
                        setActive((i + 1) % topics.length);
                      }}
                    />
                  )}
                </span>
                <h3 className="text-2xl font-bold text-balance">
                  {/* Stretched over the whole item, so all of it can be clicked. */}
                  <button
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => {
                      setActive(i);
                      setChosen(true);
                    }}
                    className="cursor-pointer text-left after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-aurora-blue"
                  >
                    {t(`${id}-title`)}
                  </button>
                </h3>
                <p className="mt-1.5 text-lg leading-relaxed text-zinc-300">
                  {t(`${id}-text`)}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-3 pl-6">
            <TextLink href={topics[active].docs}>{docs("read-docs")}</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
