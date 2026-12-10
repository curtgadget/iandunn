// types.ts — the shape of src/data/caseStudies.js, so pages get real types
// from a plain JS data file.
import type { ImageMetadata } from 'astro';

export interface Link {
  label: string;
  href: string;
}

export interface ProjectBlock {
  heading: string;
  /** In these strings, [text](href) becomes a link. */
  paragraphs: string[];
  /** Optional ruled list under the paragraphs. */
  list?: string[];
  image: ImageMetadata;
  imageAlt: string;
  /** phone: a device frame; card: a rounded, ruled card; bare: the image alone. */
  frame: 'phone' | 'card' | 'bare';
}

export interface ProjectPageData {
  kicker: string;
  tagline: string;
  actions: Link[];
  stores?: { ios?: string; android?: string };
  cover: ImageMetadata;
  coverAlt: string;
  coverBg: string;
  why: {
    problem: string;
    tradeoff: string;
    tradeoffLink?: Link;
    different: string;
  };
  /** The ground behind the product section: black is FutAve's alone. */
  stage: 'black' | 'plaster';
  blocks: ProjectBlock[];
  built: {
    paragraphs: string[];
    rows: [string, string][];
  };
  /** One line for "More of what I build" on the other project pages. */
  teaser: string;
}

export interface CaseStudy {
  id: string;
  name: string;
  featured: boolean;
  status: string;
  summary: string;
  href: string | null;
  shot?: ImageMetadata;
  shotAlt?: string;
  shotBg?: string;
  shotPosition?: string;
  mark?: 'centerref' | 'stonefold';
  page?: ProjectPageData;
}
