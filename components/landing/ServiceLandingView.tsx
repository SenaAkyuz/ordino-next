import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { site } from "@/lib/data/site";
import type { CaseStudyContent } from "@/lib/data/caseStudies";
import {
  serviceLandings,
  getLanding,
  landingLocales,
  landingBase,
  landingPathname,
  landingProof,
  LANDING_UPDATED,
  type LandingBase,
} from "@/lib/data/serviceLandings";
import { buildAlternates, SITE_URL } from "@/lib/seo/alternates";
import { Cta } from "@/components/sections/Cta";

/**
 * Hizmet ve bolge landing sayfalarinin ortak gorunumu.
 * /hizmetler/[slug] ve /bolgeler/[slug] sayfalari bu dosyayi kullanir.
 *
 * UX kararlari:
 * - H1 anahtar kelimeyle baslar; alt satir faydayi soyler; giris ve buton ilk ekranda.
 * - Icerik animasyonla gizlenmez (bot ve ekran okuyucu ayni metni gorur).
 * - Uzun rehber icin "Bu sayfada" gezinmesi: masaustunde sabit, mobilde acilir.
 */

export type LandingParams = { locale: Locale; slug: string };

const UI: Record<
  Locale,
  {
    home: string;
    toc: string;
    seeCases: string;
    brands: string;
    scope: string;
    cases: string;
    faq: string;
    caseLink: string;
    related: string;
    updated: string;
    inlineTitle: string;
    inlineText: string;
  }
> = {
  tr: {
    home: "Ordino",
    toc: "Bu sayfada",
    seeCases: "Referansları gör",
    brands: "Bu alanda birlikte çalıştığımız markalar",
    scope: "Hizmet kapsamı",
    cases: "Referanslar",
    faq: "Sık sorulanlar",
    caseLink: "Vakayı incele",
    related: "İlgili hizmetler",
    updated: "Son güncelleme",
    inlineTitle: "Sizin için nasıl bir plan çıkar?",
    inlineText:
      "Ücretsiz ön görüşmede sitenize ve hesaplarınıza birlikte bakalım.",
  },
  en: {
    home: "Ordino",
    toc: "On this page",
    seeCases: "See case studies",
    brands: "Brands we work with in this area",
    scope: "What's included",
    cases: "Case studies",
    faq: "FAQ",
    caseLink: "Read the case",
    related: "Related services",
    updated: "Last updated",
    inlineTitle: "What would the plan look like for you?",
    inlineText:
      "Let's look at your site and accounts together in a free intro call.",
  },
};

const TR_MAP: Record<string, string> = {
  ç: "c",
  ğ: "g",
  ı: "i",
  ö: "o",
  ş: "s",
  ü: "u",
  â: "a",
  î: "i",
  û: "u",
};

/** H2 metninden sayfa ici baglanti kimligi uretir. */
function anchorId(text: string) {
  return text
    .toLocaleLowerCase("tr-TR")
    .replace(/[çğıöşüâîû]/g, (ch) => TR_MAP[ch] ?? ch)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

/** "**kalin**" parcalarini <strong> yapar; baska markdown yok. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-medium text-black">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function landingStaticParams(base: LandingBase) {
  return serviceLandings
    .filter((landing) => landingBase(landing) === base)
    .flatMap((landing) =>
      landingLocales(landing).map((locale) => ({ locale, slug: landing.slug })),
    );
}

export async function landingMetadata(
  params: Promise<LandingParams>,
  base: LandingBase,
): Promise<Metadata> {
  const { locale, slug } = await params;
  const landing = getLanding(slug, base);
  const c = landing?.content[locale];
  if (!landing || !c) return {};
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: buildAlternates(
      locale,
      { pathname: landingPathname(landing), params: { slug } },
      landingLocales(landing),
    ),
    openGraph: { title: c.metaTitle, description: c.metaDescription },
  };
}

const btnPrimary =
  "inline-block rounded-[10em] border border-black bg-black px-8 py-[14px] font-body text-[0.95rem] text-white transition-[background,color] duration-300 hover:bg-transparent hover:text-black";
const btnSecondary =
  "inline-block rounded-[10em] border border-black px-8 py-[14px] font-body text-[0.95rem] text-black transition-[background,color] duration-300 hover:bg-black hover:text-white";
const eyebrow =
  "font-body text-[0.72rem] font-medium uppercase tracking-[3px] text-gray";
const h2Class =
  "font-display text-[clamp(1.75rem,2.7vw,2.4rem)] font-light leading-[1.2] tracking-[-0.3px]";

export async function ServiceLandingView({
  params,
  base,
}: {
  params: Promise<LandingParams>;
  base: LandingBase;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const landing = getLanding(slug, base);
  const c = landing?.content[locale];
  if (!landing || !c) notFound();

  const ui = UI[locale];
  const tCases = await getTranslations("caseStudiesContent");
  const tNav = await getTranslations("nav");
  const cases = landing.cases.map((caseSlug) => ({
    slug: caseSlug,
    ...((tCases.raw as (key: string) => unknown)(caseSlug) as CaseStudyContent),
  }));

  const pageUrl = buildAlternates(locale, {
    pathname: landingPathname(landing),
    params: { slug },
  }).canonical as string;
  const servicesUrl = buildAlternates(locale, "/hizmetler").canonical as string;
  const homeUrl = buildAlternates(locale, "/").canonical as string;

  const sections = c.sections.map((sec) => ({ ...sec, id: anchorId(sec.h2) }));
  const toc = [
    ...sections.map((sec) => ({ id: sec.id, label: sec.h2 })),
    { id: "hizmet-kapsami", label: ui.scope },
    ...(cases.length > 0 ? [{ id: "referanslar", label: ui.cases }] : []),
    { id: "sss", label: ui.faq },
  ];
  const related = serviceLandings.filter(
    (l) => l !== landing && l.content[locale],
  );
  const updatedLabel = new Intl.DateTimeFormat(
    locale === "tr" ? "tr-TR" : "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
  ).format(new Date(`${LANDING_UPDATED}T00:00:00Z`));
  const inlineCtaAfter = sections.length > 4 ? 2 : -1;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": pageUrl,
      url: pageUrl,
      name: c.metaTitle,
      description: c.metaDescription,
      inLanguage: locale === "tr" ? "tr-TR" : "en-GB",
      dateModified: LANDING_UPDATED,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${pageUrl}#service` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: c.h1,
      serviceType: landing.serviceType,
      description: c.metaDescription,
      url: pageUrl,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "City", name: "Istanbul" },
        { "@type": "Country", name: "Turkey" },
        { "@type": "Country", name: "United Kingdom" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: site.name, item: homeUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: tNav("services"),
          item: servicesUrl,
        },
        { "@type": "ListItem", position: 3, name: c.label, item: pageUrl },
      ],
    },
  ];

  const tocList = (
    <ol className="space-y-[10px]">
      {toc.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="block font-body text-[0.9rem] font-light leading-[1.45] text-[#555] transition-colors hover:text-black"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* HERO: H1, giris, buton ve kanit ilk ekranda */}
      <section
        data-theme="light"
        className="bg-white px-5 pb-14 pt-[120px] md:px-10 md:pb-20 md:pt-[150px] lg:px-20"
      >
        <div className="mx-auto max-w-[1200px]">
          <nav aria-label="Breadcrumb" className="mb-8 md:mb-10">
            <ol className="flex flex-wrap items-center gap-2 font-body text-[0.8rem] text-gray">
              <li>
                <Link href="/" className="hover:text-black">
                  {ui.home}
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li>
                <Link href="/hizmetler" className="hover:text-black">
                  {tNav("services")}
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="text-black">
                {c.label}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-20">
            <div>
              <h1 className="font-display text-[clamp(2.6rem,5.4vw,4.8rem)] font-light leading-[1.06] tracking-[-1px]">
                {c.h1}
                {c.h1Em && (
                  <span className="mt-4 block font-display text-[clamp(1.45rem,2.5vw,2.15rem)] font-light italic leading-[1.25] tracking-normal text-[#4a4d50]">
                    {c.h1Em}
                  </span>
                )}
              </h1>
              <p className="mt-8 max-w-[640px] font-body text-[1.08rem] font-light leading-[1.8] text-[#333]">
                {c.intro[0]}
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={site.meetingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnPrimary}
                >
                  {tNav("ctaLabel")}
                </a>
                {cases.length > 0 && (
                  <a href="#referanslar" className={btnSecondary}>
                    {ui.seeCases}
                  </a>
                )}
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-6 border-t border-[#e5e5e5] pt-8 sm:grid-cols-3 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              {landingProof[locale].map((item, i) => (
                <div
                  key={item.label}
                  className={i === 2 ? "col-span-2 sm:col-span-1" : undefined}
                >
                  <dt className="font-display text-[1.45rem] font-light leading-tight text-black md:text-[1.7rem]">
                    {item.value}
                  </dt>
                  <dd className="mt-1 font-body text-[0.85rem] font-light text-[#555]">
                    {item.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {cases.length > 0 && (
            <div className="mt-14 border-t border-[#e5e5e5] pt-8 md:mt-20">
              <p className={eyebrow}>{ui.brands}</p>
              <ul className="mt-5 flex flex-wrap gap-x-10 gap-y-3">
                {cases.map((cs) => (
                  <li key={cs.slug}>
                    <Link
                      href={{
                        pathname: "/referanslar/[slug]",
                        params: { slug: cs.slug },
                      }}
                      className="font-body text-[0.85rem] font-medium uppercase tracking-[3px] text-black/70 transition-colors hover:text-black"
                    >
                      {cs.brand}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* REHBER: soru basliklari + sayfa ici gezinme */}
      <section
        data-theme="light"
        className="bg-light-bg px-5 py-14 md:px-10 md:py-20 lg:px-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-20">
          <aside className="lg:sticky lg:top-[110px] lg:self-start">
            <details className="rounded-lg border border-[#dcdcdc] bg-white px-5 py-4 lg:hidden">
              <summary className="cursor-pointer font-body text-[0.9rem] font-medium text-black">
                {ui.toc}
              </summary>
              <div className="mt-4">{tocList}</div>
            </details>
            <nav aria-label={ui.toc} className="hidden lg:block">
              <p className={`${eyebrow} mb-5`}>{ui.toc}</p>
              <div className="border-l border-[#d8d8d8] pl-5">{tocList}</div>
              <a
                href={site.meetingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block rounded-[10em] border border-black bg-black px-6 py-[10px] font-body text-[0.82rem] text-white transition-[background,color] duration-300 hover:bg-transparent hover:text-black"
              >
                {tNav("ctaLabel")}
              </a>
            </nav>
          </aside>

          <article className="min-w-0 max-w-[760px]">
            {c.intro.slice(1).map((p) => (
              <p
                key={p.slice(0, 40)}
                className="mb-6 font-body text-[1.08rem] font-light leading-[1.85] text-[#333]"
              >
                {p}
              </p>
            ))}

            {sections.map((sec, idx) => (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-28 border-t border-[#dcdcdc] py-10 first:border-t-0 first:pt-0 md:py-12"
              >
                <h2 className={`${h2Class} mb-6`}>{sec.h2}</h2>
                {sec.paragraphs?.map((p) => (
                  <p
                    key={p.slice(0, 40)}
                    className="mb-5 font-body text-[1.03rem] font-light leading-[1.85] text-[#333] last:mb-0"
                  >
                    <Inline text={p} />
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="mt-5 space-y-3">
                    {sec.bullets.map((b) => (
                      <li
                        key={b.slice(0, 40)}
                        className="relative pl-6 font-body text-[1rem] font-light leading-[1.75] text-[#444] before:absolute before:left-0 before:top-[14px] before:h-px before:w-3 before:bg-accent"
                      >
                        <Inline text={b} />
                      </li>
                    ))}
                  </ul>
                )}
                {sec.steps && (
                  <ol className="mt-6 grid list-none grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
                    {sec.steps.map((step, i) => (
                      <li key={step.title}>
                        <p className="mb-2 font-display text-base tracking-[3px] text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mb-2 font-body text-[1.02rem] font-medium text-black">
                          {step.title}
                        </h3>
                        <p className="font-body text-[0.95rem] font-light leading-[1.75] text-[#555]">
                          {step.text}
                        </p>
                      </li>
                    ))}
                  </ol>
                )}

                {idx === inlineCtaAfter && (
                  <div className="mt-10 flex flex-col items-start gap-5 rounded-lg bg-white p-7 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-display text-[1.35rem] font-light leading-snug text-black">
                        {ui.inlineTitle}
                      </p>
                      <p className="mt-1 font-body text-[0.92rem] font-light text-[#555]">
                        {ui.inlineText}
                      </p>
                    </div>
                    <a
                      href={site.meetingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${btnPrimary} shrink-0`}
                    >
                      {tNav("ctaLabel")}
                    </a>
                  </div>
                )}
              </section>
            ))}

            <p className="mt-2 border-t border-[#dcdcdc] pt-6 font-body text-[0.82rem] text-gray">
              {ui.updated}:{" "}
              <time dateTime={LANDING_UPDATED}>{updatedLabel}</time>
            </p>
          </article>
        </div>
      </section>

      {/* HIZMET KAPSAMI */}
      <section
        id="hizmet-kapsami"
        data-theme="light"
        className="scroll-mt-24 bg-white px-5 py-16 md:px-10 md:py-24 lg:px-20"
      >
        <div className="mx-auto max-w-[1200px]">
          <h2 className={`${h2Class} mb-12`}>{c.offerTitle}</h2>
          <div className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {c.offer.map((item) => (
              <div key={item.title} className="border-t border-black pt-5">
                <h3 className="mb-3 font-body text-[1.05rem] font-medium text-black">
                  {item.title}
                </h3>
                <p className="font-body text-[0.95rem] font-light leading-[1.75] text-[#555]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REFERANSLAR */}
      {cases.length > 0 && (
        <section
          id="referanslar"
          data-theme="light"
          className="scroll-mt-24 bg-light-bg px-5 py-16 md:px-10 md:py-24 lg:px-20"
        >
          <div className="mx-auto max-w-[1200px]">
            <h2 className={`${h2Class} mb-12`}>{c.casesTitle}</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cases.map((cs) => (
                <Link
                  key={cs.slug}
                  href={{
                    pathname: "/referanslar/[slug]",
                    params: { slug: cs.slug },
                  }}
                  className="group flex flex-col bg-white p-8 transition-shadow duration-300 hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
                >
                  <p className="font-body text-[0.85rem] font-medium uppercase tracking-[4px] text-black">
                    {cs.brand}
                  </p>
                  <p className="mt-2 font-body text-[0.72rem] uppercase tracking-[2px] text-gray">
                    {cs.sector}
                  </p>
                  <ul className="mt-6 space-y-4">
                    {cs.stats.slice(0, 2).map((s) => (
                      <li key={s.label}>
                        <span className="block font-display text-[1.45rem] font-light leading-tight text-black">
                          {s.value}
                        </span>
                        <span className="font-body text-[0.85rem] font-light text-[#555]">
                          {s.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {cs.featuredServices.slice(0, 3).map((service) => (
                      <li
                        key={service}
                        className="rounded-[10em] border border-[#dcdcdc] px-3 py-1 font-body text-[0.72rem] font-light text-[#555]"
                      >
                        {service}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto pt-8 font-body text-[0.85rem] text-accent group-hover:underline">
                    {ui.caseLink} →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SSS */}
      <section
        id="sss"
        data-theme="light"
        className="scroll-mt-24 bg-white px-5 py-16 md:px-10 md:py-24 lg:px-20"
      >
        <div className="mx-auto max-w-[820px]">
          <h2 className={`${h2Class} mb-10`}>{c.faqTitle}</h2>
          <div className="divide-y divide-[#e5e5e5] border-y border-[#e5e5e5]">
            {c.faq.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-body text-[1.05rem] font-medium text-black">
                    {f.q}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="mt-[2px] text-[1.3rem] leading-none text-accent transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-[700px] font-body text-[0.98rem] font-light leading-[1.8] text-[#444]">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ILGILI HIZMETLER: sayfalar arasi ic link */}
      {related.length > 0 && (
        <section
          data-theme="light"
          className="bg-light-bg px-5 py-16 md:px-10 md:py-20 lg:px-20"
        >
          <div className="mx-auto max-w-[1200px]">
            <h2 className={`${eyebrow} mb-8`}>{ui.related}</h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((l) => (
                <li key={`${landingBase(l)}-${l.slug}`}>
                  <Link
                    href={{
                      pathname: landingPathname(l),
                      params: { slug: l.slug },
                    }}
                    className="block h-full bg-white p-6 transition-shadow duration-300 hover:shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
                  >
                    <span className="block font-body text-[1rem] font-medium text-black">
                      {l.content[locale]!.label}
                    </span>
                    <span className="mt-2 block font-body text-[0.85rem] font-light leading-[1.6] text-[#555]">
                      {l.content[locale]!.h1Em}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Cta
        title={c.ctaTitle}
        emphasis={c.ctaEm}
        buttonLabel={tNav("ctaLabel")}
        href={site.meetingUrl}
      />
    </>
  );
}
