import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { buildAlternates } from "@/lib/seo/alternates";
import { site } from "@/lib/data/site";
import { PageHero } from "@/components/sections/PageHero";

type Props = {
  params: Promise<{ locale: Locale }>;
};

const meta = {
  en: {
    title: "AI Cleaner – Phone Cleaner",
    description:
      "AI Cleaner finds similar, blurry and duplicate photos, cleans up Gmail, OneDrive, contacts and calendar, and keeps private files in an encrypted vault. Analysis runs on your device.",
  },
  tr: {
    title: "AI Cleaner – Telefon Temizleyici",
    description:
      "AI Cleaner benzer, bulanık ve yinelenen fotoğrafları bulur; Gmail, OneDrive, kişiler ve takvimi düzenler, özel dosyaları şifreli kasada saklar. Analiz cihazınızda yapılır.",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const m = locale === "en" ? meta.en : meta.tr;
  const alternates = buildAlternates(locale, "/ai-cleaner");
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
      images: [{ url: site.ogImage, width: 1200, height: 630, alt: "AI Cleaner" }],
    },
  };
}

export default async function AiCleanerPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isEn = locale === "en";

  return (
    <>
      <PageHero
        label={isEn ? "Phone Cleaner App · iOS & Android" : "Telefon Temizleme Uygulaması · iOS ve Android"}
        title="AI Cleaner"
        emphasis="– Phone Cleaner."
        sub={
          isEn
            ? "Free up space and tidy your phone. Photos are analyzed on your device; nothing is uploaded to our servers."
            : "Telefonunuzda yer açın ve düzen sağlayın. Fotoğraflar cihazınızda analiz edilir; sunucularımıza hiçbir şey yüklenmez."
        }
      />
      <section
        data-theme="light"
        className="bg-white px-5 py-[80px] md:px-10 md:py-[100px] lg:px-20"
      >
        <div className="mx-auto max-w-[800px] font-body text-base font-light leading-[1.9] text-[#333] [&_h2]:font-display [&_h2]:text-[1.8rem] [&_h2]:font-light [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-black [&_h3]:font-display [&_h3]:text-[1.3rem] [&_h3]:font-normal [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-black [&_p]:mb-5 [&_ul]:my-5 [&_ul]:pl-6 [&_li]:mb-2 [&_li]:list-disc">
          {isEn ? <AboutEn /> : <AboutTr />}
        </div>
      </section>
    </>
  );
}

const linkClass = "text-accent hover:underline";

function AboutTr() {
  return (
    <>
      <h2>AI Cleaner Ne Yapar?</h2>
      <p>
        AI Cleaner – Phone Cleaner, Ordino tarafından geliştirilen bir telefon
        temizleme ve düzenleme uygulamasıdır. Gereksiz dosyaları bulur, silmeden
        önce size gösterir ve yalnızca sizin onayınızla siler.
      </p>
      <ul>
        <li>
          <strong>Fotoğraf ve video temizliği:</strong> Benzer, bulanık ve
          yinelenen fotoğrafları ve büyük videoları bulur.
        </li>
        <li>
          <strong>Gmail temizliği:</strong> İsterseniz Google hesabınızı
          bağlarsınız; uygulama gereksiz e-postaları gruplar ve seçtiklerinizi
          Çöp Kutusu’na taşır.
        </li>
        <li>
          <strong>OneDrive temizliği:</strong> İsterseniz Microsoft hesabınızı
          bağlarsınız; büyük ve gereksiz dosyaları bulmanıza yardımcı olur.
        </li>
        <li>
          <strong>Kişiler ve takvim:</strong> Yinelenen kişileri ve eski
          etkinlikleri düzenler; değişiklikten önce cihazda yedek alır.
        </li>
        <li>
          <strong>Gizli kasa:</strong> Özel fotoğraf ve dosyalarınızı cihazda
          şifreli saklar.
        </li>
        <li>
          <strong>Yapay zekâ araçları:</strong> Arka plan silme ve renklendirme
          gibi araçlar cihazınızda çalışır.
        </li>
        <li>
          <strong>Anı haritası ve aylık klipler:</strong> Fotoğraflarınızı
          çekildikleri yerlere göre haritada gösterir ve her ay için müzikli
          kısa klipler hazırlar.
        </li>
        <li>
          <strong>Hız testi:</strong> İnternet bağlantınızın hızını ölçer.
        </li>
      </ul>

      <h2>Gizlilik</h2>
      <p>
        Analiz cihazınızda yapılır; fotoğraflarınız, e-postalarınız ve
        dosyalarınız sunucularımıza gönderilmez. Uygulama hesap açtırmaz,
        reklam ve analitik aracı içermez. Google ve Microsoft bağlantıları
        isteğe bağlıdır ve istediğiniz zaman kaldırılabilir. Ayrıntılar için{" "}
        <Link href="/ai-cleaner/privacy" className={linkClass}>
          Gizlilik Politikası
        </Link>
        ’nı okuyun.
      </p>

      <h2>Destek</h2>
      <p>
        Sorularınız, abonelik ve veri silme talepleriniz için{" "}
        <Link href="/ai-cleaner/support" className={linkClass}>
          Destek
        </Link>{" "}
        sayfasına bakın veya{" "}
        <a href="mailto:info@theordino.com" className={linkClass}>
          info@theordino.com
        </a>{" "}
        adresine yazın.
      </p>
    </>
  );
}

function AboutEn() {
  return (
    <>
      <h2>What Does AI Cleaner Do?</h2>
      <p>
        AI Cleaner – Phone Cleaner is a phone cleaning and organizing app
        developed by Ordino. It finds clutter, shows it to you before anything
        is removed, and deletes only with your confirmation.
      </p>
      <ul>
        <li>
          <strong>Photo and video cleanup:</strong> finds similar, blurry and
          duplicate photos and large videos.
        </li>
        <li>
          <strong>Gmail cleanup:</strong> if you choose to connect your Google
          account, the app groups unwanted emails and moves the ones you select
          to Trash.
        </li>
        <li>
          <strong>OneDrive cleanup:</strong> if you choose to connect your
          Microsoft account, it helps you find large and unneeded files.
        </li>
        <li>
          <strong>Contacts and calendar:</strong> tidies duplicate contacts and
          old events, and makes an on-device backup before any change.
        </li>
        <li>
          <strong>Secret vault:</strong> keeps private photos and files
          encrypted on your device.
        </li>
        <li>
          <strong>AI tools:</strong> tools such as background removal and
          colorization run on your device.
        </li>
        <li>
          <strong>Memory map and monthly clips:</strong> shows your photos on a
          map by where they were taken and creates short clips with music for
          each month.
        </li>
        <li>
          <strong>Speed test:</strong> measures your internet connection speed.
        </li>
      </ul>

      <h2>Privacy</h2>
      <p>
        Analysis runs on your device; your photos, emails and files are not
        sent to our servers. The app has no account, no ads and no analytics.
        Google and Microsoft connections are optional and can be removed at any
        time. For details, read the{" "}
        <Link href="/ai-cleaner/privacy" className={linkClass}>
          Privacy Policy
        </Link>
        .
      </p>

      <h2>Support</h2>
      <p>
        For questions, subscriptions and data deletion requests, see the{" "}
        <Link href="/ai-cleaner/support" className={linkClass}>
          Support
        </Link>{" "}
        page or email{" "}
        <a href="mailto:info@theordino.com" className={linkClass}>
          info@theordino.com
        </a>
        .
      </p>
    </>
  );
}
