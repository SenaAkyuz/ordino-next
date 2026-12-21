import type { Metadata } from "next";
import type { ReactNode } from "react";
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
        title: "AI Cleaner — Privacy Policy",
        description:
          "AI Cleaner – Phone Cleaner privacy policy. Photos, emails and files are processed on your device; no account and no analytics; the free version shows Google AdMob ads, Plus is ad-free.",
      }
    : {
        title: "AI Cleaner — Gizlilik Politikası",
        description:
          "AI Cleaner – Phone Cleaner gizlilik politikası. Fotoğraf, e-posta ve dosyalar cihazınızda işlenir; hesap ve analitik yoktur; ücretsiz sürümde Google AdMob reklamları gösterilir, Plus reklamsızdır.",
      };
}

export default async function AiCleanerPrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isEn = locale === "en";

  return (
    <>
      <PageHero
        label={isEn ? "AI Cleaner · Legal" : "AI Cleaner · Yasal"}
        title={isEn ? "Privacy" : "Gizlilik"}
        emphasis={isEn ? "Policy." : "Politikası."}
        sub={
          isEn
            ? "What AI Cleaner keeps on your device, the little it sends, and why."
            : "AI Cleaner'ın cihazınızda neyi sakladığı, çok az gönderdiği veriler ve nedenleri."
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

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className={linkClass} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

const GOOGLE_USER_DATA_POLICY =
  "https://developers.google.com/terms/api-services-user-data-policy";

function PrivacyTr() {
  return (
    <>
      <p>
        <strong>Son güncelleme:</strong> 21 Aralık 2026
      </p>

      <p>
        <strong>Kısaca:</strong> Fotoğraf ve videolarınız cihazınızda analiz
        edilir; hiçbiri, dosya adları veya analiz sonuçları sunucumuza
        gönderilmez. Uygulama hesap açtırmaz. Ücretsiz kullanımda Google AdMob
        reklamları gösterilir; Plus aboneleri reklam görmez. Fotoğraf, video,
        kişi, takvim ve e-posta içeriğiniz reklam için kullanılmaz veya
        paylaşılmaz. Analitik ve çökme raporlama aracı yoktur. Uygulama herhangi bir bulut depolama hizmetine
        bağlanmaz. Abonelik durumu
        RevenueCat ile yönetilir.
      </p>

      <h2>1. Veri Sorumlusu</h2>
      <p>
        Ordino Pazarlama Medya Yazılım ve Ticaret Limited Şirketi (“Ordino”,
        “biz”), AI Cleaner – Phone Cleaner (“Uygulama”) mobil uygulamasının
        geliştiricisi ve veri sorumlusudur. Adres: Ferko Signature Plaza, A
        Blok, Büyükdere Caddesi No:175, Esentepe, 34394 Şişli / İstanbul,
        Türkiye. E-posta:{" "}
        <a href="mailto:info@theordino.com" className={linkClass}>
          info@theordino.com
        </a>
        .
      </p>

      <h2>2. Cihazınızda Kalan Veriler</h2>
      <p>
        Uygulama, erişim izni verdiğiniz fotoğraf ve videoları benzer, bulanık
        veya yinelenen öğeleri bulmak için cihazda işler. Bu işlem için cihazda
        bir dizin tutulur (öğe kimliği, tarih, boyut, albüm bilgisi, benzerlik
        özetleri ve verdiğiniz kararlar). Bu veriler yalnızca cihazınızda
        saklanır, bize veya üçüncü kişilere gönderilmez ve uygulamayı
        kaldırdığınızda silinir.
      </p>
      <p>
        Uygulama medyanızı kopyalamaz. Silme işlemi yalnızca sizin onayınızla
        ve işletim sisteminin onay ekranıyla yapılır.
      </p>

      <h2>3. Özellikler ve Bağlantılar</h2>

      <h3>3.1 Gmail (yakında)</h3>
      <p>
        Gmail temizliği uygulamanın şu anki sürümünde yoktur. Bir güncellemeyle
        açıldığında bu bölüm geçerli olur.
      </p>
      <p>
        Gmail temizliğini kullanmak isterseniz Google hesabınızı uygulamaya
        siz bağlarsınız. Uygulama telefonunuzdan doğrudan Gmail API’ye
        bağlanır; arada bizim sunucumuz yoktur. Uygulama yalnızca gönderen,
        konu, boyut, etiketler ve abonelikten çıkma başlıklarını okur; e-posta
        gövdesi ve ekleri okunmaz. Bu bilgiler yalnızca
        cihazınızda işlenir; şirket sunucumuza veya üçüncü taraflara
        gönderilmez, reklam veya yapay zekâ modeli eğitimi için kullanılmaz ve
        insanlar tarafından okunmaz.
      </p>
      <p>
        Seçtiğiniz e-postalar yalnızca Gmail’deki Çöp Kutusu’na taşınır;
        uygulama e-postaları kalıcı olarak silmez. Bağlantıyı uygulama içinden
        kaldırdığınızda erişim anahtarı (token) ve cihazdaki Gmail verileri
        silinir. Erişim iznini ayrıca Google hesabı ayarlarınızdan (Güvenlik
        &gt; Hesabınıza erişimi olan üçüncü taraf uygulamalar) da
        kaldırabilirsiniz.
      </p>
      <p>
        AI Cleaner’ın Google API’lerinden aldığı bilgileri kullanması ve başka
        herhangi bir uygulamaya aktarması, Sınırlı Kullanım (Limited Use)
        şartları dahil{" "}
        <ExternalLink href={GOOGLE_USER_DATA_POLICY}>
          Google API Hizmetleri Kullanıcı Verileri Politikası
        </ExternalLink>
        ’na uygun olacaktır.
      </p>

      <h3>3.2 Bulut Depolama</h3>
      <p>
        Uygulama OneDrive veya başka bir bulut depolama hizmetine bağlanmaz ve
        dosyalarınızı hiçbir yere yüklemez.
      </p>

      <h3>3.3 Kişiler ve Takvim</h3>
      <p>
        İzin verirseniz kişileriniz ve takviminiz cihazda okunur; sunucuya
        gönderilmez. Uygulama herhangi bir değişiklik yapmadan önce cihazda
        yedek alır.
      </p>

      <h3>3.4 Hız Testi</h3>
      <p>
        Hız testini başlattığınızda uygulama, Cloudflare altyapısında çalışan
        kendi ölçüm sunucumuza rastgele üretilmiş test verisi indirir ve
        yükler. Dosyanız, cihaz kimliğiniz veya hesap bilginiz gönderilmez.
        Her internet bağlantısında olduğu gibi sunucu IP adresinizi görür; bu
        adresi kaydetmeyiz ve saklamayız (sunucu günlükleri kapalıdır).
      </p>

      <h3>3.5 Anı Haritası</h3>
      <p>
        Konum yalnızca fotoğrafların kendi konum bilgisinden (EXIF) okunur;
        uygulama cihazınızın konum iznini istemez. Harita ve şehir adları
        uygulamayla birlikte gelen çevrimdışı verilerden (Natural Earth,
        GeoNames) çizilir; konumunuz hiçbir yere gönderilmez.
      </p>

      <h3>3.6 Gizli Kasa</h3>
      <p>
        Kasaya eklediğiniz dosyalar cihazınızda şifreli olarak saklanır ve
        hiçbir yere yedeklenmez. Kurtarma yoktur: PIN’inizi unutursanız veya
        uygulamayı silerseniz kasadaki dosyalar geri getirilemez.
      </p>

      <h3>3.7 Yapay Zekâ Araçları</h3>
      <p>
        Benzer fotoğraf bulma, arka plan silme ve renklendirme (yalnız Android) gibi yapay zekâ
        araçları cihazınızda çalışır; fotoğraflarınız bu işlemler için hiçbir
        sunucuya gönderilmez.
      </p>

      <h3>3.8 Aylık Klip Müziği</h3>
      <p>
        Aylık kliplerde kamu malı (CC0) müzikler kullanılır. Müzik, model ve
        harita verisi atıfları uygulamada Ayarlar &gt; Açık kaynak lisansları
        ekranındadır.
      </p>

      <h3>3.9 Erişim Kodu (yalnızca Android)</h3>
      <p>
        Ayarlar’daki erişim kodu yalnızca mağaza incelemesi için verilen bir
        kodla Plus’ı geçici olarak açar. Kodu girdiğinizde uygulama, kodu ve
        RevenueCat’in uygulamaya özel anonim kullanıcı kimliğini Cloudflare
        altyapısında çalışan kendi sunucumuza gönderir. Sunucu kodu doğrular ve
        RevenueCat’ten bu kimliğe süreli Plus yetkisi ister. Her internet
        bağlantısında olduğu gibi sunucu IP adresinizi görür. Kod, kimlik ve
        IP adresi kaydedilmez ve saklanmaz (sunucu günlükleri kapalıdır); IP
        adresi yalnızca hatalı denemeleri sınırlamak için kısa süre bellekte
        sayılır. Kodu girmezseniz bu sunucuya hiçbir şey gönderilmez.
      </p>

      <h3>3.10 Reklamlar (Google AdMob)</h3>
      <p>
        Uygulamanın ücretsiz sürümünde reklamlar Google Ireland Limited ve
        Google LLC (“Google”) tarafından sağlanan Google AdMob ile gösterilir.
        Reklamlar Araçlar sekmesinin altında bir banner olarak ve tam ekran
        olarak görünür; ücretsiz sürümde her silme işleminden önce bir ödüllü
        reklam izlenir. Plus abonelerinde reklam kitaplığı hiç başlatılmaz.
      </p>
      <p>
        Reklam gösterildiğinde Google şunları toplayabilir: IP adresi (yaklaşık
        konum), cihaz ve uygulama bilgileri, reklamla etkileşimler (gösterim,
        tıklama), tanılama verileri ve izin verdiyseniz reklam kimliği (iOS’ta
        IDFA, Android’de reklam kimliği). Amaçlar: reklam göstermek ve ölçmek,
        izin verdiyseniz kişiselleştirmek ve dolandırıcılığı önlemek. Google’ın
        verileri nasıl kullandığı için:{" "}
        <ExternalLink href="https://policies.google.com/technologies/partner-sites">
          policies.google.com/technologies/partner-sites
        </ExternalLink>
        .
      </p>
      <p>
        Fotoğraf, video, kişi, takvim, Gmail ve Gizli Kasa içeriğiniz, dosya
        adlarınız ve analiz sonuçlarınız reklam için kullanılmaz ve Google’a
        gönderilmez.
      </p>
      <p>
        <strong>Seçimleriniz:</strong> AB, Birleşik Krallık ve İsviçre’de
        reklamlar başlamadan önce rızanız sorulur; reddedebilirsiniz. ABD’nin
        ilgili eyaletlerinde verilerinizin reklam amacıyla paylaşılmasını
        reddedebilirsiniz. iOS’ta reklam kimliği yalnızca uygulama izleme
        iznini verirseniz kullanılır. Kararınızı uygulamada Ayarlar &gt;
        Gizlilik seçenekleri ile değiştirebilirsiniz (bu satır, bölgenizde
        gerekiyorsa görünür). Android’de reklam kimliğinizi cihaz ayarlarından
        sıfırlayabilir veya silebilirsiniz. Kişiselleştirmeyi reddederseniz
        yine reklam görürsünüz, ancak bunlar size göre seçilmez.
      </p>
      <p>
        Dayanak: kişiselleştirilmiş reklam ve reklam kimliği için açık rıza
        (KVKK m.5/1; GDPR m.6/1-a); kişiselleştirilmemiş reklamın gösterimi,
        ölçümü ve dolandırıcılığın önlenmesi için meşru menfaat (KVKK m.5/2-f;
        GDPR m.6/1-f).
      </p>

      <h2>4. Abonelik ve RevenueCat</h2>
      <p>
        Plus aboneliği için <strong>RevenueCat, Inc.</strong> (ABD) hizmet
        sağlayıcı olarak kullanılır. Ödemeyi iOS’ta Apple, Android’de Google
        Play işler; kart bilgilerinizi biz görmeyiz.
      </p>
      <ul>
        <li>
          <strong>Rastgele üretilen anonim kimlik</strong> (ad, e-posta veya
          telefon içermez): aboneliğinizi tanımak için. Dayanak: sözleşmenin
          ifası (KVKK m.5/2-c; GDPR m.6/1-b).
        </li>
        <li>
          <strong>Satın alma ve abonelik bilgisi</strong> (ürün, işlem, dönem,
          durum): Plus özelliklerini açmak, satın alımları geri yüklemek,
          abonelik durumunu ve toplu abonelik istatistiklerini görmek için.
          Dayanak: sözleşmenin ifası.
        </li>
        <li>
          <strong>IP adresi ve teknik bilgiler</strong> (her ağ isteğinin
          doğal parçası olarak): hizmetin sunulması ve güvenliği için. Dayanak:
          meşru menfaat (KVKK m.5/2-f; GDPR m.6/1-f).
        </li>
      </ul>
      <p>
        RevenueCat’e adınız, e-postanız, medyanız, dosya adlarınız veya analiz
        sonuçlarınız gönderilmez. RevenueCat tanılama özelliği kapalıdır.
        RevenueCat’e gönderilen veriler reklam için kullanılmaz; reklamlarla
        ilgili veriler için bkz. madde 3.10. RevenueCat’in veri işleme uygulamaları
        için:{" "}
        <ExternalLink href="https://www.revenuecat.com/privacy">
          revenuecat.com/privacy
        </ExternalLink>
        . Mağaza işlemleri için Apple ve Google’ın kendi gizlilik politikaları
        geçerlidir. Android’de Google Play Faturalandırma kitaplığı, satın alma
        işlemleri sırasında Google’a tanılama bilgisi gönderebilir; bu veriler
        Google’ın gizlilik politikasına tabidir.
      </p>

      <h2>5. Yurt Dışına Aktarım</h2>
      <p>
        RevenueCat, Inc. (ABD) abonelik durumunu işler. Hız testi ve erişim
        kodu sunucumuz Cloudflare, Inc. (ABD) altyapısında çalışır; bu
        işlevleri kullandığınızda IP adresiniz ve (erişim kodunda) anonim
        RevenueCat kimliğiniz yurt dışındaki sunuculara iletilir ve
        kaydedilmez. Reklam verileri Google tarafından ABD dahil yurt dışındaki
        sunucularda işlenebilir. Aktarım, KVKK ve ilgili mevzuata uygun olarak
        yapılır.
      </p>

      <h2>6. Saklama Süresi</h2>
      <p>
        Cihazdaki veriler uygulamayı kaldırana kadar tutulur. Gmail’e ait
        yerel veriler, bağlantıyı kaldırdığınızda silinir.
        Abonelik kayıtları, mağaza ve muhasebe yükümlülüklerinin gerektirdiği
        süre boyunca RevenueCat, Apple veya Google tarafından saklanabilir.
        Silme talebi için bkz. madde 7.
      </p>

      <h2>7. Haklarınız ve Başvuru</h2>
      <p>
        KVKK m.11 uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi
        isteme, düzeltme, silme, itiraz ve zararın giderilmesini isteme
        haklarına sahipsiniz. Bulunduğunuz yere bağlı olarak GDPR kapsamında
        erişim, düzeltme, silme, işlemeyi sınırlama, taşınabilirlik ve itiraz
        haklarınız ile denetim makamına şikâyet hakkınız; California’daysanız
        CCPA/CPRA kapsamında bilgi edinme, silme ve düzeltme haklarınız vardır.
        Kişisel verilerinizi para karşılığında satmayız. Ücretsiz sürümde
        reklam verileri Google ile paylaşılabilir; ABD eyalet yasaları
        kapsamındaysanız bu paylaşımı uygulamadaki gizlilik seçeneklerinden
        reddedebilirsiniz. Hak kullanımınız nedeniyle ayrımcılık yapmayız.
      </p>
      <p>
        Başvuru:{" "}
        <a href="mailto:info@theordino.com" className={linkClass}>
          info@theordino.com
        </a>
        . Cihazdaki veriler bizde olmadığından, uygulamayı kaldırmak bunları
        siler. RevenueCat kaydınızın silinmesi için, kaydı bulabilmemiz
        amacıyla App Store veya Google Play sipariş numaranızı ekleyin.
        Başvurular mevzuattaki sürelerde (KVKK: en geç 30 gün) yanıtlanır.
      </p>

      <h2>8. Çocuklar</h2>
      <p>
        Uygulama 13 yaş altı çocuklara yönelik değildir ve onlardan bilerek
        veri toplamayız.
      </p>

      <h2>9. Güvenlik</h2>
      <p>
        RevenueCat, Google ve hız testi sunucumuzla iletişim şifreli (HTTPS) bağlantı
        üzerinden yapılır. Cihazdaki veriler işletim sisteminin uygulamaya
        ayırdığı korumalı alanda tutulur.
      </p>

      <h2>10. Değişiklikler</h2>
      <p>
        Bu politika güncellenebilir; güncel sürüm bu sayfadadır ve üstteki
        tarih değişir. Yeni bir veri toplama yapılırsa uygulama
        güncellemesinden önce burada duyurulur.
      </p>

      <h2>11. İletişim</h2>
      <p>
        <strong>Veri sorumlusu ve geliştirici:</strong> Ordino Pazarlama Medya
        Yazılım ve Ticaret Limited Şirketi
        <br />
        <strong>Adres:</strong> Ferko Signature Plaza, A Blok, Büyükdere
        Caddesi No:175, Esentepe, 34394 Şişli / İstanbul, Türkiye
        <br />
        <strong>E-posta:</strong>{" "}
        <a href="mailto:info@theordino.com" className={linkClass}>
          info@theordino.com
        </a>
        <br />
        <strong>Destek:</strong>{" "}
        <Link href="/ai-cleaner/support" className={linkClass}>
          AI Cleaner Destek
        </Link>
      </p>
    </>
  );
}

function PrivacyEn() {
  return (
    <>
      <p>
        <strong>Last updated:</strong> December 21, 2026
      </p>

      <p>
        <strong>In short:</strong> Your photos and videos are analyzed on your
        device; none of them, nor file names or analysis results, are sent to
        our servers. The App does not ask you to create an account. Free use
        shows Google AdMob ads; Plus subscribers see no ads. Your photos,
        videos, contacts, calendar and email are never used for or shared with
        ads. There are no analytics or crash-reporting tools. The App does not connect
        to any cloud storage service. Subscription status is managed by
        RevenueCat.
      </p>

      <h2>1. Controller</h2>
      <p>
        Ordino Pazarlama Medya Yazılım ve Ticaret Limited Şirketi (“Ordino”,
        “we”) is the developer of the AI Cleaner – Phone Cleaner mobile
        application (the “App”) and the data controller. Address: Ferko
        Signature Plaza, A Blok, Büyükdere Caddesi No:175, Esentepe, 34394
        Şişli / Istanbul, Türkiye. Email:{" "}
        <a href="mailto:info@theordino.com" className={linkClass}>
          info@theordino.com
        </a>
        .
      </p>

      <h2>2. Data That Stays on Your Device</h2>
      <p>
        The App processes the photos and videos you allow it to access on your
        device to find similar, blurry or duplicate items. For this it keeps an
        index on the device (item ID, date, size, album, similarity
        fingerprints and your decisions). This data is stored only on your
        device, is not sent to us or third parties, and is removed when you
        uninstall the App.
      </p>
      <p>
        The App does not copy your media. Deletion happens only with your
        confirmation and the operating system’s confirmation prompt.
      </p>

      <h2>3. Features and Connections</h2>

      <h3>3.1 Gmail (coming soon)</h3>
      <p>
        Gmail cleanup is not in the current version of the App. This section
        applies once it is turned on in an update.
      </p>
      <p>
        If you want to use Gmail cleanup, you choose to connect your Google
        account to the App. The App connects directly from your phone to the
        Gmail API; there is no server of ours in between. The App reads only
        the sender, subject, size, labels and unsubscribe headers; message
        bodies and attachments are not read. This information is processed
        only on your device; they are not sent to our servers or to
        third parties, are not used for advertising or to train AI models, and
        are not read by humans.
      </p>
      <p>
        Emails you select are only moved to Trash in Gmail; the App never
        permanently deletes emails. When you disconnect your account in the
        App, the access token and the Gmail data stored on your device are
        deleted. You can also revoke access in your Google Account settings
        (Security &gt; Third-party apps with account access).
      </p>
      <p>
        AI Cleaner&apos;s use and transfer of information received from Google
        APIs to any other app will adhere to the{" "}
        <ExternalLink href={GOOGLE_USER_DATA_POLICY}>
          Google API Services User Data Policy
        </ExternalLink>
        , including the Limited Use requirements.
      </p>

      <h3>3.2 Cloud Storage</h3>
      <p>
        The App does not connect to OneDrive or any other cloud storage
        service and does not upload your files anywhere.
      </p>

      <h3>3.3 Contacts and Calendar</h3>
      <p>
        With your permission, your contacts and calendar are read on your
        device; they are not sent to any server. The App makes a backup on
        your device before making any change.
      </p>

      <h3>3.4 Speed Test</h3>
      <p>
        When you start a speed test, the App downloads and uploads randomly
        generated test data to our own measurement server running on
        Cloudflare. No files, device identifiers or account details are sent.
        As with any internet connection, the server sees your IP address; we
        do not log or store it (server logs are turned off).
      </p>

      <h3>3.5 Memory Map</h3>
      <p>
        Location is read only from the photos’ own location data (EXIF); the
        App does not ask for your device’s location permission. The map and
        city names are drawn from offline data that ships with the App
        (Natural Earth, GeoNames); your location is not sent anywhere.
      </p>

      <h3>3.6 Secret Vault</h3>
      <p>
        Files you add to the vault are stored encrypted on your device and are
        not backed up anywhere. There is no recovery: if you forget your PIN or
        delete the App, vault files cannot be restored.
      </p>

      <h3>3.7 AI Tools</h3>
      <p>
        AI tools such as similar photo detection, background removal and
        colorization (Android only) run on your device; your photos are not sent to any
        server for these features.
      </p>

      <h3>3.8 Monthly Clip Music</h3>
      <p>
        Monthly clips use public-domain (CC0) music. Attributions for music,
        models and map data are in the App under Settings &gt; Open source
        licenses.
      </p>

      <h3>3.9 Access Code (Android only)</h3>
      <p>
        The access code in Settings temporarily unlocks Plus with a code
        given only for app store review. When you enter a code, the App sends
        the code and RevenueCat’s app-specific anonymous user ID to our own
        server running on Cloudflare. The server checks the code and asks
        RevenueCat to grant this ID time-limited Plus access. As with any
        internet connection, the server sees your IP address. The code, the
        ID and the IP address are not logged or stored (server logs are
        turned off); the IP address is only counted briefly in memory to limit
        wrong attempts. If you never enter a code, nothing is sent to this
        server.
      </p>

      <h3>3.10 Ads (Google AdMob)</h3>
      <p>
        The free version of the App shows ads through Google AdMob, provided
        by Google Ireland Limited and Google LLC (“Google”). Ads appear as a
        banner at the bottom of the Tools tab and full screen; in the free
        version, one rewarded ad is watched before each deletion. For Plus subscribers the ads
        library is never started.
      </p>
      <p>
        When an ad is shown, Google may collect your IP address (approximate
        location), device and app information, ad interactions (impressions,
        clicks), diagnostic data and, if you allow it, your advertising
        identifier (IDFA on iOS, advertising ID on Android). The purposes are
        to show and measure ads, to personalize them if you consent, and to
        prevent fraud. For how Google uses data, see{" "}
        <ExternalLink href="https://policies.google.com/technologies/partner-sites">
          policies.google.com/technologies/partner-sites
        </ExternalLink>
        .
      </p>
      <p>
        Your photos, videos, contacts, calendar, Gmail and Secret Vault
        content, file names and analysis results are never used for ads and
        are not sent to Google.
      </p>
      <p>
        <strong>Your choices:</strong> In the EEA, the UK and Switzerland you
        are asked for consent before ads start, and you can decline. In
        applicable US states you can opt out of the sharing of your data for
        advertising. On iOS the advertising identifier is used only if you
        allow app tracking. You can change your choice in the App under
        Settings &gt; Privacy options (this row appears where your region
        requires it). On Android you can reset or delete your advertising ID
        in device settings. If you decline personalization you still see ads,
        but they are not chosen for you.
      </p>
      <p>
        Legal basis: consent for personalized ads and the advertising
        identifier (GDPR Art. 6(1)(a); KVKK Art. 5/1); legitimate interests for
        serving and measuring non-personalized ads and preventing fraud (GDPR
        Art. 6(1)(f); KVKK Art. 5/2-f).
      </p>

      <h2>4. Subscriptions and RevenueCat</h2>
      <p>
        For the Plus subscription we use <strong>RevenueCat, Inc.</strong>{" "}
        (USA) as a service provider. Apple (iOS) or Google Play (Android)
        processes payment; we never see your card details.
      </p>
      <ul>
        <li>
          <strong>Randomly generated anonymous ID</strong> (no name, email or
          phone): to recognize your subscription. Legal basis: performance of
          a contract (GDPR Art. 6(1)(b); KVKK Art. 5/2-c).
        </li>
        <li>
          <strong>Purchase and subscription information</strong> (product,
          transaction, period, status): to unlock Plus features, restore
          purchases, and view subscription status and aggregate subscription
          statistics. Legal basis: performance of a contract.
        </li>
        <li>
          <strong>IP address and technical details</strong> that are part of
          any network request: to provide and secure the service. Legal basis:
          legitimate interests (GDPR Art. 6(1)(f); KVKK Art. 5/2-f).
        </li>
      </ul>
      <p>
        We do not send RevenueCat your name, email, media, file names or
        analysis results. RevenueCat diagnostics are turned off. Data sent to
        RevenueCat is not used for advertising; for ad-related data, see
        section 3.10. For RevenueCat’s data practices, see{" "}
        <ExternalLink href="https://www.revenuecat.com/privacy">
          revenuecat.com/privacy
        </ExternalLink>
        . Apple’s and Google’s privacy policies apply to store transactions.
        On Android, the Google Play Billing library may send diagnostic
        information to Google during purchases; that data is subject to
        Google’s privacy policy.
      </p>

      <h2>5. International Transfers</h2>
      <p>
        RevenueCat, Inc. (USA) processes subscription status. Our speed test
        and access code server runs on Cloudflare, Inc. (USA) infrastructure;
        when you use these features, your IP address and (for the access code)
        your anonymous RevenueCat ID are sent to servers abroad and are not
        stored. Ad data may be processed by Google on servers outside your
        country, including in the USA. Transfers are made in accordance with
        applicable law,
        including Turkish data protection law (KVKK).
      </p>

      <h2>6. Retention</h2>
      <p>
        On-device data is kept until you uninstall the App. Local Gmail data
        is deleted when you disconnect the account. Subscription
        records may be kept by RevenueCat, Apple or Google for as long as store
        and accounting obligations require. For deletion requests see section
        7.
      </p>

      <h2>7. Your Rights and How to Apply</h2>
      <p>
        Under KVKK Art. 11 you may ask whether your data is processed, request
        information, correction or deletion, object, and claim compensation.
        Depending on where you live, the GDPR gives you rights of access,
        rectification, erasure, restriction, portability and objection, and
        the right to complain to a supervisory authority; if you are in
        California, the CCPA/CPRA gives you rights to know, delete and correct.
        We do not sell personal information for money. In the free version,
        ad data may be shared with Google; if US state laws apply to you, you
        can opt out of this sharing in the App's privacy options. We do not
        discriminate against you for exercising your rights.
      </p>
      <p>
        To apply, email{" "}
        <a href="mailto:info@theordino.com" className={linkClass}>
          info@theordino.com
        </a>
        . We hold no on-device data, so uninstalling the App removes it. To
        delete your RevenueCat record, include your App Store or Google Play
        order number so we can locate it. Requests are answered within the
        legal time limits (KVKK: at most 30 days).
      </p>

      <h2>8. Children</h2>
      <p>
        The App is not directed to children under 13 and we do not knowingly
        collect their data.
      </p>

      <h2>9. Security</h2>
      <p>
        Communication with RevenueCat, Google and our speed test server uses encrypted
        (HTTPS) connections. On-device data is kept in the protected storage
        the operating system assigns to the App.
      </p>

      <h2>10. Changes</h2>
      <p>
        This policy may be updated; the current version is on this page and
        the date above changes. If new data collection is introduced, it will
        be announced here before the App update.
      </p>

      <h2>11. Contact</h2>
      <p>
        <strong>Controller and developer:</strong> Ordino Pazarlama Medya
        Yazılım ve Ticaret Limited Şirketi
        <br />
        <strong>Address:</strong> Ferko Signature Plaza, A Blok, Büyükdere
        Caddesi No:175, Esentepe, 34394 Şişli / Istanbul, Türkiye
        <br />
        <strong>Email:</strong>{" "}
        <a href="mailto:info@theordino.com" className={linkClass}>
          info@theordino.com
        </a>
        <br />
        <strong>Support:</strong>{" "}
        <Link href="/ai-cleaner/support" className={linkClass}>
          AI Cleaner Support
        </Link>
      </p>
    </>
  );
}
