"use client";

import SpotlightCard from "@/components/SpotlightCard";
import contributorsCache from "@/data/contributors-cache.json";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

const DOCS = "https://docs.getaurora.dev";
// Three full rows of 13 on wide screens, three of 6 on phones.
const SHOWN = 39;

const people = contributorsCache.repoContributors.filter(
  ({ login }) => !login.includes("[bot]") && !login.startsWith("ubot-"),
);
// Missing in caches written before the script fetched it.
const { activeDevices } = contributorsCache as { activeDevices?: string };

const guides = [
  ["docs-install", "guides/install-guide"],
  ["docs-basics", "guides/basic-usage"],
  ["docs-apps", "guides/software"],
  ["docs-gaming", "guides/gaming"],
  ["docs-fix", "guides/installation-troubleshoot"],
] as const;

const linkStyle =
  "inline-flex items-center gap-1 text-lg font-semibold underline-offset-4 hover:underline";

/** One of the Aurora characters, leaning in from the bottom of a card. */
function Character({ name, className }: { name: string; className: string }) {
  return (
    <img
      src={`/art/characters/small/${name}.webp`}
      alt=""
      loading="lazy"
      className={cn(
        "pointer-events-none absolute w-auto max-w-none drop-shadow-[0_8px_24px_rgb(0_0_0/0.5)] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:-translate-y-3",
        className,
      )}
    />
  );
}

/** A card that is one big link, with a character waiting behind it. */
function Door({
  title,
  text,
  href,
  label,
  color,
  children,
}: {
  title: string;
  text: string;
  href: string;
  label: string;
  color: `rgba(${number}, ${number}, ${number}, ${number})`;
  children: ReactNode;
}) {
  return (
    <SpotlightCard
      className="group h-96 border-zinc-500/40 bg-night text-white has-focus-visible:outline-2 has-focus-visible:outline-aurora-blue"
      spotlightColor={color}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(70% 70% at 85% 100%, ${color}, transparent)`,
        }}
      />
      {children}
      <div className="relative flex h-full flex-col">
        <h3 className="text-3xl font-bold">{title}</h3>
        <p className="mt-3 text-lg leading-relaxed text-zinc-300">{text}</p>
        {/* Stretched over the card's padding, so all of it is the link. */}
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className={cn(
            linkStyle,
            "mt-auto w-fit outline-none after:absolute after:-inset-8",
          )}
        >
          {label} <ArrowUpRight className="size-5" />
        </a>
      </div>
    </SpotlightCard>
  );
}

export default function Community() {
  const t = useTranslations("Community");
  const contributors = useTranslations("Contributors");
  const contributorsPage = useTranslations("Contributors-Page");
  const links = useTranslations("Docs-Community");

  return (
    <section className="flex w-full max-w-(--breakpoint-xl) flex-col items-center gap-12 lg:gap-16">
      <div className="text-center">
        <h2 className="bg-linear-to-r from-aurora-blue to-aurora-lightorange bg-clip-text py-2 text-4xl font-bold text-balance text-transparent lg:text-7xl">
          {contributors("title")}
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-xl text-balance">
          {contributors("subtitle")}
        </p>
      </div>

      <ul className="flex max-w-4xl flex-wrap justify-center gap-2 md:gap-3">
        {people.slice(0, SHOWN).map(({ login, avatar_url, html_url }, i) => (
          <li key={login} className={cn(i >= 18 && "max-md:hidden")}>
            <a
              href={html_url}
              target="_blank"
              rel="noreferrer"
              title={login}
              className="block rounded-full ring-2 ring-white/15 transition-[box-shadow,scale] duration-200 hover:scale-115 hover:ring-aurora-blue focus-visible:ring-aurora-blue focus-visible:outline-none"
            >
              <img
                src={`${avatar_url}&s=112`}
                alt={login}
                width={56}
                height={56}
                loading="lazy"
                className="size-12 rounded-full md:size-14"
              />
            </a>
          </li>
        ))}
        <li className="flex basis-full justify-center pt-4">
          <Link
            href="/contributors"
            className={cn(linkStyle, "text-aurora-blue")}
          >
            {contributors("view-all")} ({people.length})
            <ArrowRight className="size-5" />
          </Link>
        </li>
      </ul>

      <div className="grid w-full gap-6 lg:grid-cols-3">
        <SpotlightCard
          className="group border-zinc-500/40 bg-night text-white lg:col-span-2"
          spotlightColor="rgba(120, 90, 200, 0.25)"
        >
          <div className="absolute inset-0 bg-[radial-gradient(60%_90%_at_90%_100%,rgba(120,90,200,0.35),transparent)]" />
          <Character
            name="scope"
            className="-bottom-32 right-10 h-[27rem] max-md:hidden"
          />
          <div className="relative md:max-w-sm">
            <h3 className="text-3xl font-bold lg:text-4xl">
              {t("docs-title")}
            </h3>
            <p className="mt-3 text-lg leading-relaxed text-zinc-300">
              {t("docs-text")}
            </p>
            <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {guides.map(([key, path]) => (
                <li key={key}>
                  <a
                    href={`${DOCS}/${path}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group/guide flex items-center justify-between py-2.5 text-lg transition-colors hover:text-aurora-blue"
                  >
                    {t(key)}
                    <ArrowRight className="size-5 text-zinc-500 transition-[color,translate] group-hover/guide:translate-x-1 group-hover/guide:text-aurora-blue" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <a
                href={DOCS}
                target="_blank"
                rel="noreferrer"
                className={cn(linkStyle, "text-aurora-blue")}
              >
                {links("read-docs")} <ArrowUpRight className="size-5" />
              </a>
              <a
                href="https://github.com/ublue-os/aurora-docs"
                target="_blank"
                rel="noreferrer"
                className={cn(linkStyle, "text-zinc-300")}
              >
                {links("contribute-docs")} <ArrowUpRight className="size-5" />
              </a>
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard
          className="flex border-zinc-500/40 bg-night text-white"
          spotlightColor="rgba(102, 185, 242, 0.2)"
        >
          <div className="relative flex w-full flex-col items-center justify-center gap-3 py-8 text-center">
            <p className="bg-linear-to-br from-aurora-blue via-aurora-darkblue to-aurora-orangina bg-clip-text text-8xl font-extrabold tracking-tight text-transparent">
              {activeDevices ?? people.length}
            </p>
            <p className="max-w-52 text-xl text-balance">
              {activeDevices
                ? t("devices")
                : contributorsPage("stats-contributors")}
            </p>
            <Link
              href="/contributors#stats"
              className={cn(linkStyle, "mt-4 text-aurora-blue")}
            >
              {t("charts")} <ArrowRight className="size-5" />
            </Link>
          </div>
        </SpotlightCard>

        <Door
          title={t("forum-title")}
          text={t("forum-text")}
          href="https://github.com/ublue-os/aurora/discussions"
          label={links("visit-forums")}
          color="rgba(217, 60, 80, 0.3)"
        >
          <Character name="tina" className="-bottom-40 right-0 h-[22rem]" />
        </Door>
        <Door
          title={t("discord-title")}
          text={t("discord-text")}
          href="https://discord.getaurora.dev"
          label={links("join-discord")}
          color="rgba(70, 100, 230, 0.35)"
        >
          <Character name="phlip" className="-bottom-32 right-4 h-80" />
        </Door>
        <Door
          title={t("build-title")}
          text={t("build-text")}
          href="https://github.com/ublue-os/aurora"
          label={contributorsPage("contribute-github")}
          color="rgba(230, 120, 40, 0.3)"
        >
          <Character
            name="vincent"
            className="-right-10 -bottom-28 h-72 max-sm:-right-14 max-sm:-bottom-20 max-sm:h-60"
          />
        </Door>
      </div>
    </section>
  );
}
