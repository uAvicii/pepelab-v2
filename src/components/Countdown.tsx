import { home } from "../data/types";
import { ClockFace } from "./ClockFace";

interface CountdownProps {
  onOpenManifesto: () => void;
}

/** 宣言和时钟。大数字仍由原样式控制，按钮打开完整宣言。 */
export function Countdown({ onOpenManifesto }: CountdownProps) {
  const clock = home.clock;
  return (
    <section className="section countdown">
      <div className="countdown-stage">
        <div className="countdown-stage-sticky">
          <ClockFace />
          <div className="manifesto manifesto--countdown">
            <div className="manifesto-columns">
              <div className="manifesto-left">
                <h2 className="headline manifesto-headline text-4">{clock.headline}</h2>
              </div>
              <div className="manifesto-right">
                <p className="manifesto-body text-5">{clock.body}</p>
                <button
                  type="button"
                  className="button-row btn-dark manifesto-btn"
                  onClick={onOpenManifesto}
                >
                  <div className="btn-pill text-7">
                    <div className="btn-pill__text">
                      <img
                        src="/icons/design-mark-white.svg"
                        alt=""
                        className="btn-pill__icon manifesto-btn__mark"
                        width={24}
                        height={24}
                      />
                      <span className="btn-pill__text-main">{clock.ctaLabel}</span>
                    </div>
                  </div>
                  <div className="btn-pill text-7 btn-pill--icon">
                    <img
                      src="/icons/arrow-forward-white.svg"
                      alt=""
                      className="btn-pill__icon btn-pill__icon--forward"
                      width={24}
                      height={24}
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>
          <div className="headline countdown-headline-type" data-id="countdown-headline" aria-hidden="true">
            26
          </div>
          <div className="shape cd-ring" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
