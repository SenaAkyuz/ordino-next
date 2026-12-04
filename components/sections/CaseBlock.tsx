import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/lib/data/caseStudies";

type CaseBlockProps = {
  data: CaseStudy;
  alt?: boolean;
  /** Detay sayfasinda baslik sayfanin H1'i olur. */
  headingLevel?: "h1" | "h2";
};

const serviceColors = [
  "bg-[#1a1a2e]",
  "bg-accent",
  "bg-[#2a7a5a]",
  "bg-[#4a2080]",
  "bg-[#8b0000]",
] as const;

export async function CaseBlock({
  data,
  alt = false,
  headingLevel = "h2",
}: CaseBlockProps) {
  const Heading = headingLevel;
  const t = await getTranslations("caseStudies.block");
  const stripeBg = alt ? "bg-light-bg" : "bg-white";

  return (
    <article id={data.slug} className="group relative scroll-mt-24">
      <section
        data-theme="light"
        className={cn(
          "px-5 py-[100px] md:px-10 md:py-[120px] lg:px-20 lg:pb-[100px] lg:pt-[140px]",
          stripeBg,
        )}
      >
        <div className="mx-auto grid max-w-[1300px] grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <Reveal>
              <p className="mb-[18px] font-display text-base uppercase tracking-[3px] text-accent">
                {data.num}
              </p>
            </Reveal>
            <Reveal>
              <p className="mb-[8px] font-body text-base font-medium uppercase tracking-[6px] text-black">
                {data.brand}
              </p>
            </Reveal>
            <Reveal>
              <p className="mb-[30px] font-body text-[0.75rem] uppercase tracking-[2px] text-gray">
                {data.sector}
              </p>
            </Reveal>
            <Reveal>
              <Heading className="mb-[30px] font-display text-[clamp(2.2rem,4vw,3.4rem)] font-light leading-[1.2] tracking-[-1px] [&_em]:italic [&_em]:font-normal">
                {data.title}
                {data.titleEm && (
                  <>
                    {" "}
                    <em>{data.titleEm}</em>
                  </>
                )}
                {data.titleTail && (
                  <>
                    {" "}
                    {data.titleTail}
                  </>
                )}
                {data.titleEm2 && (
                  <>
                    {" "}
                    <em>{data.titleEm2}</em>
                  </>
                )}
              </Heading>
            </Reveal>
            <Reveal>
              <p className="mb-[30px] font-body text-[1.0625rem] font-light leading-[1.85] text-[#555] md:text-[1.15rem]">
                {data.lead}
              </p>
            </Reveal>
            <Reveal>
              <div className="mb-[30px] flex flex-wrap gap-[10px]">
                {data.featuredServices.map((service, i) => (
                  <span
                    key={service}
                    className={cn(
                      "rounded-[10em] px-4 py-[6px] font-body text-[0.7rem] font-medium uppercase tracking-[1.5px] text-white",
                      serviceColors[i % serviceColors.length],
                    )}
                  >
                    {service}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden">
              {data.image ? (
                <Image
                  src={data.image}
                  alt={`${data.brand} case study`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.03]"
                  priority={false}
                />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center font-display text-[2rem] font-light text-white/70 transition-transform duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.03]"
                  style={{ background: data.gradient }}
                  aria-hidden="true"
                >
                  {data.brand}
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section
        data-theme="dark"
        className="bg-dark-bg px-5 py-20 text-white md:px-10 md:py-20 lg:px-20"
      >
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-stretch justify-center gap-x-6 gap-y-12">
          {data.stats.map((stat) => (
            <Reveal
              key={stat.label}
              className="flex w-[calc(50%-0.75rem)] flex-col px-4 text-center sm:w-auto sm:min-w-[180px] sm:max-w-[260px] sm:flex-1"
            >
              <h3 className="mb-[14px] font-display text-[clamp(2rem,3.2vw,3.1rem)] font-normal leading-[1.05] text-accent">
                {stat.value}
              </h3>
              <p className="mt-auto font-body text-[0.8rem] uppercase tracking-[1.5px] leading-[1.5] text-white/70">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        id={`${data.slug}-detail`}
        data-theme="light"
        className={cn(
          "px-5 py-[80px] md:px-10 md:py-[100px] lg:px-20 lg:py-[120px]",
          stripeBg,
        )}
      >
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 md:grid-cols-2 md:gap-[100px]">
          <Reveal>
            <h4 className="mb-5 font-body text-[0.75rem] font-medium uppercase tracking-[3px] text-accent">
              {t("challenge")}
            </h4>
            {(data.challenge.head || data.challenge.headEm) && (
              <h3 className="mb-6 font-display text-[clamp(1.8rem,2.8vw,2.4rem)] font-light leading-[1.3] [&_em]:italic [&_em]:font-normal">
                {data.challenge.head}{" "}
                <em>{data.challenge.headEm}</em>
              </h3>
            )}
            {data.challenge.paragraphs.map((p, i) => (
              <p
                key={i}
                className="mb-[18px] font-body text-[1.0625rem] font-light leading-[1.85] text-[#555] md:text-[1.15rem]"
              >
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal>
            <h4 className="mb-5 font-body text-[0.75rem] font-medium uppercase tracking-[3px] text-accent">
              {t("solution")}
            </h4>
            {(data.solution.head || data.solution.headEm) && (
              <h3 className="mb-6 font-display text-[clamp(1.8rem,2.8vw,2.4rem)] font-light leading-[1.3] [&_em]:italic [&_em]:font-normal">
                {data.solution.head}{" "}
                <em>{data.solution.headEm}</em>
              </h3>
            )}
            {data.solution.paragraphs.map((p, i) => (
              <p
                key={i}
                className="mb-[18px] font-body text-[1.0625rem] font-light leading-[1.85] text-[#555] md:text-[1.15rem]"
              >
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>
    </article>
  );
}
