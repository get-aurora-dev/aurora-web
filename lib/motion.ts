/**
 * Whether the site moves lives in `data-motion` on <html>, "on" or "off". CSS
 * reads it through the `motion-safe` variant, components through `useMotionOff`.
 */

/** Runs before the first paint: the visitor's choice, else their system's. */
export const motionScript = `(() => {
  const system = matchMedia("(prefers-reduced-motion: reduce)");
  const apply = () => {
    let choice;
    try { choice = localStorage.getItem("motion") } catch {}
    document.documentElement.dataset.motion =
      choice || (system.matches ? "off" : "on");
  };
  apply();
  system.addEventListener("change", apply);
})()`;

export const isMotionOff = () =>
  document.documentElement.dataset.motion === "off";

/** Calls back whenever motion is switched on or off; returns the undo. */
export function onMotionChange(listener: () => void) {
  const observer = new MutationObserver(listener);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-motion"],
  });
  return () => observer.disconnect();
}

/** For scrollTo and friends, which CSS cannot switch off. */
export const scrollBehavior = (): ScrollBehavior =>
  isMotionOff() ? "auto" : "smooth";
