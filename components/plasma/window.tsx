"use client"

import {
  createContext,
  useContext,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react"

import { cn } from "@/lib/utils"
import { BreezeSymbol } from "./breeze-window"
import { Icon } from "./icons"

type WindowState = {
  active: boolean
  minimized: boolean
  maximized: boolean
  onFocus: () => void
  onMinimize: () => void
  onMaximize: () => void
  onClose: () => void
}

/** Null for windows embedded in the page, which cannot be moved or closed. */
export const WindowContext = createContext<WindowState | null>(null)

// How much of a window's edge always stays reachable while dragging.
const GRIP = 120

/**
 * A KWin window: drag it by anything marked `data-titlebar`, press it to raise
 * it. Minimized windows stay mounted, so a terminal keeps its history.
 */
export function PlasmaWindow({
  title,
  width,
  height,
  offset,
  z,
  children,
  ...state
}: WindowState & {
  title: string
  width: number
  height: number
  offset: number
  z: number
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; bounds: DOMRect } | null>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const { active, minimized, maximized, onFocus } = state

  const onPointerDown = (e: PointerEvent) => {
    const target = e.target as Element
    const el = ref.current
    if (!el || maximized || e.button !== 0) return
    if (!target.closest("[data-titlebar]") || target.closest("button")) return
    const area = el.offsetParent?.getBoundingClientRect()
    if (!area) return
    const win = el.getBoundingClientRect()
    // Every position that keeps the titlebar on screen.
    const left = position.x + area.left - win.right + GRIP
    const top = position.y + area.top - win.top
    drag.current = {
      x: position.x - e.clientX,
      y: position.y - e.clientY,
      bounds: new DOMRect(
        left,
        top,
        area.width + win.width - 2 * GRIP,
        Math.max(0, area.height - 32)
      ),
    }
    el.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: PointerEvent) => {
    if (!drag.current) return
    const { x, y, bounds } = drag.current
    setPosition({
      x: Math.min(Math.max(x + e.clientX, bounds.left), bounds.right),
      y: Math.min(Math.max(y + e.clientY, bounds.top), bounds.bottom),
    })
  }

  const place = (size: number) =>
    `clamp(0px, calc((100% - ${size}px) / 2 + ${offset}px), max(0px, 100% - ${size}px))`

  return (
    <WindowContext value={state}>
      <div
        ref={ref}
        role="dialog"
        aria-label={title}
        data-active={active}
        data-maximized={maximized}
        className={cn(
          "plasma-window pointer-events-auto absolute origin-bottom motion-safe:animate-in motion-safe:duration-200 motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:transition-[opacity,scale,visibility]",
          minimized && "invisible scale-75 opacity-0"
        )}
        style={
          maximized
            ? { inset: 0, zIndex: z }
            : {
                width: `min(${width}px, 100%)`,
                height: `min(${height}px, 100%)`,
                left: place(width),
                top: place(height),
                translate: `${position.x}px ${position.y}px`,
                zIndex: z,
              }
        }
        onPointerDownCapture={onFocus}
        onFocusCapture={onFocus}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onLostPointerCapture={() => (drag.current = null)}
      >
        {children}
      </div>
    </WindowContext>
  )
}

/** Breeze titlebar: icon, centred title, minimize, maximize, close. */
export function Titlebar({
  icon,
  children,
}: {
  icon: string
  children: ReactNode
}) {
  const state = useContext(WindowContext)
  if (!state) return null
  const { maximized, onMinimize, onMaximize, onClose } = state

  return (
    <div
      data-titlebar
      onDoubleClick={onMaximize}
      className="breeze-header breeze-titlebar touch-none"
    >
      <Icon src={icon} className="breeze-titlebar__icon" />
      <span className="truncate">{children}</span>
      <span className="breeze-titlebar__buttons">
        <button
          type="button"
          aria-label="Minimize"
          onClick={onMinimize}
          className="breeze-button"
        >
          <BreezeSymbol name="minimize" />
        </button>
        <button
          type="button"
          aria-label={maximized ? "Restore" : "Maximize"}
          onClick={onMaximize}
          className="breeze-button"
        >
          <BreezeSymbol name={maximized ? "restore" : "maximize"} />
        </button>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="breeze-button breeze-button--close"
        >
          <BreezeSymbol name="close" />
        </button>
      </span>
    </div>
  )
}
