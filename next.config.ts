import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  async redirects() {
    return [
      { source: "/work", destination: "/calisma", permanent: true },
      // FynPad uygulamasinin adi MoneyPad oldu; eski magaza/yasal linkler korunur.
      { source: "/fynpad/:path*", destination: "/moneypad/:path*", permanent: true },
      { source: "/en/fynpad/:path*", destination: "/en/moneypad/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return [
      { source: "/produksiyon", destination: "/produksiyon/index.html" },
      { source: "/produksiyon/", destination: "/produksiyon/index.html" },
      { source: "/en/produksiyon", destination: "/en/produksiyon/index.html" },
      { source: "/en/produksiyon/", destination: "/en/produksiyon/index.html" },
      { source: "/sky-marble-rush/privacy", destination: "/sky-marble-rush/privacy.html" },
      { source: "/sky-marble-rush/gizlilik", destination: "/sky-marble-rush/gizlilik.html" },
    ];
  },
};

export default withNextIntl(nextConfig);
