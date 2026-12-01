import type { LucideIcon } from "lucide-react";

export interface VideoEmbedProps {
  /** Short ordinal shown above the title, e.g. "Assembly". */
  label: string;
  title: string;
  /** What the video covers. */
  description: string;
  icon: LucideIcon;
  tint?: "primary" | "secondary";
  /** YouTube video id, e.g. the `xAA_9O5aW8E` in a watch?v= link. */
  youTubeId: string;
}

/**
 * A real video in the same card frame as VideoPlaceholder, so a page can mix
 * the two while the rest of the videos are still being filmed. The iframe sits
 * in a 16:9 box and loads lazily, since these cards are well below the fold.
 */
const VideoEmbed = ({
  label,
  title,
  description,
  icon: Icon,
  tint = "primary",
  youTubeId,
}: VideoEmbedProps) => (
  <article className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-base">
    <div className="aspect-video bg-muted border-b border-border">
      <iframe
        className="w-full h-full"
        src={`https://www.youtube-nocookie.com/embed/${youTubeId}`}
        title={title}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>

    <div className="p-6">
      <div className="flex items-start gap-4 mb-4">
        <div
          className={`w-12 h-12 rounded-lg ${tint === "secondary" ? "bg-secondary/20" : "bg-primary/10"} flex items-center justify-center flex-shrink-0`}
        >
          <Icon aria-hidden="true" className={`w-6 h-6 ${tint === "secondary" ? "text-secondary" : "text-primary"}`} />
        </div>
        <div>
          <div className="text-sm font-semibold text-primary-dark mb-1">{label}</div>
          <h3 className="text-xl font-bold">{title}</h3>
        </div>
      </div>
      <p className="text-muted-foreground">{description}</p>
    </div>
  </article>
);

export default VideoEmbed;
