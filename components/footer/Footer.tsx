"use client";

import { CircleArrowUp, GitMerge, GlobeIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { scrollBehavior } from "@/lib/motion";
import GithubIcon from "../GithubIcon";
import BlueskyIcon from "../icons/bluesky";
import MastodonIcon from "../icons/mastodon";
import Glorp from "./Glorp";
import { MotionToggle } from "../motion";
import { StarsBackground } from "../ui/stars-background";

export default function Footer() {
  const t = useTranslations("Footer");

  const handleScrollUp = () => {
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  };

  return (
    <>
      <footer
        className={
          "relative isolate flex min-h-[30vh] w-full flex-col items-center justify-center gap-4 overflow-hidden bg-gray-950 p-12 text-center text-white lg:p-0"
        }
      >
        {/* Taller than the footer, so the glow is brightest at the page's end. */}
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[130%]">
          <div className="aurora-glow" />
        </div>
        <StarsBackground className="-z-10" />
        <button
          className={"mt-5 flex flex-row items-center justify-center gap-5"}
          onClick={handleScrollUp}
        >
          <CircleArrowUp className={"h-10 w-10"} />
          {t("go-up")}
        </button>
        <MotionToggle className="text-zinc-300 underline-offset-4 hover:underline" />
        <div
          className={
            "flex flex-col items-center justify-center gap-2 p-4 text-xl"
          }
        >
          {t("proudly-built")}{" "}
          <a
            className={"flex flex-row items-center gap-2 font-bold underline"}
            href={"https://universal-blue.org"}
          >
            <img aria-hidden={true} alt={""} src={"/ublue-color.svg"} width={35} height={35} />
            Universal Blue
          </a>
          {t("proudly-built-phrase")}
        </div>
        <a className={"underline underline-offset-4"} href={"https://www.youtube.com/watch?v=K0HSD_i2DvA"}>{t("built-with-love")}</a>
        <div>Logos have been crafted by Delphic Melody (@delphicmelody on Discord) and @zandrro. ❤️</div>
        <div>
          Desktop preview icons from{" "}
          <a className={"underline underline-offset-4"} href={"https://invent.kde.org/frameworks/breeze-icons"}>KDE Breeze</a>{" "}
          (LGPL-3.0),{" "}
          <a className={"underline underline-offset-4"} href={"https://github.com/kolunmi/bazaar"}>Bazaar</a>{" "}
          (GPL-3.0) and{" "}
          <a className={"underline underline-offset-4"} href={"https://flathub.org"}>Flathub</a>.
        </div>
        <div
          className={
            "mb-5 flex w-full flex-col items-center justify-center gap-5 underline underline-offset-4 lg:w-fit lg:flex-row"
          }
        >
          <a
            className={"flex flex-row justify-center items-center gap-1"}
            href={"https://github.com/ublue-os/aurora"}
          >
            <GithubIcon color="#ffffff" /> Aurora GitHub Repository
          </a>

          <a
            className={"flex flex-row justify-center items-center gap-1"}
            href={"https://universal-blue.org"}
          >
            <GlobeIcon />
            Universal Blue Website
          </a>

          <a
            className={"flex flex-row justify-center items-center gap-1"}
            href={"https://github.com/get-aurora-dev/aurora-web"}
          >
            <GitMerge />
            Website Source Code
          </a>

          <a
            className={"flex flex-row justify-center items-center gap-1"}
            href={"https://hachyderm.io/@getaurora"}
            rel={"me noopener"}
          >
            <MastodonIcon />
            Mastodon
          </a>

          <a
            className={"flex flex-row justify-center items-center gap-1"}
            href={"https://bsky.app/profile/getaurora.bsky.social"}
          >
            <BlueskyIcon />
            Bluesky
          </a>
        </div>
        <div className={"mb-3 text-sm italic"}>{t("not-affiliated")}</div>
        <Glorp />
      </footer>
    </>
  );
}
