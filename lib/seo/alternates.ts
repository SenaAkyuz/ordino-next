import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";

export const SITE_URL = "https://www.theordino.com";

type Href = Parameters<typeof getPathname>[0]["href"];

/**
 * Bir sayfanin canonical + hreflang (tr, en, x-default) etiketlerini uretir.
 * Her dil kendi URL'sini canonical gosterir; x-default Turkce surumdur.
 *
 * `locales` verilirse sadece o dillerde var olan sayfalar icin hreflang yazilir
 * (ornegin yalniz Turkce yayinlanan hizmet sayfalari).
 */
export function buildAlternates(
  locale: Locale,
  href: Href,
  locales: readonly Locale[] = routing.locales,
): NonNullable<Metadata["alternates"]> {
  const url = (l: Locale) => SITE_URL + getPathname({ locale: l, href });
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = url(l);
  languages["x-default"] = url(
    locales.includes(routing.defaultLocale) ? routing.defaultLocale : locales[0],
  );
  return { canonical: url(locale), languages };
}
