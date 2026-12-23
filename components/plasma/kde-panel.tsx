"use client"

import type { Ref } from "react"

import { cn } from "@/lib/utils"
import { useClock } from "./hooks"
import { Icon, icons } from "./icons"
import "./kde-panel.css"

const { kde, apps } = icons

/** A replica of Aurora's floating KDE Plasma 6 panel (Breeze Dark). */
export type AppWindow = "Dolphin" | "Konsole" | "Bazaar"
export type PanelPopup = "kickoff" | "network" | "power" | "calendar" | null

// Aurora's default panel, from get-aurora-dev/common.
const pinned = [
  ["Firefox", apps.firefox],
  ["Bazaar", apps.bazaar],
  ["Konsole", kde.konsole],
  ["Dolphin", kde.dolphin],
]

export function KdePanel({
  running,
  active,
  onTask,
  onPeek,
  popup,
  onPopup,
  launcherRef,
  networkRef,
  batteryRef,
  clockRef,
}: {
  running: string[]
  active?: string
  onTask: (app: string) => void
  onPeek: () => void
  popup: PanelPopup
  onPopup: (popup: Exclude<PanelPopup, null>) => void
  launcherRef: Ref<HTMLButtonElement>
  networkRef: Ref<HTMLButtonElement>
  batteryRef: Ref<HTMLButtonElement>
  clockRef: Ref<HTMLButtonElement>
}) {
  const now = useClock()
  const time = now
    ? now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
    : "10:05 PM"
  const date = now
    ? now.toLocaleDateString("en-US", {
        month: "numeric",
        day: "numeric",
        year: "2-digit",
      })
    : "9/29/26"

  return (
    <div className="kde-panel">
      <div className="kde-panel__left">
        <button
          type="button"
          ref={launcherRef}
          className="kde-btn kde-btn--launcher"
          aria-label="Application launcher"
          aria-expanded={popup === "kickoff"}
          onClick={() => {
            onPopup("kickoff")
          }}
        >
          <Icon src={kde.launcher} className="size-7" />
        </button>
        {pinned.map(([name, icon]) => (
          <button
            type="button"
            key={name}
            className={cn(
              "kde-btn",
              running.includes(name) && "kde-btn--open",
              name === active && "kde-btn--active"
            )}
            aria-label={name}
            aria-pressed={name === active}
            onClick={() => {
              onTask(name)
            }}
          >
            <Icon src={icon} className="size-7" />
          </button>
        ))}
      </div>

      <div className="kde-panel__right">
        <div className="kde-tray">
          {kde.tray.map((src) => (
            <Icon key={src} src={src} className="size-[22px]" />
          ))}
          <button
            type="button"
            ref={networkRef}
            className="kde-tray-btn"
            aria-label="Networks"
            aria-expanded={popup === "network"}
            onClick={() => {
              onPopup("network")
            }}
          >
            <Icon src={kde.network} className="size-[22px]" />
          </button>
          <button
            type="button"
            ref={batteryRef}
            className="kde-tray-btn"
            aria-label="Power and Battery"
            aria-expanded={popup === "power"}
            onClick={() => {
              onPopup("power")
            }}
          >
            <Icon src={kde.battery} className="size-[22px]" />
          </button>
          <Icon src={kde.arrowUp} className="size-4" />
        </div>
        <button
          type="button"
          ref={clockRef}
          className="kde-clock"
          aria-label={`Calendar, ${time}`}
          aria-expanded={popup === "calendar"}
          onClick={() => {
            onPopup("calendar")
          }}
        >
          <span className="text-[15px]">{time}</span>
          <span className="text-[12.5px] opacity-90">{date}</span>
        </button>
        <button
          type="button"
          className="kde-btn kde-btn--sm kde-peek"
          aria-label="Peek at desktop"
          onClick={onPeek}
        >
          <Icon src={kde.peek} className="size-[22px]" />
        </button>
      </div>
    </div>
  )
}
