import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { PageHero } from "@/components/sections/PageHero";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? {
        title: "Photo Vault — Privacy Policy",
        description:
          "Photo Vault privacy policy. Your photos, videos, documents and notes stay encrypted on your device; we have no account system and no servers that hold your content.",
      }
    : {
        title: "Photo Vault — Gizlilik Politikası",
        description:
          "Photo Vault gizlilik politikası. Fotoğraf, video, belge ve notlarınız cihazınızda şifreli kalır; hesap sistemi ve içeriğinizi tutan sunucumuz yoktur.",
      };
}

export default async function PhotoVaultPrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isEn = locale === "en";

  return (
    <>
      <PageHero
        label={isEn ? "Photo Vault · Legal" : "Photo Vault · Yasal"}
        title={isEn ? "Privacy" : "Gizlilik"}
        emphasis={isEn ? "Policy." : "Politikası."}
        sub={
          isEn
            ? "What Photo Vault keeps on your device, the little it sends, and why."
            : "Photo Vault'un cihazınızda neyi sakladığı, çok az gönderdiği veriler ve nedenleri."
        }
      />
      <section
        data-theme="light"
        className="bg-white px-5 py-[80px] md:px-10 md:py-[100px] lg:px-20"
      >
        <div className="mx-auto max-w-[800px] font-body text-base font-light leading-[1.9] text-[#333] [&_h2]:font-display [&_h2]:text-[1.8rem] [&_h2]:font-light [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-black [&_h3]:font-display [&_h3]:text-[1.3rem] [&_h3]:font-normal [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-black [&_p]:mb-5 [&_ul]:my-5 [&_ul]:pl-6 [&_li]:mb-2 [&_li]:list-disc">
          {isEn ? <PrivacyEn /> : <PrivacyTr />}
        </div>
      </section>
    </>
  );
}

const linkClass = "text-accent hover:underline";

function PrivacyTr() {
  return (
    <>
      <p>
        <strong>Son güncelleme:</strong> 22 Aralık 2026
      </p>

      <h2>1. Giriş</h2>
      <p>
        Bu Gizlilik Politikası, Ordino (“biz”) tarafından geliştirilen Calc Lock
        (Photo Vault) mobil uygulamasının (“Uygulama”, “Photo Vault”) iOS ve Android sürümlerinde
        kişisel verilerin nasıl işlendiğini açıklar. Photo Vault; fotoğraf, video,
        belge ve notlarınızı cihazınızda şifreli olarak saklayan bir kasa
        uygulamasıdır.
      </p>
      <p>
        Kısaca: Photo Vault’da hesap oluşturulmaz ve içeriğiniz bize ya da
        başka bir sunucuya gönderilmez. İnternet bağlantısı Premium satın alma
        ve abonelik doğrulaması ile, ücretsiz sürümde isterseniz izlediğiniz
        reklamlar için kullanılır.
      </p>

      <h2>2. Cihazınızda Kalan Veriler</h2>
      <h3>2.1 Kasa içeriği</h3>
      <p>
        Kasaya eklediğiniz fotoğraf, video, belge ve notlar ile albüm adları,
        dosya adları ve benzeri bilgiler yalnızca cihazınızda, şifrelenmiş
        olarak saklanır. Şifreleme anahtarları cihazınızın güvenli donanımında
        (Android Keystore, Apple Secure Enclave / Anahtar Zinciri) ve sizin
        belirlediğiniz PIN veya parola ile korunur. Bu içeriğe biz erişemeyiz,
        göremeyiz ve sizin adınıza kurtaramayız.
      </p>
      <h3>2.2 PIN, parola, kurtarma anahtarı ve biyometri</h3>
      <p>
        PIN’iniz, parolanız ve kurtarma anahtarınız hiçbir zaman cihaz dışına
        gönderilmez. Face ID, Touch ID veya parmak izi doğrulamasını işletim
        sistemi yapar; biyometrik verileriniz Photo Vault’a veya bize iletilmez.
      </p>
      <h3>2.3 Başarısız giriş kaydı</h3>
      <p>
        Güvenliğiniz için başarısız kilit açma denemelerinin zamanı cihazınızda
        şifreli olarak tutulur ve yalnızca size gösterilir. Bu kayıt konum
        içermez.
      </p>
      <p>
        Davetsiz fotoğrafı özelliğini Ayarlar’dan açarsanız, yanlış PIN veya
        parola girildiğinde ön kamerayla tek bir fotoğraf çekilir. Özellik
        varsayılan olarak kapalıdır. Fotoğraflar şifrelenir, yalnızca
        cihazınızda saklanır, bize veya başka bir sunucuya gönderilmez ve yüz
        tanıma için kullanılmaz. Fotoğrafları istediğiniz zaman silebilirsiniz;
        özelliği kapattığınızda hepsi silinir.
      </p>
      <h3>2.4 Tercihler</h3>
      <p>
        Dil ve tema gibi ayarlar cihazınızda saklanır.
      </p>

      <h2>3. İzinler</h2>
      <ul>
        <li>
          <strong>Kamera ve mikrofon:</strong> Uygulama içinden fotoğraf veya
          video çektiğinizde kullanılır; çekim doğrudan şifreli kasaya
          kaydedilir. Davetsiz fotoğrafı özelliğini açarsanız, yanlış PIN veya
          parola sonrasında ön kamera da tek bir fotoğraf için kullanılır.
        </li>
        <li>
          <strong>Fotoğraflar / medya:</strong> Yalnızca sizin seçtiğiniz
          öğeleri kasaya aktarmak, istediğinizde orijinallerini galeriden
          silmek ve dışa aktardığınız öğeleri galeriye kaydetmek için
          kullanılır.
        </li>
        <li>
          <strong>Biyometri:</strong> Kasanın kilidini açmak için, isteğe
          bağlıdır.
        </li>
        <li>
          <strong>Hareket sensörü:</strong> “Ters çevirince kilitle” özelliğini
          açarsanız, telefonun yüzüstü çevrildiğini anlamak için kullanılır.
          Sensör verisi kaydedilmez ve gönderilmez.
        </li>
      </ul>
      <p>
        İzinleri istediğiniz zaman cihaz ayarlarından geri alabilirsiniz; bu
        durumda ilgili özellik çalışmaz, kasadaki verileriniz etkilenmez.
      </p>

      <h2>4. Satın Almalar ve Abonelik</h2>
      <p>
        Premium satın alma ve abonelikler App Store veya Google Play üzerinden
        yapılır. Ödeme bilgileriniz Apple veya Google tarafından işlenir; bize
        iletilmez.
      </p>
      <p>
        Satın alma durumunu doğrulamak için RevenueCat, Inc. (ABD) hizmetini
        kullanırız. Bu kapsamda RevenueCat’e uygulamanın rastgele oluşturduğu
        anonim bir kullanıcı kimliği, satın alma ve abonelik geçmişi (ürün,
        tarih, durum), mağaza işlem bilgileri ile teknik olarak gerekli cihaz
        ve bağlantı bilgileri (ör. işletim sistemi sürümü, uygulama sürümü, IP
        adresi) iletilir. Adınız, e-posta adresiniz veya kasa içeriğinizle
        ilgili hiçbir bilgi gönderilmez. Reklam kimliği kullanılmaz.
      </p>
      <p>
        RevenueCat’in veri işleme uygulamaları için:{" "}
        <a
          href="https://www.revenuecat.com/privacy"
          className={linkClass}
          target="_blank"
          rel="noopener noreferrer"
        >
          revenuecat.com/privacy
        </a>
        . Apple ve Google’ın kendi gizlilik politikaları mağaza işlemleri için
        geçerlidir.
      </p>

      <h2>5. Reklamlar</h2>
      <p>
        Ücretsiz sürümde, kasanız dolduğunda isterseniz reklam izleyerek ek
        yer açabilirsiniz. Reklamlar Google AdMob tarafından gösterilir ve
        yalnızca siz “Reklam izle” düğmesine dokunduğunuzda yüklenir. Bu
        sırada Google; IP adresinizi, buradan çıkarılan yaklaşık konumunuzu,
        cihaz ve uygulama bilgilerini, reklamla etkileşiminizi ve tanılama
        verilerini işler. Kişiselleştirilmemiş reklam isteriz ve reklam
        kimliğini kullanmayız. Kasanızdaki fotoğraf, video, not ve belgeler
        hiçbir şekilde Google ile paylaşılmaz. Gerekli bölgelerde önce
        izniniz istenir; bu izni Ayarlar’dan değiştirebilirsiniz. Premium’da
        reklam yoktur.
      </p>
      <p>
        Google’ın veri kullanımı:{" "}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          className={linkClass}
          target="_blank"
          rel="noopener noreferrer"
        >
          policies.google.com/technologies/partner-sites
        </a>
      </p>

      <h2>6. Yedekleme ve Dışa Aktarma</h2>
      <p>
        Yedekleme özelliği, kasanızı yalnızca sizin seçtiğiniz bir konuma
        (ör. Dosyalar, iCloud Drive, Google Drive veya harici bir sürücü)
        şifreli bir dosya olarak kaydeder. Yedek dosyası sizin parolanız ve/veya
        kurtarma anahtarınız olmadan açılamaz. Yedeğin saklandığı hizmet,
        kendi koşulları ve gizlilik politikasına tabidir; biz yedeklerinize
        erişmeyiz.
      </p>
      <p>
        Bir öğeyi dışa aktardığınızda veya paylaştığınızda, o öğe şifresiz
        olarak seçtiğiniz uygulamaya veya galeriye aktarılır ve artık Photo Vault’un
        koruması altında değildir.
      </p>

      <h2>7. Hukuki Dayanak ve Amaç</h2>
      <p>
        Satın alma ve abonelik doğrulaması için yapılan sınırlı veri işleme,
        sizinle kurduğumuz sözleşmenin ifası (KVKK m.5/2-c; GDPR m.6/1-b)
        amacıyla yapılır. Bu veriler pazarlama, profil oluşturma veya reklam
        amacıyla kullanılmaz ve satılmaz.
      </p>
      <p>
        Reklam gösterimi için yapılan işleme, gerekli bölgelerde açık
        rızanıza (GDPR m.6/1-a), diğer yerlerde uygulamanın finansmanına
        ilişkin meşru menfaatimize (KVKK m.5/2-f) dayanır.
      </p>

      <h2>8. Yurt Dışına Aktarım</h2>
      <p>
        RevenueCat, Apple ve Google’ın sunucuları Türkiye dışında (ör. ABD)
        bulunabilir. Satın alma doğrulaması ve reklam gösterimine ilişkin sınırlı veriler bu
        nedenle yurt dışına aktarılabilir. Bu aktarım, ilgili mevzuatta
        öngörülen güvenceler çerçevesinde yapılır.
      </p>

      <h2>9. Saklama Süresi ve Silme</h2>
      <ul>
        <li>
          Kasa içeriğiniz siz silene kadar cihazınızda kalır. Uygulamadaki
          “Tüm verileri sil” seçeneği veya uygulamanın kaldırılması kasayı
          kalıcı olarak siler; bu işlem geri alınamaz.
        </li>
        <li>
          Satın alma kayıtları, mağaza ve muhasebe yükümlülükleri için gereken
          süre boyunca RevenueCat, Apple veya Google tarafından tutulabilir.
          Satın alma kayıtlarınızın silinmesi için bize mağaza sipariş
          numaranızla yazabilirsiniz.
        </li>
      </ul>

      <h2>10. Haklarınız</h2>
      <p>
        KVKK m.11 ve GDPR kapsamında; verilerinizin işlenip işlenmediğini
        öğrenme, bilgi talep etme, düzeltme, silme, işlemeye itiraz etme ve
        şikâyette bulunma haklarına sahipsiniz. İçeriğiniz yalnızca
        cihazınızda bulunduğu için bu verilere ilişkin talepleri doğrudan
        uygulama içinden yerine getirebilirsiniz. Diğer talepleriniz için
        aşağıdaki adresten bize ulaşabilirsiniz.
      </p>

      <h2>11. Çocukların Gizliliği</h2>
      <p>
        Photo Vault çocuklara yönelik değildir ve bilerek çocuklardan kişisel veri
        toplamaz.
      </p>

      <h2>12. Güvenlik</h2>
      <p>
        Kasa verileri endüstri standardı kimlik doğrulamalı şifreleme ve
        parola tabanlı anahtar türetme (Argon2id) ile korunur. Hiçbir sistem
        mutlak güvenlik garantisi veremez; cihazınızın kilidini, işletim
        sisteminizi güncel tutmanızı ve kurtarma anahtarınızı güvenli bir yerde
        saklamanızı öneririz.
      </p>

      <h2>13. Değişiklikler</h2>
      <p>
        Bu politikayı güncelleyebiliriz. Önemli değişiklikleri bu sayfada ve
        gerektiğinde uygulama içinde duyururuz.
      </p>

      <h2>14. İletişim</h2>
      <p>
        <strong>Veri sorumlusu ve geliştirici:</strong> Ordino
        <br />
        <strong>E-posta:</strong>{" "}
        <a href="mailto:info@theordino.com" className={linkClass}>
          info@theordino.com
        </a>
      </p>
    </>
  );
}

function PrivacyEn() {
  return (
    <>
      <p>
        <strong>Last updated:</strong> December 22, 2026
      </p>

      <h2>1. Introduction</h2>
      <p>
        This Privacy Policy explains how personal data is handled in the iOS
        and Android versions of Calc Lock (Photo Vault) (the “App”), a mobile application
        developed by Ordino (“we”). Photo Vault is a vault that keeps your photos,
        videos, documents and notes encrypted on your device.
      </p>
      <p>
        In short: Photo Vault has no accounts, and your content is never sent
        to us or to any server. The App uses the internet to process Premium
        purchases and verify subscriptions and, in the free version, to show
        ads you choose to watch.
      </p>

      <h2>2. Data That Stays on Your Device</h2>
      <h3>2.1 Vault content</h3>
      <p>
        The photos, videos, documents and notes you add, along with album
        names, file names and similar details, are stored only on your device,
        in encrypted form. Encryption keys are protected by your device’s
        secure hardware (Android Keystore, Apple Secure Enclave / Keychain) and
        by the PIN or password you choose. We cannot access, view or recover
        this content for you.
      </p>
      <h3>2.2 PIN, password, recovery key and biometrics</h3>
      <p>
        Your PIN, password and recovery key never leave your device. Face ID,
        Touch ID or fingerprint checks are performed by the operating system;
        biometric data is never shared with Photo Vault or with us.
      </p>
      <h3>2.3 Failed unlock log</h3>
      <p>
        For your security, the times of failed unlock attempts are stored
        encrypted on your device and shown only to you. The log contains no
        location.
      </p>
      <p>
        If you turn on Intruder photo in Settings, the App takes one photo with
        the front camera after a wrong PIN or password. The feature is off by
        default. The photos are encrypted, stored only on your device, never
        sent to us or any server, and not used for facial recognition. You can
        delete them at any time; turning the feature off deletes all of them.
      </p>
      <h3>2.4 Preferences</h3>
      <p>Settings such as language and theme are stored on your device.</p>

      <h2>3. Permissions</h2>
      <ul>
        <li>
          <strong>Camera and microphone:</strong> used when you take a photo or
          record a video inside the App; captures are saved directly into the
          encrypted vault. If you turn on Intruder photo, the front camera is
          also used to take one photo after a wrong PIN or password.
        </li>
        <li>
          <strong>Photos / media:</strong> used only to import items you
          select, to delete the originals from your gallery when you ask, and
          to save items you export back to your gallery.
        </li>
        <li>
          <strong>Biometrics:</strong> optional, used to unlock the vault.
        </li>
        <li>
          <strong>Motion sensor:</strong> if you turn on “Lock when face down”,
          it is used to detect that the phone has been turned over. Sensor data
          is not stored or sent.
        </li>
      </ul>
      <p>
        You can revoke permissions at any time in your device settings; the
        related feature will stop working, and your vault data is not
        affected.
      </p>

      <h2>4. Purchases and Subscriptions</h2>
      <p>
        Premium purchases and subscriptions are made through the App Store or
        Google Play. Your payment details are processed by Apple or Google and
        are not shared with us.
      </p>
      <p>
        We use RevenueCat, Inc. (USA) to verify purchase status. For this
        purpose RevenueCat receives a random anonymous user ID generated by the
        App, your purchase and subscription history (product, dates, status),
        store transaction data and technically necessary device and connection
        information (e.g. operating system version, app version, IP address).
        No name, email address or information about your vault content is
        sent. No advertising identifier is used.
      </p>
      <p>
        For RevenueCat’s data practices, see{" "}
        <a
          href="https://www.revenuecat.com/privacy"
          className={linkClass}
          target="_blank"
          rel="noopener noreferrer"
        >
          revenuecat.com/privacy
        </a>
        . Apple’s and Google’s privacy policies apply to store transactions.
      </p>

      <h2>5. Ads</h2>
      <p>
        In the free version, when your vault is full you can choose to watch
        an ad to add more items. Ads are provided by Google AdMob and load only
        when you tap “Watch an ad”. When they do, Google processes your IP
        address, the approximate location derived from it, device and app
        information, your interactions with the ad, and diagnostic data. We
        request non-personalized ads and do not use the advertising ID. The
        photos, videos, notes and documents in your vault are never shared
        with Google. Where required, you are asked for consent first, and you
        can change it in Settings. Premium has no ads.
      </p>
      <p>
        How Google uses data:{" "}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          className={linkClass}
          target="_blank"
          rel="noopener noreferrer"
        >
          policies.google.com/technologies/partner-sites
        </a>
      </p>

      <h2>6. Backups and Export</h2>
      <p>
        The backup feature saves your vault as an encrypted file only to a
        location you choose (e.g. Files, iCloud Drive, Google Drive or an
        external drive). A backup cannot be opened without your password
        and/or recovery key. The service where you store the backup is subject
        to its own terms and privacy policy; we do not access your backups.
      </p>
      <p>
        When you export or share an item, it is handed unencrypted to the app
        or gallery you choose and is no longer protected by Photo Vault.
      </p>

      <h2>7. Legal Basis and Purpose</h2>
      <p>
        The limited processing needed to verify purchases and subscriptions is
        necessary to perform our contract with you (GDPR Art. 6(1)(b); Turkish
        KVKK Art. 5(2)(c)). This data is not used for marketing, profiling or
        advertising, and it is never sold.
      </p>
      <p>
        Processing needed to show ads is based on your consent where required
        (GDPR Art. 6(1)(a)) and otherwise on our legitimate interest in
        funding the App.
      </p>

      <h2>8. International Transfers</h2>
      <p>
        The servers of RevenueCat, Apple and Google may be located outside your
        country (e.g. in the United States), so the limited purchase
        verification and advertising data may be transferred abroad. Such transfers are made
        under the safeguards required by applicable law.
      </p>

      <h2>9. Retention and Deletion</h2>
      <ul>
        <li>
          Your vault content stays on your device until you delete it. The
          in-app “Delete all data” option or uninstalling the App permanently
          deletes the vault; this cannot be undone.
        </li>
        <li>
          Purchase records may be kept by RevenueCat, Apple or Google for as
          long as store and accounting obligations require. You can ask us to
          delete records linked to your anonymous user ID by writing to us
          with your store order number.
        </li>
      </ul>

      <h2>10. Your Rights</h2>
      <p>
        Depending on where you live (for example under the GDPR or KVKK), you
        may have the right to access, correct, delete, restrict or object to
        the processing of your personal data, and to lodge a complaint with a
        supervisory authority. Because your content exists only on your
        device, you can exercise these rights over it directly in the App. For
        anything else, contact us at the address below.
      </p>

      <h2>11. Children’s Privacy</h2>
      <p>
        Photo Vault is not directed to children and does not knowingly collect
        personal data from children.
      </p>

      <h2>12. Security</h2>
      <p>
        Vault data is protected with industry-standard authenticated encryption
        and password-based key derivation (Argon2id). No system can guarantee
        absolute security; we recommend keeping your device locked and up to
        date and storing your recovery key in a safe place.
      </p>

      <h2>13. Changes</h2>
      <p>
        We may update this policy. We will announce significant changes on this
        page and, where appropriate, in the App.
      </p>

      <h2>14. Contact</h2>
      <p>
        <strong>Controller and developer:</strong> Ordino
        <br />
        <strong>Email:</strong>{" "}
        <a href="mailto:info@theordino.com" className={linkClass}>
          info@theordino.com
        </a>
      </p>
    </>
  );
}
