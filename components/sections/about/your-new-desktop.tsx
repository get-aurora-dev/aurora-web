"use client";

import { PlasmaDesktop } from "@/components/plasma/desktop";
import { useTranslations } from "next-intl";

export default function YourNewDesktop() {
  const t = useTranslations("Your-New-Desktop");

  return (
    <div className="flex w-full max-w-(--breakpoint-2xl) flex-col items-center gap-10">
      <div className="text-center">
        <h2 className="bg-linear-to-br from-aurora-blue to-aurora-orangina bg-clip-text py-2 text-4xl font-bold text-transparent lg:text-7xl">
          {t("title")}
        </h2>
        <p className="mx-auto mt-4 max-w-4xl text-xl">{t("subtitle")}</p>
      </div>
      <PlasmaDesktop />
    </div>
  );
}
