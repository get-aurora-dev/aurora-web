/**
 * An Aurora wallpaper covering its box. Never the 4K original: unpacked, that
 * takes 33 MB of graphics memory, and on a drawing nobody sees the difference.
 */
export function Wallpaper({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  return (
    <img
      src={`/art/wallpapers/1920/${id}.webp`}
      srcSet={`/art/wallpapers/thumbs/${id}.webp 960w, /art/wallpapers/1920/${id}.webp 1920w`}
      // Tall boxes on phones crop the sides, so there the height decides.
      sizes="(min-width: 1536px) 1456px, max(100vw, 110vh)"
      alt=""
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
}
