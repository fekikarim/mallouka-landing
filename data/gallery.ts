export type GalleryCategory = "all" | "exterior" | "interior" | "videos";

export interface GalleryItem {
  id: number;
  title: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  width: number;
  height: number;
  category: Exclude<GalleryCategory, "all">;
}

export const galleryCategories: GalleryCategory[] = [
  "all",
  "exterior",
  "interior",
  "videos",
];

/** Order mixes tall and wide items so that the columns end level. */
export const galleryData: GalleryItem[] = [
  {
    id: 1,
    title: "video4",
    type: "video",
    src: "/assets/company/video4_engines_store.mp4",
    poster: "/assets/company/posters/video4_engines_store.poster.webp",
    width: 720,
    height: 1280,
    category: "videos",
  },
  {
    id: 2,
    title: "enginesInterior",
    type: "image",
    src: "/assets/company/interior_engines_store.webp",
    width: 1200,
    height: 1600,
    category: "interior",
  },
  {
    id: 3,
    title: "electricCards",
    type: "image",
    src: "/assets/company/electric_cards_engines_store.webp",
    width: 1200,
    height: 1600,
    category: "interior",
  },
  {
    id: 4,
    title: "enginesExterior",
    type: "image",
    src: "/assets/company/exterior_engines_store.webp",
    width: 1600,
    height: 1200,
    category: "exterior",
  },
  {
    id: 5,
    title: "video1",
    type: "video",
    src: "/assets/company/video1_engines_store.mp4",
    poster: "/assets/company/posters/video1_engines_store.poster.webp",
    width: 720,
    height: 1280,
    category: "videos",
  },
  {
    id: 6,
    title: "exterior",
    type: "image",
    src: "/assets/company/exterior-image.webp",
    width: 1200,
    height: 1600,
    category: "exterior",
  },
  {
    id: 7,
    title: "outdoor",
    type: "image",
    src: "/assets/company/outdoor.webp",
    width: 1600,
    height: 1200,
    category: "exterior",
  },
  {
    id: 8,
    title: "enginesWide",
    type: "image",
    src: "/assets/company/exterior_engines_store_wide.webp",
    width: 1600,
    height: 1200,
    category: "exterior",
  },
  {
    id: 9,
    title: "enginesBoard",
    type: "image",
    src: "/assets/company/exterior_engines_store_board.webp",
    width: 1600,
    height: 1200,
    category: "exterior",
  },
  {
    id: 10,
    title: "video2",
    type: "video",
    src: "/assets/company/video2_engines_store.mp4",
    poster: "/assets/company/posters/video2_engines_store.poster.webp",
    width: 720,
    height: 1280,
    category: "videos",
  },
  {
    id: 11,
    title: "enginesTitle",
    type: "image",
    src: "/assets/company/exterior_engines_store_title.webp",
    width: 1200,
    height: 1600,
    category: "exterior",
  },
  {
    id: 12,
    title: "interior",
    type: "image",
    src: "/assets/company/inside-image.webp",
    width: 1200,
    height: 1600,
    category: "interior",
  },
  {
    id: 13,
    title: "enginesDoor",
    type: "image",
    src: "/assets/company/exterior_engines_store_door.webp",
    width: 1600,
    height: 1200,
    category: "exterior",
  },
  {
    id: 14,
    title: "video",
    type: "video",
    src: "/assets/company/interior-video.mp4",
    poster: "/assets/company/posters/interior-video.poster.webp",
    width: 720,
    height: 1280,
    category: "videos",
  },
  {
    id: 15,
    title: "video3",
    type: "video",
    src: "/assets/company/video3_engines_store.mp4",
    poster: "/assets/company/posters/video3_engines_store.poster.webp",
    width: 720,
    height: 1280,
    category: "videos",
  },
  {
    id: 16,
    title: "office",
    type: "image",
    src: "/assets/company/office-door.webp",
    width: 1200,
    height: 1600,
    category: "interior",
  },
  {
    id: 17,
    title: "enginesCloseup",
    type: "image",
    src: "/assets/company/exterior_engines_store_closeup.webp",
    width: 1600,
    height: 1200,
    category: "exterior",
  },
];
