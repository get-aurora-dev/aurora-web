"use client"

import { X } from "lucide-react"
import { useTranslations } from "next-intl"
import { useCallback, useRef, useState } from "react"

import { BazaarWindow } from "./bazaar-window"
import { useDismiss } from "./hooks"
import { CalendarPopup } from "./calendar-popup"
import { DolphinWindow } from "./dolphin-window"
import { KdePanel, type AppWindow, type PanelPopup } from "./kde-panel"
import { Kickoff } from "./kickoff"
import { KonsoleWindow } from "./konsole-window"
import { NetworkPopup, PowerPopup } from "./tray-popups"
import { PlasmaWindow } from "./window"
import "./plasma.css"

export type Wallpaper = { id: string; title: string; accent: string }

const appWindows = [
  { app: "Dolphin", width: 780, height: 500, offset: -28 },
  { app: "Konsole", width: 860, height: 540, offset: 0 },
  { app: "Bazaar", width: 920, height: 560, offset: 28 },
] as const

function DemoNotification({
  app,
  onClose,
}: {
  app: string
  onClose: () => void
}) {
  const t = useTranslations("Plasma-Demo")
  const ref = useRef<HTMLDivElement>(null)
  useDismiss(ref, onClose)

  return (
    <div ref={ref} className="plasma-notification" role="status">
      <div className="flex items-center justify-between gap-2">
        <strong>{app}</strong>
        <button
          type="button"
          className="plasma-icon-btn"
          aria-label={t("close")}
          onClick={onClose}
        >
          <X className="size-4" />
        </button>
      </div>
      <p className="mb-3 leading-relaxed">{t("not-here", { app })}</p>
      <a className="plasma-button" href="#download">
        {t("get-aurora")}
      </a>
    </div>
  )
}

/** Everything on the desktop that can be clicked: windows, panel, popups. */
export function PlasmaShell({
  wallpapers,
  onWallpaper,
}: {
  wallpapers: Wallpaper[]
  onWallpaper: (wallpaper: Wallpaper) => void
}) {
  const launcherRef = useRef<HTMLButtonElement>(null)
  const networkRef = useRef<HTMLButtonElement>(null)
  const batteryRef = useRef<HTMLButtonElement>(null)
  const clockRef = useRef<HTMLButtonElement>(null)
  // Open windows from back to front.
  const [stack, setStack] = useState<AppWindow[]>([])
  const [minimized, setMinimized] = useState<AppWindow[]>([])
  const [maximized, setMaximized] = useState<AppWindow[]>([])
  const [peek, setPeek] = useState(false)
  // Counting visits restarts Dolphin when the launcher opens a folder.
  const [place, setPlace] = useState({ folder: "Home", visit: 0 })
  const [popup, setPopup] = useState<PanelPopup>(null)
  const [missingApp, setMissingApp] = useState<string | null>(null)
  const closePopup = useCallback(() => {
    setPopup(null)
  }, [])
  const closeNotification = useCallback(() => {
    setMissingApp(null)
  }, [])

  const visible = stack.filter((app) => !minimized.includes(app))
  const active = peek ? undefined : visible.at(-1)

  const without = (app: AppWindow) => (list: AppWindow[]) =>
    list.filter((other) => other !== app)
  const raise = (app: AppWindow) => {
    setPeek(false)
    setMinimized(without(app))
    if (stack.at(-1) !== app) setStack([...without(app)(stack), app])
  }
  const minimize = (app: AppWindow) => {
    setMinimized([...without(app)(minimized), app])
  }
  const toggleMaximized = (app: AppWindow) => {
    setMaximized(
      maximized.includes(app) ? without(app)(maximized) : [...maximized, app]
    )
  }
  const close = (app: AppWindow) => {
    setStack(without(app))
    setMinimized(without(app))
    setMaximized(without(app))
  }

  const launch = (name: string, folder?: string) => {
    const found = appWindows.find(({ app }) => app === name)
    if (!found) {
      setMissingApp(name)
      return
    }
    if (name === "Dolphin" && (folder || !stack.includes("Dolphin")))
      setPlace({ folder: folder ?? "Home", visit: place.visit + 1 })
    raise(found.app)
  }
  // Like Plasma's task manager: start it, bring it forward or minimize it.
  const onTask = (name: string) => {
    name === active ? minimize(active) : launch(name)
  }

  const content = {
    Dolphin: (
      <DolphinWindow
        key={place.visit}
        place={place.folder}
        wallpapers={wallpapers}
        onWallpaper={onWallpaper}
      />
    ),
    Konsole: (
      <KonsoleWindow
        onClose={() => {
          close("Konsole")
        }}
      />
    ),
    Bazaar: <BazaarWindow />,
  }

  return (
    <div
      className="plasma-shell"
      data-maximized={!peek && visible.some((app) => maximized.includes(app))}
    >
      <div className="plasma-desktop__windows" data-peek={peek}>
        {appWindows.map(
          ({ app, ...size }) =>
            stack.includes(app) && (
              <PlasmaWindow
                key={app}
                title={app}
                {...size}
                z={stack.indexOf(app)}
                active={app === active}
                minimized={minimized.includes(app)}
                maximized={maximized.includes(app)}
                onFocus={() => {
                  raise(app)
                }}
                onMinimize={() => {
                  minimize(app)
                }}
                onMaximize={() => {
                  toggleMaximized(app)
                }}
                onClose={() => {
                  close(app)
                }}
              >
                {content[app]}
              </PlasmaWindow>
            )
        )}
      </div>
      {popup === "kickoff" && (
        <Kickoff
          anchorRef={launcherRef}
          onClose={closePopup}
          onLaunch={launch}
        />
      )}
      {popup === "network" && (
        <NetworkPopup anchorRef={networkRef} onClose={closePopup} />
      )}
      {popup === "power" && (
        <PowerPopup anchorRef={batteryRef} onClose={closePopup} />
      )}
      {popup === "calendar" && (
        <CalendarPopup anchorRef={clockRef} onClose={closePopup} />
      )}
      {missingApp && (
        <DemoNotification app={missingApp} onClose={closeNotification} />
      )}
      <div className="plasma-desktop__panel">
        <KdePanel
          running={stack}
          active={active}
          onTask={onTask}
          onPeek={() => {
            setPeek(!peek)
          }}
          popup={popup}
          onPopup={(p) => {
            setPopup((open) => (open === p ? null : p))
          }}
          launcherRef={launcherRef}
          networkRef={networkRef}
          batteryRef={batteryRef}
          clockRef={clockRef}
        />
      </div>
    </div>
  )
}
