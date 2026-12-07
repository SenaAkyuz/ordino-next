export const caseSlugs = [
  "aiata",
  "gobritanya",
  "yuva-maya",
  "turkish-technic",
  "tff",
  "turizm-bakanligi",
  "allium-bodrum",
  "marie-claire",
  "fortune",
  "anadolu-motor",
  "instyle",
  "inspera",
  "segment",
  "local-makers",
  "risus-heroic",
  "the-north-fox",
  "midground",
] as const;

export type CaseSlug = (typeof caseSlugs)[number];

export type CaseStudyConfig = {
  slug: CaseSlug;
  image?: string;
  /** Dikey (4:5) kart görseli; hizmet sayfalarındaki referans kartlarında kullanılır. Yoksa image. */
  cardImage?: string;
  /** Kart görselinin odak noktası (CSS object-position). */
  cardFocus?: string;
  /** Geniş (≈1.86:1) kart görseli; masaüstünde metin solda, konu sağda. */
  bannerImage?: string;
  /** Kart görseli açık zeminliyse "light": metin koyu yazılır. */
  cardTone?: "light" | "dark";
  /** Markanın canlı sitesi; referans kartına tıklanınca yeni sekmede açılır. */
  website?: string;
  /** Fiziksel mağazalar (markanın kendi "Satış Noktaları" sayfasındaki bilgiyle). */
  stores?: { name: string; area: string; maps: string; soon?: boolean }[];
  gradient: string;
};

export type CaseStudy = {
  slug: CaseSlug;
  num: string;
  brand: string;
  sector: string;
  title: string;
  titleEm: string;
  titleTail?: string;
  titleEm2?: string;
  lead: string;
  brandIntro: string;
  featuredServices: string[];
  image?: string;
  gradient: string;
  stats: { value: string; label: string }[];
  /** Referans kartında gösterilecek 2 kısa veri. Yüzdelik sonuçlar gelince buraya. */
  card?: { stats: { value: string; label: string }[] };
  challenge: {
    head: string;
    headEm: string;
    paragraphs: string[];
  };
  solution: {
    head: string;
    headEm: string;
    paragraphs: string[];
  };
};

export type CaseStudyContent = Omit<CaseStudy, "slug" | "image" | "gradient">;

export const caseStudiesConfig: CaseStudyConfig[] = [
  {
    slug: "aiata",
    image: "/case-studies/aiata.jpg",
    gradient: "linear-gradient(135deg, #0d3b2e 0%, #1a5c4a 50%, #2a7a5a 100%)",
  },
  {
    slug: "gobritanya",
    image: "/case-studies/gobritanya.webp",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
  },
  {
    slug: "yuva-maya",
    image: "/case-studies/yuvamaya.webp",
    gradient: "linear-gradient(135deg, #b28f6c 0%, #8b6f50 50%, #6e553d 100%)",
  },
  {
    slug: "turkish-technic",
    image: "/case-studies/turkish-technic.webp",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #2d1b4e 50%, #4a2080 100%)",
  },
  {
    slug: "tff",
    gradient: "linear-gradient(135deg, #1b4332 0%, #2d6a4f 50%, #40916c 100%)",
  },
  {
    slug: "turizm-bakanligi",
    gradient: "linear-gradient(135deg, #8b0000 0%, #a02020 50%, #c03030 100%)",
  },
  {
    slug: "allium-bodrum",
    gradient: "linear-gradient(135deg, #b28f6c 0%, #8b6f50 50%, #4a3625 100%)",
  },
  {
    slug: "marie-claire",
    gradient: "linear-gradient(135deg, #c0392b 0%, #8e2418 50%, #5b1610 100%)",
  },
  {
    slug: "fortune",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0a1428 100%)",
  },
  {
    slug: "anadolu-motor",
    gradient: "linear-gradient(135deg, #2d3436 0%, #636e72 50%, #b2bec3 100%)",
  },
  {
    slug: "instyle",
    image: "/case-studies/instyle.webp",
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #333333 50%, #4d4d4d 100%)",
  },
  {
    slug: "inspera",
    image: "/case-studies/inspera.webp",
    gradient: "linear-gradient(135deg, #1e3a5f 0%, #2c5282 50%, #4299e1 100%)",
  },
  {
    slug: "segment",
    website: "https://segmentofficial.com",
    stores: [
      {
        name: "Koru Florya AVM",
        area: "Florya, İstanbul",
        maps: "https://www.google.com/maps/search/?api=1&query=Koru+Florya+AVM+Istanbul",
      },
      {
        name: "İstanbul Finans Merkezi",
        area: "Anadolu Yakası, İstanbul",
        maps: "https://www.google.com/maps/search/?api=1&query=Istanbul+Finans+Merkezi",
        soon: true,
      },
    ],
    image: "/case-studies/segment.webp",
    cardImage: "/case-studies/segment-card.webp",
    bannerImage: "/case-studies/segment-banner.webp",
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #3a3a3a 50%, #6b5b4b 100%)",
  },
  {
    slug: "local-makers",
    website: "https://localmakers.com.tr",
    image: "/case-studies/local-makers.webp",
    cardImage: "/case-studies/local-makers-card.webp",
    bannerImage: "/case-studies/local-makers-banner.webp",
    cardTone: "light",
    cardFocus: "50% 0%",
    gradient: "linear-gradient(135deg, #3b3a2a 0%, #6b6a4a 50%, #a89968 100%)",
  },
  {
    slug: "risus-heroic",
    website: "https://risusheroic.com",
    image: "/case-studies/risus-heroic.webp",
    cardImage: "/case-studies/risus-heroic-card.webp",
    bannerImage: "/case-studies/risus-heroic-banner.webp",
    cardTone: "light",
    cardFocus: "50% 0%",
    gradient: "linear-gradient(135deg, #7a1f3d 0%, #b23a48 50%, #e07a5f 100%)",
  },
  {
    slug: "the-north-fox",
    website: "https://www.thenorthfox.com",
    image: "/case-studies/the-north-fox.webp",
    cardImage: "/case-studies/the-north-fox-card.webp",
    bannerImage: "/case-studies/the-north-fox-banner.webp",
    cardFocus: "50% 15%",
    gradient: "linear-gradient(135deg, #3e2723 0%, #6d4c41 50%, #a1887f 100%)",
  },
  {
    slug: "midground",
    website: "https://themidground.co",
    image: "/case-studies/midground.webp",
    cardImage: "/case-studies/midground-card.webp",
    bannerImage: "/case-studies/midground-banner.webp",
    cardFocus: "50% 15%",
    gradient: "linear-gradient(135deg, #111111 0%, #333333 50%, #8a1c1c 100%)",
  },
];
