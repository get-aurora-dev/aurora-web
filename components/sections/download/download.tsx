"use client";

import { BreezeWindow } from "@/components/plasma/breeze-window";
import { Wallpaper } from "@/components/ui/wallpaper";
import { getImageName } from "@/lib/utils/download";
import {
  CheckCircle2,
  Cpu,
  HardDriveDownload,
  ShieldCheck,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { type ReactNode, type RefObject, useState } from "react";

type GPU = "mesa" | "nvidia" | "";

export default function DownloadAurora({
  downloadRef,
}: {
  downloadRef: RefObject<any>;
}) {
  const [primaryGPU, setPrimaryGPU] = useState<GPU>("");
  const imageName = getImageName(false, primaryGPU, "");
  const t = useTranslations("Download-Component");
  const steps = useTranslations("Install-Steps");

  return (
    <div
      ref={downloadRef}
      id="download"
      className="w-full max-w-(--breakpoint-2xl) scroll-mt-4"
    >
      <BreezeWindow
        title={t("title")}
        icon={<img src="/aurora-logo-white.svg" alt="" className="size-4" />}
      >
        <div className="relative text-base">
          <Wallpaper
            id="wallpaper-5"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-gray-950/50 via-gray-950/70 to-gray-950/95" />

          <div className="relative mx-auto flex max-w-5xl flex-col gap-10 px-4 py-16 md:px-10 lg:py-28">
            <div className="text-center">
              <h2 className="py-2 text-4xl font-bold lg:text-7xl">
                {t("title")}
              </h2>
              <p className="mx-auto mt-3 max-w-3xl text-xl text-balance text-zinc-200">
                {t("gpu-description")}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <GPUCard
                selected={primaryGPU === "mesa"}
                onClick={() => {
                  setPrimaryGPU("mesa");
                }}
                title={t("intel-amd")}
              />
              <GPUCard
                selected={primaryGPU === "nvidia"}
                onClick={() => {
                  setPrimaryGPU("nvidia");
                }}
                title={t("nvidia")}
              />
            </div>

            {primaryGPU ? (
              <div className="space-y-4">
                <DownloadButtons imageName={imageName} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <InfoPanel title={t("developer-mode")}>
                    {t("run")}{" "}
                    <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-aurora-blue">
                      ujust devmode
                    </code>{" "}
                    {t("run-after-install")}{" "}
                    <a
                      href="https://docs.getaurora.dev/dx/aurora-dx-intro"
                      className="text-aurora-blue underline underline-offset-2 hover:text-white"
                    >
                      {t("learn-more")}
                    </a>
                  </InfoPanel>
                  <InfoPanel title={t("rebasing")}>
                    {t.rich("image-name-will-be", {
                      name: imageName.replace("-stable", ":stable"),
                      bold: (chunks) => (
                        <strong className="font-semibold text-white">
                          {chunks}
                        </strong>
                      ),
                    })}
                  </InfoPanel>
                </div>
              </div>
            ) : (
              <p className="text-center text-lg text-zinc-200">
                {t("choose-gpu")}
              </p>
            )}

            <ol className="grid gap-8 border-t border-white/15 pt-10 md:grid-cols-3">
              <Step number={1} title={steps("download-title")}>
                {steps("download-text")}
              </Step>
              <Step number={2} title={steps("flash-title")}>
                {t("recommend-using")}{" "}
                <a
                  className="font-semibold text-aurora-blue underline underline-offset-2 transition-colors hover:text-white"
                  href="https://fedoraproject.org/workstation/download"
                >
                  {t("fedora-image-writer")}
                </a>{" "}
                {t("create-usb")}
              </Step>
              <Step number={3} title={steps("boot-title")}>
                {steps("boot-text")}
              </Step>
            </ol>
          </div>
        </div>
      </BreezeWindow>
    </div>
  );
}

function Step({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span
        aria-hidden
        className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15 text-lg font-bold"
      >
        {number}
      </span>
      <div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-1 leading-relaxed text-zinc-300">{children}</p>
      </div>
    </li>
  );
}

function GPUCard({
  selected,
  onClick,
  title,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex w-full items-center gap-4 rounded-2xl border-2 p-6 text-left backdrop-blur-xl transition-colors md:p-8 ${
        selected
          ? "border-aurora-blue bg-aurora-darkblue/50"
          : "border-white/20 bg-gray-950/60 hover:border-white/50"
      }`}
    >
      <Cpu className="size-9 shrink-0 text-aurora-blue" />
      <span className="flex-1 text-xl font-semibold text-white md:text-2xl">
        {title}
      </span>
      <CheckCircle2
        className={`size-7 shrink-0 text-aurora-blue ${selected ? "" : "invisible"}`}
      />
    </button>
  );
}

function InfoPanel({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-white/15 bg-gray-950/60 p-4 backdrop-blur-xl">
      <p className="mb-1.5 font-semibold text-white">{title}</p>
      <p className="text-sm leading-relaxed text-zinc-300">{children}</p>
    </div>
  );
}

function DownloadButtons({ imageName }: { imageName: string }) {
  const downloadLink = `https://dl.getaurora.dev/${imageName}-x86_64.iso`;
  const checksumLink = `https://dl.getaurora.dev/${imageName}-x86_64.iso-CHECKSUM`;
  const t = useTranslations("Download-Component");

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <a
        href={downloadLink}
        className="group flex items-center justify-center gap-3 rounded-xl border border-none bg-linear-to-r from-aurora-blue via-aurora-darkblue to-aurora-orangina px-6 py-5 font-semibold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] hover:shadow-xl hover:shadow-aurora-darkblue/30"
      >
        <HardDriveDownload className="h-5 w-5 shrink-0 transition-transform group-hover:scale-110" />
        <span>{t("download-iso")}</span>
      </a>

      <a
        href={checksumLink}
        className="group flex items-center justify-center gap-3 rounded-xl border border-white/20 bg-gray-950/60 px-6 py-5 font-semibold text-zinc-300 shadow-lg transition-all duration-200 hover:scale-[1.02] hover:border-zinc-500 hover:text-white hover:shadow-xl"
      >
        <ShieldCheck className="h-5 w-5 shrink-0 text-zinc-400 transition-transform group-hover:scale-110 group-hover:text-white" />
        <span>{t("checksum")}</span>
      </a>
    </div>
  );
}
