import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { PageHero } from "@/components/sections/PageHero";
import { buildAlternates } from "@/lib/seo/alternates";
import { Reveal } from "@/components/ui/Reveal";
import { Link } from "@/i18n/navigation";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const alternates = buildAlternates(locale, "/moneypad");
  return locale === "en"
    ? {
        title: "MoneyPad — Personal Finance Tracking",
        description:
          "Manage your expenses, budget, and financial goals in one place. MoneyPad (formerly FynPad) is a personal finance app by Ordino for iOS and Android.",
        alternates,
      }
    : {
        title: "MoneyPad — Kişisel Finans Takibi",
        description:
          "Harcamalarınızı, bütçenizi ve hedeflerinizi tek yerden yönetin. MoneyPad (eski adıyla FynPad), Ordino tarafından geliştirilen iOS ve Android kişisel finans uygulamasıdır.",
        alternates,
      };
}

const features = {
  tr: [
    {
      icon: "📊",
      title: "Harcama Takibi",
      desc: "Gelir ve giderlerinizi kategorilere ayırarak takip edin",
    },
    {
      icon: "💰",
      title: "Bütçe Yönetimi",
      desc: "Aylık bütçeler oluşturun, harcamalarınızı kontrol altında tutun",
    },
    {
      icon: "🎯",
      title: "Finansal Hedefler",
      desc: "Birikim hedefleri belirleyin, ilerlemenizi izleyin",
    },
    {
      icon: "📈",
      title: "Detaylı Analiz",
      desc: "Takvim bazlı analiz ve içgörülerle finansal durumunuzu anlayın",
    },
    {
      icon: "🔔",
      title: "Abonelik Takibi",
      desc: "Tüm aboneliklerinizi tek yerde yönetin",
    },
    {
      icon: "🌙",
      title: "Karanlık Mod",
      desc: "Göz yormayan arayüz, Türkçe ve İngilizce dil desteği",
    },
  ],
  en: [
    {
      icon: "📊",
      title: "Expense Tracking",
      desc: "Track your income and expenses by category",
    },
    {
      icon: "💰",
      title: "Budget Management",
      desc: "Create monthly budgets, keep your spending in check",
    },
    {
      icon: "🎯",
      title: "Financial Goals",
      desc: "Set savings goals, monitor your progress",
    },
    {
      icon: "📈",
      title: "Detailed Analytics",
      desc: "Understand your finances with calendar-based analysis and insights",
    },
    {
      icon: "🔔",
      title: "Subscription Tracking",
      desc: "Manage all your subscriptions in one place",
    },
    {
      icon: "🌙",
      title: "Dark Mode",
      desc: "Easy-on-the-eyes interface, Turkish and English language support",
    },
  ],
};

export default async function MoneyPadPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isEn = locale === "en";
  const items = isEn ? features.en : features.tr;

  return (
    <>
      <PageHero
        label={isEn ? "Personal Finance App" : "Kişisel Finans Uygulaması"}
        title="MoneyPad"
        emphasis={isEn ? "Personal finance tracking." : "Kişisel finans takibi."}
        sub={
          isEn
            ? "Manage your expenses, budget, and goals in one place."
            : "Harcamalarınızı, bütçenizi ve hedeflerinizi tek yerden yönetin."
        }
      />

      {/* Tanıtım */}
      <section
        data-theme="light"
        className="bg-white px-5 pb-[60px] md:px-10 lg:px-20"
      >
        <div className="mx-auto max-w-[800px] text-center">
          <Reveal>
            <Image
              src="/images/moneypad/moneypad-logo.png"
              alt={isEn ? "MoneyPad logo" : "MoneyPad logosu"}
              width={112}
              height={112}
              priority
              className="mx-auto mb-8 h-[112px] w-[112px] rounded-[26px] shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
            />
          </Reveal>
          <Reveal>
            <p className="font-body text-[1.15rem] font-light leading-[1.8] text-[#333]">
              {isEn
                ? "MoneyPad (formerly FynPad) is a modern personal finance app for iOS and Android that helps you easily track your income and expenses, create budgets, and reach your financial goals. Your entire financial life at your fingertips."
                : "MoneyPad (eski adıyla FynPad), gelir ve giderlerinizi kolayca takip etmenizi, bütçe oluşturmanızı ve finansal hedeflerinize ulaşmanızı sağlayan, iOS ve Android için modern bir kişisel finans uygulamasıdır. Tüm finansal hayatınız parmaklarınızın ucunda."}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Özellikler */}
      <section
        data-theme="light"
        className="bg-white px-5 py-[60px] md:px-10 md:py-[80px] lg:px-20"
      >
        <div className="mx-auto grid max-w-[1000px] gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-black/10 bg-white p-8">
                <div className="mb-4 text-4xl" aria-hidden="true">
                  {item.icon}
                </div>
                <h2 className="mb-2 font-display text-[1.35rem] font-normal text-black">
                  {item.title}
                </h2>
                <p className="font-body text-[0.95rem] font-light leading-[1.7] text-gray">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Google ile giriş: OAuth doğrulaması için uygulama amacı ve veri kullanımı */}
      <section
        id="google-sign-in"
        data-theme="light"
        className="bg-white px-5 pb-[60px] md:px-10 md:pb-[80px] lg:px-20"
      >
        <div className="mx-auto max-w-[800px] rounded-2xl border border-black/10 p-8 md:p-10">
          <Reveal>
            <h2 className="mb-4 font-display text-[1.6rem] font-normal text-black">
              {isEn ? "How MoneyPad uses Google data" : "MoneyPad Google verilerini nasıl kullanır"}
            </h2>
          </Reveal>
          <Reveal>
            <div className="font-body text-[0.95rem] font-light leading-[1.8] text-[#333] [&_li]:mb-2 [&_li]:list-disc [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:pl-6">
              {isEn ? (
                <>
                  <p>
                    MoneyPad is a personal finance app. You can create an
                    account with email and password, Sign in with Google, or
                    Sign in with Apple (iOS). Sign in with Google
                    is used <strong>only for authentication</strong>: to create
                    your MoneyPad account and sign you in.
                  </p>
                  <p>
                    Signing in requests only the basic Google sign-in scopes (
                    <code>openid</code>, <code>email</code>,{" "}
                    <code>profile</code>). The Google user data received is:
                  </p>
                  <ul>
                    <li>
                      Email address — used as your MoneyPad account
                      identifier
                    </li>
                    <li>
                      Google user ID — used to link your Google sign-in to your
                      MoneyPad account
                    </li>
                    <li>
                      Name and profile photo URL — provided by Google with the
                      basic profile and stored with your sign-in record; not
                      used for any other purpose
                    </li>
                  </ul>
                  <p>
                    <strong>Bills from Gmail (optional).</strong> If you choose
                    to connect Gmail, MoneyPad finds bill, order, receipt and
                    refund emails from the last 30 days and suggests them as
                    expense or income entries with the amount, date and category
                    filled in; you decide which ones to add. This uses the
                    read-only <code>gmail.readonly</code> permission. Emails and
                    attachments are read on your phone and are not sent to our
                    servers; only the entries you confirm are saved. You can
                    disconnect at any time.
                  </p>
                  <p>
                    MoneyPad does not access Google Drive, Google Calendar,
                    Contacts or any other Google service. Google user
                    data is not sold, not shared with advertisers and not used
                    for advertising. MoneyPad&apos;s use of information received
                    from Google APIs adheres to the{" "}
                    <a
                      href="https://developers.google.com/terms/api-services-user-data-policy"
                      className="text-accent hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Google API Services User Data Policy
                    </a>
                    , including the Limited Use requirements. Details:{" "}
                    <Link
                      href="/moneypad/privacy"
                      className="text-accent hover:underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </>
              ) : (
                <>
                  <p>
                    MoneyPad bir kişisel finans uygulamasıdır. Hesabınızı
                    e-posta ve parola ile, Google ile giriş ya da Apple ile
                    giriş (iOS) yöntemiyle oluşturabilirsiniz. Google ile
                    giriş <strong>yalnızca kimlik doğrulama</strong> amacıyla, yani
                    MoneyPad hesabınızı oluşturmak ve oturumunuzu açmak için
                    kullanılır.
                  </p>
                  <p>
                    Giriş sırasında yalnızca temel Google giriş kapsamları (
                    <code>openid</code>, <code>email</code>,{" "}
                    <code>profile</code>) istenir. Alınan Google kullanıcı
                    verileri şunlardır:
                  </p>
                  <ul>
                    <li>
                      E-posta adresi: MoneyPad hesap tanımlayıcınız olarak
                      kullanılır
                    </li>
                    <li>
                      Google kullanıcı kimliği: Google ile girişinizi MoneyPad
                      hesabınızla eşleştirmek için kullanılır
                    </li>
                    <li>
                      Ad ve profil fotoğrafı bağlantısı: Google tarafından temel
                      profil bilgisiyle iletilir ve giriş kaydınızla birlikte
                      saklanır; başka bir amaçla kullanılmaz
                    </li>
                  </ul>
                  <p>
                    <strong>Gmail&apos;den faturalar (isteğe bağlı).</strong>{" "}
                    Gmail&apos;i bağlamayı seçerseniz MoneyPad son 30 günün
                    fatura, sipariş, fiş ve iade e-postalarını bulur; tutarı,
                    tarihi ve kategorisi dolu gelir/gider kayıtları olarak önerir.
                    Hangilerinin ekleneceğine siz karar verirsiniz. Bunun için
                    salt okunur <code>gmail.readonly</code> izni kullanılır.
                    E-postalar ve ekleri telefonunuzda okunur, sunucularımıza
                    gönderilmez; yalnızca onayladığınız kayıtlar saklanır.
                    Bağlantıyı istediğiniz an kaldırabilirsiniz.
                  </p>
                  <p>
                    MoneyPad; Google Drive, Google Takvim, Kişiler veya başka bir
                    Google hizmetine erişmez. Google
                    kullanıcı verileri satılmaz, reklamverenlerle paylaşılmaz ve
                    reklam amacıyla kullanılmaz. MoneyPad&apos;in Google
                    API&apos;lerinden aldığı bilgileri kullanımı, Sınırlı
                    Kullanım (Limited Use) şartları dahil{" "}
                    <a
                      href="https://developers.google.com/terms/api-services-user-data-policy"
                      className="text-accent hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Google API Hizmetleri Kullanıcı Verileri Politikası
                    </a>
                    &apos;na uygundur. Ayrıntılar:{" "}
                    <Link
                      href="/moneypad/privacy"
                      className="text-accent hover:underline"
                    >
                      Gizlilik Politikası
                    </Link>
                    .
                  </p>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Gizlilik vurgusu */}
      <section
        data-theme="light"
        className="bg-[#f7f7f5] px-5 py-[70px] md:px-10 md:py-[90px] lg:px-20"
      >
        <div className="mx-auto max-w-[720px] text-center">
          <Reveal>
            <p className="mb-6 font-body text-[0.75rem] uppercase tracking-[3px] text-gray">
              {isEn ? "Privacy First" : "Önce Gizlilik"}
            </p>
          </Reveal>
          <Reveal>
            <p className="font-display text-[clamp(1.6rem,3vw,2.2rem)] font-light leading-[1.4] text-black">
              {isEn
                ? "Your data is safe. Your financial records are not shared with or sold to advertisers. Your data is encrypted in transit and protected against unauthorized access with technical security measures. While ads are shown, certain device, interaction, and diagnostic data may be processed by Google AdMob."
                : "Verileriniz güvende. Finansal kayıtlarınız reklamverenlerle paylaşılmaz veya satılmaz. Verileriniz aktarım sırasında şifrelenir ve yetkisiz erişime karşı teknik güvenlik önlemleriyle korunur. Reklam gösterimi sırasında belirli cihaz, etkileşim ve tanılama verileri Google AdMob tarafından işlenebilir."}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Footer linkler */}
      <section
        data-theme="light"
        className="bg-white px-5 py-[60px] md:px-10 md:py-[80px] lg:px-20"
      >
        <div className="mx-auto flex max-w-[800px] flex-col items-center gap-6 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-body text-[0.95rem] font-light">
            <Link
              href="/moneypad/privacy"
              className="text-accent hover:underline"
            >
              {isEn ? "Privacy Policy" : "Gizlilik Politikası"}
            </Link>
            <Link href="/moneypad/terms" className="text-accent hover:underline">
              {isEn ? "Terms of Service" : "Kullanım Koşulları"}
            </Link>
            <Link
              href="/moneypad/delete-account"
              className="text-accent hover:underline"
            >
              {isEn ? "Delete Account" : "Hesap Silme"}
            </Link>
            <a
              href="mailto:info@theordino.com"
              className="text-accent hover:underline"
            >
              info@theordino.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
