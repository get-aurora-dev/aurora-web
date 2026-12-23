"use client";

import { WhenNear } from "@/components/motion";
import { BreezeWindow } from "@/components/plasma/breeze-window";
import { Icon, icons } from "@/components/plasma/icons";
import SpotlightCard from "@/components/SpotlightCard";
import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  Check,
  CodeXml,
  Cpu,
  RefreshCw,
  RotateCcw,
  WandSparkles,
} from "lucide-react";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import type { ReactNode } from "react";

const { kde } = icons;

const BazaarWindow = dynamic(() =>
  import("@/components/plasma/bazaar-window").then((m) => m.BazaarWindow),
);

/** Pure illustration: the text next to it says the same. */
function Window({
  title,
  icon,
  children,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <BreezeWindow aria-hidden title={title} icon={icon}>
      <div className="flex flex-col gap-3 p-4 select-none md:p-6">
        {children}
      </div>
    </BreezeWindow>
  );
}

const rowStyle = "flex items-center gap-3 rounded-lg bg-white/5 p-3";

function UpdatesWindow() {
  return (
    <Window title="Updates" icon={<RefreshCw className="size-4" />}>
      <strong>Everything is up to date</strong>
      {[
        ["Aurora", "Ready for next restart"],
        ["Apps", "Updated in the background"],
        ["Homebrew", "Up to date"],
        ["Firmware", "Up to date"],
      ].map(([name, status]) => (
        <div key={name} className={rowStyle}>
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#27ae60]">
            <Check className="size-3" strokeWidth={3} />
          </span>
          <span className="flex-1">{name}</span>
          <span className="text-right text-sm text-zinc-400">{status}</span>
        </div>
      ))}
    </Window>
  );
}

function RollbackWindow() {
  return (
    <Window title="Boot Menu" icon={<RotateCcw className="size-4" />}>
      <div className={rowStyle}>
        <span className="flex-1">
          Aurora
          <span className="block text-sm text-zinc-400">This week</span>
        </span>
      </div>
      <div
        className={cn(rowStyle, "bg-aurora-blue/15 ring-1 ring-aurora-blue/60")}
      >
        <span className="flex-1">
          Aurora
          <span className="block text-sm text-zinc-400">Last week</span>
        </span>
        <span className="flex items-center gap-1.5 rounded-full bg-aurora-blue px-3 py-1 text-sm font-semibold text-gray-950">
          <RotateCcw className="size-3.5" /> Go back
        </span>
      </div>
      <div className={rowStyle}>
        <Icon src={kde.places.home} className="size-8" />
        <span className="flex-1">Your files</span>
        <span className="text-sm text-zinc-400">Untouched</span>
      </div>
    </Window>
  );
}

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

export default function KeepsWorking() {
  const t = useTranslations("Keeps-Working");

  const features = [
    { id: "updates", window: <UpdatesWindow /> },
    { id: "rollback", window: <RollbackWindow /> },
    {
      id: "apps",
      window: (
        <WhenNear className="h-[36rem] min-w-0">
          <BazaarWindow />
        </WhenNear>
      ),
      href: "https://flathub.org",
    },
  ] as const;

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

      {features.map(({ id, window, ...rest }) => (
        <div
          key={id}
          className={cn(
            "group grid w-full items-center gap-8 lg:gap-20",
            id === "apps" ? "lg:grid-cols-[2fr_1fr]" : "lg:grid-cols-2",
          )}
        >
          <div className="lg:group-even:order-last">
            <h3 className="text-3xl font-bold text-balance lg:text-5xl">
              {t(`${id}-title`)}
            </h3>
            <p className="mt-4 text-xl leading-relaxed text-zinc-300">
              {t(`${id}-text`)}
            </p>
            {"href" in rest && (
              <TextLink href={rest.href}>{t(`${id}-link`)}</TextLink>
            )}
          </div>
          {window}
        </div>
      ))}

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
