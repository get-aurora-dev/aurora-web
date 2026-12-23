"use client";

import { useTranslations } from "next-intl";

const COUNTME =
  "https://raw.githubusercontent.com/ublue-os/countme/refs/heads/main/growth_aurora.svg";

function Chart({
  title,
  src,
  alt,
  href,
  source,
}: {
  title: string;
  src: string;
  alt: string;
  href: string;
  source?: { label: string; href: string };
}) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 md:p-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="text-xl font-semibold">{title}</h3>
        {source && (
          <a
            href={source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-400 transition-colors hover:text-white"
          >
            {source.label}
          </a>
        )}
      </div>
      <a href={href} target="_blank" rel="noopener noreferrer">
        {/* The charts are drawn for light pages. */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full rounded-xl hue-rotate-180 invert"
        />
      </a>
    </div>
  );
}

export default function StatsSection() {
  const t = useTranslations("Stats-Section");
  const activity = useTranslations("Contributors");

  return (
    <section id="stats" className="mb-16 scroll-mt-28 space-y-6">
      <h2 className="mb-8 text-center text-3xl font-bold">{t("title")}</h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <Chart
          title={t("slides.countme.title")}
          alt={t("slides.countme.alt")}
          src={COUNTME}
          href={COUNTME}
          source={{
            label: t("slides.countme.powered-by-label"),
            href: "https://coreos.github.io/rpm-ostree/countme/",
          }}
        />
        <Chart
          title={t("slides.star-history.title")}
          alt={t("slides.star-history.alt")}
          src="https://api.star-history.com/svg?repos=ublue-os/aurora&type=date&legend=top-left"
          href="https://www.star-history.com/#ublue-os/aurora&type=date&legend=top-left"
        />
      </div>
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 md:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h3 className="text-xl font-semibold">
            {activity("repo-activity-title")}
          </h3>
          <a
            href="https://repobeats.axiom.co"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-400 transition-colors hover:text-white"
          >
            {activity("repo-activity-powered-by")}
          </a>
        </div>
        <img
          src="https://repobeats.axiom.co/api/embed/c86e98a6654e55f789375ff210dd4eb95f757906.svg"
          alt={activity("repo-activity-alt")}
          loading="lazy"
          className="w-full rounded-xl"
        />
      </div>
    </section>
  );
}
