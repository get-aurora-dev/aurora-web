import { useEffect, useState, type RefObject } from "react"

/**
 * Focuses an input on mount, like the real apps do, but only with a mouse or
 * trackpad: on touch screens it would throw up the on-screen keyboard.
 */
export function useAutoFocus(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      ref.current?.focus({ preventScroll: true })
    }
  }, [ref])
}

/**
 * Current time, refreshed every 15s. Returns null until mounted so the
 * server render and first client render agree.
 */
export function useClock() {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    const tick = () => {
      setNow(new Date())
    }
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => {
      window.clearInterval(id)
    }
  }, [])

  return now
}

/**
 * Closes a popup on Escape and on pointer presses outside it (and outside the
 * button that opened it). `outsideClick: false` keeps it open on outside
 * presses, e.g. while pinned.
 */
export function useDismiss(
  ref: RefObject<HTMLElement | null>,
  onClose: () => void,
  {
    anchorRef,
    outsideClick = true,
  }: {
    anchorRef?: RefObject<HTMLElement | null>
    outsideClick?: boolean
  } = {}
) {
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node
      if (ref.current?.contains(target)) return
      if (anchorRef?.current?.contains(target)) return
      onClose()
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    if (outsideClick) document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [ref, anchorRef, onClose, outsideClick])
}
