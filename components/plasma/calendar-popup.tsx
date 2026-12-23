"use client"

import { useRef, useState, type RefObject } from "react"

import { cn } from "@/lib/utils"
import { useDismiss } from "./hooks"
import { Icon, icons } from "./icons"
import "./plasma.css"
import "./tray-popups.css"

const views = ["Days", "Months", "Years"] as const
const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString("en-US", options)

/** The Digital Clock's popup: the day's events beside a calendar. */
export function CalendarPopup({
  anchorRef,
  onClose,
}: {
  anchorRef: RefObject<HTMLElement | null>
  onClose: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [today] = useState(() => new Date())
  const [selected, setSelected] = useState(today)
  const [shown, setShown] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  )
  const [view, setView] = useState<(typeof views)[number]>("Days")
  const [pinned, setPinned] = useState(false)

  useDismiss(ref, onClose, { anchorRef, outsideClick: !pinned })

  const year = shown.getFullYear()
  const month = shown.getMonth()
  const decade = year - (year % 10)

  const step = (by: number) => {
    setShown(
      view === "Days"
        ? new Date(year, month + by, 1)
        : new Date(year + by * (view === "Months" ? 1 : 10), month, 1)
    )
  }

  const title = {
    Days: format(shown, {
      month: "long",
      year: year === today.getFullYear() ? undefined : "numeric",
    }),
    Months: `${year}`,
    Years: `${decade} – ${decade + 9}`,
  }[view]

  const isToday = selected.toDateString() === today.toDateString()
  // Six full weeks, starting on the Sunday before the 1st.
  const days = Array.from(
    { length: 42 },
    (_, i) => new Date(year, month, 1 - shown.getDay() + i)
  )
  const cell =
    "grid place-items-center rounded-sm border border-transparent hover:border-(--plasma-line)"
  const marked = "border-(--plasma-accent) bg-(--plasma-fill)"

  return (
    <div
      ref={ref}
      className="plasma-popup"
      role="dialog"
      aria-label="Calendar"
      style={{
        right: 8,
        width: "min(660px, calc(100% - 16px))",
        height: "min(400px, calc(100% - 76px))",
      }}
    >
      <div className="grid h-full @2xl:grid-cols-2">
        <div className="hidden min-h-0 flex-col border-r border-[#4c4f51] @2xl:flex">
          <div className="flex h-21 flex-col justify-between border-b border-[#4c4f51] bg-[#292c30] px-3 py-2">
            <p className="text-lg">
              {format(selected, {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
            <p className="text-base">Events</p>
          </div>
          <div className="grid flex-1 place-content-center justify-items-center gap-3 text-base text-[#a1a9b1]">
            <Icon
              src={icons.kde.actions.check}
              className="size-16 opacity-60"
            />
            {isToday ? "No events for today" : "No events for this day"}
          </div>
        </div>

        <div className="flex min-h-0 flex-col">
          <div className="flex h-21 shrink-0 flex-col justify-between border-b border-[#4c4f51] bg-[#292c30] pt-1.5">
            <div className="flex items-center px-3">
              <h2 className="flex-1 text-lg">{title}</h2>
              <button
                type="button"
                className="plasma-icon-btn"
                aria-label="Keep open"
                aria-pressed={pinned}
                onClick={() => {
                  setPinned(!pinned)
                }}
              >
                <Icon src={icons.kde.popup.pin} className="size-[22px]" />
              </button>
            </div>
            <div className="flex items-stretch px-1">
              {views.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={name === view}
                  onClick={() => {
                    setView(name)
                  }}
                  className="flex-1 border-b-3 border-transparent py-1.5 hover:bg-white/5 aria-pressed:border-(--plasma-accent)"
                >
                  {name}
                </button>
              ))}
              <button
                type="button"
                aria-label="Previous"
                onClick={() => {
                  step(-1)
                }}
                className="px-1 hover:bg-white/5"
              >
                <Icon src={icons.kde.actions.back} className="size-[22px]" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelected(today)
                  setShown(new Date(today.getFullYear(), today.getMonth(), 1))
                  setView("Days")
                }}
                className="px-1 hover:bg-white/5"
              >
                Today
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={() => {
                  step(1)
                }}
                className="px-1 hover:bg-white/5"
              >
                <Icon src={icons.kde.actions.forward} className="size-[22px]" />
              </button>
            </div>
          </div>

          {view === "Days" ? (
            <div className="grid flex-1 grid-cols-7 grid-rows-7 p-1.5 text-[15px]">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <span
                  key={day}
                  className="grid place-items-center font-medium text-[#a1a9b1]"
                >
                  {day}
                </span>
              ))}
              {days.map((day) => (
                <button
                  key={day.toDateString()}
                  type="button"
                  aria-label={format(day, { month: "long", day: "numeric" })}
                  aria-pressed={day.toDateString() === selected.toDateString()}
                  onClick={() => {
                    setSelected(day)
                  }}
                  className={cn(
                    cell,
                    day.getMonth() !== month && "text-white/35",
                    day.toDateString() === selected.toDateString() &&
                      "border-(--plasma-line)",
                    day.toDateString() === today.toDateString() && marked
                  )}
                >
                  {day.getDate()}
                </button>
              ))}
            </div>
          ) : (
            <div className="grid flex-1 grid-cols-3 grid-rows-4 p-1.5 text-[15px]">
              {Array.from({ length: 12 }, (_, i) =>
                view === "Months"
                  ? new Date(year, i, 1)
                  : new Date(decade - 1 + i, month, 1)
              ).map((date) => {
                const current =
                  date.getFullYear() === today.getFullYear() &&
                  (view === "Years" || date.getMonth() === today.getMonth())
                return (
                  <button
                    key={date.toDateString()}
                    type="button"
                    onClick={() => {
                      setShown(date)
                      setView(view === "Years" ? "Months" : "Days")
                    }}
                    className={cn(cell, current && marked)}
                  >
                    {view === "Months"
                      ? format(date, { month: "long" })
                      : date.getFullYear()}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
