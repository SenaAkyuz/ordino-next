export type AiShowreel = {
  src: string;
  poster?: string;
  // string = same title in every locale; object = per-locale title
  title: string | Record<"tr" | "en", string>;
};

export const aiShowreels: AiShowreel[] = [
  {
    src: "/videos/ai-showreels/ai-showreel-8.mp4",
    title: {
      tr: "Burcu — Bir Kaşıkta Meksika’ya Yolculuk",
      en: "Burcu — A Journey to Mexico in a Single Spoonful",
    },
  },
  {
    src: "/videos/ai-showreels/ai-showreel-1.mp4",
    poster: "/videos/ai-showreels/ai-showreel-1.jpg",
    title: "TİKA — 8 Mart AI Film",
  },
  {
    src: "/videos/ai-showreels/ai-showreel-2.mp4",
    poster: "/videos/ai-showreels/ai-showreel-2.jpg",
    title: "TC Darphane — 29 Ekim",
  },
  {
    src: "/videos/ai-showreels/ai-showreel-3.mp4",
    poster: "/videos/ai-showreels/ai-showreel-3.jpg",
    title: "TFF — Aynı Ruh Aynı Hava",
  },
  {
    src: "/videos/ai-showreels/ai-showreel-4.mp4",
    poster: "/videos/ai-showreels/ai-showreel-4.jpg",
    title: "TİKA — CezeriLab",
  },
  {
    src: "/videos/ai-showreels/ai-showreel-5.mp4",
    poster: "/videos/ai-showreels/ai-showreel-5.jpg",
    title: "Türkiye Scholarships — Malaysia",
  },
  {
    src: "/videos/ai-showreels/ai-showreel-6.mp4",
    poster: "/videos/ai-showreels/ai-showreel-6.jpg",
    title: "Türkiye Scholarships — Russia",
  },
  {
    src: "/videos/ai-showreels/ai-showreel-7.mp4",
    poster: "/videos/ai-showreels/ai-showreel-7.jpg",
    title: "Türkiye Scholarships — Senegal",
  },
];
