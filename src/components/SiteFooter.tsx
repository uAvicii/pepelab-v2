/** 页脚招聘入口。 */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-top">
        <span className="site-footer-title text-8">
          Shopify <span className="site-footer-title-dim">Design</span>
        </span>
        <span className="site-footer-year text-8">2026</span>
      </div>
      <hr className="site-footer-rule" />
      <div className="site-footer-body">
        <h2 className="site-footer-headline text-4 text-4--loose">Help shape what comes next</h2>
        <a
          href="https://www.shopify.com/careers/disciplines/design?utm_source=s.d"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="button-row btn-cta">
            <div className="btn-pill text-7">
              <div className="btn-pill__text">
                <span className="btn-pill__text-main">Join Shopify</span>
                <img src="/icons/shop-bag.svg" alt="" className="btn-pill__icon" width={24} height={24} />
                <span className="btn-cta__sub">Open Roles</span>
              </div>
            </div>
          </div>
        </a>
      </div>
    </footer>
  );
}
