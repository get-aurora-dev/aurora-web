import { BreezeWindow } from "@/components/plasma/breeze-window";
import { Icon, icons } from "@/components/plasma/icons";
import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";
import "./maker-terminal.css";

/** Typed by the visitor, printed at once, or spoken word by word. */
type Line =
  | { type: string; prompt?: ReactNode }
  | { print: ReactNode; after?: number }
  | { say: string };

const fish = <span className="text-[#4db352]">❯ </span>;
const box = (
  <span>
    📦[<span className="text-aurora-lightorange">friend@playground</span>{" "}
    ~]${" "}
  </span>
);
const seal = "🦭 > ";

const dim = "text-zinc-400";
const py = {
  word: "text-[#f92672]",
  call: "text-[#66d9ef]",
  text: "text-[#e6db74]",
  number: "text-[#be84ff]",
};

const hello = String.raw`
 _   _      _ _       _
| | | | ___| | | ___ | |
| |_| |/ _ \ | |/ _ \| |
|  _  |  __/ | | (_) |_|
|_| |_|\___|_|_|\___/(_)`.slice(1);

const code: ReactNode[] = [
  <>
    name <i className={py.word}>=</i> <i className={py.text}>"stargazer"</i>
  </>,
  <>
    <i className={py.word}>for</i> _ <i className={py.word}>in</i>{" "}
    <i className={py.call}>range</i>(<i className={py.number}>3</i>):
  </>,
  <>
    {"    "}
    <i className={py.call}>print</i>(<i className={py.call}>f</i>
    <i className={py.text}>
      "Hello, <i className={py.number}>{"{"}</i>
      <i className="text-white">name</i>
      <i className={py.number}>{"}"}</i>!"
    </i>
    )
  </>,
];

/** What `bat` makes of a small file. */
const bat = (
  <span className="grid grid-cols-[auto_1fr] border-y border-white/20 *:px-3 *:py-1">
    <span className="border-r border-b border-white/20" />
    <span className="border-b border-white/20">
      File: <b>hello.py</b>
    </span>
    <span className="border-r border-white/20 text-zinc-500">
      {code.map((_, i) => (
        <span key={i} className="block">
          {i + 1}
        </span>
      ))}
    </span>
    <span className="whitespace-pre [&_i]:not-italic">
      {code.map((line, i) => (
        <span key={i} className="block">
          {line}
        </span>
      ))}
    </span>
  </span>
);

/*
 * Real commands and what they really print, shortened. Sources: Aurora's
 * system.just, bootc, distrobox, Homebrew, bat and ramalama. Only the AI's
 * answers are ours.
 */
const scripts = {
  code: [
    { type: "ujust devmode" },
    {
      print: (
        <>
          Would you like to enable developer mode?
          <span className="mt-2 mb-1 flex gap-3">
            <span className="bg-aurora-blue px-4 text-gray-950">Yes</span>
            <span className="bg-white/10 px-4">No</span>
          </span>
        </>
      ),
    },
    { print: "Rebasing to a developer image", after: 1100 },
    {
      print: "Queued for next boot: ghcr.io/ublue-os/aurora-dx:stable",
      after: 900,
    },
    { print: <span className={dim}># after a restart</span>, after: 900 },
    { type: "docker run hello-world" },
    {
      print: (
        <>
          <b>Hello from Docker!</b>
          <br />
          This message shows that your installation appears to be working
          correctly.
        </>
      ),
      after: 600,
    },
  ],
  experiment: [
    { type: "distrobox create -i ubuntu playground" },
    {
      print: "Distrobox 'playground' successfully created.",
      after: 900,
    },
    { type: "distrobox enter playground" },
    { print: "Container Setup Complete!", after: 900 },
    { type: "sudo apt install figlet", prompt: box },
    { type: "figlet Hello!", prompt: box },
    {
      print: (
        <span
          aria-hidden
          className="block leading-tight whitespace-pre text-aurora-lightorange"
        >
          {hello}
        </span>
      ),
    },
    { type: "exit", prompt: box },
  ],
  tools: [
    { type: "brew install bat" },
    {
      print: (
        <>
          <b className="text-aurora-blue">==&gt;</b>{" "}
          <b>Fetching downloads for: bat</b>
        </>
      ),
      after: 500,
    },
    {
      print: (
        <>
          <b className="text-aurora-blue">==&gt;</b> <b>Pouring bat</b>
        </>
      ),
      after: 900,
    },
    { type: "bat hello.py" },
    { print: bat },
    { type: "python3 hello.py" },
    {
      print: (
        <>
          Hello, stargazer!
          <br />
          Hello, stargazer!
          <br />
          Hello, stargazer!
        </>
      ),
    },
  ],
  ai: [
    { type: "ramalama run llama3.2" },
    { type: "Why is the sky blue?", prompt: seal },
    {
      say: "Sunlight bounces around in the air, and blue bounces the most. So blue reaches you from everywhere!",
    },
    { type: "Can anyone else read this?", prompt: seal },
    { say: "Nope. I live on your computer, and I don't get out much." },
  ],
} satisfies Record<string, Line[]>;

export type Topic = keyof typeof scripts;

const TYPING = 45;
const WORD = 90;

/** Gives every line its moment, in ms, and adds up how long it all takes. */
function schedule(lines: Line[]) {
  let now = 0;
  const timed = lines.map((line) => {
    if ("print" in line) now += line.after ?? 250;
    const at = now;
    if ("type" in line) now += 500 + line.type.length * TYPING + 350;
    if ("say" in line) now += line.say.split(" ").length * WORD + 600;
    return { line, at };
  });
  return { timed, end: now + 300 };
}

const scenes = Object.entries(scripts).map(([id, lines]) => {
  const last = lines.findLast((line) => "type" in line);
  return {
    id: id as Topic,
    // The prompt that waits at the end; leaving the box leads back to fish.
    prompt: last && "prompt" in last && id === "ai" ? last.prompt : fish,
    ...schedule(lines),
  };
});

/** How long a topic stays: its scene, plus time to read the end. */
export const sceneLength = (topic: Topic) =>
  (scenes.find(({ id }) => id === topic)?.end ?? 0) + 3500;

const time = (at: number, length = 0, chars = 1) =>
  ({
    "--at": `${at}ms`,
    "--for": `${length}ms`,
    "--chars": chars,
  }) as CSSProperties;

function TerminalLine({ line, at }: { line: Line; at: number }) {
  if ("print" in line) {
    return (
      <div className="maker-line text-zinc-200" style={time(at)}>
        {line.print}
      </div>
    );
  }
  if ("say" in line) {
    return (
      <p className="text-aurora-lightorange">
        {line.say.split(" ").map((word, i) => (
          <span key={i} className="maker-line" style={time(at + i * WORD)}>
            {word}{" "}
          </span>
        ))}
      </p>
    );
  }
  return (
    <p className="maker-line mb-1 not-first:mt-3" style={time(at)}>
      {line.prompt ?? fish}
      <span
        className="maker-typed inline sm:inline-block"
        style={time(at + 500, line.type.length * TYPING, line.type.length)}
      >
        {line.type}
      </span>
    </p>
  );
}

export function MakerTerminal({ topic }: { topic: Topic }) {
  return (
    <BreezeWindow
      title="Konsole"
      icon={<Icon src={icons.kde.konsole} className="size-4" />}
    >
      {/* All scenes share one grid cell, so switching never changes the height. */}
      <div className="grid bg-[#121212] p-4 font-mono text-xs leading-relaxed wrap-anywhere sm:text-sm md:p-6 lg:min-h-[30rem] lg:text-base">
        {scenes.map(({ id, timed, end, prompt }) => (
          <div
            key={id}
            data-active={id === topic || undefined}
            className={cn(
              "maker-scene col-start-1 row-start-1 min-w-0",
              id !== topic && "invisible",
            )}
          >
            {timed.map(({ line, at }) => (
              <TerminalLine key={at} line={line} at={at} />
            ))}
            <p aria-hidden className="maker-line mt-3" style={time(end)}>
              {prompt}
              <span className="maker-caret inline-block h-[1.1em] w-[1ch] bg-white/80 align-text-bottom" />
            </p>
          </div>
        ))}
      </div>
    </BreezeWindow>
  );
}
