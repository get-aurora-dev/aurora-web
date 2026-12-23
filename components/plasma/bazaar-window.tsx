"use client"

import {
  BadgeCheck,
  ChevronLeft,
  CircleCheck,
  Compass,
  LibraryBig,
  Menu,
  Search,
  Star,
  Trash2,
} from "lucide-react"
import { useContext, useState } from "react"

import apps from "@/data/bazaar.json"
import { cn } from "@/lib/utils"
import { BreezeSymbol } from "./breeze-window"
import { Icon, icons } from "./icons"
import { WindowContext } from "./window"

type App = (typeof apps)[number]

// Same sections, texts and order as Aurora's own Bazaar page:
// get-aurora-dev/common, system_files/shared/etc/bazaar/curated.yaml
const curated = [
  {
    title: "Aurora Recommends",
    subtitle: "Hand-picked apps to get you started",
    apps: apps.slice(0, 12),
  },
  {
    title: "Just for Fun",
    subtitle: "Because not everything has to be productive",
    apps: apps.slice(12, 20),
  },
]
const popular = apps.toSorted((a, b) => b.downloads - a.downloads).slice(0, 12)
const featured = apps.find((app) => app.id === "org.kde.kdenlive") ?? apps[0]

const tabs = [
  { name: "Curated", icon: Star },
  { name: "Explore", icon: Compass },
  { name: "Library", icon: LibraryBig },
  { name: "Search", icon: Search },
] as const

const INSTALL_MS = 2500

const card = "rounded-xl bg-white/[0.08]"
const clickable =
  "transition-colors hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-[#3584e4]"

// The app's own round buttons, with Breeze's symbols in them as on Plasma.
const windowButton =
  "rounded-full bg-white/10 p-0.5 [&_svg]:size-5 [&_svg]:fill-none [&_svg]:stroke-current"

function AppIcon({ app, className }: { app: App; className: string }) {
  return (
    <img
      src={
        app.id === "org.mozilla.firefox"
          ? icons.apps.firefox
          : `/icons/flathub/${app.id}.webp`
      }
      alt=""
      loading="lazy"
      className={cn("shrink-0 object-contain drop-shadow-md", className)}
    />
  )
}

function Verified() {
  return (
    <BadgeCheck
      aria-label="Verified"
      className="size-4 shrink-0 fill-[#62a0ea] text-[#222226]"
    />
  )
}

function ProgressBar() {
  return (
    <span className="block h-1.5 overflow-hidden rounded-full bg-white/15">
      <span
        className="block h-full origin-left animate-[bazaar-install_linear_both] bg-[#3584e4]"
        style={{ animationDuration: `${INSTALL_MS}ms` }}
      />
    </span>
  )
}

/**
 * Bazaar, Aurora's app store, as a small working replica in its dark style.
 * It draws its own header bar, like the real app does on Plasma.
 */
export function BazaarWindow() {
  const frame = useContext(WindowContext)
  const [tab, setTab] = useState<(typeof tabs)[number]["name"]>("Curated")
  const [open, setOpen] = useState<App | null>(null)
  const [query, setQuery] = useState("")
  const [installed, setInstalled] = useState(["org.mozilla.firefox"])
  const [installing, setInstalling] = useState<string[]>([])
  // Embedded in the page it only scrolls once used, so it never traps the wheel.
  const [scrolls, setScrolls] = useState(!!frame)

  const install = (id: string) => {
    setInstalling((ids) => [...ids, id])
    window.setTimeout(() => {
      setInstalling((ids) => ids.filter((other) => other !== id))
      setInstalled((ids) => [...ids, id])
    }, INSTALL_MS)
  }
  const uninstall = (id: string) => {
    setInstalled((ids) => ids.filter((other) => other !== id))
  }

  const tiles = (list: App[]) => (
    <div className="grid gap-2.5 @lg:grid-cols-2 @4xl:grid-cols-3">
      {list.map((app) => (
        <button
          key={app.id}
          type="button"
          onClick={() => {
            setOpen(app)
          }}
          className={cn(
            card,
            clickable,
            "flex h-22 items-center gap-3.5 p-3 text-left"
          )}
        >
          <AppIcon app={app} className="size-14" />
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1.5 font-bold">
              <span className="truncate">{app.name}</span>
              {app.verified && <Verified />}
            </span>
            <span
              className={cn(
                "block text-sm",
                installed.includes(app.id) ? "truncate" : "line-clamp-2"
              )}
            >
              {app.summary}
            </span>
            {installed.includes(app.id) && (
              <span className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-[#2ec27e]/25 px-2 text-xs leading-5 font-semibold text-[#8ff0a4]">
                <CircleCheck className="size-3" /> Installed
              </span>
            )}
          </span>
        </button>
      ))}
    </div>
  )

  const row = (app: App) => (
    <div key={app.id} className={cn(card, "flex items-center gap-3 p-3")}>
      <AppIcon app={app} className="size-11" />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="truncate">{app.name}</p>
        {installing.includes(app.id) ? (
          <ProgressBar />
        ) : (
          <p className="text-sm text-white/60">{app.megabytes} MB</p>
        )}
      </div>
      {installed.includes(app.id) && (
        <button
          type="button"
          aria-label={`Uninstall ${app.name}`}
          onClick={() => {
            uninstall(app.id)
          }}
          className={cn(clickable, "rounded-full p-2")}
        >
          <Trash2 className="size-4" />
        </button>
      )}
    </div>
  )

  const search = query.trim().toLowerCase()
  const found = apps.filter((app) =>
    `${app.name} ${app.summary}`.toLowerCase().includes(search)
  )
  const byId = (ids: string[]) => apps.filter((app) => ids.includes(app.id))

  const pages = {
    Curated: (
      <>
        <div className="h-32 rounded-xl bg-[#343437] p-6 @lg:h-40">
          <img
            src="/aurora-trans.svg"
            alt="Aurora"
            className="size-full object-contain"
          />
        </div>
        {curated.map((section) => (
          <section key={section.title}>
            <h4 className="text-2xl font-extrabold">{section.title}</h4>
            <p className="mb-3">{section.subtitle}</p>
            {tiles(section.apps)}
          </section>
        ))}
      </>
    ),
    Explore: (
      <>
        <button
          type="button"
          onClick={() => {
            setOpen(featured)
          }}
          className="grid h-52 w-full grid-cols-[2fr_3fr] items-center gap-6 overflow-hidden rounded-xl bg-[#315c7f] pl-6 text-center focus-visible:outline-2 focus-visible:outline-[#3584e4]"
        >
          <span>
            <AppIcon app={featured} className="mx-auto size-20" />
            <span className="mt-2 block text-xl font-extrabold">
              {featured.name}
            </span>
            <span className="block text-sm">{featured.summary}</span>
          </span>
          <img
            src="/icons/flathub/kdenlive-screenshot.webp"
            alt=""
            loading="lazy"
            className="h-44 w-full self-end rounded-tl-lg object-cover object-top-left shadow-2xl"
          />
        </button>
        <h4 className="text-center font-bold">Popular</h4>
        {tiles(popular)}
      </>
    ),
    Library: (
      <div className="mx-auto w-full max-w-lg space-y-2.5">
        {installing.length > 0 && (
          <>
            <h4 className="font-bold">Downloads</h4>
            {byId(installing).map(row)}
          </>
        )}
        <h4 className="pt-2 font-bold">
          {installed.length + 1} Installed Apps
        </h4>
        <div className={cn(card, "flex items-center gap-3 p-3")}>
          <Icon src={icons.apps.bazaar} className="size-11" />
          Bazaar
        </div>
        {byId(installed).map(row)}
      </div>
    ),
    Search: (
      <>
        <label
          className={cn(
            card,
            "mx-auto flex w-full max-w-sm items-center gap-2.5 rounded-full px-4 py-2 focus-within:outline-2 focus-within:outline-[#3584e4]"
          )}
        >
          <Search className="size-4 shrink-0" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
            }}
            placeholder="Search apps"
            aria-label="Search apps"
            className="w-full min-w-0 bg-transparent text-base outline-none placeholder:text-white/55"
          />
        </label>
        {found.length ? (
          tiles(found)
        ) : (
          <p className="py-16 text-center">
            <strong className="block text-xl">No Results</strong>
            Try a different search query
          </p>
        )}
      </>
    ),
  }

  return (
    <div
      role="group"
      aria-label="Bazaar"
      onClick={() => {
        setScrolls(true)
      }}
      onFocus={() => {
        setScrolls(true)
      }}
      className="breeze-shadow @container h-full w-full overflow-hidden rounded-2xl bg-[#222226] text-[15px] leading-snug text-white"
    >
      <div className="relative flex h-full flex-col">
        <div
          data-titlebar
          className={cn(
            "flex h-12 shrink-0 items-center px-2 select-none",
            frame && "touch-none"
          )}
        >
          {open && (
            <button
              type="button"
              aria-label="Back"
              onClick={() => {
                setOpen(null)
              }}
              className={cn(clickable, "rounded-lg p-2")}
            >
              <ChevronLeft className="size-5" />
            </button>
          )}
          <span
            className={cn(
              "absolute inset-x-28 truncate text-center font-bold",
              !open && "@lg:hidden"
            )}
          >
            {open?.name ?? "Bazaar"}
          </span>
          <span className="ml-auto flex items-center gap-2">
            {!open && <Menu aria-hidden className="mx-2 size-4" />}
            {(
              [
                ["Minimize", "minimize", frame?.onMinimize],
                [
                  frame?.maximized ? "Restore" : "Maximize",
                  frame?.maximized ? "restore" : "maximize",
                  frame?.onMaximize,
                ],
                ["Close", "close", frame?.onClose],
              ] as const
            ).map(([label, symbol, onClick]) =>
              onClick ? (
                <button
                  key={symbol}
                  type="button"
                  aria-label={label}
                  onClick={onClick}
                  className={cn(
                    windowButton,
                    "transition-colors hover:bg-white/20"
                  )}
                >
                  <BreezeSymbol name={symbol} />
                </button>
              ) : (
                <span key={symbol} className={windowButton}>
                  <BreezeSymbol name={symbol} />
                </span>
              )
            )}
          </span>
        </div>

        {!open && (
          // Bottom bar when narrow, centred in the header when wide.
          <div className="order-last flex shrink-0 justify-around border-t border-white/10 p-1.5 @lg:absolute @lg:inset-x-32 @lg:top-0 @lg:justify-center @lg:gap-1 @lg:border-0">
            {tabs.map(({ name, icon: TabIcon }) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === tab}
                onClick={() => {
                  setTab(name)
                }}
                className={cn(
                  clickable,
                  "relative flex flex-col items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold aria-pressed:bg-white/10 @lg:flex-row @lg:gap-2 @lg:text-sm"
                )}
              >
                <TabIcon aria-hidden className="size-4" />
                {name}
                {name === "Library" && installing.length > 0 && (
                  <span className="absolute top-0 left-5 grid size-4 place-items-center rounded-full bg-[#3584e4] text-[10px]">
                    {installing.length}
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        <div
          // A fresh scroller per page, so each one starts at the top.
          key={open?.id ?? tab}
          className={cn(
            "min-h-0 flex-1 px-3 pt-2 pb-6 [scrollbar-color:#5e5c64_transparent] [scrollbar-width:thin] @lg:px-5",
            scrolls ? "overflow-y-auto" : "overflow-hidden"
          )}
        >
          {open ? (
            <div className="mx-auto max-w-xl space-y-6 pt-4">
              <div className="flex flex-wrap items-center gap-5">
                <AppIcon app={open} className="size-24" />
                <div className="min-w-40 flex-1">
                  <h4 className="text-2xl font-extrabold">{open.name}</h4>
                  <p className="flex items-center gap-1.5 text-[#62a0ea]">
                    {open.developer} {open.verified && <Verified />}
                  </p>
                </div>
                <div className="w-32 text-center font-bold">
                  {installing.includes(open.id) ? (
                    <div role="status" className="space-y-2 text-sm">
                      Installing
                      <ProgressBar />
                    </div>
                  ) : installed.includes(open.id) ? (
                    <button
                      type="button"
                      onClick={() => {
                        uninstall(open.id)
                      }}
                      className="w-full rounded-full bg-white/10 py-2.5 transition-colors hover:bg-white/15"
                    >
                      Uninstall
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        install(open.id)
                      }}
                      className="w-full rounded-full bg-[#3584e4] py-2.5 transition-colors hover:bg-[#4a90e6]"
                    >
                      Install
                    </button>
                  )}
                </div>
              </div>
              <dl className="grid grid-cols-3 border-y border-white/10 py-5 text-center text-xs @lg:text-sm">
                {[
                  ["Download", `${open.megabytes} MB`],
                  ["License", open.free ? "Free" : "Proprietary"],
                  [
                    "Downloads/Month",
                    open.downloads.toLocaleString("en", {
                      notation: "compact",
                    }),
                  ],
                ].map(([label, value]) => (
                  <div key={label} className="flex flex-col-reverse gap-2">
                    <dt>{label}</dt>
                    <dd>
                      <span className="rounded-full bg-white/10 px-3 py-1 font-bold">
                        {value}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
              <div>
                <h5 className="mb-2 text-lg font-bold">{open.summary}</h5>
                <p className="leading-relaxed">{open.about}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">{pages[tab]}</div>
          )}
        </div>
      </div>
    </div>
  )
}
