"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { navLinks, navCta } from "@/lib/data/nav";
import { serviceMenuFor } from "@/lib/data/serviceMenu";
import { site } from "@/lib/data/site";
import { cn } from "@/lib/utils";
import { useAdaptiveNav } from "@/components/layout/AdaptiveNavLogic";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

type NavbarProps = { forceDark?: boolean };

export function Navbar({ forceDark = false }: NavbarProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const serviceItems = serviceMenuFor(locale);

  // Static-site external link'ler icin locale prefix ekle
  // (next-intl Link kullanmiyoruz cunku statik HTML routing'i ayri)
  const resolveExternal = (href: string) =>
    locale === "en" && href.startsWith("/") && !href.startsWith("/en/")
      ? `/en${href}`
      : href;
  const navRef = useRef<HTMLElement>(null);
  const { isDark, isScrolled } = useAdaptiveNav({ navRef, forceDark });
  const instagram = site.social.find((s) => s.name === "Instagram");
  const linkedin = site.social.find((s) => s.name === "LinkedIn");

  // Rota değişince mobil menüyü kapat — effect yerine render anında reset
  // (setState-in-effect kaynaklı zincirleme render'lardan kaçınır).
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  const textColor = isDark ? "text-white" : "text-black";
  const borderColor = isDark ? "border-white" : "border-black";
  const barColor = isDark ? "bg-white" : "bg-black";
  const ctaHover = isDark
    ? "hover:bg-white hover:text-black"
    : "hover:bg-black hover:text-white";

  const linkClass = (href: string) =>
    cn(
      "relative whitespace-nowrap text-[0.95rem] font-normal transition-[color,opacity] duration-300 ease-in-out hover:opacity-60",
      textColor,
      pathname === href &&
        "after:content-[''] after:absolute after:-bottom-[6px] after:left-0 after:h-px after:w-full after:bg-current",
    );

  return (
    <nav
      ref={navRef}
      className={cn(
        "fixed inset-x-0 top-0 z-[1000] flex items-center justify-between transition-[padding] duration-300 ease-in-out",
        isScrolled
          ? "px-5 py-3 md:px-[30px] md:py-4 lg:px-[60px] lg:py-5"
          : "px-5 py-[18px] md:px-[30px] md:py-5 lg:px-[60px] lg:py-[27px]",
      )}
    >
      <Link
        href="/"
        aria-label="Ordino"
        className="relative z-[1001] block h-6 md:h-7"
      >
        <span className="relative block h-full" style={{ aspectRatio: "2922 / 637" }}>
          <Image
            src="/ordino-logo-white.png"
            alt=""
            fill
            sizes="160px"
            priority
            className={cn(
              "object-contain transition-opacity duration-300 ease-in-out",
              isDark ? "opacity-100" : "opacity-0",
            )}
          />
          <Image
            src="/ordino-logo-black.png"
            alt="Ordino"
            fill
            sizes="160px"
            priority
            className={cn(
              "object-contain transition-opacity duration-300 ease-in-out",
              isDark ? "opacity-0" : "opacity-100",
            )}
          />
        </span>
      </Link>

      <ul className="hidden xl:flex items-center gap-6 2xl:gap-11 list-none">
        {navLinks.map((link) =>
          link.key === "services" && !link.external && serviceItems.length > 0 ? (
            <li key={link.key} className="group relative">
              <Link
                href={link.href}
                className={cn(linkClass(link.href), "inline-flex items-center gap-1.5")}
                aria-haspopup="true"
              >
                {t(link.key)}
                <svg viewBox="0 0 10 6" className="h-[6px] w-[10px] transition-transform duration-300 group-hover:rotate-180" aria-hidden="true">
                  <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.3" />
                </svg>
              </Link>
              {/* hover koprusu: link ile panel arasindaki bosluk menuyu kapatmasin */}
              <div className="invisible absolute left-1/2 top-full z-[1001] -translate-x-1/2 pt-5 opacity-0 transition-[opacity,visibility] duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <ul
                  className={cn(
                    "grid w-[480px] grid-cols-2 gap-x-6 gap-y-1 rounded-2xl border p-5 list-none shadow-[0_24px_60px_rgba(0,0,0,0.12)]",
                    isDark ? "border-white/10 bg-[#111]" : "border-black/10 bg-white",
                  )}
                >
                  {serviceItems.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={{ pathname: "/hizmetler/[slug]", params: { slug: s.slug } }}
                        className={cn(
                          "block rounded-lg px-3 py-2 text-[0.9rem] transition-colors duration-200",
                          isDark ? "text-white/85 hover:bg-white/10 hover:text-white" : "text-black/80 hover:bg-black/5 hover:text-black",
                        )}
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                  <li className={cn("col-span-2 mt-2 border-t pt-3", isDark ? "border-white/10" : "border-black/10")}>
                    <Link
                      href={link.href}
                      className={cn("block px-3 text-[0.82rem] underline underline-offset-4", isDark ? "text-white/70 hover:text-white" : "text-black/60 hover:text-black")}
                    >
                      Tüm hizmetler
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
          ) : (
            <li key={link.key}>
              {link.external ? (
                <a
                  href={resolveExternal(link.href)}
                  className={linkClass(link.href)}
                >
                  {t(link.key)}
                </a>
              ) : (
                <Link href={link.href} className={linkClass(link.href)}>
                  {t(link.key)}
                </Link>
              )}
            </li>
          ),
        )}
      </ul>

      <div className="hidden xl:flex items-center gap-4 2xl:gap-[20px]">
        <LanguageSwitcher className={textColor} />
        <a
          href={navCta.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "rounded-[10em] border px-[30px] py-3 text-[0.95rem] transition-[background-color,color,border-color] duration-300 ease-in-out",
            textColor,
            borderColor,
            ctaHover,
          )}
        >
          {t(navCta.key)}
        </a>
        {instagram && (
          <a
            href={instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className={cn(
              "transition-colors duration-300 ease-in-out",
              textColor,
            )}
          >
            <InstagramIcon className="w-5 h-5" />
          </a>
        )}
        {linkedin && (
          <a
            href={linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={cn(
              "transition-colors duration-300 ease-in-out",
              textColor,
            )}
          >
            <LinkedInIcon className="w-5 h-5" />
          </a>
        )}
      </div>

      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="relative z-[1001] xl:hidden flex flex-col gap-[6px] cursor-pointer bg-transparent border-0 p-0"
      >
        <span
          className={cn(
            "block w-7 h-[1.5px] transition-[transform,background-color] duration-300 ease-in-out",
            barColor,
            open && "rotate-45 translate-y-[5px]",
          )}
        />
        <span
          className={cn(
            "block w-7 h-[1.5px] transition-[opacity,background-color] duration-300 ease-in-out",
            barColor,
            open && "opacity-0",
          )}
        />
        <span
          className={cn(
            "block w-7 h-[1.5px] transition-[transform,background-color] duration-300 ease-in-out",
            barColor,
            open && "-rotate-45 -translate-y-[5px]",
          )}
        />
      </button>

      {open && (
        <ul
          className={cn(
            "xl:hidden fixed inset-0 z-[1000] flex flex-col items-center gap-[30px] list-none overflow-y-auto",
            mobileServices ? "justify-start pt-28 pb-16" : "justify-center",
            isDark ? "bg-black" : "bg-white",
          )}
        >
          {navLinks.map((link) =>
            link.key === "services" && !link.external && serviceItems.length > 0 ? (
              <li key={link.key} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setMobileServices((v) => !v)}
                  aria-expanded={mobileServices}
                  className={cn(linkClass(link.href), "inline-flex items-center gap-2")}
                >
                  {t(link.key)}
                  <svg viewBox="0 0 10 6" className={cn("h-[6px] w-[10px] transition-transform duration-300", mobileServices && "rotate-180")} aria-hidden="true">
                    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                </button>
                {mobileServices && (
                  <ul className="mt-4 flex flex-col items-center gap-3 list-none">
                    {serviceItems.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={{ pathname: "/hizmetler/[slug]", params: { slug: s.slug } }}
                          className={cn("text-[0.88rem]", isDark ? "text-white/75" : "text-black/70")}
                        >
                          {s.label}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href={link.href} className={cn("text-[0.82rem] underline underline-offset-4", isDark ? "text-white/60" : "text-black/55")}>
                        Tüm hizmetler
                      </Link>
                    </li>
                  </ul>
                )}
              </li>
            ) : (
              <li key={link.key}>
                {link.external ? (
                  <a href={link.href} className={linkClass(link.href)}>
                    {t(link.key)}
                  </a>
                ) : (
                  <Link href={link.href} className={linkClass(link.href)}>
                    {t(link.key)}
                  </Link>
                )}
              </li>
            ),
          )}
          <li className="pt-4">
            <LanguageSwitcher className={textColor} />
          </li>
        </ul>
      )}
    </nav>
  );
}
