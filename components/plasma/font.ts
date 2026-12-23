import { Noto_Sans } from "next/font/google"

/** Plasma's interface font. Fetched only when a Plasma window is on the page. */
export const notoSans = Noto_Sans({ subsets: ["latin"], preload: false })
