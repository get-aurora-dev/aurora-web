"use client"

import { useTranslations } from "next-intl"
import dynamic from "next/dynamic"
import { useState, type CSSProperties } from "react"

import { WhenNear } from "@/components/motion"
import { Wallpaper } from "@/components/ui/wallpaper"
import { cn } from "@/lib/utils"
import { notoSans } from "./font"
import "./desktop.css"

const PlasmaShell = dynamic(() => import("./shell").then((m) => m.PlasmaShell))

// Plasma can pick its accent colour from the wallpaper; so does this one.
const wallpapers = [
  { id: "wallpaper-2", title: "Luna", accent: "#8b6cf0" },
  { id: "wallpaper-10", title: "Luminance", accent: "#c04fc4" },
  { id: "wallpaper-5", title: "Globetrotter", accent: "#2fa88f" },
  { id: "wallpaper-6", title: "FallBlues", accent: "#d9742b" },
  { id: "wallpaper-3", title: "Voyage", accent: "#3b7fe0" },
]

/** A small, clickable Plasma desktop with a wallpaper picker below it. */
export function PlasmaDesktop() {
  const t = useTranslations("Plasma-Demo")
  const [wallpaper, setWallpaper] = useState(wallpapers[0])

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div
        className={cn("plasma-desktop", notoSans.className)}
        role="group"
        aria-label={t("label")}
        style={{ "--plasma-accent": wallpaper.accent } as CSSProperties}
      >
        <Wallpaper id={wallpaper.id} className="plasma-desktop__wallpaper" />
        <WhenNear className="absolute inset-0">
          <PlasmaShell wallpapers={wallpapers} onWallpaper={setWallpaper} />
        </WhenNear>
      </div>

      <p className="text-center text-lg text-zinc-300">{t("hint")}</p>
      <fieldset
        aria-label={t("wallpaper")}
        className="flex min-w-0 flex-wrap justify-center gap-3"
      >
        {wallpapers.map((w) => (
          <button
            key={w.id}
            type="button"
            aria-label={w.title}
            aria-pressed={w === wallpaper}
            title={w.title}
            onClick={() => {
              setWallpaper(w)
            }}
            className="overflow-hidden rounded-lg border-2 border-white/15 transition-colors hover:border-white/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-pressed:border-aurora-blue"
          >
            <img
              src={`/art/wallpapers/thumbs/${w.id}.webp`}
              alt=""
              loading="lazy"
              className="aspect-video w-20 object-cover md:w-32"
            />
          </button>
        ))}
      </fieldset>
    </div>
  )
}
