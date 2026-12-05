import raw from "./home.json";

export interface VideoModal {
  type: string;
  title: string;
  src: string | null;
  poster: string | null;
  link: string | null;
}

export interface HeroCard {
  slug: string;
  title: string;
  aspect?: number;
  videoSrc: string | null;
  posterSrc: string | null;
  wrapperStyle: string;
  modal: VideoModal | null;
}

export interface HeroColumn {
  offset: number;
  cards: HeroCard[];
}

export interface CarouselModal {
  type: string;
  title: string | null;
  subtitle: string | null;
  src: string | null;
  poster: string | null;
  link: string | null;
  articleHeadline: string | null;
  articleBody: string | null;
  headlineColor: string | null;
  srcs: string[] | null;
}

export interface CarouselCard {
  slug: string | null;
  variant: string;
  assetMode: string | null;
  mediaType: string | null;
  bg: string;
  fg: string;
  footerFg: string;
  footerLeft: string;
  footerRight: string;
  bgText: string | null;
  bgImage: string | null;
  heading: string | null;
  videoSrc: string | null;
  imageSrcs: string[];
  style: string;
  modal: CarouselModal | null;
}

export interface HomeContent {
  hero: { headline1: string; headline2: string; tagline: string };
  clock: { headline: string; body: string; ctaLabel: string };
  carouselCopy: { headline1: string; headline2: string; tagline: string };
  nextEvent: { title: string; date: string; url: string; imageSrc: string };
  studio: { imageSrc: string; description: string };
  manifesto: { headline: string; body: string };
  heroColumns: HeroColumn[];
  carouselCards: CarouselCard[];
}

export type OpenedMedia =
  | {
      kind: "video";
      title: string;
      src: string | null;
      poster: string | null;
      link: string | null;
    }
  | {
      kind: "article";
      title: string;
      subtitle: string | null;
      html: string;
      link: string | null;
      color: string | null;
    }
  | { kind: "photos"; title: string; srcs: string[] };

export const home = raw as HomeContent;
