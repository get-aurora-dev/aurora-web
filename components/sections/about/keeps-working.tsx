"use client";

import { useStep, WhenNear } from "@/components/motion";
import {
  isRollingBack,
  SystemTower,
  towerPace,
} from "@/components/sections/about/system-tower";
import SpotlightCard from "@/components/SpotlightCard";
import { cn } from "@/lib/utils";
import { ArrowUpRight, CodeXml, Cpu, Heart, WandSparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import type { ReactNode } from "react";

const BazaarWindow = dynamic(() =>
  import("@/components/plasma/bazaar-window").then((m) => m.BazaarWindow),
);

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="mt-4 inline-flex items-center gap-1 text-lg font-semibold text-aurora-blue underline-offset-4 hover:underline"
    >
      {children} <ArrowUpRight className="size-5" />
    </a>
  );
}

/** The tower acts out both texts; the one it is showing lights up. */
function Updates() {
  const t = useTranslations("Keeps-Working");
  const [ref, step] = useStep(4000, towerPace);
  const active = isRollingBack(step) ? "rollback" : "updates";

  return (
    <div
      ref={ref}
      className="grid w-full items-center gap-8 lg:grid-cols-2 lg:gap-20"
    >
      <SystemTower step={step} />
      <div className="space-y-10">
        {(["updates", "rollback"] as const).map((id) => (
          <div
            key={id}
            className={cn(
              "border-l-4 pl-6 transition-colors duration-700",
              id !== active && "border-white/10",
              id === active &&
                (id === "updates"
                  ? "border-aurora-blue"
                  : "border-aurora-lightorange"),
            )}
          >
            <h3 className="text-3xl font-bold text-balance lg:text-4xl">
              {t(`${id}-title`)}
            </h3>
            <p className="mt-3 text-xl leading-relaxed text-zinc-300">
              {t(`${id}-text`)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function KeepsWorking() {
  const t = useTranslations("Keeps-Working");

  const extras = [
    { id: "hardware", icon: Cpu },
    { id: "helpers", icon: WandSparkles },
    { id: "open", icon: CodeXml, href: "https://github.com/ublue-os/aurora" },
  ] as const;

  return (
    <section className="flex w-full max-w-(--breakpoint-xl) flex-col items-center gap-16 lg:gap-28">
      <div className="text-center">
        <h2 className="bg-linear-to-r from-aurora-blue to-aurora-lightorange bg-clip-text py-2 text-4xl font-bold text-transparent lg:text-7xl">
          {t("title")}
        </h2>
        <p className="mt-4 text-xl text-balance">{t("subtitle")}</p>
      </div>

      <Updates />

      <div className="grid w-full items-center gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div>
          <h3 className="text-3xl font-bold text-balance lg:text-5xl">
            {t("apps-title")}
          </h3>
          <p className="mt-4 text-xl leading-relaxed text-zinc-300">
            {t.rich("apps-text", {
              flathub: (name) => (
                <a
                  href="https://flathub.org"
                  target="_blank"
                  rel="noreferrer"
                  className="text-aurora-blue underline underline-offset-4 hover:no-underline"
                >
                  {name}
                </a>
              ),
            })}
          </p>
          <div className="mt-6 flex flex-col gap-3 text-lg font-bold">
            <a
              href="https://ko-fi.com/kolunmi"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 rounded-2xl bg-aurora-blue p-3 text-gray-950 transition-colors hover:bg-aurora-blue/85"
            >
              <Heart className="size-5 fill-current" /> {t("apps-donate")}
            </a>
            <a
              href="https://usebazaar.org/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 rounded-2xl border border-aurora-blue p-3 transition-colors hover:bg-aurora-blue/10"
            >
              {t("apps-discover")} <ArrowUpRight className="size-5" />
            </a>
          </div>
        </div>
        <WhenNear className="h-[36rem] min-w-0">
          <BazaarWindow />
        </WhenNear>
      </div>

      <div className="grid w-full gap-6 lg:grid-cols-3">
        {extras.map(({ id, icon: ExtraIcon, ...rest }) => (
          <SpotlightCard
            key={id}
            className="border-zinc-500/40 bg-night text-white"
            spotlightColor="rgba(102, 185, 242, 0.2)"
          >
            <ExtraIcon aria-hidden className="mb-4 size-8 text-aurora-blue" />
            <h3 className="mb-2 text-2xl font-semibold">{t(`${id}-title`)}</h3>
            <p className="text-lg leading-relaxed text-zinc-300">
              {t(`${id}-text`)}
            </p>
            {"href" in rest && (
              <TextLink href={rest.href}>{t(`${id}-link`)}</TextLink>
            )}
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
