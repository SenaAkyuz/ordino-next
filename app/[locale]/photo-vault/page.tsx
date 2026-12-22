import type { Metadata } from "next";
import type { ReactNode } from "react";
import { setRequestLocale } from "next-intl/server";
import {
  Calculator,
  Camera,
  Download,
  EyeOff,
  FileText,
  Fingerprint,
  FolderLock,
  HardDrive,
  KeyRound,
  Lock,
  ShieldCheck,
  Smartphone,
  UserX,
} from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { buildAlternates, SITE_URL } from "@/lib/seo/alternates";
import { site } from "@/lib/data/site";
import { Reveal } from "@/components/ui/Reveal";

type Props = {
  params: Promise<{ locale: Locale }>;
};

// Magaza linkleri: uygulama yayinlaninca doldurun. Bos kalirsa buton
// "Yakinda" etiketiyle link olmadan gosterilir.
const APP_STORE_URL = "";
const PLAY_STORE_URL = "";

const meta = {
  en: {
    title: "Photo Vault – Private, encrypted vault for photos, videos and documents",
    description:
      "Photo Vault keeps your photos, videos, documents and notes encrypted on your phone. No account, no tracking; ads only if you choose to watch one. Free on iOS and Android.",
  },
  tr: {
    title: "Photo Vault – Fotoğraf, video ve belgeler için şifreli gizli kasa",
    description:
      "Photo Vault fotoğraf, video, belge ve notlarınızı telefonunuzda şifreli saklar. Hesap yok, izleme yok; reklam yalnızca siz izlemeyi seçerseniz. iOS ve Android için ücretsiz.",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const m = locale === "en" ? meta.en : meta.tr;
  const alternates = buildAlternates(locale, "/photo-vault");
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates,
    openGraph: {
      title: m.title,
      description: m.description,
      url: alternates.canonical as string,
      siteName: "Ordino",
      locale: locale === "en" ? "en_US" : "tr_TR",
      type: "website",
      images: [{ url: site.ogImage, width: 1200, height: 630, alt: "Photo Vault" }],
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: [site.ogImage],
    },
  };
}

// Icerik yalnizca privacy/terms sayfalarinda dogrulanmis uygulama davranisina dayanir.
const copy = {
  en: {
    label: "Private Vault App · iOS & Android",
    h1: "Photo Vault",
    h1em: "What’s private stays on your phone.",
    sub: "An encrypted vault for your photos, videos, documents and notes, disguised as a calculator. Type your PIN, press “=” and the vault opens. No account, no tracking; ads only if you choose to watch one.",
    storeName: "On the store as “Calculator: Secret Photo Vault” · on your phone as “Calc Lock”",
    ctaPrimary: "Download",
    ctaSecondary: "How it works",
    trust: ["Looks like a calculator", "No account", "Encrypted on device"],
    featuresLabel: "Features",
    featuresTitle: "Everything you want to keep to yourself, in one place.",
    features: [
      {
        icon: Calculator,
        title: "Hidden behind a calculator",
        desc: "On your home screen it is “Calc Lock”, a working calculator. Type your PIN and press “=” to open the secret vault.",
      },
      {
        icon: FolderLock,
        title: "Photos and videos",
        desc: "Import from your gallery into encrypted albums, and remove the originals from the gallery if you want.",
      },
      {
        icon: Camera,
        title: "Private camera",
        desc: "Take photos and videos inside the app. They are saved straight into the encrypted vault, never to your gallery.",
      },
      {
        icon: FileText,
        title: "Documents and notes",
        desc: "Keep IDs, files and private notes next to your photos, all under the same lock.",
      },
      {
        icon: Fingerprint,
        title: "PIN, password or biometrics",
        desc: "Unlock with your PIN or password, or with Face ID, Touch ID or fingerprint.",
      },
      {
        icon: EyeOff,
        title: "Intruder photo",
        desc: "Premium, optional: after a wrong PIN, the front camera takes one photo, kept encrypted on your device. Off by default.",
      },
      {
        icon: Smartphone,
        title: "Lock when face down",
        desc: "Premium: turn the phone over and the vault locks itself. Failed unlock attempts are counted on every plan; Premium shows when each one happened.",
      },
    ],
    howLabel: "How it works",
    howTitle: "Ready in three steps.",
    steps: [
      {
        title: "Set your lock",
        desc: "Choose a PIN or password. Save the recovery key the app gives you somewhere safe — it is the only way back in if you forget your password.",
      },
      {
        title: "Add your content",
        desc: "Import photos, videos and documents, or capture them with the in-app camera. Everything is encrypted as it is saved.",
      },
      {
        title: "Unlock and back up",
        desc: "Open Calc Lock, type your PIN and press “=” — or use biometrics. Save an encrypted backup to Files, iCloud Drive, Google Drive or a drive of your choice.",
      },
    ],
    privacyLabel: "Privacy",
    privacyTitle: "We built it so we can’t see your data.",
    privacyIntro:
      "Photo Vault has no accounts and no servers that hold your content. We cannot access, view or recover your vault — only you can.",
    privacyPoints: [
      {
        icon: Lock,
        title: "Encrypted on your device",
        desc: "Authenticated encryption with Argon2id key derivation. Keys are protected by your device’s secure hardware and your PIN or password.",
      },
      {
        icon: UserX,
        title: "No account, no sign-up",
        desc: "No email, no phone number, no profile. Open the app and start using it.",
      },
      {
        icon: ShieldCheck,
        title: "No tracking, ads only by choice",
        desc: "Ads appear only in the free version, only when you choose to watch one for more space, and are non-personalized. Your PIN, password, recovery key and content never leave the device.",
      },
    ],
    privacyLink: "Read the Privacy Policy",
    pricingLabel: "Pricing",
    pricingTitle: "Free to start. Premium when you need more.",
    plans: [
      {
        name: "Free",
        tagline: "Core features, at no cost",
        items: [
          "Up to 150 items",
          "Up to 3 albums",
          "Encryption, PIN and biometric unlock",
          "Encrypted backup and restore",
        ],
      },
      {
        name: "Premium",
        tagline: "Monthly, annual or one-time lifetime",
        items: [
          "Unlimited items and albums",
          "Intruder photo and lock when face down",
          "Date and time of every failed unlock",
          "Everything in Free",
          "No ads",
          "Annual plan starts with a free trial",
          "Prices shown in your local currency in the store",
        ],
      },
    ],
    pricingNote:
      "If Premium ends, none of your data is touched: you can still view, back up and export everything.",
    faqLabel: "FAQ",
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "Where is my data stored?",
        a: "Only on your device, encrypted. Nothing is uploaded to us or to any server.",
      },
      {
        q: "What if I forget my password?",
        a: "Without the recovery key the vault cannot be opened — not even by us. That is why the app asks you to save the key during setup.",
      },
      {
        q: "Do I need an account?",
        a: "No. Photo Vault works without any account or sign-up.",
      },
      {
        q: "How do I find and open the app?",
        a: "Search for “Calculator: Secret Photo Vault” in the store. Once installed it appears as “Calc Lock”, a calculator. Type your PIN and press “=” to open the vault.",
      },
      {
        q: "What if I change phones?",
        a: "Create an encrypted backup in the app, move the file to your new phone and restore it there with your password or recovery key.",
      },
      {
        q: "Is it free?",
        a: "Core features are free, including encryption, backup and recovery. Premium is optional: it removes the item and album limits and adds intruder photo, lock when face down and the times of failed unlocks.",
      },
    ],
    faqPrivacyQ: "Where can I read the privacy policy?",
    faqPrivacyA: "The full Photo Vault privacy policy is here:",
    downloadTitle: "Get Photo Vault",
    downloadSub: "Search for “Calculator: Secret Photo Vault”. Free on iOS and Android.",
    appStoreTop: "Download on the",
    playTop: "Get it on",
    soon: "Coming soon",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    footerNote: "Photo Vault is developed by Ordino.",
  },
  tr: {
    label: "Gizli Kasa Uygulaması · iOS ve Android",
    h1: "Photo Vault",
    h1em: "Özeliniz telefonunuzda kalır.",
    sub: "Fotoğraf, video, belge ve notlarınız için hesap makinesi görünümünde şifreli bir kasa. PIN’inizi yazıp “=” tuşuna basın, kasa açılsın. Hesap yok, izleme yok; reklam yalnızca siz izlemeyi seçerseniz.",
    storeName: "Mağazada “Calculator: Secret Photo Vault” · telefonunuzda “Calc Lock” adıyla",
    ctaPrimary: "İndir",
    ctaSecondary: "Nasıl çalışır",
    trust: ["Hesap makinesi görünümü", "Hesap gerekmez", "Cihazda şifreli"],
    featuresLabel: "Özellikler",
    featuresTitle: "Kendinize saklamak istediğiniz her şey tek yerde.",
    features: [
      {
        icon: Calculator,
        title: "Hesap makinesinin arkasında",
        desc: "Ana ekranınızda çalışan bir hesap makinesi olan “Calc Lock” görünür. PIN’inizi yazıp “=” tuşuna basınca gizli kasa açılır.",
      },
      {
        icon: FolderLock,
        title: "Fotoğraf ve videolar",
        desc: "Galeriden şifreli albümlere aktarın; isterseniz orijinallerini galeriden kaldırın.",
      },
      {
        icon: Camera,
        title: "Gizli kamera",
        desc: "Uygulama içinden fotoğraf ve video çekin. Çekimler galeriye değil, doğrudan şifreli kasaya kaydedilir.",
      },
      {
        icon: FileText,
        title: "Belgeler ve notlar",
        desc: "Kimlik, dosya ve özel notlarınızı fotoğraflarınızla aynı kilidin altında tutun.",
      },
      {
        icon: Fingerprint,
        title: "PIN, parola veya biyometri",
        desc: "PIN ya da parolayla veya Face ID, Touch ID ve parmak iziyle açın.",
      },
      {
        icon: EyeOff,
        title: "Davetsiz fotoğrafı",
        desc: "Premium, isteğe bağlı: yanlış PIN sonrası ön kamera tek bir fotoğraf çeker, cihazınızda şifreli saklanır. Varsayılan olarak kapalıdır.",
      },
      {
        icon: Smartphone,
        title: "Ters çevirince kilitle",
        desc: "Premium: telefonu yüzüstü çevirin, kasa kendini kilitlesin. Başarısız giriş denemeleri her planda sayılır; Premium her birinin ne zaman olduğunu gösterir.",
      },
    ],
    howLabel: "Nasıl çalışır",
    howTitle: "Üç adımda hazır.",
    steps: [
      {
        title: "Kilidinizi belirleyin",
        desc: "Bir PIN veya parola seçin. Uygulamanın verdiği kurtarma anahtarını güvenli bir yere kaydedin; parolanızı unutursanız tek giriş yolu odur.",
      },
      {
        title: "İçeriğinizi ekleyin",
        desc: "Fotoğraf, video ve belgeleri aktarın ya da uygulama içi kamerayla çekin. Her şey kaydedilirken şifrelenir.",
      },
      {
        title: "Açın ve yedekleyin",
        desc: "Calc Lock’u açın, PIN’inizi yazıp “=” tuşuna basın ya da biyometri kullanın. Şifreli yedeği Dosyalar, iCloud Drive, Google Drive ya da seçtiğiniz bir sürücüye kaydedin.",
      },
    ],
    privacyLabel: "Gizlilik",
    privacyTitle: "Verilerinizi biz bile göremeyelim diye tasarlandı.",
    privacyIntro:
      "Photo Vault’ta hesap ve içeriğinizi tutan bir sunucu yoktur. Kasanıza erişemeyiz, göremeyiz ve sizin adınıza kurtaramayız; yalnızca siz açabilirsiniz.",
    privacyPoints: [
      {
        icon: Lock,
        title: "Cihazınızda şifreli",
        desc: "Kimlik doğrulamalı şifreleme ve Argon2id anahtar türetme. Anahtarlar cihazınızın güvenli donanımı ve PIN ya da parolanızla korunur.",
      },
      {
        icon: UserX,
        title: "Hesap ve kayıt yok",
        desc: "E-posta, telefon numarası veya profil istenmez. Uygulamayı açın ve kullanmaya başlayın.",
      },
      {
        icon: ShieldCheck,
        title: "İzleme yok, reklam sadece isterseniz",
        desc: "Reklam yalnızca ücretsiz sürümde, yer açmak için siz izlemeyi seçtiğinizde ve kişiselleştirilmemiş olarak gösterilir. PIN, parola, kurtarma anahtarı ve içeriğiniz cihazdan çıkmaz.",
      },
    ],
    privacyLink: "Gizlilik Politikası’nı okuyun",
    pricingLabel: "Fiyatlandırma",
    pricingTitle: "Ücretsiz başlayın. Daha fazlası gerekirse Premium.",
    plans: [
      {
        name: "Ücretsiz",
        tagline: "Temel özellikler, ücretsiz",
        items: [
          "150 öğeye kadar",
          "3 albüme kadar",
          "Şifreleme, PIN ve biyometrik kilit",
          "Şifreli yedekleme ve geri yükleme",
        ],
      },
      {
        name: "Premium",
        tagline: "Aylık, yıllık veya tek seferlik ömür boyu",
        items: [
          "Sınırsız öğe ve albüm",
          "Davetsiz fotoğrafı ve ters çevirince kilitle",
          "Başarısız girişlerin tarih ve saati",
          "Ücretsiz plandaki her şey",
          "Reklamsız",
          "Fiyatlar mağazada yerel para biriminizle gösterilir",
        ],
      },
    ],
    pricingNote:
      "Premium sona ererse verilerinize dokunulmaz: her şeyi görüntülemeye, yedeklemeye ve dışa aktarmaya devam edebilirsiniz.",
    faqLabel: "SSS",
    faqTitle: "Sık sorulan sorular",
    faq: [
      {
        q: "Verilerim nerede saklanıyor?",
        a: "Yalnızca cihazınızda, şifreli olarak. Bize ya da herhangi bir sunucuya yüklenmez.",
      },
      {
        q: "Parolamı unutursam ne olur?",
        a: "Kurtarma anahtarı olmadan kasa açılamaz; biz de açamayız. Bu yüzden uygulama kurulum sırasında anahtarı saklamanızı ister.",
      },
      {
        q: "Hesap gerekiyor mu?",
        a: "Hayır. Photo Vault hesap veya kayıt olmadan çalışır.",
      },
      {
        q: "Uygulamayı nasıl bulur ve açarım?",
        a: "Mağazada “Calculator: Secret Photo Vault” olarak aratın. Yüklendikten sonra telefonunuzda “Calc Lock” adlı bir hesap makinesi olarak görünür. PIN’inizi yazıp “=” tuşuna basınca kasa açılır.",
      },
      {
        q: "Telefon değiştirirsem?",
        a: "Uygulamada şifreli bir yedek alın, dosyayı yeni telefonunuza taşıyın ve parolanız ya da kurtarma anahtarınızla geri yükleyin.",
      },
      {
        q: "Ücretsiz mi?",
        a: "Şifreleme, yedekleme ve kurtarma dahil temel kullanım ücretsizdir. Premium isteğe bağlıdır: öğe ve albüm sınırlarını kaldırır; davetsiz fotoğrafı, ters çevirince kilitle ve başarısız girişlerin zamanlarını ekler.",
      },
    ],
    faqPrivacyQ: "Gizlilik politikasını nereden okuyabilirim?",
    faqPrivacyA: "Photo Vault gizlilik politikasının tamamı burada:",
    downloadTitle: "Photo Vault’u edinin",
    downloadSub: "Mağazada “Calculator: Secret Photo Vault” olarak aratın. iOS ve Android için ücretsiz.",
    appStoreTop: "İndirin:",
    playTop: "Edinin:",
    soon: "Yakında",
    privacy: "Gizlilik Politikası",
    terms: "Kullanım Koşulları",
    footerNote: "Photo Vault, Ordino tarafından geliştirilmiştir.",
  },
};

const sectionPad = "px-5 md:px-10 lg:px-20";
// Site accent'i (#b28f6c) beyaz zeminde kucuk metin icin yetersiz kontrastta;
// metin linklerinde koyu tonu kullaniyoruz.
const linkClass = "text-[#7a5a3a] underline-offset-4 hover:underline";

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <Reveal>
      <p className="mb-4 font-body text-[0.75rem] uppercase tracking-[3px] text-[#666]">
        {label}
      </p>
      <h2 className="max-w-[720px] font-display text-[clamp(2rem,4vw,3rem)] font-light leading-[1.15] tracking-[-0.5px] text-black">
        {title}
      </h2>
    </Reveal>
  );
}

function StoreButton({
  href,
  top,
  name,
  soon,
}: {
  href: string;
  top: string;
  name: string;
  soon: string;
}) {
  const inner: ReactNode = (
    <>
      <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[0.7rem] opacity-80">{href ? top : soon}</span>
        <span className="text-[1.05rem] font-normal">{name}</span>
      </span>
    </>
  );
  const base =
    "inline-flex min-h-[56px] min-w-[200px] items-center gap-3 rounded-xl px-5 py-2 font-body";
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-black text-white transition-colors hover:bg-[#222]`}
    >
      {inner}
    </a>
  ) : (
    <span
      className={`${base} border border-black/20 text-[#333]`}
      aria-label={`${name}: ${soon}`}
    >
      {inner}
    </span>
  );
}

// Dekoratif hesap makinesi ekrani (Calc Lock): PIN + "=" ile kasa acilir. Saf CSS.
function PhoneMock() {
  const keys = ["C", "±", "%", "÷", "7", "8", "9", "×", "4", "5", "6", "−", "1", "2", "3", "+", "0", ",", "="];
  const ops = new Set(["÷", "×", "−", "+", "="]);
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[440px] w-[220px] rounded-[38px] border-[6px] border-[#1c1d1f] bg-[#101213] p-4 shadow-[0_30px_60px_rgba(0,0,0,0.18)]"
    >
      <div className="mx-auto mb-4 h-[6px] w-16 rounded-full bg-white/15" />
      <p className="mb-1 text-right font-body text-[0.7rem] tracking-[2px] text-white/50">
        CALC LOCK
      </p>
      <p className="mb-4 text-right font-body text-[2.4rem] font-light leading-none text-white">
        ••••
      </p>
      <div className="grid grid-cols-4 gap-2 font-body text-[0.95rem] text-white">
        {keys.map((k) => (
          <span
            key={k}
            className={`flex h-10 items-center justify-center rounded-full ${k === "0" ? "col-span-2" : ""} ${
              k === "=" ? "bg-[#b28f6c] text-[#101213]" : ops.has(k) ? "bg-[#4a4d50]" : "bg-white/10"
            }`}
          >
            {k}
          </span>
        ))}
      </div>
    </div>
  );
}

export default async function PhotoVaultPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isEn = locale === "en";
  const c = isEn ? copy.en : copy.tr;
  const m = isEn ? meta.en : meta.tr;

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Photo Vault",
    alternateName: ["Calculator: Secret Photo Vault", "Calc Lock"],
    description: m.description,
    url: buildAlternates(locale, "/photo-vault").canonical,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "iOS, Android",
    inLanguage: locale,
    offers: { "@type": "Offer", category: "free" },
    publisher: { "@type": "Organization", name: "Ordino", url: SITE_URL },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* HERO: LCP icin Reveal kullanilmiyor, ilk ekran hemen gorunur */}
      <section
        data-theme="light"
        className={`bg-white pt-[130px] pb-20 md:pt-[160px] md:pb-[100px] ${sectionPad}`}
      >
        <div className="mx-auto grid max-w-[1100px] items-center gap-14 md:grid-cols-[1.2fr_1fr]">
          <div className="text-center md:text-left">
            <p className="mb-6 font-body text-[0.75rem] uppercase tracking-[3px] text-[#666]">
              {c.label}
            </p>
            <h1 className="font-display text-[clamp(2.8rem,5.5vw,4.6rem)] font-light leading-[1.1] tracking-[-1px] text-black">
              {c.h1}
              <br />
              <em className="font-normal italic">{c.h1em}</em>
            </h1>
            <p className="mx-auto mt-7 max-w-[540px] font-body text-[1.05rem] font-light leading-[1.75] text-[#444] md:mx-0">
              {c.sub}
            </p>
            <p className="mx-auto mt-4 max-w-[540px] font-body text-[0.9rem] text-[#555] md:mx-0">
              {c.storeName}
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4 md:justify-start">
              <a
                href="#download"
                className="inline-flex min-h-[48px] items-center rounded-full bg-black px-8 font-body text-[0.95rem] text-white transition-colors hover:bg-[#222]"
              >
                {c.ctaPrimary}
              </a>
              <a
                href="#how-it-works"
                className="inline-flex min-h-[48px] items-center rounded-full border border-black/25 px-8 font-body text-[0.95rem] text-black transition-colors hover:border-black"
              >
                {c.ctaSecondary}
              </a>
            </div>
            <ul className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-2 font-body text-[0.85rem] text-[#555] md:justify-start">
              {c.trust.map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#7a5a3a]" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <PhoneMock />
        </div>
      </section>

      {/* Ozellikler */}
      <section
        id="features"
        data-theme="light"
        className={`bg-[#f7f6f3] py-[80px] md:py-[110px] ${sectionPad}`}
      >
        <div className="mx-auto max-w-[1100px]">
          <SectionHeading label={c.featuresLabel} title={c.featuresTitle} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {c.features.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.05} className="h-full">
                <div className="h-full rounded-2xl border border-black/10 bg-white p-8">
                  <Icon className="mb-5 h-7 w-7 text-[#7a5a3a]" aria-hidden="true" />
                  <h3 className="mb-2 font-display text-[1.35rem] font-normal text-black">
                    {title}
                  </h3>
                  <p className="font-body text-[0.95rem] font-light leading-[1.7] text-[#555]">
                    {desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Nasil calisir */}
      <section
        id="how-it-works"
        data-theme="light"
        className={`scroll-mt-24 bg-white py-[80px] md:py-[110px] ${sectionPad}`}
      >
        <div className="mx-auto max-w-[1100px]">
          <SectionHeading label={c.howLabel} title={c.howTitle} />
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {c.steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 0.08}>
                  <span className="font-display text-[3rem] font-light leading-none text-[#7a5a3a]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 mb-2 font-display text-[1.35rem] font-normal text-black">
                    {s.title}
                  </h3>
                  <p className="font-body text-[0.95rem] font-light leading-[1.7] text-[#555]">
                    {s.desc}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Gizlilik: koyu bant */}
      <section
        id="privacy"
        data-theme="dark"
        className={`bg-[#101213] py-[80px] text-white md:py-[110px] ${sectionPad}`}
      >
        <div className="mx-auto max-w-[1100px]">
          <Reveal>
            <p className="mb-4 font-body text-[0.75rem] uppercase tracking-[3px] text-white/70">
              {c.privacyLabel}
            </p>
            <h2 className="max-w-[720px] font-display text-[clamp(2rem,4vw,3rem)] font-light leading-[1.15] tracking-[-0.5px]">
              {c.privacyTitle}
            </h2>
            <p className="mt-6 max-w-[640px] font-body text-[1.05rem] font-light leading-[1.75] text-white/80">
              {c.privacyIntro}
            </p>
          </Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {c.privacyPoints.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <Icon className="mb-4 h-7 w-7 text-[#d4a574]" aria-hidden="true" />
                <h3 className="mb-2 font-display text-[1.3rem] font-normal">{title}</h3>
                <p className="font-body text-[0.95rem] font-light leading-[1.7] text-white/75">
                  {desc}
                </p>
              </Reveal>
            ))}
          </div>
          <Link
            href="/photo-vault/privacy"
            className="mt-12 inline-flex items-center gap-2 font-body text-[0.95rem] text-[#d4a574] underline-offset-4 hover:underline"
          >
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            {c.privacyLink}
          </Link>
        </div>
      </section>

      {/* Fiyatlandirma: fiyat yazilmaz, magazada yerel para birimiyle gosterilir */}
      <section
        id="pricing"
        data-theme="light"
        className={`bg-white py-[80px] md:py-[110px] ${sectionPad}`}
      >
        <div className="mx-auto max-w-[1100px]">
          <SectionHeading label={c.pricingLabel} title={c.pricingTitle} />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {c.plans.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06} className="h-full">
                <div
                  className={`h-full rounded-2xl p-8 md:p-10 ${i === 1 ? "bg-[#101213] text-white" : "border border-black/10 bg-white text-black"}`}
                >
                  <h3 className="font-display text-[2rem] font-normal">{p.name}</h3>
                  <p
                    className={`mt-1 mb-6 font-body text-[0.9rem] ${i === 1 ? "text-white/75" : "text-[#555]"}`}
                  >
                    {p.tagline}
                  </p>
                  <ul className="space-y-3 font-body text-[0.95rem] font-light">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-3">
                        <ShieldCheck
                          className={`mt-[3px] h-4 w-4 shrink-0 ${i === 1 ? "text-[#d4a574]" : "text-[#7a5a3a]"}`}
                          aria-hidden="true"
                        />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-[720px] font-body text-[0.9rem] font-light leading-[1.7] text-[#555]">
            {c.pricingNote}
          </p>
        </div>
      </section>

      {/* SSS: <details> ile JS gerektirmeden acilir */}
      <section
        id="faq"
        data-theme="light"
        className={`bg-[#f7f6f3] py-[80px] md:py-[110px] ${sectionPad}`}
      >
        <div className="mx-auto max-w-[800px]">
          <SectionHeading label={c.faqLabel} title={c.faqTitle} />
          <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
            {c.faq.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[1.25rem] font-normal text-black [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="font-body text-[1.4rem] font-light text-[#7a5a3a] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 font-body text-[0.95rem] font-light leading-[1.75] text-[#444]">
                  {f.a}
                </p>
              </details>
            ))}
            <details className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[1.25rem] font-normal text-black [&::-webkit-details-marker]:hidden">
                {c.faqPrivacyQ}
                <span
                  aria-hidden="true"
                  className="font-body text-[1.4rem] font-light text-[#7a5a3a] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 font-body text-[0.95rem] font-light leading-[1.75] text-[#444]">
                {c.faqPrivacyA}{" "}
                <Link href="/photo-vault/privacy" className={linkClass}>
                  {c.privacy}
                </Link>
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Indirme */}
      <section
        id="download"
        data-theme="light"
        className={`scroll-mt-24 bg-white py-[80px] md:py-[110px] ${sectionPad}`}
      >
        <Reveal className="mx-auto flex max-w-[800px] flex-col items-center text-center">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#101213]">
            <HardDrive className="h-8 w-8 text-[#d4a574]" aria-hidden="true" />
          </div>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-light leading-[1.15] text-black">
            {c.downloadTitle}
          </h2>
          <p className="mt-3 font-body text-[1rem] font-light text-[#555]">
            {c.downloadSub}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <StoreButton
              href={APP_STORE_URL}
              top={c.appStoreTop}
              name="App Store"
              soon={c.soon}
            />
            <StoreButton
              href={PLAY_STORE_URL}
              top={c.playTop}
              name="Google Play"
              soon={c.soon}
            />
          </div>
        </Reveal>
      </section>

      {/* Footer: yasal sayfalar */}
      <section
        data-theme="light"
        className={`border-t border-black/10 bg-white py-10 ${sectionPad}`}
      >
        <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-4 font-body text-[0.9rem] font-light text-[#555] md:flex-row">
          <p>{c.footerNote}</p>
          <nav
            aria-label="Photo Vault"
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
          >
            <Link href="/photo-vault/privacy" className={linkClass}>
              {c.privacy}
            </Link>
            <Link href="/photo-vault/terms" className={linkClass}>
              {c.terms}
            </Link>
            <a href="mailto:info@theordino.com" className={linkClass}>
              info@theordino.com
            </a>
          </nav>
        </div>
      </section>
    </>
  );
}
