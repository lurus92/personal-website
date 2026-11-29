import { useState } from 'react';

interface VideoEmbedProps {
  youtubeId: string;
  title: string;
  outlet: string;
}

// Click-to-load YouTube embed: nothing is requested from YouTube until the visitor presses play,
// then the privacy-enhanced (youtube-nocookie) player loads.
const VideoEmbed = ({ youtubeId, title, outlet }: VideoEmbedProps) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-line bg-black">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="theme-navy group absolute inset-0 flex h-full w-full flex-col items-start justify-end bg-bg p-6 text-left text-fg sm:p-10"
          aria-label={`Play video: ${title}`}
          data-analytics-event="video_start"
          data-analytics-category="Press"
          data-analytics-label={title}
        >
          <span className="absolute left-1/2 top-1/2 inline-flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-on-accent transition-transform group-hover:scale-105 sm:h-20 sm:w-20">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="font-mono text-xs text-muted">{outlet} · Interview</span>
          <span className="mt-2 hidden max-w-[28ch] text-xl font-semibold sm:block tracking-tight sm:text-3xl [text-wrap:balance]">{title}</span>
          <span className="mt-3 hidden text-xs text-muted sm:block">Plays from YouTube. Nothing loads until you press play.</span>
        </button>
      )}
    </div>
  );
};

export default VideoEmbed;
