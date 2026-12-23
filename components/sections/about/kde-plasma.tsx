"use client";

import KDELogo from "@/components/icons/kde";
import { RiseIn, usePauseOffscreen, WhenNear } from "@/components/motion";
import { TextLink } from "@/components/sections/about/keeps-working";
import SpotlightCard from "@/components/SpotlightCard";
import { ArrowUpRight, Heart, Trees } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { type ReactNode, useRef } from "react";

// The animated scenes load when the visitor gets near them.
const scenes = () => import("@/components/sections/about/kde-scenes");
const CustomizeScene = dynamic(() => scenes().then((m) => m.CustomizeScene));
const KRunnerScene = dynamic(() => scenes().then((m) => m.KRunnerScene));
const TilingScene = dynamic(() => scenes().then((m) => m.TilingScene));
const ConnectScene = dynamic(() => scenes().then((m) => m.ConnectScene));
const AppsScene = dynamic(() => scenes().then((m) => m.AppsScene));

function Card({
  title,
  text,
  className,
  link,
  children,
}: {
  title: string;
  text: string;
  className?: string;
  link?: ReactNode;
  children: ReactNode;
}) {
  return (
    <RiseIn className={className}>
      <SpotlightCard
        className="h-full border-zinc-500/40 bg-night text-white"
        spotlightColor="rgba(29, 153, 243, 0.2)"
      >
        <div className="relative flex h-full flex-col gap-6">
          <div className="flex min-h-36 flex-1 items-center justify-center">
            {children}
          </div>
          <div>
            <h3 className="mb-2 text-2xl font-semibold">{title}</h3>
            <p className="text-lg leading-relaxed text-zinc-300">{text}</p>
            {link}
          </div>
        </div>
      </SpotlightCard>
    </RiseIn>
  );
}

export default function KdePlasma() {
  const t = useTranslations("KDE-Plasma");
  const desktop = useTranslations("Your-New-Desktop");
  const locale = useLocale();
  const ref = useRef<HTMLElement>(null);
  usePauseOffscreen(ref);
  const appsUrl = `https://apps.kde.org/${locale === "en" ? "" : `${locale.toLowerCase()}/`}`;

  return (
    <section
      ref={ref}
      className="flex w-full max-w-(--breakpoint-2xl) flex-col items-center gap-10"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <KDELogo size={88} />
        <h2 className="bg-linear-to-r from-[#1d99f3] to-aurora-blue bg-clip-text py-2 text-4xl font-bold text-transparent lg:text-7xl">
          {desktop("kde-title")}
        </h2>
        <p className="max-w-3xl text-balance text-xl">{desktop("kde-text")}</p>
      </div>

      <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-3">
        <Card
          title={t("customize-title")}
          text={t("customize-text")}
          className="lg:col-span-2"
        >
          <WhenNear className="h-60 w-full md:h-80">
            <CustomizeScene />
          </WhenNear>
        </Card>

        <Card title={t("krunner-title")} text={t("krunner-text")}>
          <WhenNear className="flex h-28 w-full items-center justify-center">
            <KRunnerScene />
          </WhenNear>
        </Card>

        <Card title={t("tiling-title")} text={t("tiling-text")}>
          <WhenNear className="flex h-36 w-full justify-center">
            <TilingScene />
          </WhenNear>
        </Card>

        <Card title={t("connect-title")} text={t("connect-text")}>
          <WhenNear className="flex h-20 w-full justify-center">
            <ConnectScene />
          </WhenNear>
        </Card>

        <Card title={desktop("defaults-title")} text={desktop("defaults-text")}>
          <Trees
            aria-hidden
            className="size-20 origin-bottom text-aurora-lightorange motion-safe:animate-[kde-sway_8s_ease-in-out_infinite]"
            strokeWidth={1.25}
          />
        </Card>

        <Card
          title={t("apps-title")}
          text={t("apps-text")}
          className="lg:col-span-2"
          link={<TextLink href={appsUrl}>{t("apps-link")}</TextLink>}
        >
          <WhenNear className="h-32 w-full">
            <AppsScene appsUrl={appsUrl} />
          </WhenNear>
        </Card>

        <Card title={t("support-title")} text={t("support-text")}>
          <div className="flex w-full flex-col gap-3 text-lg font-bold">
            <a
              href="https://kde.org/donate/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 rounded-2xl bg-[#1d99f3] p-3 text-gray-950 transition-colors hover:bg-aurora-blue"
            >
              <Heart className="size-5 fill-current motion-safe:animate-[kde-heartbeat_5s_ease-out_infinite]" />{" "}
              {t("support-donate")}
            </a>
            <a
              href="https://kde.org/plasma-desktop/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 rounded-2xl border border-[#1d99f3] p-3 transition-colors hover:bg-[#1d99f3]/10"
            >
              {t("support-discover")} <ArrowUpRight className="size-5" />
            </a>
          </div>
        </Card>
      </div>
    </section>
  );
}
