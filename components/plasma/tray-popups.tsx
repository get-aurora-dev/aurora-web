"use client"

import { X } from "lucide-react"
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react"

import { useAutoFocus } from "./hooks"
import { useDismiss } from "./hooks"
import { Icon, icons } from "./icons"
import "./plasma.css"
import "./tray-popups.css"

const { kde, apps } = icons
const { popup, power, net } = kde

type PopupProps = {
  anchorRef: RefObject<HTMLElement | null>
  onClose: () => void
}

/**
 * A Plasma 6 applet popup: heading with back arrow and actions, anchored
 * above its tray icon. Closes on outside click or Escape unless pinned.
 */
function PlasmaPopup({
  title,
  menu = false,
  toolbar,
  children,
  anchorRef,
  onClose,
}: PopupProps & {
  title: string
  menu?: boolean
  toolbar?: ReactNode
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [pinned, setPinned] = useState(false)

  // Plasma lines the popup up with the tray, kept inside the screen.
  useLayoutEffect(() => {
    const place = () => {
      const anchor = anchorRef.current
      const el = ref.current
      if (!anchor || !el) return
      const screen = el.offsetParent?.getBoundingClientRect()
      if (!screen) return
      const a = anchor.getBoundingClientRect()
      const right = a.left - screen.left + a.width / 2 + 70
      const left = Math.min(
        Math.max(right - el.offsetWidth, 8),
        screen.width - el.offsetWidth - 8
      )
      el.style.left = `${left}px`
    }
    place()
    window.addEventListener("resize", place)
    return () => {
      window.removeEventListener("resize", place)
    }
  }, [anchorRef])

  useDismiss(ref, onClose, { anchorRef, outsideClick: !pinned })

  return (
    <div ref={ref} className="plasma-popup" role="dialog" aria-label={title}>
      <div className="plasma-popup__heading">
        <div className="plasma-popup__titlebar">
          <button
            type="button"
            className="plasma-icon-btn"
            aria-label="Back"
            onClick={onClose}
          >
            <Icon src={popup.back} className="size-[22px]" />
          </button>
          <h2 className="plasma-popup__title">{title}</h2>
          {menu ? (
            <span className="plasma-icon-btn pointer-events-none" aria-hidden>
              <Icon src={popup.menu} className="size-[22px]" />
            </span>
          ) : null}
          <span className="plasma-icon-btn pointer-events-none" aria-hidden>
            <Icon src={popup.configure} className="size-[22px]" />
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
            <Icon src={popup.pin} className="size-[22px]" />
          </button>
        </div>
        {toolbar}
      </div>
      <div className="plasma-popup__body">{children}</div>
    </div>
  )
}

function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      className="plasma-switch"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => {
        onChange(!checked)
      }}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Power & Battery                                                     */
/* ------------------------------------------------------------------ */

const profiles = ["Power Save", "Balanced", "Performance"]

export function PowerPopup(props: PopupProps) {
  const [profile, setProfile] = useState(1)
  const [blocked, setBlocked] = useState(false)
  const [firefoxBlocks, setFirefoxBlocks] = useState(true)

  return (
    <PlasmaPopup title="Power & Battery" menu {...props}>
      <div className="power">
        <Icon src={power.profile} className="power__icon" />
        <div>
          <div className="power__row">
            <span>Power Profile</span>
            <span>{profiles[profile]}</span>
          </div>
          <input
            className="plasma-slider"
            type="range"
            min={0}
            max={2}
            step={1}
            value={profile}
            onChange={(e) => {
              setProfile(Number(e.target.value))
            }}
            aria-label="Power profile"
            aria-valuetext={profiles[profile]}
            style={{ "--fill": `${profile * 50}%` } as React.CSSProperties}
          />
          <div className="plasma-slider__ticks" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <div className="power__profiles" aria-hidden>
            <Icon src={power.powersave} className="size-[22px]" />
            <Icon src={power.performance} className="size-[22px]" />
          </div>
        </div>

        <Icon src={kde.battery} className="power__icon" />
        <div>
          <div className="power__row">
            <span>Battery</span>
            <span>
              <span className="plasma-dim">Discharging</span>&nbsp; 100%
            </span>
          </div>
          <div
            className="plasma-progress"
            role="progressbar"
            aria-valuenow={100}
          >
            <span style={{ width: "100%" }} />
          </div>
          <dl className="power__details">
            <dt>Remaining Time:</dt>
            <dd>7:42</dd>
            <dt>Battery Health:</dt>
            <dd>98%</dd>
          </dl>
        </div>

        <Icon src={power.inhibited} className="power__icon" />
        <div>
          <label className="power__block">
            <Switch
              checked={blocked}
              onChange={setBlocked}
              label="Manually Block Sleep and Screen Locking"
            />
            Manually Block Sleep and Screen Locking
          </label>
          <p className="power__note">
            <Icon src={power.laptop} className="size-4 flex-none" />
            Your laptop is configured not to sleep when closing the lid while an
            external monitor is connected.
          </p>
          {firefoxBlocks ? (
            <div className="power__note power__note--app">
              <Icon src={apps.firefox} className="size-4 flex-none" />
              <span className="flex-1">
                Firefox is blocking sleep. (Playing audio)
              </span>
              <button
                type="button"
                className="plasma-button"
                onClick={() => {
                  setFirefoxBlocks(false)
                }}
              >
                <X className="size-[18px] text-[#da4453]" strokeWidth={1.5} />
                Unblock
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </PlasmaPopup>
  )
}

/* ------------------------------------------------------------------ */
/* Networks                                                            */
/* ------------------------------------------------------------------ */

type Network = {
  name: string
  icon: string
  wireless: boolean
  connected: boolean
  note: string
}

const initialNetworks: Network[] = [
  {
    name: "Wired connection 1",
    icon: net.wired,
    wireless: false,
    connected: true,
    note: "",
  },
  {
    name: "Northern Lights",
    icon: net.wifi100,
    wireless: true,
    connected: true,
    note: "",
  },
  {
    name: "Stargazer 5G",
    icon: net.wifi60,
    wireless: true,
    connected: false,
    note: "Never used",
  },
  {
    name: "Campfire Guest",
    icon: net.wifi40,
    wireless: true,
    connected: false,
    note: "Never used",
  },
]

const rate = (bytes: number) =>
  bytes < 1024 ? `${bytes} B/s` : `${(bytes / 1024).toFixed(1)} KiB/s`

// Traffic ticks along like the real applet; Wi-Fi idles while wired is up.
function useTraffic() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => {
      setTick((t) => t + 1)
    }, 1000)
    return () => {
      window.clearInterval(id)
    }
  }, [])
  const wave = (seed: number) =>
    Math.round(
      1700 + 700 * Math.sin(tick * 1.3 + seed) + 250 * Math.cos(tick * 2.1)
    )
  return (n: Network, wiredUp: boolean) =>
    n.wireless && wiredUp
      ? "↓ 0 B/s, ↑ 0 B/s"
      : `↓ ${rate(wave(0))}, ↑ ${rate(wave(2))}`
}

function NetworkRow({
  network,
  detail,
  onToggle,
}: {
  network: Network
  detail: string
  onToggle: () => void
}) {
  return (
    <div className="net-row">
      <Icon src={network.icon} className="size-8 flex-none" />
      <div className="min-w-0 flex-1">
        <div className="truncate">{network.name}</div>
        <div className="plasma-dim truncate text-[12.5px]">{detail}</div>
      </div>
      <button type="button" className="plasma-flat-btn" onClick={onToggle}>
        <Icon
          src={network.connected ? net.disconnect : net.connect}
          className="size-[22px]"
        />
        {network.connected ? "Disconnect" : "Connect"}
      </button>
      <span className="plasma-icon-btn pointer-events-none" aria-hidden>
        <Icon src={popup.expand} className="size-[22px]" />
      </span>
    </div>
  )
}

export function NetworkPopup(props: PopupProps) {
  const [networks, setNetworks] = useState(initialNetworks)
  const [wifi, setWifi] = useState(true)
  const [flightmode, setFlightmode] = useState(false)
  const [query, setQuery] = useState("")
  const searchRef = useRef<HTMLInputElement>(null)
  const traffic = useTraffic()

  useAutoFocus(searchRef)

  const wifiOn = wifi && !flightmode
  const wiredUp = networks.some((n) => !n.wireless && n.connected)
  const visible = networks.filter(
    (n) =>
      (wifiOn || !n.wireless) &&
      n.name.toLowerCase().includes(query.trim().toLowerCase())
  )
  const connected = visible.filter((n) => n.connected)
  const available = visible.filter((n) => !n.connected)

  const toggle = (name: string) => {
    setNetworks((list) =>
      list.map((n) =>
        n.name === name
          ? { ...n, connected: !n.connected, note: "Last used just now" }
          : n
      )
    )
  }

  const toolbar = (
    <div className="net-toolbar">
      <label className="net-toolbar__switch">
        <Switch checked={wifi} onChange={setWifi} label="Wi-Fi" />
        <Icon src={net.wifi} className="size-[18px]" />
      </label>
      <label className="net-toolbar__switch">
        <Switch
          checked={flightmode}
          onChange={setFlightmode}
          label="Airplane mode"
        />
        <Icon src={net.flightmode} className="size-[18px]" />
      </label>
      <span className="plasma-flat-btn pointer-events-none" aria-hidden>
        <Icon src={net.hotspot} className="size-[22px]" />
        Hotspot
      </span>
      <label className="net-search">
        <Icon src={kde.find} className="size-4 opacity-80" />
        <input
          ref={searchRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
          }}
          placeholder="Search..."
          aria-label="Search networks"
        />
      </label>
      <span
        className="plasma-icon-btn opacity-60 pointer-events-none"
        aria-hidden
      >
        <Icon src={net.qr} className="size-[22px]" />
      </span>
    </div>
  )

  return (
    <PlasmaPopup title="Networks" toolbar={toolbar} {...props}>
      {connected.length ? (
        <>
          <h3 className="net-section">Connected</h3>
          {connected.map((n) => (
            <NetworkRow
              key={n.name}
              network={n}
              detail={traffic(n, wiredUp)}
              onToggle={() => {
                toggle(n.name)
              }}
            />
          ))}
        </>
      ) : null}
      {available.length ? (
        <>
          <h3 className="net-section">Available</h3>
          {available.map((n) => (
            <NetworkRow
              key={n.name}
              network={n}
              detail={n.note}
              onToggle={() => {
                toggle(n.name)
              }}
            />
          ))}
        </>
      ) : null}
    </PlasmaPopup>
  )
}
