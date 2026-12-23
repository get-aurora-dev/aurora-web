/** Text whose words come into focus one by one. */
export default function BlurText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <p className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span
            className="inline-block motion-safe:animate-[blur-in_0.7s_ease-out_both]"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            {word}
          </span>{" "}
        </span>
      ))}
    </p>
  );
}
