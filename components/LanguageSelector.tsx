"use client";

import { type Locale, languages } from "@/i18n/config";
import { usePathname, useRouter } from "@/i18n/routing";
import { ChevronDown, Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";

export default function LanguageSelector() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("Language");
  const [isPending, startTransition] = useTransition();

  return (
    <div className="relative flex items-center rounded-md text-sm text-white transition-colors hover:bg-white/10">
      <Globe
        aria-hidden
        size={18}
        className="pointer-events-none absolute left-3"
      />
      <select
        aria-label={t("select")}
        value={locale}
        disabled={isPending}
        onChange={({ target }) => {
          startTransition(() => {
            router.replace({ pathname }, { locale: target.value as Locale });
          });
        }}
        className="field-sizing-content cursor-pointer appearance-none rounded-md bg-transparent py-2.5 pr-9 pl-9.5 scheme-dark"
      >
        {languages.map(({ code, nativeName }) => (
          <option key={code} value={code}>
            {nativeName}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden
        size={16}
        className="pointer-events-none absolute right-3 opacity-50"
      />
    </div>
  );
}
