import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/utils"
import { notoSans } from "./font"
import "./breeze.css"

// The exact strokes Breeze paints, on its 20px button grid.
const symbols = {
  minimize: "M5 8l5 5 5-5",
  maximize: "M5 12l5-5 5 5",
  restore: "M5 10l5-5 5 5-5 5z",
  close: "M6 6l8 8M14 6l-8 8",
}

export function BreezeSymbol({ name }: { name: keyof typeof symbols }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden>
      <path d={symbols[name]} />
    </svg>
  )
}

/**
 * A Breeze Dark window frame around the site's own content, which keeps its own
 * font and style. The buttons are decoration.
 */
export function BreezeWindow({
  title,
  icon,
  children,
  ...props
}: Omit<ComponentProps<"div">, "title" | "className"> & {
  title: string
  icon: ReactNode
}) {
  return (
    <div {...props} className="breeze-frame w-full min-w-0">
      <div
        aria-hidden
        className={cn("breeze-header breeze-titlebar", notoSans.className)}
      >
        <span className="breeze-titlebar__icon grid place-items-center">
          {icon}
        </span>
        <span className="truncate">{title}</span>
        <span className="breeze-titlebar__buttons">
          {(["minimize", "maximize", "close"] as const).map((name) => (
            <span key={name} className="breeze-button">
              <BreezeSymbol name={name} />
            </span>
          ))}
        </span>
      </div>
      <div className="text-sm md:text-base">{children}</div>
    </div>
  )
}
