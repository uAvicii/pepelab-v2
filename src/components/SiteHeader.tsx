import { home } from "../data/types";

const MARQUEE_REPEAT = 6;

/** 顶栏：标志和下一场活动。 */
export function SiteHeader() {
  const event = home.nextEvent;
  const unit = `${event.title}   ·   `;
  return (
    <header className="site-header">
      <a className="site-logo-link" href="#top" aria-label="Shopify Design home">
        <img
          src="/icons/logo.svg"
          alt="Shopify Design"
          width={121}
          height={34}
          className="site-logo"
        />
      </a>
      <a
        href={event.url}
        target="_blank"
        rel="noopener noreferrer"
        className="header-cta-link"
        aria-label={`${event.title} — ${event.date}`}
      >
        <div className="button-row btn-cta hero-cta">
          <div className="btn-pill text-7">
            <div className="btn-pill__marquee" aria-hidden="true">
              <span className="btn-pill__marquee-track">
                {[0, 1].map((group) => (
                  <span className="btn-pill__marquee-group" key={group}>
                    {Array.from({ length: MARQUEE_REPEAT }, (_, index) => (
                      <span className="btn-pill__marquee-unit" key={index}>
                        {unit}
                      </span>
                    ))}
                  </span>
                ))}
              </span>
            </div>
            <img
              src={event.imageSrc}
              alt=""
              className="btn-pill__marquee-icon hero-cta-marquee-icon"
              width={64}
              height={64}
            />
            <span className="btn-cta__sub hero-cta-date">{event.date}</span>
          </div>
          <div className="btn-pill text-7 btn-pill--icon">
            <img
              src="/icons/arrow-outward.svg"
              alt=""
              className="btn-pill__icon"
              width={24}
              height={24}
            />
          </div>
        </div>
      </a>
    </header>
  );
}
