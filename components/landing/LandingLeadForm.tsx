"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { site } from "@/lib/data/site";

type Locale = "tr" | "en";

const COPY: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    text: string;
    points: string[];
    name: string;
    phone: string;
    email: string;
    company: string;
    note: string;
    submit: string;
    sending: string;
    privacy: string;
    whatsapp: string;
    whatsappText: string;
    error: string;
    nameError: string;
  }
> = {
  tr: {
    eyebrow: "Forma özel %15 indirim",
    title: "Teklifinizi alın",
    text: "Formu doldurun, ekibimiz en kısa sürede sizi arasın. Bu formdan gelen taleplere teklifte %15 indirim uygulanır.",
    points: [
      "Ücretsiz ön görüşme",
      "Sitenize ve hesaplarınıza birlikte bakarız",
      "Net kapsam ve fiyat",
    ],
    name: "Ad soyad",
    phone: "Telefon",
    email: "E-posta",
    company: "Şirket / marka (opsiyonel)",
    note: "Kısaca ihtiyacınız (opsiyonel)",
    submit: "Teklif iste",
    sending: "Gönderiliyor…",
    privacy: "Bilgileriniz yalnızca size dönüş yapmak için kullanılır.",
    whatsapp: "WhatsApp'tan yazın",
    whatsappText: "Merhaba, web sitenizden ulaşıyorum. Teklif almak istiyorum.",
    error: "Form şu an gönderilemedi. Lütfen tekrar deneyin ya da WhatsApp'tan yazın.",
    nameError: "Lütfen adınızı ve soyadınızı yazın.",
  },
  en: {
    eyebrow: "15% off for form enquiries",
    title: "Get your proposal",
    text: "Fill in the form and our team will call you back shortly. Enquiries from this form get 15% off the proposal.",
    points: [
      "Free intro call",
      "We review your site and accounts together",
      "Clear scope and price",
    ],
    name: "Full name",
    phone: "Phone",
    email: "Email",
    company: "Company / brand (optional)",
    note: "What do you need? (optional)",
    submit: "Request a proposal",
    sending: "Sending…",
    privacy: "Your details are only used to get back to you.",
    whatsapp: "Message us on WhatsApp",
    whatsappText: "Hi, I found you on your website. I'd like a proposal.",
    error: "The form couldn't be sent. Please try again or message us on WhatsApp.",
    nameError: "Please enter your first and last name.",
  },
};

const inputClass =
  "w-full rounded-[10px] border border-[#dcdcdc] bg-white px-4 py-3.5 font-body text-[0.98rem] text-black outline-none transition-colors placeholder:text-[#9a9a9a] focus:border-accent";

/** Reklam/UTM bilgisini HubSpot'a not olarak taşımak için URL'den okur. */
function trackingNote(): string {
  if (typeof window === "undefined") return "";
  const p = new URLSearchParams(window.location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
  const parts = keys.filter((k) => p.get(k)).map((k) => `${k}=${p.get(k)}`);
  if (p.get("gclid")) parts.push("gclid");
  return parts.join(" | ");
}

export function LandingLeadForm({
  id = "teklif",
  locale,
  pageLabel,
}: {
  id?: string;
  locale: Locale;
  pageLabel: string;
}) {
  const t = COPY[locale];
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const wa = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(t.whatsappText)}`;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    setError(null);
    const fd = new FormData(e.currentTarget);
    const full = String(fd.get("name") ?? "").trim().replace(/\s+/g, " ");
    const cut = full.lastIndexOf(" ");
    if (cut < 1) {
      setError(t.nameError);
      return;
    }
    const note = String(fd.get("note") ?? "").trim();
    const tracking = trackingNote();
    const message = [
      note,
      `Kaynak: ${pageLabel} formu (forma özel %15 indirim)`,
      tracking && `Reklam: ${tracking}`,
    ]
      .filter(Boolean)
      .join("\n");

    setPending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: full.slice(0, cut),
          lastName: full.slice(cut + 1),
          email: String(fd.get("email") ?? "").trim(),
          phone: String(fd.get("phone") ?? "").trim(),
          company: String(fd.get("company") ?? "").trim() || undefined,
          message,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push({ event: "landing_form_submit", form_page: pageLabel });
      }
      router.push(locale === "en" ? "/en/contact/thank-you" : "/iletisim/tesekkurler");
    } catch {
      setPending(false);
      setError(t.error);
    }
  };

  return (
    <section
      id={id}
      data-theme="light"
      className="scroll-mt-24 bg-white px-5 pb-16 md:px-10 md:pb-24 lg:px-20"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 rounded-[28px] bg-light-bg p-7 md:p-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:p-14">
        <div>
          <p className="font-body text-[0.72rem] font-medium uppercase tracking-[3px] text-accent">
            {t.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-[2.2rem] font-light leading-[1.1] text-black md:text-[2.8rem]">
            {t.title}
          </h2>
          <p className="mt-5 max-w-[460px] font-body text-[1rem] font-light leading-[1.75] text-[#444]">
            {t.text}
          </p>
          <ul className="mt-6 space-y-2.5">
            {t.points.map((p) => (
              <li
                key={p}
                className="relative pl-6 font-body text-[0.95rem] text-[#333] before:absolute before:left-0 before:top-[11px] before:h-px before:w-3 before:bg-accent"
              >
                {p}
              </li>
            ))}
          </ul>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-[10em] bg-[#25D366] px-6 py-3 font-body text-[0.95rem] font-medium text-white transition-opacity hover:opacity-90"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.3z" />
            </svg>
            {t.whatsapp}
          </a>
        </div>

        <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate={false}>
          <input name="name" required autoComplete="name" placeholder={t.name} aria-label={t.name} className={inputClass} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input name="phone" type="tel" required autoComplete="tel" placeholder={t.phone} aria-label={t.phone} className={inputClass} />
            <input name="email" type="email" required autoComplete="email" placeholder={t.email} aria-label={t.email} className={inputClass} />
          </div>
          <input name="company" autoComplete="organization" placeholder={t.company} aria-label={t.company} className={inputClass} />
          <textarea name="note" rows={3} placeholder={t.note} aria-label={t.note} className={`${inputClass} resize-none`} />
          {error && (
            <p role="alert" className="font-body text-[0.9rem] text-[#b3261e]">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="mt-1 inline-flex items-center justify-center rounded-[10em] bg-black px-7 py-4 font-body text-[1rem] font-medium text-white transition-opacity hover:opacity-85 disabled:opacity-60"
          >
            {pending ? t.sending : t.submit}
          </button>
          <p className="font-body text-[0.8rem] text-gray">{t.privacy}</p>
        </form>
      </div>
    </section>
  );
}
