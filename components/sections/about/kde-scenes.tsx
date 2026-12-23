"use client";

import { BreezeSymbol } from "@/components/plasma/breeze-window";
import { notoSans } from "@/components/plasma/font";
import { Icon, icons } from "@/components/plasma/icons";
import {
  useAnimating,
  useMotionOff,
  usePauseOffscreen,
} from "@/components/motion";
import { cn } from "@/lib/utils";
import { Image, Laptop, Link, MessageCircle, Search } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";

const { kde, apps } = icons;

/** Counts through `count` steps, only while on screen and motion is welcome. */
function useStep(count: number, ms: number | ((step: number) => number)) {
  const ref = useRef<HTMLDivElement>(null);
  const animating = useAnimating(ref, 0.4);
  const off = useMotionOff();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!animating) return;
    const wait = typeof ms === "number" ? ms : ms(step);
    const id = setInterval(() => {
      if (!document.hidden) setStep((step + 1) % count);
    }, wait);
    return () => clearInterval(id);
  }, [animating, count, ms, step]);

  // Switched off, every scene rests on its first, complete picture.
  return [ref, off ? 0 : step] as const;
}

const dark = {
  "--window": "#202326",
  "--header": "#292c30",
  "--view": "#141618",
  "--text": "#fcfcfc",
  "--line": "#4c4f51",
};
const light = {
  "--window": "#eff0f1",
  "--header": "#dee0e2",
  "--view": "#ffffff",
  "--text": "#232629",
  "--line": "#bcbec0",
};

// Positions are transforms in units of the scene, which the GPU can glide
// between. `edge` is where the running app's highlight sits: always facing the desktop.
const looks = [
  {
    wallpaper: "wallpaper-10",
    theme: { ...dark, "--accent-color": "#c04fc4" },
    panel: "inset-x-1.5 bottom-1.5 rounded-[4px]",
    edge: "inset 0 2px",
    away: "translate(0%, 130%)",
    window: "calc(95cqw - 100%), 10cqh",
    clock: "4cqw, 8cqh",
  },
  {
    wallpaper: "wallpaper-5",
    theme: { ...light, "--accent-color": "#23937c" },
    panel: "inset-y-1.5 left-1.5 flex-col rounded-[4px]",
    edge: "inset -2px 0",
    away: "translate(-130%, 0%)",
    window: "max(9cqw, 42px), 10cqh",
    clock: "calc(96cqw - 100%), 8cqh",
  },
  {
    wallpaper: "wallpaper-6",
    theme: { ...dark, "--accent-color": "#d9742b" },
    panel: "inset-x-0 top-0",
    edge: "inset 0 -2px",
    away: "translate(0%, -130%)",
    window: "calc(95cqw - 100%), calc(90cqh - 100%)",
    clock: "4cqw, calc(90cqh - 100%)",
  },
  {
    wallpaper: "wallpaper-3",
    theme: { ...light, "--accent-color": "#3b7fe0" },
    panel: "inset-x-0 bottom-1.5 mx-auto w-fit gap-1 rounded-[4px]",
    edge: "inset 0 2px",
    away: "translate(0%, 130%)",
    window: "5cqw, 10cqh",
    clock: "calc(96cqw - 100%), 8cqh",
  },
];
type Look = (typeof looks)[number];

const tasks = [apps.firefox, apps.bazaar, kde.konsole, kde.dolphin];
const tray = ["audio-volume-high", "brightness-high", "network-wireless-on"];

const repaint = "transition-colors duration-700";
// The panel's symbolic icons are white; Breeze Light needs them dark.
const symbolic = (look: Look) =>
  look.theme["--text"] === light["--text"] && "brightness-0";

/** Waits behind its own edge of the screen until its look is on. */
function MiniPanel({ look, active }: { look: Look; active: boolean }) {
  const vertical = look.panel.includes("flex-col");
  const dock = look.panel.includes("w-fit");

  return (
    <div
      style={
        {
          ...look.theme,
          transform: active ? undefined : look.away,
        } as CSSProperties
      }
      className={cn(
        "absolute flex items-center bg-(--window)/95 text-(--text) shadow-[0_2px_10px_rgb(0_0_0/0.35)] transition-[transform,visibility] duration-600 ease-[cubic-bezier(0.77,0,0.175,1)]",
        !active && "invisible",
        look.panel,
      )}
    >
      <span className="p-1.5">
        <Icon src={kde.launcher} className={cn("size-4", symbolic(look))} />
      </span>
      {tasks.map((src) => (
        <span
          key={src}
          className="p-1.5"
          style={
            src === kde.dolphin
              ? {
                  background:
                    "color-mix(in oklab, var(--accent-color) 40%, var(--window))",
                  boxShadow: `${look.edge} var(--accent-color)`,
                }
              : undefined
          }
        >
          <Icon src={src} className="size-4" />
        </span>
      ))}
      {!dock && (
        <span
          className={cn(
            "flex items-center gap-2",
            vertical ? "mt-auto flex-col pb-1.5" : "ml-auto pr-2",
          )}
        >
          {tray.map((name) => (
            <Icon
              key={name}
              src={`/icons/kde/${name}.svg`}
              className={cn("size-3.5", symbolic(look))}
            />
          ))}
          <span className={vertical ? "text-[8px]" : "text-[11px]"}>10:05</span>
        </span>
      )}
    </div>
  );
}

/** Breeze's folder. Like the real one, it takes on the accent colour. */
function Folder() {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("w-7 text-(--accent-color)", repaint)}
    >
      <path fill="currentColor" d="M4 6v14H3v38h58V16h-1v-6H32l-4-4z" />
      <path fillOpacity={0.33} d="M4 6v14h18l4-4h34v-6H32l-4-4z" />
      <path fill="#fff" fillOpacity={0.2} d="M26 16l-4 4H3v1h20l4-4h34v-1z" />
      <path fillOpacity={0.2} d="M3 57v1h58v-1z" />
    </svg>
  );
}

function MiniDolphin() {
  return (
    <div
      className={cn(
        "@container overflow-hidden rounded-[5px] bg-(--window) text-[9px] text-(--text) shadow-[0_0_0_1px_var(--line),0_8px_30px_rgb(0_0_0/0.6)]",
        repaint,
      )}
    >
      <div
        className={cn(
          "grid h-5 grid-cols-[1fr_auto_1fr] items-center border-b border-(--line) bg-(--header) px-1",
          repaint,
        )}
      >
        <Icon src={kde.dolphin} className="size-3.5" />
        Home — Dolphin
        <span className="flex justify-end gap-0.5">
          {(["minimize", "maximize", "close"] as const).map((name) => (
            <span
              key={name}
              className="breeze-button"
              style={{ width: 14, height: 14 }}
            >
              <BreezeSymbol name={name} />
            </span>
          ))}
        </span>
      </div>
      <div className="flex">
        <div
          className={cn(
            "hidden w-[27%] space-y-0.5 border-r border-(--line) p-1 @3xs:block",
            repaint,
          )}
        >
          {["Home", "Documents", "Music", "Pictures", "Videos", "Trash"].map(
            (name, i) => (
              <p
                key={name}
                className={cn(
                  "rounded-[3px] px-1.5 py-[3px]",
                  i === 0 && "bg-(--accent-color) text-white",
                  repaint,
                )}
              >
                {name}
              </p>
            ),
          )}
        </div>
        <div
          className={cn(
            "grid flex-1 grid-cols-3 content-start gap-y-1.5 bg-(--view) px-1 py-2 @3xs:grid-cols-4",
            repaint,
          )}
        >
          {[
            "Documents",
            "Downloads",
            "Music",
            "Pictures",
            "Projects",
            "Public",
            "Templates",
            "Videos",
          ].map((name, i) => (
            <span
              key={name}
              className={cn(
                "flex flex-col items-center gap-0.5",
                i > 5 && "hidden @3xs:flex",
              )}
            >
              <Folder />
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Plasma's Analog Clock widget, showing the same time as the panel. */
function MiniClock() {
  return (
    <svg viewBox="0 0 100 100" className="size-14 drop-shadow-lg md:size-20">
      <circle
        cx="50"
        cy="50"
        r="47"
        strokeWidth="2"
        className="fill-(--window) stroke-(--line) transition-[fill,stroke] duration-700"
      />
      <g
        strokeLinecap="round"
        className="stroke-(--text) transition-[stroke] duration-700"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M50 9v5"
            strokeWidth="2"
            transform={`rotate(${i * 30} 50 50)`}
          />
        ))}
        <path d="M50 50V28" strokeWidth="5" transform="rotate(302 50 50)" />
        <path d="M50 50V17" strokeWidth="3.5" transform="rotate(30 50 50)" />
      </g>
      <g className="fill-(--accent-color) stroke-(--accent-color) transition-[fill,stroke] duration-700">
        <path d="M50 58V14" strokeWidth="1.5" transform="rotate(200 50 50)" />
        <circle cx="50" cy="50" r="3.5" />
      </g>
    </svg>
  );
}

const glide =
  "absolute top-0 left-0 transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)]";

/** One desktop, four ways: panel, theme, accent, wallpaper and widget. */
export function CustomizeScene() {
  const [ref, step] = useStep(looks.length, 4000);
  const look = looks[step];

  return (
    <div
      ref={ref}
      aria-hidden
      style={look.theme as CSSProperties}
      className={cn(
        "relative h-60 w-full overflow-hidden rounded-lg border border-white/20 select-none [container-type:size] md:h-80",
        notoSans.className,
      )}
    >
      {looks.map(({ wallpaper }, i) => (
        <img
          key={wallpaper}
          src={`/art/wallpapers/thumbs/${wallpaper}.webp`}
          alt=""
          loading="lazy"
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
            i !== step && "opacity-0",
          )}
        />
      ))}
      <div className={glide} style={{ transform: `translate(${look.clock})` }}>
        <MiniClock />
      </div>
      <div
        className={cn(glide, "w-[58%] max-w-80")}
        style={{ transform: `translate(${look.window})` }}
      >
        <MiniDolphin />
      </div>
      {looks.map((other) => (
        <MiniPanel key={other.wallpaper} look={other} active={other === look} />
      ))}
    </div>
  );
}

const queries = [
  { text: "42 km in miles", result: "26.1 miles", icon: kde.apps.kcalc },
  { text: "kden", result: "Kdenlive", icon: kde.apps.kdenlive },
  { text: "18 * 24", result: "432", icon: kde.apps.kcalc },
  { text: "travel", result: "Travel plans.pdf", icon: kde.apps.okular },
];
// One frame per typed letter, starting with the first answer already there.
const frames = queries.flatMap(({ text }, query) =>
  Array.from({ length: text.length }, (_, i) => ({ query, typed: i + 1 })),
);
const firstAnswer = queries[0].text.length - 1;
const frame = (step: number) => frames[(step + firstAnswer) % frames.length];
const isDone = ({ query, typed }: (typeof frames)[number]) =>
  typed === queries[query].text.length;
// Letters come fast, a finished answer stays for two seconds.
const typingPace = (step: number) => (isDone(frame(step)) ? 2000 : 85);

export function KRunnerScene() {
  const [ref, step] = useStep(frames.length, typingPace);
  const { query, typed } = frame(step);
  const { text, result, icon } = queries[query];
  const done = isDone(frame(step));

  return (
    <div
      ref={ref}
      aria-hidden
      className="w-full max-w-sm overflow-hidden rounded-md border border-white/15 bg-[#292c30] text-base shadow-xl"
    >
      <div className="flex items-center gap-3 border-b border-white/10 p-3">
        <Search className="size-4 text-zinc-400" />
        <span className="border-r-2 border-[#1d99f3] pr-0.5 whitespace-pre">
          {text.slice(0, typed)}
        </span>
      </div>
      <div
        className={cn(
          "flex items-center gap-3 bg-[#1d99f3]/25 p-3",
          done
            ? "translate-y-0 transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
            : "translate-y-1 opacity-0",
        )}
      >
        <Icon src={icon} className="size-6" /> {result}
      </div>
    </div>
  );
}

// Per arrangement: left, top, width and height in percent.
const tiles = [
  {
    src: apps.firefox,
    boxes: [
      [0, 0, 66.6, 100],
      [0, 0, 33.3, 100],
      [0, 0, 100, 50],
    ],
  },
  {
    src: kde.konsole,
    boxes: [
      [66.6, 0, 33.3, 50],
      [33.3, 0, 33.3, 100],
      [0, 50, 50, 50],
    ],
  },
  {
    src: kde.dolphin,
    boxes: [
      [66.6, 50, 33.3, 50],
      [66.6, 0, 33.3, 100],
      [50, 50, 50, 50],
    ],
  },
];

export function TilingScene() {
  const [ref, step] = useStep(3, 3000);

  return (
    <div
      ref={ref}
      aria-hidden
      className="relative h-36 w-full max-w-sm contain-strict"
    >
      {tiles.map(({ src, boxes }, i) => {
        const [left, top, width, height] = boxes[step].map((n) => `${n}%`);
        return (
          <div
            key={src}
            style={{ left, top, width, height, transitionDelay: `${i * 50}ms` }}
            className="absolute p-1 transition-[left,top,width,height] duration-500 ease-[cubic-bezier(0.77,0,0.175,1)]"
          >
            <div className="grid h-full place-items-center rounded-md border border-[#1d99f3]/60 bg-[#1d99f3]/15">
              <Icon src={src} className="size-10" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

const deliveries = [
  { icon: Image, toLaptop: true },
  { icon: Link, toLaptop: false },
  { icon: MessageCircle, toLaptop: true },
];

/** Photos, links and messages hopping between laptop and phone. */
export function ConnectScene() {
  const [ref, step] = useStep(deliveries.length, 2200);
  const { icon: Item, toLaptop } = deliveries[step];
  // Whoever gets the parcel gives a little jump when it arrives.
  const receiver = "motion-safe:animate-[kde-receive_0.4s_1.1s_ease-in-out]";

  return (
    <div
      ref={ref}
      aria-hidden
      className="flex w-full max-w-xs items-center justify-center gap-3"
    >
      <div key={`laptop-${step}`} className={cn(toLaptop && receiver)}>
        <Laptop className="size-20 text-zinc-300" strokeWidth={1.25} />
      </div>
      <div className="relative h-10 flex-1">
        <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-[#1d99f3]/60" />
        {/* As wide as the gap, so moving it by 100% crosses the gap. */}
        <div
          key={step}
          style={{ "--from": toLaptop ? "100%" : "-100%" } as CSSProperties}
          className={cn(
            "absolute inset-0 flex opacity-0 motion-safe:animate-[kde-deliver_1.2s_cubic-bezier(0.77,0,0.175,1)]",
            !toLaptop && "justify-end",
          )}
        >
          <span className="grid size-10 place-items-center rounded-full bg-[#1d99f3] text-gray-950">
            <Item className="size-5" />
          </span>
        </div>
      </div>
      <div key={`phone-${step}`} className={cn(!toLaptop && receiver)}>
        <Icon src={kde.apps.kdeconnect} className="size-20" />
      </div>
    </div>
  );
}

// Name on apps.kde.org, title and icon.
// One row has to be wider than the card (about 950px at most), or the same app
// shows up twice at once: 14 icons of 76px are.
const appRows = [
  [
    ["dolphin", "Dolphin", kde.dolphin],
    ["krita", "Krita", "/icons/flathub/org.kde.krita.webp"],
    ["elisa", "Elisa", kde.apps.elisa],
    ["kate", "Kate", kde.apps.kate],
    ["digikam", "digiKam", "/icons/kde/apps/digikam.svg"],
    ["kalzium", "Kalzium", kde.apps.kalzium],
    ["ark", "Ark", kde.apps.ark],
    ["itinerary", "KDE Itinerary", "/icons/flathub/org.kde.itinerary.webp"],
    ["gwenview", "Gwenview", kde.apps.gwenview],
    ["kpat", "KPatience", kde.apps.kpat],
    ["kdevelop", "KDevelop", "/icons/kde/apps/kdevelop.svg"],
    ["filelight", "Filelight", kde.apps.filelight],
    ["marknote", "Marknote", "/icons/flathub/org.kde.marknote.webp"],
    ["kcalc", "KCalc", kde.apps.kcalc],
  ],
  [
    ["kdenlive", "Kdenlive", kde.apps.kdenlive],
    ["okular", "Okular", kde.apps.okular],
    ["neochat", "NeoChat", "/icons/kde/apps/neochat.svg"],
    ["kstars", "KStars", kde.apps.kstars],
    ["konsole", "Konsole", kde.konsole],
    ["kolf", "Kolf", "/icons/flathub/org.kde.kolf.webp"],
    ["spectacle", "Spectacle", kde.apps.spectacle],
    ["labplot", "LabPlot", "/icons/kde/apps/labplot.svg"],
    ["kdeconnect", "KDE Connect", kde.apps.kdeconnect],
    ["kmahjongg", "KMahjongg", kde.apps.kmahjongg],
    ["kolourpaint", "KolourPaint", "/icons/kde/apps/kolourpaint.svg"],
    ["partitionmanager", "KDE Partition Manager", kde.apps.partitionmanager],
    ["knights", "KNights", "/icons/flathub/org.kde.knights.webp"],
    ["ktorrent", "KTorrent", "/icons/kde/apps/ktorrent.svg"],
  ],
];

/**
 * Two rows of KDE apps drifting past each other; hovering stops them. The links
 * are a mouse extra: the card has a regular one for keyboards and screen readers.
 */
export function AppsScene({ appsUrl }: { appsUrl: string }) {
  const ref = useRef<HTMLDivElement>(null);
  usePauseOffscreen(ref);

  return (
    <div
      ref={ref}
      aria-hidden
      className="group relative w-full space-y-4 overflow-hidden before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-[15%] before:bg-linear-to-r before:from-night after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-10 after:w-[15%] after:bg-linear-to-l after:from-night"
    >
      {appRows.map((row, i) => (
        <div
          key={i}
          className={cn(
            "flex w-max group-hover:[animation-play-state:paused] motion-safe:animate-[kde-drift_60s_steps(1200)_infinite]",
            i === 1 && "[animation-direction:reverse]",
          )}
        >
          {/* The second copy follows the first in; the loop moves by one copy. */}
          {[0, 1].flatMap((copy) =>
            row.map(([app, name, src]) => (
              <a
                key={app + copy}
                href={`${appsUrl}${app}/`}
                target="_blank"
                rel="noreferrer"
                tabIndex={-1}
                title={name}
                className="mr-5 shrink-0 transition-transform duration-200 hover:scale-115"
              >
                <Icon src={src} className="size-14" />
              </a>
            )),
          )}
        </div>
      ))}
    </div>
  );
}
