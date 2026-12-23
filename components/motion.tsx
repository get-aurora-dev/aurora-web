"use client";

import { isMotionOff, onMotionChange } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

export const useMotionOff = () =>
  useSyncExternalStore(onMotionChange, isMotionOff, () => false);

/** True while `ref` is on screen and motion is on: only then run a timer. */
export function useAnimating(ref: RefObject<HTMLElement | null>, amount = 0) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: amount },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
    };
  }, [ref, amount]);

  return !useMotionOff() && inView;
}

/**
 * Counts through `count` steps, only while on screen and motion is welcome.
 * `ms` is how long a step lasts, or a function of the step.
 */
export function useStep(
  count: number,
  ms: number | ((step: number) => number),
) {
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
    return () => {
      clearInterval(id);
    };
  }, [animating, count, ms, step]);

  // Switched off, every scene rests on its first, complete picture.
  return [ref, off ? 0 : step] as const;
}

/** Pauses every CSS animation inside `ref` while it is off screen. */
export function usePauseOffscreen(
  ref: RefObject<HTMLElement | null>,
  amount = 0,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => el.toggleAttribute("data-offscreen", !entry.isIntersecting),
      { threshold: amount },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, [ref, amount]);
}

/**
 * Leaves its children out until the visitor is about to see them. Give it the
 * children's height, so nothing moves when they arrive.
 */
export function WhenNear({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "400px" },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {near && children}
    </div>
  );
}

/** Its children rise in the first time they are scrolled to. */
export function RiseIn({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.dataset.arrived = "";
      observer.disconnect();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={cn("rise-in", className)}>
      {children}
    </div>
  );
}

/** Stops or starts everything that moves, and remembers it. */
export function MotionToggle({
  className,
  iconOnly = false,
}: {
  className?: string;
  iconOnly?: boolean;
}) {
  const t = useTranslations("Motion");
  const off = useMotionOff();
  const label = t(off ? "play" : "pause");
  const Icon = off ? Play : Pause;

  return (
    <button
      type="button"
      aria-label={label}
      title={iconOnly ? label : undefined}
      onClick={() => {
        const motion = off ? "on" : "off";
        try {
          localStorage.setItem("motion", motion);
        } catch {
          // Without storage the choice lasts until the page is left.
        }
        document.documentElement.dataset.motion = motion;
      }}
      className={cn("inline-flex items-center gap-2", className)}
    >
      <Icon className="size-4.5" />
      {!iconOnly && label}
    </button>
  );
}
