import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/sections/PageHero";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? {
        title: "AI Cleaner — Support",
        description:
          "AI Cleaner – Phone Cleaner support: contact, cancelling and restoring your Plus subscription, deleting your data and frequently asked questions.",
      }
    : {
        title: "AI Cleaner — Destek",
        description:
          "AI Cleaner – Phone Cleaner destek: iletişim, Plus aboneliğini iptal etme ve geri yükleme, veri silme ve sık sorulan sorular.",
      };
}

export default async function AiCleanerSupportPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isEn = locale === "en";

  return (
    <>
      <PageHero
        label="AI Cleaner"
        title={isEn ? "Support" : "Destek"}
        emphasis={isEn ? "& FAQ." : "ve SSS."}
        sub={
          isEn
            ? "Contact, subscriptions, data deletion and answers to common questions."
            : "İletişim, abonelik, veri silme ve sık sorulan soruların yanıtları."
        }
      />
      <section
        data-theme="light"
        className="bg-white px-5 py-[80px] md:px-10 md:py-[100px] lg:px-20"
      >
        <div className="mx-auto max-w-[800px] font-body text-base font-light leading-[1.9] text-[#333] [&_h2]:font-display [&_h2]:text-[1.8rem] [&_h2]:font-light [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-black [&_h3]:font-display [&_h3]:text-[1.3rem] [&_h3]:font-normal [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-black [&_p]:mb-5 [&_ul]:my-5 [&_ul]:pl-6 [&_li]:mb-2 [&_li]:list-disc">
          {isEn ? <SupportEn /> : <SupportTr />}
        </div>
      </section>
    </>
  );
}

const linkClass = "text-accent hover:underline";

function SupportTr() {
  return (
    <>
      <p>
        <strong>Son güncelleme:</strong> 16 Aralık 2026
      </p>

      <h2>İletişim</h2>
      <p>
        <strong>E-posta:</strong>{" "}
        <a href="mailto:info@theordino.com" className={linkClass}>
          info@theordino.com
        </a>
        <br />
        Yazarken cihaz modelinizi, işletim sistemi sürümünü ve sorunu
        belirtin. Fotoğraf veya kişisel veri göndermeyin.
      </p>

      <h2>Aboneliği İptal Etme</h2>
      <p>
        Abonelik mağaza hesabınızdan yönetilir; uygulamayı silmek aboneliği
        iptal etmez.
      </p>
      <ul>
        <li>
          <strong>iPhone/iPad:</strong> Ayarlar &gt; adınız &gt; Abonelikler
          &gt; AI Cleaner &gt; Aboneliği İptal Et.
        </li>
        <li>
          <strong>Android:</strong> Google Play &gt; profil simgesi &gt;
          Ödemeler ve abonelikler &gt; Abonelikler &gt; AI Cleaner &gt;
          Aboneliği iptal et.
        </li>
      </ul>
      <p>
        İptal, dönem sonuna kadar Plus erişimini etkilemez. Para iadesi Apple
        veya Google tarafından yönetilir.
      </p>

      <h2>Satın Alımları Geri Yükleme</h2>
      <p>
        Yeni telefona geçtiyseniz veya uygulamayı yeniden kurduysanız, satın
        alma yaptığınız aynı Apple/Google hesabıyla giriş yapın, uygulamada
        Plus ekranını açın ve “Satın alımları geri yükle” düğmesine dokunun.
      </p>

      <h2>Veri Silme</h2>
      <p>
        Fotoğraf ve videolarınız, uygulamanın cihazdaki dizini ve kararlarınız
        yalnızca cihazınızdadır; uygulamayı kaldırmak bunları siler. Gmail
        veya OneDrive bağlantısını uygulama içinden kaldırdığınızda erişim
        anahtarı ve cihazdaki ilgili veriler silinir. Ayrıntılar:{" "}
        <Link href="/ai-cleaner/privacy" className={linkClass}>
          Gizlilik Politikası
        </Link>
        .
      </p>

      <h3>Veri silme talebi</h3>
      <p>
        Abonelik için tutulan anonim RevenueCat kaydı dahil, bizden veri
        silinmesini istiyorsanız{" "}
        <a
          href="mailto:info@theordino.com?subject=AI%20Cleaner%20veri%20silme%20talebi"
          className={linkClass}
        >
          info@theordino.com
        </a>{" "}
        adresine App Store veya Google Play sipariş numaranızla başvurun.
        Sipariş numarası, kaydınızı bulabilmemiz için gereklidir. Başvurular en
        geç 30 gün içinde yanıtlanır.
      </p>

      <h2>Sık Sorulan Sorular</h2>
      <h3>Fotoğraflarım sunucuya gönderiliyor mu?</h3>
      <p>
        Hayır. Analiz cihazda yapılır; medya, dosya adları ve sonuçlar
        gönderilmez.
      </p>
      <h3>Hesap açmam gerekiyor mu?</h3>
      <p>
        Hayır. Uygulama hesap veya giriş istemez. Google veya Microsoft
        hesabınızı yalnızca Gmail ya da OneDrive temizliğini kullanmak
        isterseniz bağlarsınız.
      </p>
      <h3>Yanlışlıkla bir şey sildim.</h3>
      <p>
        Silme yalnızca sizin onayınızla ve sistem onay ekranıyla yapılır.
        Uygulamanın Son Silinenler bölümüne ve cihazınızın Fotoğraflar/Galeri
        uygulamasındaki silinenler klasörüne bakın; bu klasörlerin varlığı ve
        saklama süresi cihaza göre değişir.
      </p>
      <h3>Tüm fotoğraflarıma erişim vermek zorunda mıyım?</h3>
      <p>
        Hayır. iPhone’da “Seçili fotoğraflar” seçeneğini kullanabilirsiniz; bu
        durumda uygulama yalnızca seçtiğiniz öğeleri görür ve temizlik
        önerileri sınırlı olur.
      </p>
      <h3>Plus’ı iPhone’dan Android’e taşıyabilir miyim?</h3>
      <p>
        Hayır. Abonelik, satın alındığı mağaza (App Store veya Google Play)
        hesabına bağlıdır.
      </p>
    </>
  );
}

function SupportEn() {
  return (
    <>
      <p>
        <strong>Last updated:</strong> December 16, 2026
      </p>

      <h2>Contact</h2>
      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:info@theordino.com" className={linkClass}>
          info@theordino.com
        </a>
        <br />
        Please include your device model, OS version and a description of the
        issue. Do not send photos or personal data.
      </p>

      <h2>Cancel Your Subscription</h2>
      <p>
        Subscriptions are managed through your store account; deleting the app
        does not cancel it.
      </p>
      <ul>
        <li>
          <strong>iPhone/iPad:</strong> Settings &gt; your name &gt;
          Subscriptions &gt; AI Cleaner &gt; Cancel Subscription.
        </li>
        <li>
          <strong>Android:</strong> Google Play &gt; profile icon &gt; Payments
          &amp; subscriptions &gt; Subscriptions &gt; AI Cleaner &gt; Cancel
          subscription.
        </li>
      </ul>
      <p>
        Cancelling keeps Plus access until the end of the paid period. Refunds
        are handled by Apple or Google.
      </p>

      <h2>Restore Purchases</h2>
      <p>
        If you got a new phone or reinstalled the app, sign in with the same
        Apple/Google account you purchased with, open the Plus screen in the
        app and tap “Restore purchases”.
      </p>

      <h2>Delete Your Data</h2>
      <p>
        Your photos and videos, the app’s on-device index and your decisions
        exist only on your device; uninstalling the app removes them. When you
        disconnect Gmail or OneDrive in the app, the access token and the
        related data on your device are deleted. Details:{" "}
        <Link href="/ai-cleaner/privacy" className={linkClass}>
          Privacy Policy
        </Link>
        .
      </p>

      <h3>Data deletion request</h3>
      <p>
        To ask us to delete data, including the anonymous RevenueCat
        subscription record, email{" "}
        <a
          href="mailto:info@theordino.com?subject=AI%20Cleaner%20data%20deletion%20request"
          className={linkClass}
        >
          info@theordino.com
        </a>{" "}
        with your App Store or Google Play order number. The order number is
        needed to locate your record. Requests are answered within 30 days.
      </p>

      <h2>FAQ</h2>
      <h3>Are my photos sent to a server?</h3>
      <p>
        No. Analysis runs on your device; media, file names and results are
        not sent.
      </p>
      <h3>Do I need an account?</h3>
      <p>
        No. The app does not ask for an account or sign-in. You connect a
        Google or Microsoft account only if you want to use Gmail or OneDrive
        cleanup.
      </p>
      <h3>I deleted something by mistake.</h3>
      <p>
        Deletion happens only with your confirmation and the system prompt.
        Check the app’s Recently Deleted section and your device’s
        Photos/Gallery recently deleted folder; availability and retention vary
        by device.
      </p>
      <h3>Do I have to give access to all my photos?</h3>
      <p>
        No. On iPhone you can choose “Selected Photos”; the app then sees only
        those items and cleanup suggestions are limited.
      </p>
      <h3>Can I move Plus from iPhone to Android?</h3>
      <p>
        No. A subscription is tied to the store account (App Store or Google
        Play) where it was bought.
      </p>
    </>
  );
}
