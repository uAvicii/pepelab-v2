import { useRef, type CSSProperties } from "react";
import { home, type HeroCard, type OpenedMedia } from "../data/types";
import { cssVars } from "../lib/cssVars";
import { openHero } from "../lib/openMedia";

interface HeroProps {
  onOpen: (media: OpenedMedia) => void;
}

/** 首屏标题和三列作品墙。悬停才开始拉视频。 */
export function Hero({ onOpen }: HeroProps) {
  const { headline1, headline2, tagline } = home.hero;
  return (
    <section className="section hero" id="top">
      <div className="hero-headline-wrap">
        <h1 className="headline text-1 text-1--hero" aria-label={`${headline1} ${headline2}`}>
          {headline1}
        </h1>
        <div className="headline text-1 text-1--hero" aria-hidden="true">
          {headline2}
        </div>
        <p className="hero-tagline text-5" data-reveal="headline-artifact">
          {tagline}
        </p>
      </div>
      <div className="hero-live-bar text-8">
        <div className="hero-live-left">
          <span className="hero-live-dot" aria-hidden="true" />
          <span className="hero-live-label">LIVE</span>
        </div>
        <div className="hero-live-line" />
        <a className="hero-live-right" href="#building-artifact">
          <span className="hero-live-label">FROM ARTIFACT</span>
          <svg
            className="hero-live-logo"
            width="28"
            height="29"
            viewBox="0 0 28 29"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect width="28" height="28.6087" rx="8" fill="#091114" />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.7267 8.16375C13.1363 7.8769 13.7015 7.97674 13.9884 8.38641L20.336 17.4518C20.6229 17.8615 20.523 18.4267 20.1134 18.7136L17.6407 20.445C17.2311 20.7314 16.6667 20.6318 16.38 20.2223L10.0313 11.1559C9.74481 10.7464 9.84466 10.182 10.254 9.8952L12.7267 8.16375ZM10.3175 14.8884C11.8733 14.8884 13.1348 16.1499 13.1349 17.7057C13.1349 19.2616 11.8733 20.5231 10.3175 20.5231C8.76155 20.5231 7.50009 19.2617 7.50009 17.7057C7.50012 16.1498 8.76157 14.8884 10.3175 14.8884Z"
              fill="white"
            />
          </svg>
        </a>
      </div>
      <div className="hero-grid" style={{ "--hero-grid-cols": 3 } as CSSProperties}>
        {home.heroColumns.map((column) => (
          <div
            className="hero-grid-col"
            style={{ "--col-offset": column.offset } as CSSProperties}
            key={column.offset}
          >
            {column.cards.map((card) => (
              <HeroTile key={card.slug} card={card} onOpen={onOpen} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function HeroTile({ card, onOpen }: { card: HeroCard; onOpen: (media: OpenedMedia) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  function play() {
    const video = videoRef.current;
    if (!video || !card.videoSrc) return;
    if (video.dataset.loaded !== card.videoSrc) {
      video.dataset.loaded = card.videoSrc;
      video.src = card.videoSrc;
    }
    video.play().catch(() => undefined);
  }

  return (
    <div style={cssVars(card.wrapperStyle)}>
      <button
        className="hero-grid-card card-in"
        type="button"
        aria-label={card.title}
        onMouseEnter={play}
        onFocus={play}
        onMouseLeave={() => videoRef.current?.pause()}
        onBlur={() => videoRef.current?.pause()}
        onClick={() => onOpen(openHero(card))}
      >
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={card.posterSrc || undefined}
          className="hero-grid-video"
          width={400}
          style={card.aspect ? { aspectRatio: String(card.aspect) } : undefined}
        />
        {card.posterSrc ? (
          <img src={card.posterSrc} className="hero-grid-poster" alt="" />
        ) : null}
      </button>
    </div>
  );
}
