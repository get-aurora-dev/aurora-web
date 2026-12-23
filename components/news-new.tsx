"use client";

import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { type RefObject, useEffect, useState } from "react";

const BLOG = "https://docs.getaurora.dev/blog";

type Post = {
  title: string;
  url: string;
  description?: string;
  published: Date;
  authors: string;
};

async function getRecentPosts(): Promise<Post[]> {
  const res = await fetch(`${BLOG}/rss.xml`);
  if (!res.ok) throw new Error(`Feed answered ${res.status}`);
  const feed = new DOMParser().parseFromString(await res.text(), "text/xml");
  if (feed.querySelector("parsererror")) throw new Error("Feed is not valid");

  return [...feed.querySelectorAll("item")]
    .map((item) => {
      const text = (tag: string) =>
        item.querySelector(tag)?.textContent.trim() ?? "";
      const title = text("title");
      const description = text("description").replace(/<[^>]*>/g, "");
      return {
        title,
        url: text("link"),
        // Many descriptions only repeat the title.
        description: title.toLowerCase().includes(description.toLowerCase())
          ? undefined
          : description,
        published: new Date(text("pubDate")),
        // RSS writes authors as "mail@example.org (Name)".
        authors: [...item.querySelectorAll("author")]
          .map(({ textContent }) => textContent.match(/\((.+)\)/)?.[1])
          .filter(Boolean)
          .join(", "),
      };
    })
    .filter(({ title, url }) => title && url.startsWith(BLOG))
    .slice(0, 3);
}

const card =
  "min-h-60 rounded-3xl lg:min-h-76 border border-zinc-500/40 bg-night";

function PostCard({ post }: { post: Post }) {
  const locale = useLocale();

  return (
    <a
      href={post.url}
      target="_blank"
      rel="noreferrer"
      className={cn(
        card,
        "group flex flex-col p-8 transition-colors hover:border-aurora-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aurora-blue",
      )}
    >
      <p className="text-sm text-zinc-400">
        {/* Published at midnight UTC; local time could show the day before. */}
        {post.published.toLocaleDateString(locale, {
          year: "numeric",
          month: "long",
          day: "numeric",
          timeZone: "UTC",
        })}
      </p>
      <h3 className="mt-3 text-2xl font-semibold text-balance transition-colors group-hover:text-aurora-blue">
        {post.title}
      </h3>
      {post.description && (
        <p className="mt-2 line-clamp-2 text-lg text-zinc-300">
          {post.description}
        </p>
      )}
      <p className="mt-auto pt-6 text-sm text-zinc-400">{post.authors}</p>
    </a>
  );
}

export default function NewsFromBlog({
  newsRef,
}: {
  newsRef: RefObject<HTMLDivElement | null>;
}) {
  const t = useTranslations("News");
  // Loaded in the browser only: posts baked in at build time would no longer
  // match once a new one is out.
  const [posts, setPosts] = useState<Post[] | "failed">();

  useEffect(() => {
    getRecentPosts().then(setPosts, () => {
      setPosts("failed");
    });
  }, []);

  return (
    <section
      ref={newsRef}
      className="flex w-full max-w-(--breakpoint-xl) scroll-mt-28 flex-col items-center gap-10"
    >
      <div className="text-center">
        <h2 className="bg-linear-to-r from-aurora-blue to-aurora-lightorange bg-clip-text py-2 text-4xl font-bold text-transparent lg:text-7xl">
          {t("title")}
        </h2>
        <p className="mt-4 text-xl">{t("latest-from-blog")}</p>
      </div>

      {posts === "failed" || posts?.length === 0 ? (
        <div className="flex flex-col items-center gap-4 text-xl text-zinc-300">
          <img src="/art/characters/small/echo.webp" alt="" className="h-60" />
          {t(posts === "failed" ? "failed-to-load" : "no-posts")}
        </div>
      ) : (
        <div className="grid w-full gap-6 lg:grid-cols-3" aria-busy={!posts}>
          {posts
            ? posts.map((post) => <PostCard key={post.url} post={post} />)
            : [0, 1, 2].map((i) => (
                <div key={i} className={cn(card, "motion-safe:animate-pulse")}>
                  {i === 0 && <span className="sr-only">{t("loading")}</span>}
                </div>
              ))}
        </div>
      )}

      <a
        href={BLOG}
        target="_blank"
        rel="noreferrer"
        className="group inline-flex items-center gap-1 text-lg font-semibold text-aurora-blue underline-offset-4 hover:underline"
      >
        {t("view-all")}
        <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
      </a>
    </section>
  );
}
