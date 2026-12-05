import { useEffect, useRef, useState, type CSSProperties } from "react";
import { home, type CarouselCard, type OpenedMedia } from "../data/types";
import { cssVars } from "../lib/cssVars";
import { openCarousel } from "../lib/openMedia";

interface CarouselProps {
  onOpen: (media: OpenedMedia) => void;
}

/** 横向卡片带，结构对齐原站，方便沿用同一套卡片样式。 */
export function Carousel({ onOpen }: CarouselProps) {
  const copy = home.carouselCopy;
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setEntered(true);
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section carousel-section" id="building-artifact">
      <div className="carousel-headline-stack">
        <h2 className="headline text-1 text-1--carousel" aria-label={`${copy.headline1} ${copy.headline2}`}>
          {copy.headline1}
        </h2>
        <div className="headline carousel-line-2 text-1 text-1--carousel" aria-hidden="true">
          {copy.headline2}
        </div>
        <p className="carousel-tagline text-5" data-reveal="headline-artifact">
          {copy.tagline}
        </p>
      </div>
      <div
        ref={scrollerRef}
        className={`carousel-container${entered ? " carousel-container-entered" : ""}`}
        style={{ "--carousel-enter-center-distance": "8.5" } as CSSProperties}
      >
        {home.carouselCards.map((card) => (
          <CarouselTile key={card.slug || card.footerLeft + card.footerRight} card={card} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}

function CarouselTile({
  card,
  onOpen,
}: {
  card: CarouselCard;
  onOpen: (media: OpenedMedia) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const label = card.heading || card.footerLeft;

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
    <button
      type="button"
      className="carousel-card carousel-card--interactive"
      style={cssVars(card.style)}
      aria-label={`Open ${label}`}
      onClick={() => onOpen(openCarousel(card))}
      onMouseEnter={play}
      onMouseLeave={() => videoRef.current?.pause()}
    >
      <div className="carousel-card-shell carousel-card-hoverable">
        <div className="carousel-card-inner">
          {card.bgText ? (
            <span className="carousel-card-bg-text text-1 text-1--card-bg">{card.bgText}</span>
          ) : null}
          {card.bgImage ? (
            <img src={card.bgImage} alt="" className="carousel-card-bg-image" width={415} height={558} />
          ) : null}
          {card.heading ? <h3 className="carousel-card-heading text-3 text-3--card">{card.heading}</h3> : null}
          {card.assetMode === "stack" ? (
            <div className="carousel-card-media carousel-card-media--stack carousel-card-media--stack-3">
              {card.imageSrcs.map((src) => (
                <img key={src} src={src} alt="" className="carousel-card-stack-img" width={270} height={270} />
              ))}
            </div>
          ) : null}
          {card.assetMode === "single" ? (
            <div className="carousel-card-media carousel-card-media--single">
              <div className="carousel-card-media-frame">
                {card.mediaType === "video" ? (
                  <>
                    <video
                      ref={videoRef}
                      muted
                      loop
                      playsInline
                      preload="none"
                      poster={card.imageSrcs[0]}
                      className="carousel-card-media-img"
                      width={240}
                      height={262}
                    />
                    <span className="carousel-card-play-label text-7 text-7--card">
                      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path d="M4 2.5v11l9-5.5z" />
                      </svg>
                      Play
                    </span>
                  </>
                ) : (
                  <img
                    src={card.imageSrcs[0]}
                    alt=""
                    className="carousel-card-media-img"
                    width={240}
                    height={262}
                  />
                )}
              </div>
            </div>
          ) : null}
          <div className="carousel-card-footer text-8 text-8--card">
            <span className="carousel-card-footer-left">{card.footerLeft}</span>
            <span className="carousel-card-footer-right">{card.footerRight}</span>
          </div>
        </div>
      </div>
    </button>
  );
}
