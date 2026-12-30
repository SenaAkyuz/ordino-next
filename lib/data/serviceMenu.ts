/**
 * Menude (Navbar + Footer) gosterilen hizmet sayfalari.
 * Navbar client bileseni oldugu icin serviceLandings'in tamami yerine bu kucuk liste kullanilir.
 * Yeni bir /hizmetler/[slug] sayfasi eklenince buraya da ekleyin. Su an sadece TR icerik var.
 */
export type ServiceMenuItem = { slug: string; label: string };

export const serviceMenu: { tr: ServiceMenuItem[] } = {
  tr: [
    { slug: "dijital-pazarlama-ajansi-istanbul", label: "Dijital Pazarlama Ajansı" },
    { slug: "e-ticaret-ajansi", label: "E-Ticaret Ajansı" },
    { slug: "shopify-ajansi", label: "Shopify Ajansı" },
    { slug: "seo-ajansi", label: "SEO Ajansı" },
    { slug: "e-ticaret-seo-ajansi", label: "E-Ticaret SEO Ajansı" },
    { slug: "kurumsal-seo-ajansi", label: "Kurumsal SEO Ajansı" },
    { slug: "sosyal-medya-ajansi", label: "Sosyal Medya Ajansı" },
    { slug: "google-ads-ajansi", label: "Google Ads Ajansı" },
  ],
};

export function serviceMenuFor(locale: string): ServiceMenuItem[] {
  return locale === "tr" ? serviceMenu.tr : [];
}
