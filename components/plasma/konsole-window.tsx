"use client"

import {
  CircleDot,
  FileText,
  MessageCircle,
  MessagesSquare,
  SquareTerminal,
  Telescope,
} from "lucide-react"
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react"

import { useAutoFocus } from "./hooks"
import { Icon, icons } from "./icons"
import { Titlebar } from "./window"
import "./konsole-window.css"

const { actions } = icons.kde

const USER = "friend"
const HOST = "aurora"
const HOME = `/var/home/${USER}`

const recipes: [string, string][] = [
  ["ujust --choose", "Show available commands"],
  ["ujust toggle-user-motd", "Toggle this banner on/off"],
  ["ujust aurora-cli", "Enable terminal bling"],
  ["brew help", "Manage command line packages"],
]

const links = [
  {
    icon: CircleDot,
    label: "Issues",
    href: "https://github.com/ublue-os/aurora/issues",
  },
  {
    icon: FileText,
    label: "Documentation",
    href: "https://docs.getaurora.dev/guides/basic-usage",
  },
  {
    icon: MessagesSquare,
    label: "Discuss",
    href: "https://github.com/ublue-os/aurora/discussions",
  },
  {
    icon: MessageCircle,
    label: "Discord",
    href: "https://discord.getaurora.dev",
  },
]

function Url({ href }: { href: string }) {
  return (
    <a className="k-link" href={href} target="_blank" rel="noreferrer">
      {href}
    </a>
  )
}

/** Aurora's login banner, as printed by `ujust toggle-user-motd`. */
function Motd() {
  return (
    <div className="k-motd">
      <p>
        <span className="k-badge">Welcome to Aurora</span>
      </p>
      <p className="mt-[1.45em]">
        <Telescope className="k-inline-icon" />{" "}
        <span className="k-code">ghcr.io/ublue-os/aurora:stable</span>
      </p>
      <p>Hello, stargazer.</p>

      <div className="k-table">
        <span className="k-table__head">
          <SquareTerminal className="k-inline-icon" /> Command
        </span>
        <span className="k-table__head">Description</span>
        {recipes.map(([cmd, desc]) => (
          <div key={cmd} className="contents">
            <span>
              <span className="k-code">{cmd}</span>
            </span>
            <span className="k-desc">{desc}</span>
          </div>
        ))}
      </div>

      <p>
        Don&apos;t forget to check the <b className="k-green">release notes</b>{" "}
        <Url href="https://github.com/ublue-os/aurora/releases" />
      </p>

      <ul className="mt-[1.45em]">
        {links.map(({ icon: LinkIcon, label, href }) => (
          <li key={label}>
            • <LinkIcon className="k-inline-icon" />{" "}
            <b className="k-green">{label}</b> <Url href={href} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function Prompt() {
  return (
    <p className="mt-[1.45em]">
      <b className="k-user">{USER}</b> at <b className="k-host">{HOST}</b> in{" "}
      <b className="k-dir">{HOME}</b>
    </p>
  )
}

const help = [
  "Try one of these:",
  "  ujust --choose   brew help   fastfetch",
  "  ls   pwd   whoami   echo   clear   exit",
].join("\n")

const fastfetch = [
  `${USER}@${HOST}`,
  "-------------",
  "OS: Aurora (Fedora Atomic)",
  "DE: KDE Plasma 6",
  "WM: KWin (Wayland)",
  "Shell: fish",
  "Terminal: Konsole",
  "Theme: Breeze Dark",
].join("\n")

const brewHelp = [
  "Example usage:",
  "  brew search TEXT|/REGEX/",
  "  brew info [FORMULA|CASK...]",
  "  brew install FORMULA|CASK...",
  "  brew update",
  "  brew upgrade [FORMULA|CASK...]",
  "  brew uninstall FORMULA|CASK...",
  "  brew list [FORMULA|CASK...]",
].join("\n")

type Result = ReactNode | { clear: true } | { exit: true }

// A handful of commands; everything else gets fish's usual answer.
function run(input: string): Result {
  const [name = "", ...args] = input.trim().split(/\s+/)
  switch (name) {
    case "":
      return null
    case "clear":
      return { clear: true }
    case "exit":
      return { exit: true }
    case "help":
      return help
    case "whoami":
      return USER
    case "pwd":
      return HOME
    case "echo":
      return args.join(" ")
    case "ls":
      return (
        <b className="k-user">
          Desktop Documents Downloads Music Pictures Videos
        </b>
      )
    case "fastfetch":
      return fastfetch
    case "brew":
      return args[0] === "help" || !args.length
        ? brewHelp
        : `==> brew ${args.join(" ")}\nThat one works for real on Aurora.`
    case "ujust":
      return "ujust opens a menu of handy recipes on a real Aurora install.\nThis one is just a web page, but you've got the spirit."
    case "sudo":
      return `[sudo] password for ${USER}:\nsudo: nice try. This is a web page.`
    default:
      return `fish: Unknown command: ${name}`
  }
}

type Entry = { id: number; cmd: string; out: ReactNode }

/** Konsole (Breeze Dark) showing Aurora's welcome banner, with a toy fish prompt. */
export function KonsoleWindow({ onClose }: { onClose: () => void }) {
  const [entries, setEntries] = useState<Entry[]>([])
  const [motd, setMotd] = useState(true)
  const [value, setValue] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)
  const screenRef = useRef<HTMLDivElement>(null)
  const idRef = useRef(0)
  const recallRef = useRef(-1)
  const [thumb, setThumb] = useState({ top: 0, size: 1 })

  // Konsole draws its own scrollbar; mirror the screen's scroll position.
  const measure = useCallback(() => {
    const screen = screenRef.current
    if (!screen) return
    const { scrollTop, scrollHeight, clientHeight } = screen
    setThumb({
      top: scrollTop / scrollHeight,
      size: clientHeight / scrollHeight,
    })
  }, [])

  useAutoFocus(inputRef)

  useLayoutEffect(() => {
    const screen = screenRef.current
    if (screen) screen.scrollTop = screen.scrollHeight
    measure()
  }, [entries, motd, measure])

  useEffect(() => {
    const screen = screenRef.current
    if (!screen) return
    const observer = new ResizeObserver(measure)
    observer.observe(screen)
    return () => {
      observer.disconnect()
    }
  }, [measure])

  const submit = () => {
    const cmd = value
    const out = run(cmd)
    setValue("")
    recallRef.current = -1
    if (out && typeof out === "object" && "exit" in out) {
      onClose()
      return
    }
    if (out && typeof out === "object" && "clear" in out) {
      setMotd(false)
      setEntries([])
      return
    }
    setEntries((e) => [
      ...e,
      { id: idRef.current++, cmd, out: out as ReactNode },
    ])
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      submit()
      return
    }
    if (e.key === "l" && e.ctrlKey) {
      e.preventDefault()
      setMotd(false)
      setEntries([])
      return
    }
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
    e.preventDefault()
    const past = entries.map((x) => x.cmd).filter(Boolean)
    if (!past.length) return
    const step = e.key === "ArrowUp" ? 1 : -1
    const next = Math.min(
      Math.max(recallRef.current + step, -1),
      past.length - 1
    )
    recallRef.current = next
    setValue(next < 0 ? "" : past[past.length - 1 - next])
  }

  // Clicking the screen focuses the prompt, unless the visitor is selecting text.
  const focusPrompt = () => {
    if (window.getSelection()?.isCollapsed ?? true) {
      inputRef.current?.focus({ preventScroll: true })
    }
  }

  return (
    <div className="konsole breeze-frame">
      <Titlebar icon={icons.kde.konsole}>{USER} : fish — Konsole</Titlebar>

      <div className="konsole__toolbar breeze-header" data-titlebar aria-hidden>
        <span>
          <Icon src={actions.newTab} className="size-[22px]" /> New Tab
        </span>
        <span>
          <Icon src={actions.split} className="size-[22px]" /> Split View
          <Icon src={actions.down} className="size-4" />
        </span>
        <span className="flex-1" />
        <span data-disabled>
          <Icon src={actions.copy} className="size-[22px]" /> Copy
        </span>
        <span>
          <Icon src={actions.paste} className="size-[22px]" /> Paste
        </span>
        <span>
          <Icon src={actions.search} className="size-[22px]" /> Find
        </span>
        <span>
          <Icon src={actions.menu} className="size-[22px]" />
        </span>
      </div>

      <div className="konsole__body">
        <div
          ref={screenRef}
          className="konsole__screen"
          onMouseUp={focusPrompt}
          onScroll={measure}
        >
          {motd ? <Motd /> : null}
          {entries.map((entry) => (
            <div key={entry.id}>
              <Prompt />
              <p>
                <span className="k-arrow">❯</span> {entry.cmd}
              </p>
              {entry.out ? <pre className="k-out">{entry.out}</pre> : null}
            </div>
          ))}
          <Prompt />
          <p className="relative">
            <span className="k-arrow">❯</span> <span>{value}</span>
            <span className="k-caret" />
            <input
              ref={inputRef}
              className="konsole__input"
              value={value}
              onChange={(e) => {
                setValue(e.target.value)
              }}
              onKeyDown={onKeyDown}
              aria-label="Terminal input"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
            />
          </p>
        </div>
        <div className="konsole__scrollbar" aria-hidden>
          <span
            style={{
              top: `${thumb.top * 100}%`,
              height: `${thumb.size * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  )
}
