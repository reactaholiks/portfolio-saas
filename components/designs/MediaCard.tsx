// Reusable framed media card. Accepts mp4 (video), gif, or static image.
// Kind is auto-detected from the file extension, or pass `kind` explicitly.

export type MediaKind = "video" | "gif" | "image";

export interface MediaCardProps {
  /** Path or URL: e.g. /media/reel.mp4, /media/loop.gif, /media/shot.jpg */
  src: string;
  /** Optional override; otherwise inferred from the extension. */
  kind?: MediaKind;
  /** Poster frame for videos (shown before playback). */
  poster?: string;
  /** Alt text for images/gifs (accessibility). */
  alt?: string;
  /** Aspect ratio of the frame. Defaults to 4 / 3. */
  aspect?: string;
  className?: string;
}

function detectKind(src: string): MediaKind {
  const ext = src.split("?")[0].split(".").pop()?.toLowerCase();
  if (ext === "mp4" || ext === "webm" || ext === "mov") return "video";
  if (ext === "gif") return "gif";
  return "image";
}

export default function MediaCard({
  src,
  kind,
  poster,
  alt = "",
  aspect = "4 / 3",
  className = "",
}: MediaCardProps) {
  const resolved = kind ?? detectKind(src);

  return (
    <div className={`group relative ${className}`}>
      {/* Bronze atmospheric glow behind the card */}
      <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-bronze/10 opacity-70 blur-2xl" />

      <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-2xl shadow-black/50">
        <div className="relative w-full" style={{ aspectRatio: aspect }}>
          {resolved === "video" ? (
            <video
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              src={src}
              poster={poster}
              autoPlay
              loop
              muted
              playsInline
            />
          ) : (
            // Native <img> for both image + gif so gif animation is preserved.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              src={src}
              alt={alt}
              loading="lazy"
            />
          )}

          {/* Subtle bottom-up sheen for depth */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
        </div>
      </div>
    </div>
  );
}
