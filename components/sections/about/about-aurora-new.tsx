import Contributors from "@/components/sections/contributors";
import AboutDocs from "@/components/sections/about/docs";
import YourNewDesktop from "@/components/sections/about/your-new-desktop";
import ForYou from "@/components/sections/about/for-you";
import ParadigmShift from "@/components/sections/about/paradigm-shift";
import ForDevelopers from "@/components/sections/about/for-developers";
import { RefObject } from "react";
import DownloadAurora from "@/components/sections/download/download";
import NewsFromBlog from "@/components/news-new";
import { StarsBackground } from "@/components/ui/stars-background";

export default function AboutAuroraNew({
  aboutRef,
  downloadRef,
  newsRef,
}: {
  aboutRef: RefObject<HTMLDivElement | null>;
  downloadRef: RefObject<HTMLDivElement | null>;
  newsRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <main className={"relative min-h-dvh bg-gray-950 px-4 py-20 text-white md:px-10"}>
      <StarsBackground />
      <div ref={aboutRef} className={"relative z-10 flex flex-row gap-10"}>
        <div className="flex w-full min-w-0 flex-col items-center justify-center gap-28 lg:gap-44">
          <YourNewDesktop />
          <ParadigmShift />
          <ForYou />
          <ForDevelopers />
          <Contributors />
          <AboutDocs />
          <NewsFromBlog newsRef={newsRef} />
          <DownloadAurora downloadRef={downloadRef} />
        </div>
      </div>
    </main>
  );
}
