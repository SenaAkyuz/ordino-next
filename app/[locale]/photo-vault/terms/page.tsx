import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { PageHero } from "@/components/sections/PageHero";
import { Link } from "@/i18n/navigation";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? {
        title: "Photo Vault — Terms of Use",
        description:
          "Terms of use for the Photo Vault mobile app, including Premium subscriptions, the free plan and your responsibilities for your vault.",
      }
    : {
        title: "Photo Vault — Kullanım Koşulları",
        description:
          "Photo Vault mobil uygulamasının kullanım koşulları: Premium abonelikler, ücretsiz plan ve kasanıza ilişkin sorumluluklar.",
      };
}

export default async function PhotoVaultTermsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isEn = locale === "en";

  return (
    <>
      <PageHero
        label={isEn ? "Photo Vault · Legal" : "Photo Vault · Yasal"}
        title={isEn ? "Terms of" : "Kullanım"}
        emphasis={isEn ? "Use." : "Koşulları."}
        sub={
          isEn
            ? "The rules for using Photo Vault and its Premium plans."
            : "Photo Vault'u ve Premium planlarını kullanma kuralları."
        }
      />
      <section
        data-theme="light"
        className="bg-white px-5 py-[80px] md:px-10 md:py-[100px] lg:px-20"
      >
        <div className="mx-auto max-w-[800px] font-body text-base font-light leading-[1.9] text-[#333] [&_h2]:font-display [&_h2]:text-[1.8rem] [&_h2]:font-light [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-black [&_h3]:font-display [&_h3]:text-[1.3rem] [&_h3]:font-normal [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-black [&_p]:mb-5 [&_ul]:my-5 [&_ul]:pl-6 [&_li]:mb-2 [&_li]:list-disc">
          {isEn ? <TermsEn /> : <TermsTr />}
        </div>
      </section>
    </>
  );
}

const linkClass = "text-accent hover:underline";

function TermsTr() {
  return (
    <>
      <p>
        <strong>Son güncelleme:</strong> 4 Aralık 2026
      </p>

      <h2>1. Kabul</h2>
      <p>
        Photo Vault mobil uygulamasını (“Uygulama”, “Photo Vault”) indirerek veya
        kullanarak bu Kullanım Koşulları’nı kabul etmiş olursunuz. Kabul
        etmiyorsanız lütfen Uygulamayı kullanmayın. Photo Vault, Ordino (“biz”)
        tarafından geliştirilmektedir.
      </p>
      <p>
        Uygulamayı App Store’dan indirdiyseniz Apple’ın standart Lisanslı
        Uygulama Son Kullanıcı Lisans Sözleşmesi (EULA) da geçerlidir; bu
        koşullarla çelişki halinde, Apple ile ilgili hükümler bakımından
        Apple EULA önceliklidir.
      </p>

      <h2>2. Lisans</h2>
      <p>
        Size, Uygulamayı sahip olduğunuz veya kontrol ettiğiniz cihazlarda
        kişisel ve ticari olmayan amaçlarla kullanmanız için münhasır olmayan,
        devredilemez, geri alınabilir bir lisans veriyoruz. Uygulamayı kopyalama,
        değiştirme, tersine mühendislik yapma veya yeniden dağıtma hakkınız
        yoktur (yürürlükteki mevzuatın açıkça izin verdiği haller hariç).
      </p>

      <h2>3. Kasanız ve Sorumluluğunuz</h2>
      <ul>
        <li>
          İçeriğiniz yalnızca cihazınızda şifreli olarak saklanır. PIN’inizi,
          parolanızı ve kurtarma anahtarınızı yalnızca siz bilirsiniz; bunları
          kaybederseniz <strong>verilerinize ne siz ne de biz erişebiliriz</strong>.
        </li>
        <li>
          Cihazın kaybolması, bozulması, sıfırlanması veya Uygulamanın
          kaldırılması kasanın kalıcı olarak kaybına yol açabilir. Düzenli
          olarak şifreli yedek almak sizin sorumluluğunuzdadır.
        </li>
        <li>
          Kasaya eklediğiniz içeriğin hukuka uygunluğundan ve üzerinde gerekli
          haklara sahip olmaktan siz sorumlusunuz. Uygulamayı hukuka aykırı
          amaçlarla kullanamazsınız.
        </li>
      </ul>

      <h2>4. Ücretsiz Plan ve Premium</h2>
      <h3>4.1 Ücretsiz plan</h3>
      <p>
        Photo Vault’un temel özellikleri ücretsizdir. Ücretsiz planda kasaya en
        fazla 150 öğe eklenebilir ve en fazla 3 albüm oluşturulabilir. Bu
        sınırlar uygulama içinde gösterilir ve ileride değişebilir.
      </p>
      <h3>4.2 Premium</h3>
      <p>
        Premium; aylık veya yıllık otomatik yenilenen abonelik ya da tek
        seferlik ömür boyu satın alma olarak sunulur. Premium, öğe ve albüm
        sınırlarını kaldırır ve ek özellikler (ör. alternatif uygulama
        ikonları) sağlar. Güncel fiyatlar mağazada ve uygulama içinde, yerel
        para biriminizle gösterilir.
      </p>
      <h3>4.3 Ücretsiz deneme</h3>
      <p>
        Bazı planlar ücretsiz deneme süresi içerebilir. Deneme süresi bitmeden
        en az 24 saat önce iptal etmezseniz abonelik ücretli olarak başlar.
        Deneme hakkı, mağaza kurallarına göre hesap başına bir kez verilir.
      </p>
      <h3>4.4 Yenileme, iptal ve iade</h3>
      <ul>
        <li>
          Ödeme, satın alma onayıyla App Store veya Google Play hesabınızdan
          alınır.
        </li>
        <li>
          Abonelik, mevcut dönemin bitiminden en az 24 saat önce iptal
          edilmediği sürece aynı süre ve fiyatla otomatik olarak yenilenir.
        </li>
        <li>
          Aboneliğinizi App Store veya Google Play hesap ayarlarınızdan
          yönetebilir ve iptal edebilirsiniz. İptal, mevcut dönemin sonunda
          geçerli olur.
        </li>
        <li>
          İade talepleri ilgili mağazanın (Apple veya Google) politikalarına
          tabidir ve mağaza üzerinden yapılır. Tüketici mevzuatından doğan
          haklarınız saklıdır.
        </li>
        <li>
          Satın alımlarınızı yeni bir cihazda uygulama içindeki “Satın
          alımları geri yükle” seçeneğiyle geri yükleyebilirsiniz.
        </li>
      </ul>
      <h3>4.5 Premium sona erdiğinde</h3>
      <p>
        Abonelik veya deneme sona erdiğinde hiçbir verinize dokunulmaz:
        içeriğinizi görüntülemeye, düzenlemeye, yedeklemeye ve dışa aktarmaya
        devam edebilirsiniz. Yalnızca ücretsiz plan sınırlarını aşan yeni
        eklemeler ve Premium özellikler kısıtlanır.
      </p>

      <h2>5. Fikri Mülkiyet</h2>
      <p>
        Photo Vault uygulaması, adı, logosu, tasarımı ve yazılımı Ordino’ya aittir ve
        ilgili mevzuatla korunur. Kasaya eklediğiniz içerik size aittir.
      </p>

      <h2>6. Garanti Reddi</h2>
      <p>
        Uygulama “olduğu gibi” sunulur. Uygulamanın kesintisiz veya hatasız
        çalışacağını, her cihazla uyumlu olacağını garanti etmeyiz. Bu hüküm,
        yürürlükteki mevzuat gereği sınırlandırılamayan haklarınızı etkilemez.
      </p>

      <h2>7. Sorumluluğun Sınırlandırılması</h2>
      <p>
        Mevzuatın izin verdiği ölçüde; unutulan PIN, parola veya kurtarma
        anahtarı, cihaz kaybı ya da arızası, yedek alınmaması veya üçüncü taraf
        depolama hizmetlerinden kaynaklanan veri kayıplarından sorumlu
        değiliz. Her durumda toplam sorumluluğumuz, son 12 ayda Photo Vault için
        ödediğiniz tutarla sınırlıdır. Kast veya ağır ihmalden doğan
        sorumluluk ile mevzuat gereği sınırlandırılamayan sorumluluklar saklıdır.
      </p>

      <h2>8. Fesih</h2>
      <p>
        Uygulamayı dilediğiniz zaman kaldırarak bu koşulları sona
        erdirebilirsiniz. Bu koşulları ihlal etmeniz halinde lisansınız sona
        erebilir. Aktif aboneliği mağaza üzerinden ayrıca iptal etmeniz gerekir.
      </p>

      <h2>9. Gizlilik</h2>
      <p>
        Verilerinizin nasıl işlendiği{" "}
        <Link href="/photo-vault/privacy" className={linkClass}>
          Photo Vault Gizlilik Politikası
        </Link>
        ’nda açıklanmıştır.
      </p>

      <h2>10. Uygulanacak Hukuk</h2>
      <p>
        Bu koşullar Türkiye Cumhuriyeti hukukuna tabidir. Uyuşmazlıklarda
        İstanbul mahkemeleri ve icra daireleri yetkilidir. Tüketici olarak
        ikamet ettiğiniz ülkenin emredici tüketici koruma hükümlerinden ve
        tüketici hakem heyetlerine başvuru hakkınızdan doğan haklarınız
        saklıdır.
      </p>

      <h2>11. Değişiklikler</h2>
      <p>
        Bu koşulları güncelleyebiliriz. Önemli değişiklikleri bu sayfada ve
        gerektiğinde uygulama içinde duyururuz. Değişiklikten sonra Uygulamayı
        kullanmaya devam etmeniz, güncel koşulları kabul ettiğiniz anlamına
        gelir.
      </p>

      <h2>12. İletişim</h2>
      <p>
        <strong>E-posta:</strong>{" "}
        <a href="mailto:info@theordino.com" className={linkClass}>
          info@theordino.com
        </a>
        <br />
        <strong>Geliştirici:</strong> Ordino
      </p>
    </>
  );
}

function TermsEn() {
  return (
    <>
      <p>
        <strong>Last updated:</strong> December 4, 2026
      </p>

      <h2>1. Acceptance</h2>
      <p>
        By downloading or using the Photo Vault mobile application (the “App”,
        “Photo Vault”) you agree to these Terms of Use. If you do not agree, please
        do not use the App. Photo Vault is developed by Ordino (“we”).
      </p>
      <p>
        If you downloaded the App from the App Store, Apple’s standard Licensed
        Application End User License Agreement (EULA) also applies; where it
        conflicts with these terms on matters concerning Apple, the Apple EULA
        prevails.
      </p>

      <h2>2. License</h2>
      <p>
        We grant you a non-exclusive, non-transferable, revocable license to
        use the App for personal, non-commercial purposes on devices you own or
        control. You may not copy, modify, reverse engineer or redistribute the
        App, except where applicable law expressly allows it.
      </p>

      <h2>3. Your Vault and Your Responsibilities</h2>
      <ul>
        <li>
          Your content is stored encrypted only on your device. Only you know
          your PIN, password and recovery key; if you lose them,{" "}
          <strong>neither you nor we can access your data</strong>.
        </li>
        <li>
          Losing, damaging or resetting your device, or uninstalling the App,
          can permanently erase your vault. Making regular encrypted backups is
          your responsibility.
        </li>
        <li>
          You are responsible for making sure the content you add is lawful and
          that you have the necessary rights to it. You may not use the App for
          unlawful purposes.
        </li>
      </ul>

      <h2>4. Free Plan and Premium</h2>
      <h3>4.1 Free plan</h3>
      <p>
        Photo Vault’s core features are free. On the free plan you can add up to
        150 items and create up to 3 albums. These limits are shown in the App
        and may change in the future.
      </p>
      <h3>4.2 Premium</h3>
      <p>
        Premium is offered as an auto-renewing monthly or annual subscription,
        or as a one-time lifetime purchase. Premium removes the item and album
        limits and unlocks extra features (such as alternative app icons).
        Current prices are shown in your local currency in the store and in the
        App.
      </p>
      <h3>4.3 Free trial</h3>
      <p>
        Some plans may include a free trial. Unless you cancel at least 24
        hours before the trial ends, the paid subscription starts
        automatically. Trials are limited to one per account under store rules.
      </p>
      <h3>4.4 Renewal, cancellation and refunds</h3>
      <ul>
        <li>
          Payment is charged to your App Store or Google Play account when you
          confirm the purchase.
        </li>
        <li>
          Subscriptions renew automatically for the same period and price
          unless cancelled at least 24 hours before the end of the current
          period.
        </li>
        <li>
          You can manage and cancel your subscription in your App Store or
          Google Play account settings. Cancellation takes effect at the end of
          the current period.
        </li>
        <li>
          Refunds are handled by the store (Apple or Google) under its own
          policies. Your statutory consumer rights are not affected.
        </li>
        <li>
          You can restore purchases on a new device with the in-app “Restore
          purchases” option.
        </li>
      </ul>
      <h3>4.5 When Premium ends</h3>
      <p>
        When a subscription or trial ends, none of your data is touched: you
        can keep viewing, editing, backing up and exporting your content. Only
        new additions beyond the free plan limits and Premium features are
        restricted.
      </p>

      <h2>5. Intellectual Property</h2>
      <p>
        The Photo Vault app, its name, logo, design and software belong to Ordino
        and are protected by law. The content you add to your vault belongs to
        you.
      </p>

      <h2>6. Disclaimer</h2>
      <p>
        The App is provided “as is”. We do not guarantee that it will be
        uninterrupted, error-free or compatible with every device. This does
        not affect rights you have under applicable law that cannot be limited.
      </p>

      <h2>7. Limitation of Liability</h2>
      <p>
        To the extent permitted by law, we are not liable for data loss caused
        by a forgotten PIN, password or recovery key, loss or failure of your
        device, missing backups, or third-party storage services. In any case,
        our total liability is limited to the amount you paid for Photo Vault in
        the previous 12 months. Liability for intent or gross negligence, and
        any liability that cannot be limited by law, is not affected.
      </p>

      <h2>8. Termination</h2>
      <p>
        You can end these terms at any time by uninstalling the App. Your
        license may end if you breach these terms. Active subscriptions must be
        cancelled separately through the store.
      </p>

      <h2>9. Privacy</h2>
      <p>
        How your data is handled is described in the{" "}
        <Link href="/photo-vault/privacy" className={linkClass}>
          Photo Vault Privacy Policy
        </Link>
        .
      </p>

      <h2>10. Governing Law</h2>
      <p>
        These terms are governed by the laws of the Republic of Türkiye, and
        the courts of Istanbul have jurisdiction. If you are a consumer, this
        does not deprive you of the protection of mandatory consumer laws of
        your country of residence.
      </p>

      <h2>11. Changes</h2>
      <p>
        We may update these terms. We will announce significant changes on
        this page and, where appropriate, in the App. Continuing to use the App
        after a change means you accept the updated terms.
      </p>

      <h2>12. Contact</h2>
      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:info@theordino.com" className={linkClass}>
          info@theordino.com
        </a>
        <br />
        <strong>Developer:</strong> Ordino
      </p>
    </>
  );
}
