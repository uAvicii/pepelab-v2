import type { CarouselCard, HeroCard, OpenedMedia } from "../data/types";
import { home } from "../data/types";

export function openHero(card: HeroCard): OpenedMedia {
  return {
    kind: "video",
    title: card.modal?.title || card.title,
    src: card.modal?.src || card.videoSrc,
    poster: card.modal?.poster || card.posterSrc,
    link: card.modal?.link ?? null,
  };
}

export function openCarousel(card: CarouselCard): OpenedMedia {
  const modal = card.modal;
  if (modal?.type === "article") {
    return {
      kind: "article",
      title: modal.articleHeadline || modal.title || card.heading || card.footerLeft,
      subtitle: modal.subtitle,
      html: modal.articleBody || "",
      link: modal.link,
      color: modal.headlineColor,
    };
  }
  if (modal?.type === "photo-group") {
    return {
      kind: "photos",
      title: card.footerLeft,
      srcs: modal.srcs || card.imageSrcs,
    };
  }
  return {
    kind: "video",
    title: modal?.title || card.heading || card.footerLeft,
    src: card.videoSrc || modal?.src || null,
    poster: card.imageSrcs[0] || modal?.poster || null,
    link: modal?.link ?? null,
  };
}

export function openManifesto(): OpenedMedia {
  return {
    kind: "article",
    title: home.manifesto.headline,
    subtitle: null,
    html: home.manifesto.body.replaceAll("[manifesto-break]", ""),
    link: null,
    color: null,
  };
}

export function openStudio(): OpenedMedia {
  return {
    kind: "article",
    title: "The Studio",
    subtitle: null,
    html: `<p><img src="${home.studio.imageSrc}" alt="Shopify Design studio" /></p><p>${home.studio.description}</p>`,
    link: null,
    color: null,
  };
}
