"use client"

import { useRef, useState, type ReactNode, type RefObject } from "react"

import { useAutoFocus } from "./hooks"
import { useDismiss } from "./hooks"
import { Icon, icons } from "./icons"
import "./plasma.css"
import "./kickoff.css"

const { kde, apps: web, flathub } = icons
const { kickoff: k, places: folders, apps: kapps } = kde

type Category =
  | "Development"
  | "Education"
  | "Games"
  | "Graphics"
  | "Help"
  | "Internet"
  | "Multimedia"
  | "Office"
  | "Science & Math"
  | "System"
  | "Utilities"

type App = {
  name: string
  icon: string
  categories: Category[]
  isNew?: boolean
}

const categories: [Category, string][] = [
  ["Development", k.development],
  ["Education", k.education],
  ["Games", k.games],
  ["Graphics", k.graphics],
  ["Help", k.help],
  ["Internet", k.internet],
  ["Multimedia", k.multimedia],
  ["Office", k.office],
  ["Science & Math", k.science],
  ["System", k.system],
  ["Utilities", k.utilities],
]

// Aurora's preinstalled apps plus a few Flathub favourites.
const apps: App[] = [
  { name: "Ark", icon: kapps.ark, categories: ["Utilities"] },
  { name: "Bazaar", icon: web.bazaar, categories: ["System"] },
  { name: "Blender", icon: flathub.blender, categories: ["Graphics"] },
  { name: "Dolphin", icon: kde.dolphin, categories: ["System"] },
  { name: "Elisa", icon: kapps.elisa, categories: ["Multimedia"] },
  { name: "Filelight", icon: kapps.filelight, categories: ["Utilities"] },
  { name: "Firefox", icon: web.firefox, categories: ["Internet"] },
  { name: "GIMP", icon: flathub.gimp, categories: ["Graphics"] },
  { name: "Gwenview", icon: kapps.gwenview, categories: ["Graphics"] },
  { name: "Help", icon: kde.help, categories: ["Help"] },
  { name: "Kalzium", icon: kapps.kalzium, categories: ["Science & Math"] },
  {
    name: "Kate",
    icon: kapps.kate,
    categories: ["Development", "Utilities"],
    isNew: true,
  },
  { name: "KCalc", icon: kapps.kcalc, categories: ["Utilities"] },
  { name: "KDE Connect", icon: kapps.kdeconnect, categories: ["Internet"] },
  { name: "Kdenlive", icon: kapps.kdenlive, categories: ["Multimedia"] },
  { name: "KMahjongg", icon: kapps.kmahjongg, categories: ["Games"] },
  { name: "Konsole", icon: kde.konsole, categories: ["System"] },
  { name: "KPatience", icon: kapps.kpat, categories: ["Games"] },
  {
    name: "KStars",
    icon: kapps.kstars,
    categories: ["Education", "Science & Math"],
  },
  { name: "LibreOffice", icon: flathub.libreoffice, categories: ["Office"] },
  { name: "OBS Studio", icon: flathub.obs, categories: ["Multimedia"] },
  { name: "Okular", icon: kapps.okular, categories: ["Office", "Graphics"] },
  {
    name: "Partition Manager",
    icon: kapps.partitionmanager,
    categories: ["System"],
  },
  { name: "Spectacle", icon: kapps.spectacle, categories: ["Utilities"] },
  { name: "Spotify", icon: flathub.spotify, categories: ["Multimedia"] },
  { name: "Steam", icon: flathub.steam, categories: ["Games"] },
  { name: "System Settings", icon: kde.settings, categories: ["System"] },
]

const byName = (name: string) => apps.filter((app) => app.name === name)

// Aurora's defaults, from its kicker-extra-favoritesrc.
const favorites = [
  "Firefox",
  "System Settings",
  "Dolphin",
  "Kate",
  "Konsole",
  "Bazaar",
].flatMap(byName)

const placesList = [
  { name: "Home", icon: folders.home, path: "/var/home/friend" },
  { name: "Desktop", icon: folders.desktop, path: "/var/home/friend/Desktop" },
  {
    name: "Documents",
    icon: folders.documents,
    path: "/var/home/friend/Documents",
  },
  {
    name: "Downloads",
    icon: folders.downloads,
    path: "/var/home/friend/Downloads",
  },
  { name: "Music", icon: folders.music, path: "/var/home/friend/Music" },
  {
    name: "Pictures",
    icon: folders.pictures,
    path: "/var/home/friend/Pictures",
  },
  { name: "Videos", icon: folders.videos, path: "/var/home/friend/Videos" },
  { name: "Trash", icon: folders.trash, path: "trash:/" },
]

type Tab = "applications" | "places"
type Section = "Favorites" | "All Applications" | Category
type PlaceSection = "Computer" | "History" | "Frequently Used"

function AppRow({ app, onLaunch }: { app: App; onLaunch: (app: App) => void }) {
  return (
    <button
      type="button"
      className="kickoff-row"
      onClick={() => {
        onLaunch(app)
      }}
    >
      <Icon src={app.icon} className="size-8 object-contain" />
      <span className="flex-1 truncate">{app.name}</span>
      {app.isNew ? (
        <span className="kickoff-new" role="img" aria-label="New" />
      ) : null}
    </button>
  )
}

/** Kickoff, Plasma 6's application launcher. */
export function Kickoff({
  anchorRef,
  onClose,
  onLaunch,
}: {
  anchorRef: RefObject<HTMLElement | null>
  onClose: () => void
  onLaunch: (name: string, place?: string) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const [tab, setTab] = useState<Tab>("applications")
  const [section, setSection] = useState<Section>("Favorites")
  const [place, setPlace] = useState<PlaceSection>("Computer")
  const [query, setQuery] = useState("")
  const [pinned, setPinned] = useState(false)

  useAutoFocus(searchRef)

  useDismiss(ref, onClose, { anchorRef, outsideClick: !pinned })

  const launch = (app: App) => {
    onLaunch(app.name)
    onClose()
  }

  const q = query.trim().toLowerCase()
  const results = q ? apps.filter((a) => a.name.toLowerCase().includes(q)) : []
  const listed =
    section === "All Applications"
      ? apps
      : apps.filter((a) => a.categories.includes(section as Category))

  const sidebarItem = (
    label: string,
    icon: string,
    active: boolean,
    onSelect: () => void,
    isNew = false
  ) => (
    <button
      type="button"
      key={label}
      className="kickoff-side"
      aria-current={active}
      onClick={onSelect}
      onMouseEnter={onSelect}
    >
      <Icon src={icon} className="size-[18px]" />
      <span className="flex-1 truncate">{label}</span>
      {isNew ? (
        <span className="kickoff-new" role="img" aria-label="New" />
      ) : null}
    </button>
  )

  let content: ReactNode
  if (q) {
    content = results.length ? (
      results.map((app) => (
        <AppRow key={app.name} app={app} onLaunch={launch} />
      ))
    ) : (
      <p className="kickoff-empty">No matches</p>
    )
  } else if (tab === "places") {
    content =
      place === "Computer" ? (
        placesList.map((p) => (
          <button
            type="button"
            key={p.name}
            className="kickoff-row"
            onClick={() => {
              onLaunch("Dolphin", p.name)
              onClose()
            }}
          >
            <Icon src={p.icon} className="size-8" />
            <span className="min-w-0 flex-1">
              <span className="block truncate">{p.name}</span>
              <span className="kickoff-dim block truncate">{p.path}</span>
            </span>
          </button>
        ))
      ) : place === "History" ? (
        <p className="kickoff-empty">No recent files</p>
      ) : (
        ["Firefox", "Konsole", "Dolphin"]
          .flatMap(byName)
          .map((app) => <AppRow key={app.name} app={app} onLaunch={launch} />)
      )
  } else if (section === "Favorites") {
    content = (
      <div className="kickoff-grid">
        {favorites.map((app) => (
          <button
            type="button"
            key={app.name}
            className="kickoff-tile"
            onClick={() => {
              launch(app)
            }}
          >
            <Icon src={app.icon} className="size-11 object-contain" />
            <span>{app.name}</span>
          </button>
        ))}
      </div>
    )
  } else {
    content = listed.map((app) => (
      <AppRow key={app.name} app={app} onLaunch={launch} />
    ))
  }

  return (
    <div
      ref={ref}
      className="kickoff"
      role="dialog"
      aria-label="Application Launcher"
    >
      <div className="kickoff__header">
        <div className="kickoff__user">
          <span className="kickoff__avatar" aria-hidden>
            <Icon src={k.user} className="size-5" />
          </span>
          <span className="truncate">Friend</span>
        </div>
        <label className="kickoff__search">
          <Icon src={kde.find} className="size-4 opacity-80" />
          <input
            ref={searchRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
            }}
            placeholder="Search..."
            aria-label="Search"
          />
        </label>
        <span className="plasma-icon-btn pointer-events-none" aria-hidden>
          <Icon src={kde.popup.configure} className="size-[22px]" />
        </span>
        <button
          type="button"
          className="plasma-icon-btn"
          aria-label="Keep open"
          aria-pressed={pinned}
          onClick={() => {
            setPinned((p) => !p)
          }}
        >
          <Icon src={kde.popup.pin} className="size-[22px]" />
        </button>
      </div>

      <div className="kickoff__body">
        <nav className="kickoff__sidebar">
          {tab === "applications" ? (
            <>
              {sidebarItem(
                "Favorites",
                k.favorites,
                section === "Favorites",
                () => {
                  setSection("Favorites")
                }
              )}
              {sidebarItem(
                "All Applications",
                k.all,
                section === "All Applications",
                () => {
                  setSection("All Applications")
                }
              )}
              <hr className="kickoff__rule" />
              {categories.map(([name, icon]) =>
                sidebarItem(
                  name,
                  icon,
                  section === name,
                  () => {
                    setSection(name)
                  },
                  apps.some((a) => a.isNew && a.categories.includes(name))
                )
              )}
            </>
          ) : (
            (
              [
                ["Computer", k.computer],
                ["History", k.history],
                ["Frequently Used", k.frequent],
              ] as [PlaceSection, string][]
            ).map(([name, icon]) =>
              sidebarItem(name, icon, place === name, () => {
                setPlace(name)
              })
            )
          )}
        </nav>
        <div className="kickoff__content">{content}</div>
      </div>

      <div className="kickoff__footer">
        <div className="kickoff__tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "applications"}
            onClick={() => {
              setTab("applications")
            }}
          >
            <Icon src={k.all} className="size-[18px]" />
            Applications
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "places"}
            onClick={() => {
              setTab("places")
            }}
          >
            <Icon src={k.places} className="size-[18px]" />
            Places
          </button>
        </div>
        <div className="kickoff__power">
          <button type="button" className="plasma-flat-btn" onClick={onClose}>
            <Icon src={k.sleep} className="size-[18px]" />
            Sleep
          </button>
          <button type="button" className="plasma-flat-btn" onClick={onClose}>
            <Icon src={kde.reboot} className="size-[18px]" />
            Restart
          </button>
          <button type="button" className="plasma-flat-btn" onClick={onClose}>
            <Icon src={k.shutdown} className="size-[18px]" />
            Shut Down
          </button>
          <button type="button" className="plasma-flat-btn" onClick={onClose}>
            <Icon src={k.session} className="size-[18px]" />
            Session
            <Icon src={kde.popup.expand} className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
