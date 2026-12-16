import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["tr", "en"],
  defaultLocale: "tr",
  localePrefix: "as-needed",
  // Tarayici diline/cerezine gore otomatik yonlendirme kapali: her URL her
  // ziyaretciye (ve Googlebot'a) ayni dilde icerik gosterir. Dil degisimi
  // sadece LanguageSwitcher ile.
  localeDetection: false,
  pathnames: {
    "/": "/",
    "/hizmetler": { tr: "/hizmetler", en: "/services" },
    "/hizmetler/[slug]": { tr: "/hizmetler/[slug]", en: "/services/[slug]" },
    "/bolgeler/[slug]": { tr: "/bolgeler/[slug]", en: "/areas/[slug]" },
    "/calisma": { tr: "/calisma", en: "/work" },
    "/referanslar": { tr: "/referanslar", en: "/case-studies" },
    "/referanslar/[slug]": {
      tr: "/referanslar/[slug]",
      en: "/case-studies/[slug]",
    },
    "/ai-showreels": "/ai-showreels",
    "/platform": "/platform",
    "/hakkimizda": { tr: "/hakkimizda", en: "/about" },
    "/iletisim": { tr: "/iletisim", en: "/contact" },
    "/iletisim/tesekkurler": {
      tr: "/iletisim/tesekkurler",
      en: "/contact/thank-you",
    },
    "/blog": "/blog",
    "/blog/[slug]": "/blog/[slug]",
    "/gizlilik-politikasi": {
      tr: "/gizlilik-politikasi",
      en: "/privacy-policy",
    },
    "/cerez-politikasi": {
      tr: "/cerez-politikasi",
      en: "/cookie-policy",
    },
    "/kvkk": "/kvkk",
    "/moneypad": "/moneypad",
    "/moneypad/privacy": "/moneypad/privacy",
    "/moneypad/terms": "/moneypad/terms",
    "/moneypad/delete-account": "/moneypad/delete-account",
    "/photo-vault": "/photo-vault",
    "/photo-vault/privacy": "/photo-vault/privacy",
    "/photo-vault/terms": "/photo-vault/terms",
    "/ai-cleaner": "/ai-cleaner",
    "/ai-cleaner/privacy": "/ai-cleaner/privacy",
    "/ai-cleaner/support": "/ai-cleaner/support",
    "/castletap/gizlilik": {
      tr: "/castletap/gizlilik",
      en: "/castletap/privacy",
    },
  },
});

export type Locale = (typeof routing.locales)[number];
