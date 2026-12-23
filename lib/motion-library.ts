import { MotionGlobalConfig } from "motion/react";
import { isMotionOff, onMotionChange } from "@/lib/motion";

// Import the animation library from here, so it follows the site's switch: with
// motion off it jumps straight to the end. It is big: the homepage does
// without it, only the art gallery uses it.
if (typeof document !== "undefined") {
  const sync = () => {
    MotionGlobalConfig.skipAnimations = isMotionOff();
  };
  sync();
  onMotionChange(sync);
}

export { AnimatePresence, motion } from "motion/react";
