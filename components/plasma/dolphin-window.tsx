"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"
import { Icon, icons } from "./icons"
import { Titlebar } from "./window"

const { dolphin, places, symbolic, actions } = icons.kde

const sidebar = [
  ["Home", symbolic.home],
  ["Desktop", symbolic.desktop],
  ["Documents", symbolic.documents],
  ["Downloads", symbolic.downloads],
  ["Music", symbolic.music],
  ["Pictures", symbolic.pictures],
  ["Videos", symbolic.videos],
  ["Trash", symbolic.trash],
]

const folders = [
  ["Desktop", places.desktop],
  ["Documents", places.documents],
  ["Downloads", places.downloads],
  ["Music", places.music],
  ["Pictures", places.pictures],
  ["Projects", places.folder],
  ["Public", places.public],
  ["Templates", places.templates],
  ["Videos", places.videos],
]

type Wallpaper = { id: string; title: string }

/** Dolphin. Its Pictures folder holds the wallpapers; opening one applies it. */
export function DolphinWindow<W extends Wallpaper>({
  place,
  wallpapers,
  onWallpaper,
}: {
  place: string
  wallpapers: W[]
  onWallpaper: (wallpaper: W) => void
}) {
  const [history, setHistory] = useState([place])
  const [index, setIndex] = useState(0)
  const folder = history[index]

  const go = (to: string) => {
    if (to === folder) return
    setHistory([...history.slice(0, index + 1), to])
    setIndex(index + 1)
  }

  const arrow =
    "rounded-[5px] p-1.5 enabled:hover:bg-white/10 disabled:opacity-35"
  const item =
    "flex flex-col items-center gap-1.5 rounded-[5px] border border-transparent p-2 text-center hover:border-(--plasma-line) hover:bg-(--plasma-fill)"

  return (
    <div className="breeze-frame flex h-full flex-col">
      <Titlebar icon={dolphin}>{folder} — Dolphin</Titlebar>

      <div
        data-titlebar
        className="breeze-header flex h-10 shrink-0 touch-none items-center gap-1 border-b border-[#4c4f51] px-1 pb-1"
      >
        <button
          type="button"
          aria-label="Back"
          disabled={index === 0}
          onClick={() => {
            setIndex(index - 1)
          }}
          className={arrow}
        >
          <Icon src={actions.back} className="size-[22px]" />
        </button>
        <button
          type="button"
          aria-label="Forward"
          disabled={index === history.length - 1}
          onClick={() => {
            setIndex(index + 1)
          }}
          className={arrow}
        >
          <Icon src={actions.forward} className="size-[22px]" />
        </button>
        <span aria-hidden className="hidden items-center gap-1 px-1.5 @xl:flex">
          <Icon src={actions.iconView} className="size-[22px]" />
          <Icon src={actions.down} className="size-4" />
        </span>
        <div className="flex h-8 min-w-0 flex-1 items-center gap-1 rounded-[5px] border border-[#4c4f51] bg-[#141618] px-1.5">
          <Icon src={actions.forward} className="size-4 shrink-0" />
          {folder !== "Home" && folder !== "Trash" && (
            <>
              <button
                type="button"
                onClick={() => {
                  go("Home")
                }}
                className="rounded-sm px-1 hover:bg-white/10"
              >
                Home
              </button>
              <Icon src={actions.forward} className="size-4 shrink-0" />
            </>
          )}
          <strong className="truncate px-1">{folder}</strong>
        </div>
        <span aria-hidden className="flex items-center gap-3 px-2">
          <span className="hidden items-center gap-1.5 @xl:flex">
            <Icon src={actions.split} className="size-[22px]" /> Split
          </span>
          <Icon src={actions.search} className="size-[22px]" />
          <Icon src={actions.menu} className="size-[22px]" />
        </span>
      </div>

      <div className="flex min-h-0 flex-1">
        <div className="w-40 shrink-0 overflow-y-auto border-r border-[#4c4f51] p-1 @max-xl:w-11">
          <p className="px-1.5 py-1 text-xs text-[#a1a9b1] @max-xl:hidden">
            Places
          </p>
          {sidebar.map(([name, icon]) => (
            <button
              key={name}
              type="button"
              aria-label={name}
              aria-current={name === folder}
              onClick={() => {
                go(name)
              }}
              className="mb-0.5 flex h-8 w-full items-center gap-2 rounded-[5px] px-1.5 text-left hover:bg-white/10 aria-[current=true]:bg-(--plasma-accent)"
            >
              <Icon src={icon} className="size-4 shrink-0" />
              <span className="truncate @max-xl:hidden">{name}</span>
            </button>
          ))}
        </div>

        <div className="min-w-0 flex-1 overflow-y-auto bg-[#141618] p-3 select-none">
          {folder === "Home" || folder === "Pictures" ? (
            <div
              className={cn(
                "grid gap-1",
                folder === "Home"
                  ? "grid-cols-[repeat(auto-fill,minmax(6rem,1fr))]"
                  : "grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))]"
              )}
            >
              {folder === "Home"
                ? folders.map(([name, icon]) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => {
                        go(name)
                      }}
                      className={item}
                    >
                      <Icon src={icon} className="size-16" />
                      {name}
                    </button>
                  ))
                : wallpapers.map((wallpaper) => (
                    <button
                      key={wallpaper.id}
                      type="button"
                      onClick={() => {
                        onWallpaper(wallpaper)
                      }}
                      className={item}
                    >
                      <img
                        src={`/art/wallpapers/thumbs/${wallpaper.id}.webp`}
                        alt=""
                        draggable={false}
                        className="aspect-video w-full object-cover shadow-md"
                      />
                      {wallpaper.title}.png
                    </button>
                  ))}
            </div>
          ) : (
            <p className="grid h-full place-items-center text-base text-[#a1a9b1]">
              {folder === "Trash" ? "Trash is empty" : "Folder is empty"}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
