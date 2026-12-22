import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { PageHero } from "@/components/sections/PageHero";
import { buildAlternates } from "@/lib/seo/alternates";
import { Link } from "@/i18n/navigation";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const alternates = buildAlternates(locale, "/moneypad/privacy");
  return locale === "en"
    ? {
        title: "MoneyPad — Privacy Policy",
        description:
          "MoneyPad privacy policy. Information about what data the MoneyPad app collects, how it is used, stored, and protected.",
        alternates,
      }
    : {
        title: "MoneyPad — Gizlilik Politikası",
        description:
          "MoneyPad gizlilik politikası. MoneyPad uygulamasının hangi verileri topladığı, bu verilerin nasıl kullanıldığı, saklandığı ve korunduğu hakkında bilgi.",
        alternates,
      };
}

export default async function MoneyPadPrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isEn = locale === "en";

  return (
    <>
      <PageHero
        label={isEn ? "MoneyPad · Legal" : "MoneyPad · Yasal"}
        title={isEn ? "Privacy" : "Gizlilik"}
        emphasis={isEn ? "Policy." : "Politikası."}
        sub={
          isEn
            ? "Detailed information about how MoneyPad collects, uses, stores, and protects your data."
            : "MoneyPad'in verilerinizi nasıl topladığı, kullandığı, sakladığı ve koruduğu hakkında detaylı bilgi."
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

function PrivacyTr() {
  return (
    <>
      <p>
        <strong>Son güncelleme:</strong> 22 Aralık 2026
      </p>

      <h2>1. Giriş</h2>
      <p>
        Bu Gizlilik Politikası, Ordino ("biz", "bize", "bizim") tarafından
        geliştirilen MoneyPad (eski adıyla FynPad) iOS ve Android mobil
        uygulamasının ("Uygulama", "MoneyPad") kullanıcılarından ("siz", "kullanıcı") hangi bilgileri topladığını, bu
        bilgilerin nasıl kullanıldığını ve korunduğunu açıklar.
      </p>
      <p>
        MoneyPad'i kullanarak bu Gizlilik Politikası'nda açıklanan uygulamaları
        kabul etmiş olursunuz.
      </p>

      <h2>2. Topladığımız Bilgiler</h2>
      <h3>2.1 Hesap Bilgileri</h3>
      <p>
        MoneyPad'e kaydolduğunuzda, Google ile veya Apple ile giriş yaptığınızda
        aşağıdaki bilgileri toplarız:
      </p>
      <p>
        <strong>E-posta ile kayıt:</strong>
      </p>
      <ul>
        <li>E-posta adresi</li>
        <li>
          Parola (kimlik doğrulama için kullanılan parola, güvenli hash
          yöntemleriyle korunur ve tarafımızca düz metin olarak görüntülenemez)
        </li>
      </ul>
      <p>
        <strong>Google ile giriş:</strong>
      </p>
      <ul>
        <li>Ad ve soyad</li>
        <li>E-posta adresi</li>
        <li>Profil fotoğrafı</li>
        <li>Google kullanıcı kimliği (benzersiz tanımlayıcı)</li>
      </ul>
      <p>
        Google ile giriş (Google OAuth) yalnızca kimlik doğrulama amacıyla, yani
        MoneyPad hesabınızı oluşturmak ve oturumunuzu açmak için kullanılır.
        Giriş sırasında yalnızca temel giriş kapsamları (openid, email,
        profile) istenir; Google Drive, Google Takvim, Kişiler veya başka bir
        Google hizmetine erişilmez. İsteğe bağlı &quot;Gmail&apos;den
        faturalar&quot; özelliği girişten ayrıdır ve kendi iznini ister (bkz.
        2.7). E-posta adresiniz hesap tanımlayıcınız, Google
        kullanıcı kimliğiniz ise Google girişinizi hesabınızla eşleştirmek için
        kullanılır; ad ve profil fotoğrafı bağlantısı giriş kaydınızla birlikte
        saklanır ve başka bir amaçla kullanılmaz. Google kullanıcı verileri
        satılmaz, reklamverenlerle paylaşılmaz ve reklam amacıyla kullanılmaz.
        MoneyPad&apos;in Google API&apos;lerinden aldığı bilgileri kullanımı,
        Sınırlı Kullanım (Limited Use) şartları dahil{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          className="text-accent hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google API Hizmetleri Kullanıcı Verileri Politikası
        </a>
        &apos;na uygundur.
      </p>
      <p>
        <strong>Apple ile giriş (yalnızca iOS):</strong>
      </p>
      <ul>
        <li>
          Ad ve soyad (Apple bu bilgiyi yalnızca ilk girişte ve paylaşmayı
          seçerseniz iletir; profilinize kaydedilir ve uygulama içinden
          değiştirilebilir)
        </li>
        <li>
          E-posta adresi: Apple Kimliğinizin e-posta adresi veya &quot;E-postamı
          Gizle&quot; seçeneğini kullanırsanız Apple tarafından oluşturulan gizli
          yönlendirme adresi (…@privaterelay.appleid.com)
        </li>
        <li>
          Apple kullanıcı kimliği (Apple&apos;ın geliştirici hesabımıza özgü
          olarak verdiği benzersiz tanımlayıcı)
        </li>
      </ul>
      <p>
        Apple ile girişte Apple Kimliği parolanız bizimle paylaşılmaz. Kimlik
        doğrulama Apple tarafından yapılır; Apple&apos;ın verdiği kimlik belirteci
        (identity token) yalnızca oturumunuzu açmak için kimlik doğrulama hizmet
        sağlayıcımız Supabase&apos;e iletilir.
      </p>
      <p>
        &quot;E-postamı Gizle&quot; seçeneğini kullanırsanız gerçek e-posta
        adresinizi görmeyiz; gizli adrese gönderilen e-postalar Apple tarafından
        gerçek adresinize yönlendirilir. Bu yönlendirmeyi ve uygulamanın Apple ile
        Giriş kullanımını Apple Kimliği ayarlarınızdaki &quot;Apple ile Giriş&quot;
        bölümünden yönetebilirsiniz.
      </p>

      <h3>2.2 Finansal Veriler</h3>
      <p>
        MoneyPad bir kişisel finans takip uygulamasıdır. Uygulamaya kendi
        girdiğiniz aşağıdaki verileri saklarız:
      </p>
      <ul>
        <li>Gelir ve gider işlemleri</li>
        <li>İşlem kategorileri ve notları</li>
        <li>Bütçe tanımları</li>
        <li>Finansal hedefler ve birikim kayıtları</li>
        <li>Abonelik bilgileri</li>
        <li>Tekrarlayan işlem kuralları</li>
      </ul>
      <p>
        <strong>Önemli:</strong> Bu finansal veriler yalnızca sizin eklediğiniz
        kayıtlardan oluşur (yazarak, fiş tarayarak, sesle, dosya içe
        aktararak veya Gmail&apos;de bulunan bir faturayı onaylayarak). MoneyPad hiçbir banka hesabına, kredi kartına veya
        harici finansal kuruma bağlanmaz.
      </p>

      <h3>2.3 Bildirim İzni</h3>
      <p>
        Uygulama içi hatırlatmalar (günlük gider hatırlatması, abonelik yenileme
        uyarısı) gönderebilmek için cihaz bildirim izni isteyebiliriz. Bu izni
        istediğiniz zaman cihaz ayarlarından geri alabilirsiniz.
      </p>

      <h3>2.4 Reklam Verileri ve Reklam İzinleri (Google AdMob)</h3>
      <p>
        MoneyPad'de reklamlar Google AdMob aracılığıyla gösterilir. Google Mobile
        Ads, reklam gösterimi sırasında aşağıdaki bilgileri otomatik olarak
        toplayabilir ve paylaşabilir:
      </p>
      <ul>
        <li>IP adresinden türetilen yaklaşık konum (hassas/GPS konum değil)</li>
        <li>
          Reklam kimliği (Android&apos;de Advertising ID; iOS&apos;ta yalnızca izin
          vermeniz hâlinde IDFA), uygulama seti kimliği (app set ID) ve diğer
          cihaz/uygulama tanımlayıcıları
        </li>
        <li>
          Uygulama açılışları, dokunuşlar, reklam gösterimleri ve reklam
          etkileşimleri
        </li>
        <li>Uygulama/SDK tanılama ve performans bilgileri</li>
      </ul>
      <p>Bu veriler aşağıdaki amaçlarla işlenebilir:</p>
      <ul>
        <li>Reklam gösterimi ve reklam performansının ölçülmesi</li>
        <li>Analiz</li>
        <li>
          Dolandırıcılığın önlenmesi, güvenlik ve uyumluluk (fraud prevention)
        </li>
      </ul>
      <p>
        Uygulamaya girdiğiniz gelir, gider, bütçe, hedef, not, abonelik ve
        benzeri finansal kayıtlar AdMob'a gönderilmez.
      </p>
      <p>
        Bu veriler Google'ın kendi Gizlilik Politikası kapsamında işlenir:{" "}
        <a
          href="https://policies.google.com/privacy"
          className="text-accent hover:underline"
        >
          https://policies.google.com/privacy
        </a>
      </p>
      <p>
        <strong>Reklam onayı (AEA, Birleşik Krallık ve İsviçre):</strong> Bu
        bölgelerde reklam gösterilmeden önce Google&apos;ın onay formu ile
        tercihiniz sorulur; onay süreci tamamlanmadan reklam isteği yapılmaz.
        Tercihinizi daha sonra uygulamada <strong>Ayarlar → Reklam
        tercihleri</strong> bölümünden değiştirebilirsiniz.
      </p>
      <p>
        <strong>iOS – Uygulama İzleme Şeffaflığı (App Tracking
        Transparency):</strong> iOS&apos;ta reklamlar gösterilmeden önce, reklam
        kimliğinize (IDFA) erişim için iOS&apos;un izin penceresiyle izniniz
        istenir. Uygulama sürümünüzde reklam gösterilmiyorsa bu izin istenmez.
        İzin vermezseniz reklam kimliğiniz uygulama ve reklam SDK&apos;sı ile
        paylaşılmaz; reklamlar bu kimlik kullanılmadan gösterilir ve uygulama aynı
        şekilde çalışmaya devam eder. Bu izni istediğiniz zaman iPhone{" "}
        <strong>Ayarlar → Gizlilik ve Güvenlik → İzleme</strong> bölümünden
        değiştirebilirsiniz.
      </p>
      <p>
        <strong>Android:</strong> Reklam kişiselleştirmesini cihazınızın
        ayarlarından (Google Ayarlar → Reklamlar → Reklam kişiselleştirmesini
        devre dışı bırak) kontrol edebilirsiniz.
      </p>

      <h3>2.5 Fiş Tarama, Sesli Giriş ve Dosya İçe Aktarma</h3>
      <ul>
        <li>
          <strong>Fiş tarama:</strong> Fiş fotoğrafı cihazınızda işlenir ve
          yüklenmez.
        </li>
        <li>
          <strong>Sesli giriş:</strong> Sesli giriş mümkünse cihazda işlenir;
          desteklenmiyorsa onayınızla Apple/Google tanıma hizmetine gönderilir,
          ses saklanmaz. Ses kaydı sunucularımıza gelmez.
        </li>
        <li>
          <strong>Dosya içe aktarma:</strong> CSV ve Excel dosyaları cihazınızda
          okunur; yalnızca onayladığınız işlemler kaydedilir.
        </li>
      </ul>

      <h3>2.6 Premium Abonelik</h3>
      <p>
        Premium aboneliğiniz varsa abonelik durumu, ürün, mağaza ve bitiş tarihi
        bilgilerini saklarız. Ödeme App Store veya Google Play tarafından alınır;
        ödeme bilgilerinizi biz görmeyiz.
      </p>

      <h3 id="gmail">2.7 Gmail&apos;den Faturalar (İsteğe Bağlı)</h3>
      <p>
        Bu özellik kapalı gelir ve yalnızca siz &quot;Gmail&apos;i bağla&quot;ya
        dokunup Google&apos;ın izin ekranında onay verirseniz çalışır. Verdiğiniz
        izin salt okunurdur (<code>gmail.readonly</code>): MoneyPad e-posta
        gönderemez, değiştiremez veya silemez.
      </p>
      <ul>
        <li>
          <strong>Neye erişilir:</strong> Son 30 günün fatura, sipariş, fiş,
          dekont ve iade e-postaları aranır; bunların göndereni, konusu, tarihi,
          metni ve gerekirse ekleri okunur. Bağlı hesabın e-posta adresi ekranda
          gösterilir.
        </li>
        <li>
          <strong>Ne için kullanılır:</strong> Yalnızca tutarı, tarihi, açıklamayı
          ve kategoriyi bulup size gelir/gider önerisi göstermek için. Tarama,
          ekranı açtığınızda ve özellik bağlıyken uygulamayı açtığınızda yapılır.
        </li>
        <li>
          <strong>Nerede işlenir:</strong>{" "}
          E-postalar ve ekleri Gmail&apos;den
          doğrudan telefonunuza gelir ve telefonunuzda okunur. İçerikleri ve
          Google erişim anahtarı sunucularımıza gönderilmez; e-postalarınızı biz
          göremeyiz.
        </li>
        <li>
          <strong>Ne saklanır:</strong> Yalnızca onaylayıp kaydettiğiniz kaydın
          tutarı, tarihi, açıklaması ve kategorisi, diğer kayıtlarınız gibi
          hesabınızda saklanır. Telefonunuzda, aynı e-postayı yeniden önermemek
          için e-postaların içeriği değil yalnızca Gmail kimlik numaraları
          tutulur.
        </li>
        <li>
          <strong>Kimseyle paylaşılmaz:</strong> Gmail verileri satılmaz, üçüncü
          taraflara veya reklam ağlarına aktarılmaz, reklam için kullanılmaz ve
          yapay zekâ modellerini eğitmek için kullanılmaz.
        </li>
        <li>
          <strong>Nasıl kaldırılır:</strong> Uygulamada{" "}
          <strong>Ayarlar → Gmail&apos;den faturalar → Bağlantıyı kaldır</strong>{" "}
          ile veya{" "}
          <a
            href="https://myaccount.google.com/permissions"
            className="text-accent hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Hesabı izinleri
          </a>{" "}
          ile izni istediğiniz an geri alabilirsiniz. Bağlantıyı uygulamadan
          kaldırınca telefondaki kimlik numaraları da silinir. Eklediğiniz
          kayıtları tek tek veya hesabınızla birlikte silebilirsiniz.
        </li>
      </ul>
      <p>
        Google Workspace API&apos;lerinden alınan bilgilerin kullanımı, Sınırlı
        Kullanım (Limited Use) şartları dahil Google Kullanıcı Verileri
        Politikası&apos;na uygundur.
      </p>

      <h2>3. Bilgileri Nasıl Kullanıyoruz</h2>
      <p>Topladığımız bilgileri yalnızca şu amaçlarla kullanırız:</p>
      <ul>
        <li>Hesabınızı oluşturmak ve yönetmek</li>
        <li>Oturum açmanızı sağlamak</li>
        <li>Girdiğiniz finansal verileri saklamak ve size göstermek</li>
        <li>
          Gmail&apos;i bağladıysanız fatura e-postalarından size kayıt önermek
          (yalnızca telefonunuzda)
        </li>
        <li>İstediğiniz analiz ve içgörüleri sunmak</li>
        <li>Ayarladığınız hatırlatma bildirimlerini göndermek</li>
        <li>Uygulamayı çalıştırmak ve teknik sorunları gidermek</li>
        <li>Reklam göstermek ve reklam performansını ölçmek</li>
        <li>Uygulama ve reklam SDK performansını analiz etmek</li>
        <li>Güvenlik ile kötüye kullanım veya dolandırıcılığın önlenmesi</li>
      </ul>

      <h2>4. Verilerin Saklanması ve Güvenliği</h2>
      <p>
        Tüm verileriniz <strong>Supabase</strong> altyapısı üzerinde güvenli
        şekilde saklanır. Verileriniz:
      </p>
      <ul>
        <li>Aktarım sırasında HTTPS/TLS şifrelemesiyle korunur</li>
        <li>
          Yetkisiz erişime karşı erişim kontrolleri ve teknik güvenlik
          önlemleriyle korunur
        </li>
        <li>
          Satır Bazlı Güvenlik (Row Level Security) ile korunur — yalnızca siz
          kendi verilerinize erişebilirsiniz
        </li>
        <li>Şifreler endüstri standardı hash algoritmalarıyla korunur</li>
      </ul>

      <h2>5. Verilerin Üçüncü Taraflarla Paylaşımı</h2>
      <p>
        Uygulamaya girdiğiniz finansal kayıtlar reklamverenlere satılmaz ve
        AdMob'a gönderilmez. Bununla birlikte, uygulamanın çalışabilmesi için
        verileriniz aşağıdaki hizmet sağlayıcılar tarafından işlenir:
      </p>
      <ul>
        <li>
          <strong>Supabase:</strong> Hesap ve uygulama verileriniz, altyapı ve
          kimlik doğrulama hizmet sağlayıcımız olan Supabase tarafından bizim
          adımıza işlenir ve saklanır.
        </li>
        <li>
          <strong>Google AdMob:</strong> Uygulama içinde gösterilen reklamlar
          Google AdMob tarafından sağlanır. AdMob, yukarıda 2.4'te açıklanan
          reklam/cihaz verilerini reklamcılık, analiz ve dolandırıcılık
          önleme/güvenlik amaçlarıyla işleyebilir.
        </li>
        <li>
          <strong>RevenueCat:</strong> Abonelik durumunu bizim adımıza yönetir;
          yalnızca hesap kimliğinizi ve satın alma bilgisini alır.
        </li>
        <li>
          <strong>Apple / Google konuşma tanıma:</strong> Yalnızca cihaz içi
          tanıma olmayan telefonlarda ve onayınızla, sesi metne çevirmek için
          kullanılır.
        </li>
      </ul>
      <p>
        Google ile giriş yaptığınızda, kimlik doğrulama Google'ın kendi güvenli
        sistemleri üzerinden gerçekleşir ve Google'ın Gizlilik Politikası da
        geçerlidir. Apple ile giriş yaptığınızda kimlik doğrulama Apple
        tarafından gerçekleştirilir ve Apple&apos;ın Gizlilik Politikası da
        geçerlidir:{" "}
        <a
          href="https://www.apple.com/legal/privacy/"
          className="text-accent hover:underline"
        >
          https://www.apple.com/legal/privacy/
        </a>
      </p>

      <h2>6. Veri Saklama Süresi</h2>
      <p>
        Verilerinizi, hesabınız aktif olduğu sürece saklarız. Hesabınızı
        sildiğinizde, tüm kişisel ve finansal verileriniz kalıcı olarak silinir.
        Apple, Google ve RevenueCat satın alma kayıtlarını kendi yasal
        yükümlülükleri gereği saklayabilir. Hesabı silmek aboneliği iptal etmez;
        aboneliği mağazanızın abonelik ayarlarından iptal etmeniz gerekir.
      </p>

      <h2>7. Haklarınız ve Veri Silme</h2>
      <p>Aşağıdaki haklara sahipsiniz:</p>
      <ul>
        <li>
          <strong>Erişim:</strong> Verilerinize uygulama üzerinden istediğiniz
          zaman erişebilirsiniz
        </li>
        <li>
          <strong>Düzeltme:</strong> Verilerinizi uygulama içinden
          düzenleyebilirsiniz
        </li>
        <li>
          <strong>Silme:</strong> Hesabınızı ve tüm verilerinizi silebilirsiniz
        </li>
      </ul>
      <p>
        <strong>Hesabınızı ve verilerinizi silmek için:</strong>
      </p>
      <ul>
        <li>
          Uygulama içinde{" "}
          <strong>Ayarlar → Tehlikeli alan → Hesabı sil</strong> adımlarını
          izleyin. Bu işlem başarıyla tamamlandığında aktif hesabınız ve ilişkili
          uygulama verileriniz kalıcı olarak silinir, veya
        </li>
        <li>
          <a
            href="mailto:info@theordino.com"
            className="text-accent hover:underline"
          >
            info@theordino.com
          </a>{" "}
          adresine e-posta göndererek talep edin (uygulamayı yüklemeniz
          gerekmez; ayrıntılar{" "}
          <Link
            href="/moneypad/delete-account"
            className="text-accent hover:underline"
          >
            Hesap Silme
          </Link>{" "}
          sayfasındadır). Bu tür talepler kimlik doğrulaması gerektirebilir ve en
          geç 30 gün içinde işleme alınır.
        </li>
      </ul>
      <p>Güvenliğiniz için parolanızı hiçbir zaman e-posta ile göndermeyin.</p>
      <p>
        Apple ile giriş yaptıysanız, hesabınızı sildikten sonra uygulamanın Apple
        Kimliğinizi kullanmasını Apple Kimliği ayarlarınızdaki &quot;Apple ile
        Giriş&quot; bölümünden de durdurabilirsiniz.
      </p>

      <h2>8. Çocukların Gizliliği</h2>
      <p>
        MoneyPad 18 yaş ve üzerindeki kullanıcılara yöneliktir. Uygulama çocuklara
        yönelik olarak tasarlanmamış veya pazarlanmamıştır. 18 yaşından küçük
        kişilerden bilerek kişisel veri toplamayı amaçlamayız.
      </p>

      <h2>9. Değişiklikler</h2>
      <p>
        Bu Gizlilik Politikası zaman zaman güncellenebilir. Önemli değişiklikleri
        uygulama içinden veya bu sayfa üzerinden bildiririz. Güncel sürüm her
        zaman bu sayfada yer alır.
      </p>

      <h2>10. İletişim</h2>
      <p>Gizlilikle ilgili sorularınız için:</p>
      <p>
        <strong>E-posta:</strong>{" "}
        <a
          href="mailto:info@theordino.com"
          className="text-accent hover:underline"
        >
          info@theordino.com
        </a>
        <br />
        <strong>Geliştirici ve hizmet sağlayıcı:</strong> Ordino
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
        This Privacy Policy explains what information the MoneyPad (formerly
        FynPad) mobile application for iOS and Android ("App", "MoneyPad"),
        developed by Ordino ("we", "us", "our"),
        collects from its users ("you", "user"), how this information is used,
        and how it is protected.
      </p>
      <p>
        By using MoneyPad, you agree to the practices described in this Privacy
        Policy.
      </p>

      <h2>2. Information We Collect</h2>
      <h3>2.1 Account Information</h3>
      <p>
        When you register for MoneyPad or sign in with Google or Apple, we collect
        the following:
      </p>
      <p>
        <strong>Email registration:</strong>
      </p>
      <ul>
        <li>Email address</li>
        <li>
          Password (protected with secure hashing methods and cannot be viewed
          by us in plain text)
        </li>
      </ul>
      <p>
        <strong>Google Sign-In:</strong>
      </p>
      <ul>
        <li>First and last name</li>
        <li>Email address</li>
        <li>Profile photo</li>
        <li>Google user ID (unique identifier)</li>
      </ul>
      <p>
        Sign in with Google (Google OAuth) is used only for authentication — to
        create your MoneyPad account and sign you in. Signing in requests only
        the basic sign-in scopes (openid, email, profile) and does not access your
        Google Drive, Google Calendar, Contacts or any other Google service. The
        optional &quot;Bills from Gmail&quot; feature is separate from sign-in and
        asks for its own permission (see 2.7). Your email address is used as your account identifier and your
        Google user ID links your Google sign-in to your account; your name and
        profile photo URL are stored with your sign-in record and not used for
        any other purpose. Google user data is not sold, not shared with
        advertisers and not used for advertising. MoneyPad&apos;s use of
        information received from Google APIs adheres to the{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          className="text-accent hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>
      <p>
        <strong>Sign in with Apple (iOS only):</strong>
      </p>
      <ul>
        <li>
          First and last name (Apple provides this only on your first sign-in and
          only if you choose to share it; it is saved to your profile and can be
          changed in the app)
        </li>
        <li>
          Email address: the email address of your Apple Account or, if you use
          &quot;Hide My Email&quot;, the private relay address created by Apple
          (…@privaterelay.appleid.com)
        </li>
        <li>
          Apple user ID (a unique identifier Apple issues specifically for our
          developer account)
        </li>
      </ul>
      <p>
        When you sign in with Apple, your Apple Account password is never shared
        with us. Authentication is performed by Apple; the identity token Apple
        issues is passed to our authentication service provider, Supabase, only
        to sign you in.
      </p>
      <p>
        If you use &quot;Hide My Email&quot;, we do not see your real email
        address; emails sent to the private relay address are forwarded by Apple
        to your real address. You can manage this forwarding, and the app&apos;s
        use of Sign in with Apple, in the &quot;Sign in with Apple&quot; section of
        your Apple Account settings.
      </p>

      <h3>2.2 Financial Data</h3>
      <p>
        MoneyPad is a personal finance tracking app. We store the following data
        that you manually enter:
      </p>
      <ul>
        <li>Income and expense transactions</li>
        <li>Transaction categories and notes</li>
        <li>Budget definitions</li>
        <li>Financial goals and savings records</li>
        <li>Subscription information</li>
        <li>Recurring transaction rules</li>
      </ul>
      <p>
        <strong>Important:</strong> This financial data consists only of the
        records you add (by typing, scanning a receipt, voice entry, importing
        a file, or confirming a bill found in Gmail). MoneyPad does not connect to any bank account,
        credit card, or external financial institution.
      </p>

      <h3>2.3 Notification Permission</h3>
      <p>
        We may request device notification permission to send in-app reminders
        (daily expense reminders, subscription renewal alerts). You can revoke
        this permission at any time from your device settings.
      </p>

      <h3>2.4 Advertising Data and Ad Permissions (Google AdMob)</h3>
      <p>
        Ads in MoneyPad are displayed through Google AdMob. While serving ads,
        Google Mobile Ads may automatically collect and share:
      </p>
      <ul>
        <li>IP-derived approximate location (not precise/GPS location)</li>
        <li>
          Advertising identifier (Advertising ID on Android; on iOS, the IDFA
          only if you grant permission), app set ID, and other device/app
          identifiers
        </li>
        <li>App launches, taps, ad impressions, and ad interactions</li>
        <li>App/SDK diagnostic and performance information</li>
      </ul>
      <p>This data may be processed for:</p>
      <ul>
        <li>Advertising and measuring ad performance</li>
        <li>Analytics</li>
        <li>Fraud prevention, security, and compliance</li>
      </ul>
      <p>
        The income, expense, budget, goal, note, subscription, and similar
        financial records you enter into the app are not sent to AdMob.
      </p>
      <p>
        This data is processed under Google's own Privacy Policy:{" "}
        <a
          href="https://policies.google.com/privacy"
          className="text-accent hover:underline"
        >
          https://policies.google.com/privacy
        </a>
      </p>
      <p>
        <strong>Ad consent (EEA, UK, and Switzerland):</strong> In these regions,
        Google&apos;s consent form asks for your choice before any ads are shown;
        no ad requests are made until the consent process is complete. You can
        change your choice later in the app under{" "}
        <strong>Settings → Ad preferences</strong>.
      </p>
      <p>
        <strong>iOS – App Tracking Transparency:</strong> On iOS, before ads are
        shown, iOS&apos;s permission prompt asks for access to your advertising
        identifier (IDFA). If your version of the app does not show ads, this
        permission is not requested. If you decline, your advertising identifier
        is not shared with the app or the advertising SDK; ads are shown without
        it and the app continues to work the same way. You can change this
        permission at any time in iPhone{" "}
        <strong>Settings → Privacy &amp; Security → Tracking</strong>.
      </p>
      <p>
        <strong>Android:</strong> You can control ad personalization from your
        device settings (Google Settings → Ads → Opt out of Ads Personalization).
      </p>

      <h3>2.5 Receipt Scanning, Voice Entry and File Import</h3>
      <ul>
        <li>
          <strong>Receipt scanning:</strong> Receipt photos are processed on your
          device and are not uploaded.
        </li>
        <li>
          <strong>Voice entry:</strong> Voice entry is processed on your device
          when possible; if your device doesn&apos;t support this, the audio is
          sent to Apple&apos;s or Google&apos;s speech recognition service with
          your consent. Audio is not stored and never reaches our servers.
        </li>
        <li>
          <strong>File import:</strong> CSV and Excel files are read on your
          device; only the transactions you confirm are saved.
        </li>
      </ul>

      <h3>2.6 Premium Subscription</h3>
      <p>
        If you have a Premium subscription, we store its status, product, store
        and expiry date. Payment is handled by the App Store or Google Play; we
        never see your payment details.
      </p>

      <h3 id="gmail">2.7 Bills from Gmail (Optional)</h3>
      <p>
        This feature is off by default. It works only if you tap &quot;Connect
        Gmail&quot; and approve on Google&apos;s permission screen. The permission
        is read-only (<code>gmail.readonly</code>): MoneyPad cannot send, change or
        delete email.
      </p>
      <ul>
        <li>
          <strong>What is accessed:</strong> Bill, order, receipt, transfer and
          refund emails from the last 30 days are searched; their sender, subject,
          date, text and, when needed, attachments are read. The email address of
          the connected account is shown on screen.
        </li>
        <li>
          <strong>What it is used for:</strong> Only to find the amount, date,
          description and category and show them to you as suggested income or
          expense entries. Scanning happens when you open that screen and, while
          the feature is connected, when you open the app.
        </li>
        <li>
          <strong>Where it is processed:</strong> Emails and attachments go
          directly from Gmail to your phone and are read on your phone. Their
          content and the Google access token are not sent to our servers; we
          cannot see your emails.
        </li>
        <li>
          <strong>What is stored:</strong> Only the amount, date, description and
          category of the entries you confirm and save are stored in your account,
          like your other records. To avoid suggesting the same email again, your
          phone keeps only Gmail message IDs, not email content.
        </li>
        <li>
          <strong>Not shared with anyone:</strong> Gmail data is not sold, not
          transferred to third parties or ad networks, not used for advertising and
          not used to train artificial intelligence models.
        </li>
        <li>
          <strong>How to remove it:</strong> You can withdraw the permission at any
          time in the app under{" "}
          <strong>Settings → Bills from Gmail → Disconnect</strong> or in your{" "}
          <a
            href="https://myaccount.google.com/permissions"
            className="text-accent hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Account permissions
          </a>
          . Disconnecting in the app also deletes the message IDs on your phone. You
          can delete the entries you added one by one or together with your account.
        </li>
      </ul>
      <p>
        The use of information received from Google Workspace scopes will adhere to
        the{" "}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          className="text-accent hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>

      <h2>3. How We Use Your Information</h2>
      <p>We use the information we collect solely for:</p>
      <ul>
        <li>Creating and managing your account</li>
        <li>Enabling you to sign in</li>
        <li>Storing and displaying the financial data you enter</li>
        <li>
          If you connected Gmail, suggesting entries from your bill emails (only on
          your phone)
        </li>
        <li>Providing the analytics and insights you request</li>
        <li>Sending reminder notifications you have configured</li>
        <li>Operating the app and resolving technical issues</li>
        <li>Showing ads and measuring ad performance</li>
        <li>Analyzing application and advertising SDK performance</li>
        <li>Security and prevention of abuse or fraud</li>
      </ul>

      <h2>4. Data Storage and Security</h2>
      <p>
        All your data is securely stored on <strong>Supabase</strong>{" "}
        infrastructure. Your data is:
      </p>
      <ul>
        <li>Protected with HTTPS/TLS encryption during transmission</li>
        <li>
          Protected against unauthorized access with access controls and
          technical security measures
        </li>
        <li>
          Protected with Row Level Security — only you can access your own data
        </li>
        <li>
          Passwords are protected with industry-standard hashing algorithms
        </li>
      </ul>

      <h2>5. Sharing Data with Third Parties</h2>
      <p>
        The financial records you enter into the app are not sold to advertisers
        and are not sent to AdMob. However, for the app to function, your data is
        processed by the following service providers:
      </p>
      <ul>
        <li>
          <strong>Supabase:</strong> Your account and application data is
          processed and stored on our behalf by Supabase, our infrastructure and
          authentication service provider.
        </li>
        <li>
          <strong>Google AdMob:</strong> Ads displayed within the app are
          provided by Google AdMob. AdMob may process the advertising/device data
          described in section 2.4 above for advertising, analytics, and fraud
          prevention/security purposes.
        </li>
        <li>
          <strong>RevenueCat:</strong> Manages subscription status on our behalf;
          it receives only your account ID and purchase information.
        </li>
        <li>
          <strong>Apple / Google speech recognition:</strong> Used only on phones
          without on-device recognition and with your consent, to turn speech
          into text.
        </li>
      </ul>
      <p>
        When you sign in with Google, authentication occurs through Google's own
        secure systems, and Google's Privacy Policy also applies. When you sign in
        with Apple, authentication is performed by Apple, and Apple&apos;s Privacy
        Policy also applies:{" "}
        <a
          href="https://www.apple.com/legal/privacy/"
          className="text-accent hover:underline"
        >
          https://www.apple.com/legal/privacy/
        </a>
      </p>

      <h2>6. Data Retention</h2>
      <p>
        We retain your data for as long as your account is active. When you
        delete your account, all your personal and financial data is permanently
        deleted. Apple, Google and RevenueCat may keep purchase records as
        required by their legal obligations. Deleting your account does not cancel
        your subscription; cancel it in your store&apos;s subscription settings.
      </p>

      <h2>7. Your Rights and Data Deletion</h2>
      <p>You have the following rights:</p>
      <ul>
        <li>
          <strong>Access:</strong> You can access your data through the app at
          any time
        </li>
        <li>
          <strong>Correction:</strong> You can edit your data within the app
        </li>
        <li>
          <strong>Deletion:</strong> You can delete your account and all your
          data
        </li>
      </ul>
      <p>
        <strong>To delete your account and data:</strong>
      </p>
      <ul>
        <li>
          Follow{" "}
          <strong>Settings → Danger zone → Delete account</strong> within the
          app. When this is successfully completed, your active account and
          associated application data are permanently deleted, or
        </li>
        <li>
          Request it by emailing{" "}
          <a
            href="mailto:info@theordino.com"
            className="text-accent hover:underline"
          >
            info@theordino.com
          </a>
{" "}
          (you do not need to install the app; see the{" "}
          <Link
            href="/moneypad/delete-account"
            className="text-accent hover:underline"
          >
            Delete Account
          </Link>{" "}
          page for details). Such requests may require identity verification and
          are processed within 30 days.
        </li>
      </ul>
      <p>For your security, never send your password by email.</p>
      <p>
        If you signed in with Apple, after deleting your account you can also
        stop the app from using your Apple Account in the &quot;Sign in with
        Apple&quot; section of your Apple Account settings.
      </p>

      <h2>8. Children's Privacy</h2>
      <p>
        MoneyPad is intended for users aged 18 and older. The app is not designed
        or marketed for children. We do not knowingly collect personal data from
        anyone under the age of 18.
      </p>

      <h2>9. Changes</h2>
      <p>
        This Privacy Policy may be updated from time to time. We will notify you
        of significant changes through the app or this page. The current version
        is always available on this page.
      </p>

      <h2>10. Contact</h2>
      <p>For privacy-related questions:</p>
      <p>
        <strong>Email:</strong>{" "}
        <a
          href="mailto:info@theordino.com"
          className="text-accent hover:underline"
        >
          info@theordino.com
        </a>
        <br />
        <strong>Developer and service provider:</strong> Ordino
      </p>
    </>
  );
}
