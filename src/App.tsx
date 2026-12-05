import { useCallback, useState } from "react";
import type { OpenedMedia } from "./data/types";
import { useReveal } from "./hooks/useReveal";
import { openManifesto, openStudio } from "./lib/openMedia";
import { Carousel } from "./components/Carousel";
import { Countdown } from "./components/Countdown";
import { Hero } from "./components/Hero";
import { MediaModal } from "./components/MediaModal";
import { RemoteSection } from "./components/RemoteSection";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";

export function App() {
  const [media, setMedia] = useState<OpenedMedia | null>(null);
  const close = useCallback(() => setMedia(null), []);
  useReveal();

  return (
    <div className="layout-root">
      <SiteHeader />
      <main
        className="layout-inner"
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (target.closest(".remote-studio-thumb")) setMedia(openStudio());
        }}
      >
        <Hero onOpen={setMedia} />
        <Countdown onOpenManifesto={() => setMedia(openManifesto())} />
        <Carousel onOpen={setMedia} />
        <RemoteSection />
        <SiteFooter />
      </main>
      <MediaModal media={media} onClose={close} />
    </div>
  );
}
