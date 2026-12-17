import { useEffect, useRef, useState } from "react";
import { Play, Video } from "lucide-react";
import type { FacilitatorVideo } from "../data/facilitatorVideos";

const VIMEO_API_SRC = "https://player.vimeo.com/api/player.js";

type VimeoPlayerInstance = {
  setMuted: (muted: boolean) => Promise<boolean>;
  setVolume: (volume: number) => Promise<number>;
  play: () => Promise<void>;
  pause: () => Promise<void>;
  destroy: () => Promise<void>;
};

declare global {
  interface Window {
    Vimeo?: {
      Player: new (iframe: HTMLIFrameElement) => VimeoPlayerInstance;
    };
  }
}

function loadVimeoScript(): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  if (window.Vimeo?.Player) return Promise.resolve();

  const existing = document.querySelector<HTMLScriptElement>(`script[src="${VIMEO_API_SRC}"]`);
  if (existing) {
    return new Promise((resolve) => {
      if (window.Vimeo?.Player) {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
    });
  }

  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = VIMEO_API_SRC;
    script.async = true;
    script.addEventListener("load", () => resolve(), { once: true });
    document.body.appendChild(script);
  });
}

function withSoundAutoplay(url: string): string {
  try {
    const parsed = new URL(url);
    parsed.searchParams.set("autoplay", "1");
    parsed.searchParams.set("muted", "0");
    return parsed.toString();
  } catch {
    return `${url}${url.includes("?") ? "&" : "?"}autoplay=1&muted=0`;
  }
}

export default function VideoPlayer({
  video,
  isActive,
  onActivate,
}: {
  video: FacilitatorVideo;
  isActive: boolean;
  onActivate: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const vimeoPlayerRef = useRef<VimeoPlayerInstance | null>(null);
  const [started, setStarted] = useState(false);

  const baseVimeoSrc =
    video.sourceType === "vimeo"
      ? (video.embedSrc ??
        (video.vimeoId
          ? `https://player.vimeo.com/video/${encodeURIComponent(video.vimeoId)}?autopause=0&player_id=0&app_id=58479`
          : undefined))
      : undefined;

  // Preload Vimeo player.js when component mounts
  useEffect(() => {
    if (baseVimeoSrc) {
      loadVimeoScript().catch(() => undefined);
    }
  }, [baseVimeoSrc]);

  // Attach Vimeo Player API once iframe is mounted to ensure unmuted audio & clean pause switching
  useEffect(() => {
    if (!started || !baseVimeoSrc || !iframeRef.current) return;
    let cancelled = false;

    loadVimeoScript().then(() => {
      if (cancelled || !iframeRef.current || !window.Vimeo?.Player) return;
      const player = new window.Vimeo.Player(iframeRef.current);
      vimeoPlayerRef.current = player;
      player
        .setMuted(false)
        .then(() => player.setVolume(1))
        .then(() => player.play())
        .catch(() => undefined);
    });

    return () => {
      cancelled = true;
      if (vimeoPlayerRef.current) {
        vimeoPlayerRef.current.destroy().catch(() => undefined);
        vimeoPlayerRef.current = null;
      }
    };
  }, [started, baseVimeoSrc]);

  // Pause this player automatically if another module starts playing
  useEffect(() => {
    if (!isActive) {
      if (videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
      if (vimeoPlayerRef.current) {
        vimeoPlayerRef.current.pause().catch(() => undefined);
      }
    }
  }, [isActive]);

  // 1. Direct MP4 playback
  if (video.sourceType === "mp4" && video.videoUrl) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-forest">
        <video
          ref={videoRef}
          src={video.videoUrl}
          poster={video.thumbnail}
          controls
          playsInline
          onPlay={onActivate}
          className="h-full w-full bg-black object-cover"
        >
          Your browser does not support video playback.
        </video>
      </div>
    );
  }

  // 2. Vimeo / Embed click-to-play with video icon overlay & unmuted playback
  const activeEmbedSrc =
    video.sourceType === "vimeo"
      ? baseVimeoSrc
      : video.sourceType === "embed"
        ? video.videoUrl
        : undefined;

  if (activeEmbedSrc) {
    const aspectPadding = video.aspectPadding ?? "56.25%";

    if (!started) {
      return (
        <button
          type="button"
          onClick={() => {
            onActivate();
            setStarted(true);
          }}
          aria-label={`Play ${video.title}`}
          style={{ padding: `${aspectPadding} 0 0 0`, position: "relative" }}
          className="group/play block w-full cursor-pointer overflow-hidden bg-[#102a22] text-left focus-visible:outline-2 focus-visible:outline-forest"
        >
          <img
            src={video.thumbnail}
            alt={video.title}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-75 transition-transform duration-500 ease-out group-hover/play:scale-[1.04]"
            loading="lazy"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,42,34,0.22)_0%,rgba(16,42,34,0.45)_60%,rgba(16,42,34,0.78)_100%)] transition-opacity duration-300 group-hover/play:opacity-90"
          />

          {/* Top-left Video icon badge & top-right duration */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 px-4 py-3">
            <span className="inline-flex items-center gap-1.5 rounded border border-white/25 bg-forest/85 px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] text-white uppercase">
              <Video className="size-3.5 text-sage" strokeWidth={1.8} aria-hidden />
              Training Video
            </span>
            {video.duration && (
              <span className="rounded bg-forest/85 px-2 py-0.5 text-[11px] font-medium text-white tabular-nums">
                {video.duration}
              </span>
            )}
          </div>

          {/* Center Play button */}
          <span
            aria-hidden
            className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/60 bg-forest/90 text-white shadow-lg transition-all duration-200 group-hover/play:scale-110 group-hover/play:border-white group-hover/play:bg-white group-hover/play:text-forest"
          >
            <Play className="ml-0.5 size-6 fill-current" strokeWidth={1.5} />
          </span>

          {/* Subtle bottom prompt */}
          <span className="absolute bottom-3 left-4 text-xs font-medium text-white/90">
            Click to play video with sound
          </span>
        </button>
      );
    }

    return (
      <div className="w-full overflow-hidden bg-[#0B121E]">
        <div style={{ padding: `${aspectPadding} 0 0 0`, position: "relative" }}>
          <iframe
            ref={iframeRef}
            src={withSoundAutoplay(activeEmbedSrc)}
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
            title={video.title}
            allowFullScreen
          />
        </div>
      </div>
    );
  }

  // 3. Fallback poster
  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[#102a22]">
      <img
        src={video.thumbnail}
        alt={video.title}
        className="h-full w-full object-cover object-center opacity-70"
        loading="lazy"
      />
    </div>
  );
}
