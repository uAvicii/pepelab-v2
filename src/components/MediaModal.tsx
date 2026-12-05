import { useEffect } from "react";
import type { OpenedMedia } from "../data/types";

interface MediaModalProps {
  media: OpenedMedia | null;
  onClose: () => void;
}

/** 复用原站弹层样式，展示视频、文章或一组照片。 */
export function MediaModal({ media, onClose }: MediaModalProps) {
  useEffect(() => {
    if (!media) return;
    document.documentElement.classList.add("modal-open");
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("modal-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [media, onClose]);

  if (!media) return null;

  return (
    <div className="ws3-modal-overlay ws3-modal-overlay--open" aria-hidden="false">
      <div className="ws3-modal-overlay--inner" role="dialog" aria-modal="true" aria-label={media.title}>
        <div className="ws3-modal-backdrop" onClick={onClose} />
        <div className="ws3-modal-card">
          <button type="button" className="media-modal-close" onClick={onClose} aria-label="Close">
            <img src="/icons/close.svg" alt="" width={20} height={20} />
          </button>
          <div className="media-modal-body">
            {media.kind === "video" ? <VideoBody media={media} /> : null}
            {media.kind === "article" ? <ArticleBody media={media} /> : null}
            {media.kind === "photos" ? <PhotoBody media={media} /> : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function VideoBody({ media }: { media: Extract<OpenedMedia, { kind: "video" }> }) {
  return (
    <>
      {media.src ? (
        <video src={media.src} poster={media.poster || undefined} controls autoPlay muted playsInline />
      ) : media.poster ? (
        <img src={media.poster} alt="" />
      ) : null}
      <h2 className="text-4" style={{ marginTop: 16 }}>
        {media.title}
      </h2>
      {media.link ? (
        <a className="media-modal-link" href={media.link} target="_blank" rel="noopener noreferrer">
          Open link
        </a>
      ) : null}
    </>
  );
}

function ArticleBody({ media }: { media: Extract<OpenedMedia, { kind: "article" }> }) {
  return (
    <>
      <h2 className="text-4" style={{ color: media.color || undefined }}>
        {media.title}
      </h2>
      {media.subtitle ? <p className="text-8">{media.subtitle}</p> : null}
      <div className="ws3-modal-article-body" dangerouslySetInnerHTML={{ __html: media.html }} />
      {media.link ? (
        <a className="media-modal-link" href={media.link} target="_blank" rel="noopener noreferrer">
          Open link
        </a>
      ) : null}
    </>
  );
}

function PhotoBody({ media }: { media: Extract<OpenedMedia, { kind: "photos" }> }) {
  return (
    <>
      <h2 className="text-4">{media.title}</h2>
      <div className="photo-grid">
        {media.srcs.map((src) => (
          <img key={src} src={src} alt="" />
        ))}
      </div>
    </>
  );
}
