"use client";

import { BreezeWindow } from "@/components/plasma/breeze-window";
import { Icon, icons } from "@/components/plasma/icons";
import { TextLink } from "@/components/sections/about/keeps-working";
import { cn } from "@/lib/utils";
import {
  Box,
  CodeXml,
  Container,
  FileText,
  FolderSearch,
  LifeBuoy,
  MonitorCog,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";

function Row({
  icon,
  title,
  text,
}: {
  icon: ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-lg bg-white/5 p-3 *:[svg]:size-7 *:[svg]:shrink-0 *:[svg]:text-aurora-blue">
      {icon}
      <span>
        <strong className="block">{title}</strong>
        <span className="text-zinc-400">{text}</span>
      </span>
    </div>
  );
}

// One real command each (see docs.getaurora.dev), then what you get from it.
const tabs = [
  {
    id: "code",
    cmd: "ujust devmode",
    docs: "https://docs.getaurora.dev/dx/aurora-dx-intro",
    result: [
      <Row key="1" icon={<CodeXml />} title="VS Code" text="Write your code" />,
      <Row
        key="2"
        icon={<Container />}
        title="Docker and Podman"
        text="Run it anywhere"
      />,
      <Row
        key="3"
        icon={<MonitorCog />}
        title="Virtual machines"
        text="A computer in your computer"
      />,
    ],
  },
  {
    id: "experiment",
    cmd: "distrobox create --image ubuntu playground",
    docs: "https://docs.getaurora.dev/dx/aurora-dx-intro",
    result: [
      <Row
        key="1"
        icon={<img src="/aurora-logo.svg" alt="" className="size-7 shrink-0" />}
        title="Your Aurora"
        text="Stays just the way it is"
      />,
      <div
        key="2"
        className="rounded-lg border-2 border-dashed border-aurora-lightorange/60 p-1"
      >
        <Row
          icon={<Box />}
          title="Playground"
          text="Ubuntu, for trying things"
        />
      </div>,
    ],
  },
  {
    id: "tools",
    cmd: "brew install fzf bat tlrc",
    docs: "https://docs.getaurora.dev/guides/software",
    result: [
      <Row
        key="1"
        icon={<FolderSearch />}
        title="fzf"
        text="Find any file in a blink"
      />,
      <Row
        key="2"
        icon={<FileText />}
        title="bat"
        text="Read files in full color"
      />,
      <Row
        key="3"
        icon={<LifeBuoy />}
        title="tlrc"
        text="Help pages that get to the point"
      />,
    ],
  },
  {
    id: "ai",
    cmd: "ramalama run llama3.2",
    docs: "https://docs.getaurora.dev/guides/local-ai",
    result: [
      <p
        key="1"
        className="ml-auto w-fit rounded-2xl rounded-br-sm bg-aurora-darkblue px-4 py-2.5"
      >
        Why is the sky blue?
      </p>,
      <p
        key="2"
        className="mr-8 w-fit rounded-2xl rounded-bl-sm bg-white/10 px-4 py-2.5"
      >
        Sunlight bounces around in the air, and blue bounces the most. So blue
        reaches you from everywhere!
      </p>,
      <p
        key="3"
        className="ml-auto w-fit rounded-2xl rounded-br-sm bg-aurora-darkblue px-4 py-2.5"
      >
        And at sunset?
      </p>,
    ],
  },
] as const;

export default function ForDevelopers() {
  const t = useTranslations("Makers");
  const docs = useTranslations("Docs-Community");
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>(tabs[0].id);

  // All tabs share one grid cell, so switching never changes the height.
  const layer = (id: string) =>
    cn("col-start-1 row-start-1", id !== active && "invisible");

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

      <div className="grid w-full items-center gap-8 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <BreezeWindow
          title="Konsole"
          icon={<Icon src={icons.kde.konsole} className="size-4" />}
        >
          <div
            role="group"
            aria-label={t("title")}
            className="flex border-b border-black/40 bg-[#292c30]"
          >
            {tabs.map(({ id }) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === active}
                onClick={() => setActive(id)}
                className="flex-1 border-t-2 border-transparent px-1 py-3 whitespace-nowrap text-zinc-300 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-aurora-blue aria-pressed:border-aurora-blue aria-pressed:bg-[#121212] aria-pressed:text-white"
              >
                {t(`${id}-tab`)}
              </button>
            ))}
          </div>
          <div className="grid bg-[#121212] p-4 md:p-6">
            {tabs.map(({ id, cmd, result }) => (
              <div key={id} className={cn("space-y-3", layer(id))}>
                <p className="mb-5 font-mono wrap-anywhere md:text-lg">
                  <span aria-hidden className="text-[#4db352] select-none">
                    ❯{" "}
                  </span>
                  {cmd}
                </p>
                {result.map((item, i) => (
                  <div
                    key={item.key}
                    className={cn(
                      id === active &&
                        "motion-safe:animate-in motion-safe:duration-300 motion-safe:fill-mode-both motion-safe:fade-in motion-safe:slide-in-from-bottom-2",
                    )}
                    style={{ animationDelay: `${200 + i * 120}ms` }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </BreezeWindow>

        <div className="grid" aria-live="polite">
          {tabs.map(({ id, docs: href }) => (
            <div key={id} className={layer(id)}>
              <h3 className="text-3xl font-bold text-balance lg:text-4xl">
                {t(`${id}-title`)}
              </h3>
              <p className="mt-4 text-xl leading-relaxed text-zinc-300">
                {t(`${id}-text`)}
              </p>
              <TextLink href={href}>{docs("read-docs")}</TextLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
