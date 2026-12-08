import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { PageHero } from "@/components/sections/PageHero";
import { buildAlternates } from "@/lib/seo/alternates";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const alternates = buildAlternates(locale, "/moneypad/delete-account");
  return locale === "en"
    ? {
        title: "MoneyPad — Delete Account",
        description:
          "How to delete your MoneyPad account and all associated data — from within the app, or by email request without installing the app.",
        alternates,
      }
    : {
        title: "MoneyPad — Hesap Silme",
        description:
          "MoneyPad hesabınızı ve ilişkili tüm verilerinizi uygulama içinden veya uygulamayı yüklemeden e-posta talebiyle nasıl sileceğiniz.",
        alternates,
      };
}

export default async function MoneyPadDeleteAccountPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isEn = locale === "en";

  return (
    <>
      <PageHero
        label={isEn ? "MoneyPad · Legal" : "MoneyPad · Yasal"}
        title={isEn ? "Delete" : "Hesap"}
        emphasis={isEn ? "Account." : "Silme."}
        sub={
          isEn
            ? "Delete your MoneyPad account and all associated data at any time — from within the app, or by email request without installing the app."
            : "MoneyPad hesabınızı ve ilişkili tüm verilerinizi istediğiniz zaman silin — uygulama içinden veya uygulamayı yüklemeden e-posta talebiyle."
        }
      />
      <section
        data-theme="light"
        className="bg-white px-5 py-[80px] md:px-10 md:py-[100px] lg:px-20"
      >
        <div className="mx-auto max-w-[800px] font-body text-base font-light leading-[1.9] text-[#333] [&_h2]:font-display [&_h2]:text-[1.8rem] [&_h2]:font-light [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-black [&_h3]:font-display [&_h3]:text-[1.3rem] [&_h3]:font-normal [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-black [&_p]:mb-5 [&_ul]:my-5 [&_ul]:pl-6 [&_li]:mb-2 [&_li]:list-disc [&_ol]:my-5 [&_ol]:pl-6 [&_ol_li]:list-decimal">
          {isEn ? <DeleteAccountEn /> : <DeleteAccountTr />}
        </div>
      </section>
    </>
  );
}


const CONTACT_EMAIL = "info@theordino.com";

// Uygulamayi yuklemeden silme talebi: konu ve govdesi hazir mailto linki.
function deletionMailto(subject: string, body: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const mailtoTr = deletionMailto(
  "MoneyPad Hesap Silme Talebi",
  "Merhaba,\n\nMoneyPad hesabımın ve ilişkili tüm verilerimin silinmesini talep ediyorum.\n\nHesabımla ilişkili e-posta adresi: \nGiriş yöntemi (e-posta / Google / Apple): \n",
);

const mailtoEn = deletionMailto(
  "MoneyPad Account Deletion Request",
  "Hello,\n\nI request the deletion of my MoneyPad account and all associated data.\n\nEmail address associated with my account: \nSign-in method (email / Google / Apple): \n",
);

const requestButtonClass =
  "inline-block rounded-full bg-black px-7 py-3 font-body text-[0.95rem] font-normal text-white no-underline transition-opacity hover:opacity-80";

function DeleteAccountTr() {
  return (
    <>
      <p>
        MoneyPad (eski adıyla FynPad) hesabınızı ve ilişkili tüm verilerinizi
        istediğiniz zaman silebilirsiniz. Aşağıda hem uygulama içinden hem de
        uygulamayı yüklemeden, doğrudan talep yoluyla silme adımları
        açıklanmıştır.
      </p>

      <h2>1. Uygulama İçinden Silme</h2>
      <ol className="[&>li]:list-decimal">
        <li>MoneyPad uygulamasını açın ve giriş yapın</li>
        <li>Ayarlar ekranına gidin</li>
        <li>
          &quot;Tehlikeli alan&quot; altındaki &quot;Hesabı sil&quot; seçeneğine
          dokunun
        </li>
        <li>Onay alanına &quot;SİL&quot; yazın</li>
        <li>&quot;Hesabımı kalıcı olarak sil&quot; düğmesine dokunun</li>
        <li>Hesabınız ve tüm verileriniz kalıcı olarak silinir</li>
      </ol>
      <p>Hesap silme işlemi için internet bağlantısı gereklidir.</p>

      <h2>2. Uygulamayı Yüklemeden E-posta ile Silme Talebi</h2>
      <p>
        Uygulamaya erişiminiz yoksa veya uygulamayı kaldırdıysanız, uygulamayı
        yüklemenize ya da giriş yapmanıza gerek kalmadan hesabınızın silinmesini
        e-posta ile talep edebilirsiniz:
      </p>
      <p>
        <a href={mailtoTr} className={requestButtonClass}>
          Silme talebi gönder
        </a>
      </p>
      <p>
        Düğme e-posta uygulamanızda hazır bir talep açmazsa, aşağıdaki bilgilerle
        doğrudan e-posta gönderebilirsiniz:
      </p>
      <ul>
        <li>
          <strong>E-posta:</strong>{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-accent hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </li>
        <li>
          <strong>Konu:</strong> MoneyPad Hesap Silme Talebi
        </li>
        <li>
          <strong>İçerik:</strong> Hesabınızla ilişkili e-posta adresini ve
          giriş yönteminizi (e-posta, Google veya Apple) belirtin
        </li>
      </ul>
      <p>
        <strong>Apple ile giriş yaptıysanız:</strong> Giriş sırasında
        &quot;E-postamı Gizle&quot; seçeneğini kullandıysanız hesabınız Apple
        tarafından oluşturulan gizli adresle (…@privaterelay.appleid.com)
        ilişkilidir. Bu adresi Apple Kimliği ayarlarınızdaki &quot;Apple ile
        Giriş&quot; bölümünde MoneyPad altında görebilirsiniz; talebinizde bu
        adresi belirtin.
      </p>
      <p>
        Talebiniz doğrulama amacıyla kimlik teyidi gerektirebilir. Güvenliğiniz
        için hiçbir zaman parolanızı e-posta ile göndermeyin.
      </p>
      <p>
        Talebiniz en geç 30 gün içinde işleme alınır ve hesabınız ile tüm
        verileriniz silinir.
      </p>

      <h2>3. Silinecek Veriler</h2>
      <ul>
        <li>Hesap bilgileriniz (ad, e-posta)</li>
        <li>
          Giriş yönteminize bağlı kimlik bilgileri (Google veya Apple kullanıcı
          kimliği)
        </li>
        <li>Tüm finansal kayıtlarınız (gelir, gider, işlemler)</li>
        <li>Bütçeleriniz ve kategorileriniz</li>
        <li>Finansal hedefleriniz</li>
        <li>Abonelik ve tekrarlayan işlem kayıtlarınız</li>
      </ul>

      <h2>4. Saklanan Veriler</h2>
      <p>
        Hesap silindiğinde yukarıdaki tüm veriler kalıcı olarak silinir. Yasal
        yükümlülükler gereği saklanması zorunlu herhangi bir finansal veriniz
        bulunmamaktadır. Silme işlemi geri alınamaz.
      </p>
      <p>
        Reklam gösterimi sırasında Google AdMob tarafından işlenen veriler
        Google&apos;ın kendi gizlilik politikasına tabidir.
      </p>
      <p>
        Apple ile giriş yaptıysanız, hesabınız silindikten sonra uygulamanın Apple
        Kimliğinizi kullanmasını Apple Kimliği ayarlarınızdaki &quot;Apple ile
        Giriş&quot; bölümünden de durdurabilirsiniz.
      </p>

      <h2>5. İletişim</h2>
      <p>
        <strong>E-posta:</strong>{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-accent hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
        <br />
        <strong>Geliştirici ve hizmet sağlayıcı:</strong> Ordino
      </p>
    </>
  );
}

function DeleteAccountEn() {
  return (
    <>
      <p>
        You can delete your MoneyPad (formerly FynPad) account and all
        associated data at any time. Below are the steps to delete your account
        both from within the app and via direct request, without installing the
        app.
      </p>

      <h2>1. Delete from Within the App</h2>
      <ol className="[&>li]:list-decimal">
        <li>Open the MoneyPad app and sign in</li>
        <li>Go to the Settings screen</li>
        <li>Under &quot;Danger zone&quot;, tap &quot;Delete account&quot;</li>
        <li>
          Type the confirmation word &quot;DELETE&quot; in the confirmation field
          (&quot;SİL&quot; if the app is set to Turkish)
        </li>
        <li>Tap &quot;Permanently delete my account&quot;</li>
        <li>Your account and all data are permanently deleted</li>
      </ol>
      <p>An internet connection is required to delete your account.</p>

      <h2>2. Request Deletion by Email Without Installing the App</h2>
      <p>
        If you cannot access the app or have uninstalled it, you can request
        account deletion by email — no need to install the app or sign in:
      </p>
      <p>
        <a href={mailtoEn} className={requestButtonClass}>
          Send deletion request
        </a>
      </p>
      <p>
        If the button does not open a pre-filled request in your email app, you
        can email us directly with the following details:
      </p>
      <ul>
        <li>
          <strong>Email:</strong>{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-accent hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </li>
        <li>
          <strong>Subject:</strong> MoneyPad Account Deletion Request
        </li>
        <li>
          <strong>Body:</strong> Include the email address associated with your
          account and your sign-in method (email, Google, or Apple)
        </li>
      </ul>
      <p>
        <strong>If you signed in with Apple:</strong> If you chose &quot;Hide My
        Email&quot; when signing in, your account is associated with a private
        relay address created by Apple (…@privaterelay.appleid.com). You can find
        this address under MoneyPad in the &quot;Sign in with Apple&quot; section
        of your Apple Account settings; please include it in your request.
      </p>
      <p>
        Your request may require identity verification. For your security, never
        send your password by email.
      </p>
      <p>
        Your request will be processed within 30 days, and your account and all
        data will be deleted.
      </p>

      <h2>3. Data That Will Be Deleted</h2>
      <ul>
        <li>Your account information (name, email)</li>
        <li>
          Identifiers linked to your sign-in method (Google or Apple user ID)
        </li>
        <li>All your financial records (income, expenses, transactions)</li>
        <li>Your budgets and categories</li>
        <li>Your financial goals</li>
        <li>Your subscriptions and recurring transaction records</li>
      </ul>

      <h2>4. Data Retention</h2>
      <p>
        When your account is deleted, all data above is permanently removed. We
        do not retain any financial data required by legal obligations. Deletion
        is irreversible.
      </p>
      <p>
        Data processed by Google AdMob while serving ads is subject to
        Google&apos;s own privacy policy.
      </p>
      <p>
        If you signed in with Apple, after your account is deleted you can also
        stop the app from using your Apple Account in the &quot;Sign in with
        Apple&quot; section of your Apple Account settings.
      </p>

      <h2>5. Contact</h2>
      <p>
        <strong>Email:</strong>{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-accent hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
        <br />
        <strong>Developer and service provider:</strong> Ordino
      </p>
    </>
  );
}
