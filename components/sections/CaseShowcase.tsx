import Image from "next/image";
import { Link } from "@/i18n/navigation";

export type CaseShowcaseItem = {
  slug: string;
  brand: string;
  sector: string;
  description: string;
  stats: { value: string; label: string }[];
  /** Dikey görsel (mobil). */
  image?: string;
  /** Geniş görsel (masaüstü). Yoksa dikey görsel kullanılır. */
  banner?: string;
  /** Dikey görselin odak noktası (object-position). */
  focus?: string;
  /** "light": görsel açık zeminli, metin koyu yazılır. */
  tone?: "light" | "dark";
  gradient: string;
  website?: string;
  stores?: { name: string; area: string; maps: string; soon?: boolean }[];
};

type CaseShowcaseProps = {
  id?: string;
  title: string;
  intro?: string;
  items: CaseShowcaseItem[];
  ctaLabel: string;
  /** Markanın sitesine giden buton metni. */
  siteLabel: string;
  /** Mağaza satırı etiketleri. */
  storesLabel?: string;
  soonLabel?: string;
  /** Hero'nun hemen altında kullanıldığında üst boşluğu daraltır. */
  tight?: boolean;
  /** Kartların altında görüşme çağrısı. */
  cta?: { title: string; text: string; label: string; href: string };
};

function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M7 17L17 7M9 7h8v8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.3" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

const primaryBtn =
  "inline-flex items-center gap-2 rounded-[10em] bg-accent px-7 py-3.5 font-body text-[0.95rem] font-medium text-white transition-[background,color] duration-300 hover:bg-white hover:text-black";

const cornerClass =
  "absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white transition-transform duration-300 group-hover:rotate-45 md:right-7 md:top-7 md:h-14 md:w-14";

/**
 * Referans vakaları: alt alta, görselin tüm kartı kapladığı büyük kartlar.
 * Metin görselin üzerinde; masaüstünde solda, mobilde altta durur.
 * Görsel hafif bir geçişle karartılır (açık görsellerde aydınlatılır),
 * böylece fotoğraf canlı kalır ve yazı okunur.
 */
export function CaseShowcase({
  id,
  title,
  intro,
  items,
  ctaLabel,
  siteLabel,
  storesLabel = "Mağazalar",
  soonLabel = "Çok yakında",
  tight,
  cta,
}: CaseShowcaseProps) {
  return (
    <section
      id={id}
      data-theme="light"
      className={`scroll-mt-24 bg-white px-5 pb-16 md:px-10 md:pb-24 lg:px-20 ${
        tight ? "pt-0" : "pt-16 md:pt-24"
      }`}
    >
      <div
        className={`mx-auto max-w-[1200px] ${
          tight ? "pt-2 md:pt-4" : ""
        }`}
      >
        <h2 className="font-display text-[2.2rem] font-light leading-[1.1] text-black md:text-[3rem]">
          {title}
        </h2>
        {intro && (
          <p className="mt-4 max-w-[640px] font-body text-[1rem] font-light leading-relaxed text-[#555]">
            {intro}
          </p>
        )}

        <ul className="mt-10 space-y-6 md:mt-14 md:space-y-8">
          {items.map((item) => {
            const light = item.tone === "light";
            const href = {
              pathname: "/referanslar/[slug]" as const,
              params: { slug: item.slug },
            };
            return (
              <li key={item.slug}>
                <article
                  className={`group relative isolate min-h-[660px] overflow-hidden rounded-[28px] sm:min-h-[600px] lg:aspect-[1600/860] lg:min-h-0 ${
                    light ? "text-[#141414]" : "text-white"
                  }`}
                  style={{ background: item.gradient }}
                >
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.brand}
                      fill
                      sizes="100vw"
                      className={`-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                        item.banner ? "lg:hidden" : ""
                      }`}
                      style={{ objectPosition: item.focus ?? "50% 20%" }}
                    />
                  )}
                  {item.banner && (
                    <Image
                      src={item.banner}
                      alt={item.brand}
                      fill
                      sizes="(min-width: 1280px) 1200px, 100vw"
                      className="-z-10 hidden object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:block"
                    />
                  )}

                  {/* Okunurluk için yumuşak geçiş: mobilde alttan, masaüstünde soldan */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 -z-10 bg-gradient-to-t lg:bg-gradient-to-r ${
                      light
                        ? "from-white/95 via-white/70 to-white/0 lg:from-white/80 lg:via-white/35"
                        : "from-black/85 via-black/50 to-black/0 lg:from-black/65 lg:via-black/30"
                    }`}
                  />

                  {/* Kartın tamamı markanın sitesine gider (yeni sekme) */}
                  {item.website && (
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noopener"
                      tabIndex={-1}
                      aria-hidden="true"
                      className="absolute inset-0 cursor-pointer"
                    />
                  )}

                  {item.website ? (
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noopener"
                      tabIndex={-1}
                      aria-hidden="true"
                      className={cornerClass}
                    >
                      <ArrowUpRight className="h-5 w-5 md:h-6 md:w-6" />
                    </a>
                  ) : (
                    <Link href={href} tabIndex={-1} aria-hidden="true" className={cornerClass}>
                      <ArrowUpRight className="h-5 w-5 md:h-6 md:w-6" />
                    </Link>
                  )}

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col p-6 md:p-10 lg:inset-y-0 lg:right-auto lg:w-[58%] lg:justify-end lg:p-14">
                    <p
                      className={`font-body text-[0.72rem] uppercase tracking-[3px] ${
                        light ? "text-black/55" : "text-white/70"
                      }`}
                    >
                      {item.sector}
                    </p>
                    <h3 className="mt-3 font-display text-[2.6rem] font-normal leading-none md:text-[3.6rem]">
                      {item.brand}
                    </h3>
                    <p
                      className={`mt-5 line-clamp-4 max-w-[560px] font-body text-[1rem] font-normal leading-[1.7] md:text-[1.08rem] lg:line-clamp-5 ${
                        light ? "text-black/75" : "text-white/90"
                      }`}
                    >
                      {item.description}
                    </p>

                    {item.stats.length > 0 && (
                      <dl className="mt-7 grid max-w-[520px] grid-cols-2 gap-x-8 gap-y-5">
                        {item.stats.slice(0, 2).map((s) => (
                          <div key={s.label}>
                            <dt className="font-display text-[1.9rem] font-normal leading-tight md:text-[2.5rem]">
                              {s.value}
                            </dt>
                            <dd
                              className={`mt-1 font-body text-[0.88rem] leading-snug ${
                                light ? "text-black/65" : "text-white/80"
                              }`}
                            >
                              {s.label}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    {item.stores && item.stores.length > 0 && (
                      <div
                        className={`pointer-events-auto mt-6 font-body text-[0.85rem] leading-snug ${
                          light ? "text-black/75" : "text-white/85"
                        }`}
                      >
                        <p className="mb-2 text-[0.68rem] uppercase tracking-[3px] opacity-70">
                          {storesLabel}
                        </p>
                        <ul className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:gap-x-7">
                          {item.stores.map((st) => (
                            <li key={st.name}>
                              <a
                                href={st.maps}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
                              >
                                <PinIcon className="h-3.5 w-3.5 shrink-0" />
                                <span>
                                  {st.name}, {st.area}
                                  {st.soon && (
                                    <span className="ml-1.5 opacity-70">· {soonLabel}</span>
                                  )}
                                </span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                      {item.website && (
                        <a
                          href={item.website}
                          target="_blank"
                          rel="noopener"
                          className={primaryBtn}
                        >
                          {siteLabel}
                          <span className="sr-only"> ({item.brand})</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                      <Link
                        href={href}
                        className={
                          item.website
                            ? `font-body text-[0.95rem] font-medium underline decoration-1 underline-offset-[6px] transition-opacity hover:opacity-70 ${
                                light ? "text-black" : "text-white"
                              }`
                            : primaryBtn
                        }
                      >
                        {ctaLabel}
                        {!item.website && <ArrowUpRight className="h-4 w-4" />}
                      </Link>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        {cta && (
          <div className="mt-6 flex flex-col items-start gap-6 rounded-[28px] bg-light-bg p-7 md:mt-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <p className="font-display text-[1.6rem] font-light leading-snug text-black md:text-[2rem]">
                {cta.title}
              </p>
              <p className="mt-2 font-body text-[0.98rem] font-light text-[#555]">
                {cta.text}
              </p>
            </div>
            <a
              href={cta.href}
              {...(cta.href.startsWith("#")
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
              className="inline-flex shrink-0 items-center gap-2 rounded-[10em] border border-black bg-black px-7 py-3.5 font-body text-[0.95rem] font-medium text-white transition-[background,color] duration-300 hover:bg-transparent hover:text-black"
            >
              {cta.label}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
