import { useEffect } from "react";

/** 原样式把 data-reveal="headline-artifact" 设成透明，进入视口后再淡入。 */
export function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal='headline-artifact']");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("label-in");
        }
      },
      { threshold: 0.2 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}
