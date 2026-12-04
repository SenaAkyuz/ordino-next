import type { CaseSlug } from "@/lib/data/caseStudies";
import type { Locale } from "@/i18n/routing";

/**
 * Hizmet landing sayfalari (programatik SEO).
 *
 * Her kayit /hizmetler/[slug] adresinde bir sayfa uretir; schema (Service,
 * FAQPage, BreadcrumbList), sitemap ve hreflang otomatik eklenir.
 * Yeni sayfa = bu listeye yeni bir kayit. Hedef kelimeler "Ordino SEO Kelime
 * Haritasi" sheet'inden gelir.
 *
 * Yazim kurali (rakip analizi, Aralik 2026): her H2 bir musteri sorusu.
 * Sayfa bir rehber gibi okunur: ajans ne yapar, nereden baslanir, sonuc nasil
 * olculur, ucret neye gore belirlenir (rakam verilmez), ilk 90 gunde ne olur,
 * hangi isi kim yapar, ajans secerken ne sorulur. Referans rakamlari yalnizca
 * caseStudiesContent'teki gercek verilerden alinir; uydurma rakam yazilmaz.
 *
 * Kural: her sayfanin kendine ait gercek icerigi olmali. Ayni metni kelime
 * degistirip cogaltmak Google'in "scaled content" politikasina takilir.
 */

export type LandingSection = {
  h2: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Numarali adimlar (ilk 90 gun, kontrol listesi) */
  steps?: { title: string; text: string }[];
};

export type LandingContent = {
  metaTitle: string;
  metaDescription: string;
  label: string;
  h1: string;
  h1Em?: string;
  intro: string[];
  /** Soru bicimindeki rehber bolumleri; sirayla basilir */
  sections: LandingSection[];
  offerTitle: string;
  offer: { title: string; text: string }[];
  casesTitle: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  ctaTitle: string;
  ctaEm: string;
};

export type LandingBase = "hizmetler" | "bolgeler";

/** Sayfalarda "Son guncelleme" olarak gosterilir ve schema dateModified'a yazilir. */
export const LANDING_UPDATED = "2026-12-04";

/** Hero'daki kanit seridi. Rakamlar ana sayfadaki sayaclarla ayni kaynaktan. */
export const landingProof: Record<Locale, { value: string; label: string }[]> = {
  tr: [
    { value: "11 yıl", label: "2015'ten beri" },
    { value: "50+", label: "marka ile çalışıldı" },
    { value: "Google · Meta · TikTok", label: "resmi reklam partneri" },
  ],
  en: [
    { value: "11 years", label: "since 2015" },
    { value: "50+", label: "brands served" },
    { value: "Google · Meta · TikTok", label: "official ads partner" },
  ],
};

export type ServiceLanding = {
  slug: string;
  /** URL kokü: /hizmetler/[slug] (varsayilan) veya /bolgeler/[slug] */
  base?: LandingBase;
  /** /hizmetler sayfasindaki akordeon bolumu (serviceSlugs degeri) */
  accordionSlug?: string;
  /** schema.org Service.serviceType */
  serviceType: string;
  /** Hedef anahtar kelimeler (takip + ic referans icin, sayfada gosterilmez) */
  keywords: string[];
  /** Sayfada gosterilecek referanslar (istatistikleri caseStudiesContent'ten gelir) */
  cases: CaseSlug[];
  content: Partial<Record<Locale, LandingContent>>;
};

/* Ortak bolumler: her sayfada ayni degil, hizmete gore yeniden yazildi. */

export const serviceLandings: ServiceLanding[] = [
  /* ------------------------------------------------------------------ */
  /* 1. Dijital pazarlama ajansi Istanbul                                */
  /* ------------------------------------------------------------------ */
  {
    slug: "dijital-pazarlama-ajansi-istanbul",
    serviceType: "Digital Marketing Agency",
    keywords: [
      "dijital pazarlama ajansı istanbul",
      "dijital pazarlama ajansı",
      "dijital reklam ajansı istanbul",
      "reklam ajansı istanbul",
    ],
    cases: ["turizm-bakanligi", "turkish-technic", "yuva-maya", "segment", "midground", "marie-claire"],
    content: {
      tr: {
        metaTitle: "İstanbul Dijital Pazarlama Ajansı | Reklam ve SEO",
        metaDescription:
          "İstanbul ve Londra merkezli dijital pazarlama ajansı. Google, Meta, TikTok reklamları, SEO ve GEO, sosyal medya, prodüksiyon ve AI video tek ekipten. 11 yıl, 50+ marka.",
        label: "Dijital Pazarlama Ajansı",
        h1: "İstanbul Dijital Pazarlama Ajansı",
        h1Em: "Reklam, SEO, sosyal medya ve e-ticaret tek ekipte",
        intro: [
          "Dijital pazarlama ajansı seçerken asıl soru şu: bu ajans markam için hangi işi, hangi sırayla ve hangi ölçümle yapacak? Bu sayfa o soruya cevap vermek için yazıldı. Ordino'nun ne yaptığını, nereden başladığını, sonucu nasıl ölçtüğünü ve ücretin neye göre belirlendiğini açıkça anlatıyoruz.",
          "Ordino 2015'ten beri İstanbul'da, 2020'lerden beri Londra'da çalışan bir full-service reklam ajansı. Google, Meta ve TikTok resmi reklam partneriyiz. T.C. Kültür ve Turizm Bakanlığı, Turkish Technic, Türkiye Futbol Federasyonu, Anadolu Grubu, Marie Claire ve Fortune Türkiye dahil 50'den fazla markayla çalıştık.",
        ],
        sections: [
          {
            h2: "Dijital pazarlama ajansı ne yapar, ne yapmaz?",
            paragraphs: [
              "İyi bir dijital pazarlama ajansı reklam yayınlamaz; büyüme sistemi kurar. Sistemin parçaları şunlar: doğru kitleye ulaşan medya, o kitleyi ikna eden içerik, ziyaretçiyi müşteriye çeviren site ve her adımı ölçen analitik. Parçalardan biri eksikse bütçe diğerlerinde boşa gider.",
              "Yapmadığımız şeyler de net: garanti sıralama ya da garanti satış sözü vermeyiz, takipçi satın almayız, markanın kendi ekibinin yapması gereken işi (ürün, fiyat, stok, müşteri hizmeti) üstleniyormuş gibi davranmayız.",
            ],
          },
          {
            h2: "Siz hangisisiniz? Marka tipine göre doğru başlangıç",
            paragraphs: [
              "Her marka aynı yerden başlamaz. Ordino'ya gelen markalar genellikle şu dört profilden birine giriyor; her biri için ilk adım farklı.",
            ],
            bullets: [
              "**Yeni ya da yeniden konumlanan marka:** Önce konumlandırma ve kreatif. Yuva Maya'nın lansmanında strateji, içerik ve Meta, Google, TikTok, programatik medya aynı anda kuruldu; tek başına TikTok 8 milyonun üzerinde erişim getirdi.",
              "**E-ticaret markası:** Önce ölçüm ve dönüşüm, sonra SEO ve reklam. Segment, Local Makers ve Risus Heroic'in Shopify mağazalarında, Midground'un ikas mağazasında SEO'yu, e-ticaret yönetimini ve dijital pazarlamayı aynı ekipten yürütüyoruz.",
              "**Lead toplayan hizmet markası:** Önce Google Ads ve landing page. GoBritanya için Google ve Meta reklamlarını web sitesi optimizasyonu ve SEO ile birlikte yönetiyoruz; aylık 1.000'in üzerinde müşteri dönüşümü bu kurgudan geliyor.",
              "**Kurumsal ya da B2B marka:** Önce LinkedIn ve itibar. Turkish Technic için LinkedIn, Google ve Meta kanallarında 250 binin üzerinde takipçili bir B2B topluluk ve 100 binin üzerinde newsletter abonesi yönettik.",
            ],
          },
          {
            h2: "Hangi hizmetle başlamalı?",
            paragraphs: [
              "Genel kural: önce ölçüm, sonra dönüşüm, sonra trafik. Ölçümü doğru olmayan bir hesaba bütçe koymak, kârlılığı görmeden harcamaktır. Dönüşüm oranı düşük bir siteye trafik almak, deliği olan kovaya su taşımaktır. Bu yüzden ilk iki haftada her zaman takip altyapısına ve siteye bakarız.",
              "Sonrasında kanal seçimi markanın satış döngüsüne göre değişir. Hızlı satın alınan ürünlerde Meta ve TikTok öne çıkar. Araştırarak alınan hizmetlerde Google Ads ve SEO. Uzun satış döngülü B2B'de LinkedIn ve içerik.",
            ],
          },
          {
            h2: "Dijital pazarlamanın sonucu nasıl ölçülür?",
            paragraphs: [
              "Beğeni, erişim ve tıklama ara göstergelerdir. Markanın bakması gereken rakamlar şunlar: müşteri edinme maliyeti (CAC), reklam harcamasının getirisi (ROAS), lead başına maliyet ve organik trafikten gelen dönüşüm. Bu rakamları aylık raporda tek tabloda gösteririz ve her ay şu iki soruya yazılı cevap veririz: geçen ay ne işe yaradı, bu ay neyi değiştiriyoruz?",
            ],
          },
          {
            h2: "Dijital pazarlama ajansı ücreti neye göre belirlenir?",
            paragraphs: [
              "Sabit bir fiyat listesi yayınlamıyoruz, çünkü iki markanın ihtiyacı aynı değil. Ücreti belirleyen dört şey var: kaç kanal yönetileceği, aylık içerik ve kreatif üretim hacmi, reklam bütçesinin büyüklüğü (bütçe büyüdükçe yönetim işi de büyür) ve web, prodüksiyon gibi ek işlerin kapsama dahil olup olmadığı.",
              "Reklam bütçesi her zaman ajans ücretinden ayrıdır ve doğrudan platforma ödenir. Ücretsiz ön görüşmede hesaplarınıza ve sitenize bakıp kapsamı birlikte belirliyor, teklifi ona göre yazıyoruz.",
            ],
          },
          {
            h2: "İlk 90 günde ne olur?",
            steps: [
              {
                title: "1–14. gün: Denetim ve ölçüm",
                text: "Reklam hesapları, analitik, site hızı ve dönüşüm takibi denetlenir. Eksik takip kurulur. Rakipler ve mevcut sıralamalar çıkarılır.",
              },
              {
                title: "15–30. gün: Strateji ve kurulum",
                text: "Kanal planı, bütçe dağılımı, kreatif yönü ve içerik takvimi netleşir. Kampanyalar ve ilk içerikler yayına girer.",
              },
              {
                title: "31–60. gün: Test",
                text: "Kitle, kreatif ve mesaj testleri. Hangi kombinasyonun en düşük maliyetle dönüşüm getirdiği bulunur.",
              },
              {
                title: "61–90. gün: Ölçekleme",
                text: "İşe yarayan kanala bütçe kaydırılır. İlk üç ayın raporuyla sonraki çeyreğin planı yazılır.",
              },
            ],
          },
          {
            h2: "Hangi işi kim yapar?",
            paragraphs: [
              "Sorumluluk belirsizliği ajans ilişkilerinde en çok zaman kaybettiren şey. Başlangıçta yazılı olarak netleştiririz:",
            ],
            bullets: [
              "**Ordino:** strateji, medya planlama ve satın alma, kreatif ve içerik üretimi, SEO, web geliştirme, raporlama.",
              "**Marka ekibi:** ürün ve fiyat bilgisi, stok ve kampanya takvimi, satış ekibinin lead'lere dönüşü, onaylar.",
              "**Üçüncü taraflar:** reklam platformları, e-ticaret altyapısı (Shopify, ikas, Ticimax), CRM (HubSpot vb.). Entegrasyonları biz kurarız, hesaplar markaya aittir.",
            ],
          },
          {
            h2: "Dijital pazarlama ajansı seçerken sorulacak 6 soru",
            bullets: [
              "Reklam hesapları ve analitik kimin adına açılacak? (Cevap her zaman marka olmalı.)",
              "Raporda hangi rakamlar olacak ve ay sonunda ne değişecek?",
              "Benim sektörümde ya da benim büyüklüğümde hangi markayla çalıştınız, sonuç ne oldu?",
              "Kreatif ve içeriği kim üretiyor; dışarıya mı veriliyor?",
              "Sözleşme süresi ve çıkış koşulları ne?",
              "Garanti veriyor musunuz? (Veren ajanstan uzak durun.)",
            ],
          },
        ],
        offerTitle: "Tek ekipten yönettiğimiz hizmetler",
        offer: [
          { title: "Medya ve reklam", text: "Google, Meta, TikTok, LinkedIn ve X reklamları; programatik; TV ve dijital outdoor." },
          { title: "SEO ve GEO", text: "Teknik SEO, içerik ve yapay zekâ aramalarında görünürlük." },
          { title: "Sosyal medya", text: "İçerik stratejisi, üretim, topluluk yönetimi, çok ülkeli hesaplar." },
          { title: "Prodüksiyon ve AI video", text: "Reklam filmi, ürün çekimi, yapay zekâ destekli film üretimi." },
          { title: "Web ve e-ticaret", text: "Next.js siteler, Shopify ve diğer altyapılar, dönüşüm optimizasyonu." },
          { title: "CRM ve otomasyon", text: "E-posta pazarlaması, HubSpot entegrasyonları, raporlama otomasyonu." },
        ],
        casesTitle: "Birlikte çalıştığımız markalardan",
        faqTitle: "Dijital pazarlama ajansı hakkında sık sorulanlar",
        faq: [
          {
            q: "Dijital pazarlama ajansı ne iş yapar?",
            a: "Markanın hedef kitlesine ulaşması ve satış ya da lead elde etmesi için strateji kurar; reklam, içerik, SEO, sosyal medya ve web işlerini yürütür; sonuçları ölçüp raporlar.",
          },
          {
            q: "Küçük bir işletme için de uygun musunuz?",
            a: "Kapsamı ihtiyaca göre daraltıyoruz. Tek kanal ve aylık rapordan oluşan bir başlangıç da mümkün. Ön görüşmede markanın büyüklüğüne göre en verimli başlangıcı öneriyoruz.",
          },
          {
            q: "Sözleşme süresi ne kadar?",
            a: "İlk 90 gün ölçüm ve test için gerekli. Sonrasında aylık devam edilir. Süre ve çıkış koşulları teklifte yazılı olur.",
          },
          {
            q: "Reklam hesapları kime ait oluyor?",
            a: "Her zaman markaya. Hesapları markanın adına açar ya da mevcut hesaplara erişim alırız. İş birliği biterse her şey markada kalır.",
          },
          {
            q: "İstanbul dışındaki markalarla çalışıyor musunuz?",
            a: "Evet. İstanbul ve Londra ofislerimizden Türkiye, Birleşik Krallık ve diğer pazarlardaki markalara hizmet veriyoruz. Toplantılar çoğunlukla online yapılıyor.",
          },
        ],
        ctaTitle: "Markanız için",
        ctaEm: "ücretsiz ön görüşme",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 2. SEO ajansi                                                       */
  /* ------------------------------------------------------------------ */
  {
    slug: "seo-ajansi",
    accordionSlug: "seo-organik-buyume",
    serviceType: "Search Engine Optimization",
    keywords: ["seo ajansı", "istanbul seo ajansı", "seo hizmeti", "seo danışmanlığı ücretleri", "geo ajansı"],
    cases: ["marie-claire", "fortune", "aiata", "segment", "local-makers", "midground"],
    content: {
      tr: {
        metaTitle: "İstanbul SEO Ajansı | Teknik SEO, İçerik ve GEO",
        metaDescription:
          "İstanbul SEO ajansı: teknik SEO, içerik, yerel SEO ve yapay zekâ aramalarında görünürlük (GEO) tek ekipten. Marie Claire ve Fortune Türkiye SEO danışmanlığı referansımız.",
        label: "SEO Ajansı",
        h1: "İstanbul SEO Ajansı",
        h1Em: "Google'da ve yapay zekâ aramalarında üst sıralara çıkın",
        intro: [
          "Müşterileriniz sizi artık iki yerde arıyor: Google'da ve ChatGPT, Gemini, Perplexity gibi yapay zekâ asistanlarında. Ordino'nun SEO ekibi ikisi için de çalışır. Bu sayfada SEO ajansının ne yaptığını, sonucun ne zaman görüldüğünü, ücretin neye göre belirlendiğini ve ilk 90 günde ne olacağını anlatıyoruz.",
          "Marie Claire ve Fortune Türkiye gibi rekabetin en yoğun olduğu yayıncılık kategorisinde SEO danışmanlığı veriyoruz. Aynı yöntemi e-ticaret sitelerine, hizmet firmalarına ve B2B markalara uyguluyoruz.",
        ],
        sections: [
          {
            h2: "SEO ajansı ne yapar?",
            paragraphs: [
              "SEO ajansı, sitenizin aranan konularda üst sıralarda çıkması için üç alanda çalışır: teknik altyapı (Google sitenizi tarayıp anlayabiliyor mu), içerik (aranan sorulara sitenizde cevap var mı) ve otorite (başka siteler ve kaynaklar sizi gösteriyor mu). Üçü birden yapılmazsa sıralama kalıcı olmaz.",
              "2026'da buna dördüncü bir alan eklendi: yapay zekâ aramaları. ChatGPT ve Google'ın yapay zekâ özetleri cevap üretirken belirli siteleri kaynak gösteriyor. O kaynaklardan biri olmak için içeriğin alıntılanabilir, yapısal verinin eksiksiz ve markanın site dışında tanınır olması gerekiyor. Buna GEO (Generative Engine Optimization) deniyor.",
            ],
          },
          {
            h2: "SEO mu, reklam mı, ikisi birden mi?",
            paragraphs: [
              "Reklam durduğu gün trafik durur; SEO yavaş başlar ama birikir. İkisi birbirinin alternatifi değil. Çoğu markada en verimli kurgu şu: ilk aylarda reklamla hangi aramaların satış getirdiğini öğrenmek, sonra o aramalar için SEO yatırımı yapıp reklam maliyetini zamanla düşürmek. GoBritanya'da Google reklamlarını ve SEO'yu bu mantıkla birlikte yürütüyoruz.",
            ],
          },
          {
            h2: "SEO sonuçları ne zaman görülür?",
            paragraphs: [
              "Teknik düzeltmelerin etkisi birkaç hafta içinde görülebilir: tarama hataları gidince Google daha fazla sayfayı dizine ekler. Yeni içeriklerin sıralama alması genellikle 2 ila 4 ay sürer. Rekabetçi kelimelerde kalıcı sıralama için 6 ay ve üzeri düşünmek gerekir.",
              "Süreyi belirleyen üç şey: sektörün rekabeti, sitenin başlangıç durumu (yaş, mevcut otorite, teknik borç) ve içerik üretim hızı. Bu üçünü ilk denetimde ölçüp gerçekçi bir takvim veririz; \"bir ayda birinci sıra\" diyen bir ajanstan uzak durun.",
            ],
          },
          {
            h2: "SEO ajansı ücreti ve SEO danışmanlığı ücretleri neye göre belirlenir?",
            paragraphs: [
              "Sabit bir fiyat listesi yayınlamıyoruz, çünkü 50 sayfalık bir kurumsal site ile 20 bin ürünlü bir e-ticaret sitesinin işi aynı değil. Ücreti belirleyen dört şey var:",
            ],
            bullets: [
              "**Sitenin büyüklüğü ve teknik durumu:** Kaç sayfa var, altyapı ne, teknik borç ne kadar.",
              "**Hedef kelime sayısı ve rekabeti:** Yerel bir hizmet kelimesi ile ulusal bir e-ticaret kategorisi aynı eforu istemez.",
              "**İçerik üretiminin kapsamı:** Aylık kaç sayfa ya da yazı üretileceği, bunu bizim mi yoksa markanın ekibinin mi yazacağı.",
              "**Uygulamayı kim yapıyor:** Teknik düzeltmeleri markanın geliştiricisi mi uyguluyor, yoksa Ordino'nun web ekibi mi.",
            ],
          },
          {
            h2: "İlk 90 günde ne olur?",
            steps: [
              { title: "1–14. gün: Denetim", text: "Teknik tarama, dizin durumu, hız, yapısal veri, mevcut sıralamalar ve rakip analizi. Çıktı: öncelik sırasına dizilmiş düzeltme listesi." },
              { title: "15–30. gün: Kelime haritası", text: "Hedef aramalar sayfalara eşlenir. Hangi sayfanın açılacağı, hangisinin güçlendirileceği, hangisinin birleştirileceği netleşir." },
              { title: "31–60. gün: Uygulama", text: "Teknik düzeltmeler, yeni sayfalar, schema, llms.txt. İlk içerikler yayına girer." },
              { title: "61–90. gün: Ölçüm ve otorite", text: "Sıralamalar günlük takip edilir. Dizin kayıtları, basın ve partner bağlantıları için otorite çalışması başlar." },
            ],
          },
          {
            h2: "Hangi işi kim yapar?",
            bullets: [
              "**Ordino:** denetim, strateji, kelime haritası, içerik planı ve yazımı, schema ve teknik şartname, raporlama, GEO.",
              "**Marka ekibi:** sektör bilgisi ve uzman görüşü (içeriğin doğruluğu için), onaylar, varsa geliştirici ekibin uygulaması.",
              "**İsteğe bağlı Ordino web ekibi:** Geliştiriciniz yoksa teknik düzeltmeleri ve yeni sayfaları biz uygularız.",
            ],
          },
          {
            h2: "SEO ajansı seçerken sorulacak 6 soru",
            bullets: [
              "Hangi kelimelerde, ne kadar sürede, ne beklemeliyim? (Garanti veren ajanstan uzak durun.)",
              "Teknik düzeltmeleri kim uygulayacak?",
              "İçeriği kim yazacak ve doğruluğunu kim kontrol edecek?",
              "Backlink nasıl alınıyor? (Satın alınan bağlantı ceza riski taşır.)",
              "Yapay zekâ aramaları için ne yapıyorsunuz?",
              "Rapor hangi araçla geliyor ve sıralama verisi ne sıklıkla güncelleniyor?",
            ],
          },
        ],
        offerTitle: "SEO hizmetimiz neleri kapsar",
        offer: [
          { title: "Teknik SEO denetimi", text: "Tarama, dizine ekleme, hız, canonical, hreflang ve yapısal veri hatalarını bulur; geliştirici ekibinizle birlikte düzeltiriz." },
          { title: "Anahtar kelime ve içerik stratejisi", text: "Satın alma niyeti taşıyan aramaları çıkarır, her biri için hangi sayfanın sıralama alacağını belirler, içerik takvimini kurarız." },
          { title: "Yerel SEO", text: "Google Business Profile, harita sonuçları ve konum içeren aramalar için sayfa yapısı." },
          { title: "GEO: yapay zekâ aramalarında görünürlük", text: "llms.txt, schema ve alıntılanabilir içerik ile ChatGPT, Gemini ve Perplexity cevaplarında kaynak gösterilmeyi hedefleriz." },
          { title: "E-ticaret SEO", text: "Kategori ve ürün sayfası yapısı, filtre URL'leri, ürün schema'sı ve site içi arama." },
          { title: "Aylık raporlama", text: "Sıralama, organik trafik ve dönüşümler tek raporda. Neyin işe yaradığını ve sonraki ay ne yapacağımızı yazarız." },
        ],
        casesTitle: "SEO referanslarımız",
        faqTitle: "SEO hakkında sık sorulanlar",
        faq: [
          { q: "SEO ajansı ne iş yapar?", a: "Sitenizin Google'da ve yapay zekâ aramalarında üst sıralarda çıkması için teknik hataları düzeltir, aranan konulara içerik üretir, siteye güven sinyali kazandırır ve sonuçları raporlar." },
          { q: "SEO sonuçları ne zaman görülür?", a: "Teknik düzeltmeler birkaç hafta, yeni içerikler 2 ila 4 ay, rekabetçi kelimelerde kalıcı sıralama 6 ay ve üzeri. Süre sektörün rekabetine ve sitenin başlangıç durumuna bağlıdır." },
          { q: "SEO danışmanlığı ücretleri neye göre belirlenir?", a: "Sitenin büyüklüğüne, hedef kelime sayısına ve rekabetine, içerik üretiminin kapsamına ve teknik uygulamayı kimin yapacağına göre. Ücretsiz ön görüşmede kapsamı netleştirip teklif veriyoruz." },
          { q: "GEO (Generative Engine Optimization) nedir?", a: "Markanızın ChatGPT, Gemini, Perplexity ve Google'ın yapay zekâ özetlerinde kaynak olarak gösterilmesi için yapılan çalışma. Klasik SEO'nun üzerine yapısal veri, llms.txt ve alıntılanabilir içerik ekler." },
          { q: "Backlink satın alıyor musunuz?", a: "Hayır. Satın alınan bağlantılar Google politikalarına aykırıdır ve ceza riski taşır. Otoriteyi dizin kayıtları, basın, partner siteleri ve referans verilecek içerikle kurarız." },
          { q: "Sadece İstanbul'daki firmalarla mı çalışıyorsunuz?", a: "Hayır. İstanbul ve Londra ofislerimizden Türkiye, Birleşik Krallık ve diğer pazarlardaki markalara, Türkçe ve İngilizce siteler için SEO yapıyoruz." },
        ],
        ctaTitle: "Sitenize ücretsiz",
        ctaEm: "SEO ön denetimi",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 3. E-ticaret ajansi                                                 */
  /* ------------------------------------------------------------------ */
  {
    slug: "e-ticaret-ajansi",
    accordionSlug: "e-ticaret",
    serviceType: "E-commerce Marketing",
    keywords: ["e ticaret ajansı", "istanbul e ticaret reklam ajansı", "e ticaret reklam ajansı", "e-ticaret sitesi kurma maliyeti"],
    cases: ["segment", "midground", "local-makers", "risus-heroic", "the-north-fox"],
    content: {
      tr: {
        metaTitle: "E-Ticaret Ajansı | SEO, Shopify, Dijital Pazarlama",
        metaDescription:
          "E-ticaret ajansı: e-ticaret SEO, Shopify ve ikas mağaza yönetimi, Google ve Meta reklamları, dönüşüm optimizasyonu. Segment, Midground ve Local Makers referanslarımız.",
        label: "E-Ticaret Ajansı",
        h1: "E-Ticaret Ajansı",
        h1Em: "SEO, Shopify ve dijital pazarlamayla kârlı sipariş",
        intro: [
          "E-ticarette reklam harcamasını artırmak kolay; kârlı büyümek zor. Ordino'nun e-ticaret ekibi mağazanızı bir bütün olarak ele alır: ölçüm, ürün sayfaları, sepet akışı, reklam ve SEO. Bu sayfada e-ticaret ajansının ne yaptığını, hangi altyapılarla çalıştığımızı, reklam yayına çıkmadan önce neleri kontrol ettiğimizi ve ücretin neye göre belirlendiğini anlatıyoruz.",
          "Segment, Local Makers ve Risus Heroic'in Shopify mağazalarında, Midground'un ikas mağazasında ve The North Fox'ta SEO'yu, e-ticaret yönetimini ve dijital pazarlamayı aynı ekipten yürütüyoruz.",
        ],
        sections: [
          {
            h2: "E-ticarette satışı ve ROAS'ı artıran ajans ne yapar?",
            paragraphs: [
              "Reklam, e-ticaret büyümesinin yalnızca bir parçası. Siparişe giden yolda dört nokta var: reklam tıklaması, ürün sayfası, sepet ve ödeme. Ajansın işi bu dört noktanın hepsinde kaybı bulmak ve azaltmak. Çoğu markada en büyük kayıp reklamda değil, ürün sayfasında ve ödeme adımındadır.",
              "Bu yüzden Ordino'da e-ticaret işi reklam hesabından değil, ölçümden başlar. Meta Pixel ve Conversions API, Google Analytics 4 ve Google Ads dönüşüm takibi doğru kurulmadan hangi kampanyanın kârlı olduğunu bilemezsiniz.",
            ],
          },
          {
            h2: "Hangi e-ticaret markalarıyla çalışıyoruz?",
            paragraphs: [
              "Beş markada SEO, e-ticaret yönetimi ve dijital pazarlamayı birlikte yürütüyoruz. Her birinde sorun ve kurgu farklı:",
            ],
            bullets: [
              "**Segment (Shopify, lüks kadın giyim):** Koleksiyon ve ürün sayfalarının SEO'su, Shopify üzerinden ürün kataloğu ve dönüşüm takibi, Google ve Meta reklamları.",
              "**Midground (ikas, sokak giyimi):** E-ticaret sitesinin tasarımı, SEO ve dijital pazarlama; GSStore x Midground iş birliği koleksiyonunun görünürlüğü.",
              "**Local Makers (Shopify, çok üreticili mağaza):** Kategori, üretici ve ürün sayfaları için arama yapısı; Çukurcuma mağazası için yerel SEO.",
              "**Risus Heroic (Shopify, yavaş moda):** Ürün ve koleksiyon sayfaları; markanın kendi mağazası ile Local Makers'taki koleksiyonunun birbirini desteklemesi.",
              "**The North Fox (el yapımı deri atölyesi):** Atölyenin harita görünürlüğü ile online mağazanın satışı tek planda.",
            ],
          },
          {
            h2: "Trafik var ama sipariş yoksa: dönüşüm oranı optimizasyonu",
            steps: [
              { title: "Ölçümü doğrula", text: "Sipariş sayısı reklam panelinde, GA4'te ve mağaza panelinde aynı mı? Değilse önce bu düzeltilir." },
              { title: "Sepet ve ödeme kaybını bul", text: "Sepete ekleyenlerin yüzde kaçı ödemeyi tamamlıyor? Kargo ücreti sürprizi, zorunlu üyelik ve ödeme seçeneği azlığı en sık üç neden." },
              { title: "Ürün ve kategori sayfasını düzelt", text: "Görsel kalitesi, fiyat ve kargo bilgisinin görünürlüğü, yorumlar, mobil hız. Reklam tıklaması burada ya siparişe döner ya da kaybolur." },
            ],
          },
          {
            h2: "Hangi e-ticaret altyapısıyla çalışıyoruz?",
            paragraphs: [
              "Shopify, ikas, Ticimax, WooCommerce ve özel geliştirilmiş sitelerle çalışıyoruz; Shopify'da Segment, Local Makers ve Risus Heroic, ikas'ta Midground referansımız. Altyapı seçimi markanın pazarına göre değişir: yurt dışına satış yapacaksanız Shopify'ın uygulama ekosistemi ve çoklu pazar desteği öne çıkar; yalnızca Türkiye'ye satış yapan markalar için ikas ve Ticimax gibi yerel altyapılar da iyi bir seçenek. Shopify kurulumu için ayrı bir sayfamız var: Shopify ajansı.",
              "Pazaryerleri (Trendyol, Hepsiburada, Amazon) için reklam ve mağaza yönetimini de kapsama alabiliyoruz.",
            ],
          },
          {
            h2: "Reklamlar yayına çıkmadan önce hangi kontroller yapılır?",
            bullets: [
              "Meta Pixel ve Conversions API çalışıyor ve sipariş değeri doğru geliyor mu?",
              "Google Ads dönüşüm takibi ve Merchant Center ürün feed'i onaylı mı?",
              "GA4 e-ticaret olayları (sepete ekleme, ödeme başlatma, satın alma) kayıtlı mı?",
              "Ürün feed'inde başlık, görsel ve fiyat hataları var mı?",
              "Mobil hız ve ödeme akışı test siparişiyle doğrulandı mı?",
              "Kargo, iade ve ödeme seçenekleri sayfada görünür mü?",
              "Kreatifler platforma göre hazırlandı mı (dikey video, ürün kataloğu, UGC)?",
              "Hedef ROAS ve günlük bütçe markayla yazılı olarak belirlendi mi?",
            ],
          },
          {
            h2: "E-ticaret ajansı ücreti neye göre belirlenir?",
            paragraphs: [
              "Ücret dört şeye göre şekillenir: yönetilen reklam bütçesinin büyüklüğü, kanal sayısı (Google, Meta, TikTok, pazaryerleri), kreatif üretim hacmi (ürün çekimi, video, UGC) ve SEO ile dönüşüm optimizasyonunun kapsama dahil olup olmadığı. Reklam bütçesi ajans ücretinden ayrıdır ve platforma ödenir.",
              "E-ticaret sitesi kurma maliyeti ise ayrı bir konu: altyapı aboneliği, tema ya da özel tasarım, entegrasyonlar ve ürün sayısına göre değişir. Ön görüşmede her ikisini de kapsamıyla birlikte netleştiriyoruz.",
            ],
          },
          {
            h2: "İlk 90 günde ne olur?",
            steps: [
              { title: "1–14. gün", text: "Ölçüm denetimi ve düzeltme, mağaza dönüşüm denetimi, rakip reklam analizi." },
              { title: "15–30. gün", text: "Kampanya yapısı, ürün feed'i, ilk kreatifler. Google Shopping ve Meta katalog reklamları yayına girer." },
              { title: "31–60. gün", text: "Kreatif ve kitle testleri; en düşük maliyetle sipariş getiren kombinasyon bulunur. E-ticaret SEO başlar." },
              { title: "61–90. gün", text: "Kârlı kampanyalara bütçe kaydırılır. Üç aylık rapor ve sonraki çeyrek planı." },
            ],
          },
          {
            h2: "Hangi işi kim yapar?",
            bullets: [
              "**Ordino:** ölçüm kurulumu, reklam yönetimi, kreatif üretimi, SEO, dönüşüm optimizasyonu önerileri, raporlama.",
              "**Marka ekibi:** ürün, fiyat, stok ve kampanya takvimi; kargo ve iade operasyonu; müşteri hizmetleri.",
              "**Altyapı sağlayıcısı:** Shopify, ikas, Ticimax gibi platformların teknik desteği. Entegrasyonları biz kurarız.",
            ],
          },
        ],
        offerTitle: "E-ticaret hizmetlerimiz",
        offer: [
          { title: "Google Shopping ve Performance Max", text: "Merchant Center, ürün feed'i ve Google'ın tüm envanterinde otomatik kampanyalar." },
          { title: "Meta ve TikTok reklamları", text: "Katalog reklamları, Advantage+, dikey video ve UGC kreatifleri." },
          { title: "Ölçüm ve takip", text: "Pixel, Conversions API, GA4 e-ticaret olayları ve Google Ads dönüşüm takibi." },
          { title: "Dönüşüm optimizasyonu", text: "Ürün sayfası, sepet ve ödeme akışında kayıp analizi ve düzeltme." },
          { title: "E-ticaret SEO", text: "Kategori ve ürün sayfası yapısı, ürün schema'sı, site içi arama." },
          { title: "Pazaryeri yönetimi", text: "Trendyol, Hepsiburada ve Amazon mağaza ve reklam yönetimi." },
        ],
        casesTitle: "E-ticaret referanslarımız",
        faqTitle: "E-ticaret ajansı hakkında sık sorulanlar",
        faq: [
          { q: "E-ticaret ajansı ne iş yapar?", a: "Online mağazanın kârlı sipariş almasını sağlar: ölçümü kurar, reklamları yönetir, ürün sayfası ve ödeme akışındaki kayıpları azaltır, SEO ile organik satış getirir ve sonuçları raporlar." },
          { q: "Minimum reklam bütçesi ne olmalı?", a: "Kesin bir alt sınır yok; bütçe, ürün fiyatı ve hedef ROAS'a göre belirlenir. Test döneminde platformun öğrenmesine yetecek sipariş hacmini sağlayacak bir bütçe gerekir. Ön görüşmede markaya özel hesaplıyoruz." },
          { q: "Hangi altyapıyı önerirsiniz?", a: "Yurt dışına satış için Shopify; yalnızca Türkiye için ikas ya da Ticimax da uygun olabilir. Mevcut altyapınızı değiştirmeden de çalışabiliriz." },
          { q: "Pazaryerlerini de yönetiyor musunuz?", a: "Evet. Trendyol, Hepsiburada ve Amazon mağaza ve reklam yönetimini kapsama alabiliyoruz." },
          { q: "E-ticaret sitesi kurma maliyeti ne kadar?", a: "Altyapı aboneliğine, tema ya da özel tasarıma, entegrasyonlara ve ürün sayısına göre değişir. Sabit bir rakam vermek yerine ön görüşmede kapsamı netleştirip teklif veriyoruz." },
        ],
        ctaTitle: "Mağazanıza ücretsiz",
        ctaEm: "dönüşüm ve reklam denetimi",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 4. Shopify ajansi                                                   */
  /* ------------------------------------------------------------------ */
  {
    slug: "shopify-ajansi",
    accordionSlug: "e-ticaret",
    serviceType: "Shopify Store Development",
    keywords: ["shopify ajansı", "shopify kurulum hizmeti", "shopify kurulum ücreti", "shopify türkiye ödeme alma"],
    cases: ["segment", "local-makers", "risus-heroic"],
    content: {
      tr: {
        metaTitle: "Shopify Ajansı | Kurulum, SEO ve Dijital Pazarlama",
        metaDescription:
          "Shopify kurulum hizmeti: mağaza kurulumu, tema, Türkiye'de ödeme alma, Meta Pixel ve Google entegrasyonu, ardından reklam ve SEO ile satış. İstanbul merkezli Shopify ajansı.",
        label: "Shopify Ajansı",
        h1: "Shopify Ajansı",
        h1Em: "Kurulum, SEO ve dijital pazarlama tek ekipte",
        intro: [
          "Shopify mağazası açmak birkaç saat sürer. Satış yapan bir mağaza kurmak ise ödeme altyapısından ürün sayfalarına, reklam takibinden SEO'ya kadar onlarca karar ister. Ordino mağazanızı kurar ve sonra büyütür: aynı ekip hem siteyi hem reklamları yönetir. Bu sayfada Shopify kurulum sürecini, Türkiye'de ödeme alma konusunu, kurulum ücretinin neye göre belirlendiğini ve kurulumdan sonra ne olacağını anlatıyoruz.",
        ],
        sections: [
          {
            h2: "Shopify ajansı ne yapar?",
            paragraphs: [
              "Shopify ajansı mağazayı kurar, satışa hazır hale getirir ve isteğe bağlı olarak büyütür. Kurulum tarafında tema, ürün yapısı, ödeme, kargo, vergi ve yasal sayfalar var. Büyüme tarafında reklam, SEO, e-posta pazarlaması ve dönüşüm optimizasyonu. Ordino'nun farkı ikisini aynı ekipte tutması: mağazayı kuran ekip reklamı da yönettiği için \"site kötü, reklam kötü\" tartışması olmaz.",
            ],
          },
          {
            h2: "Shopify ile Türkiye'de ödeme nasıl alınır?",
            paragraphs: [
              "Türkiye'den satış yapan markaların en sık sorusu bu. Shopify Payments Türkiye'de kullanılamıyor; bu yüzden PayTR, iyzico gibi yerel ödeme sağlayıcıları Shopify'a entegre edilerek kartla ödeme alınıyor. Taksit seçenekleri, 3D Secure ve fatura entegrasyonu bu adımda kurulur. Yurt dışına satış yapacaksanız ek olarak uluslararası ödeme sağlayıcıları ve çoklu para birimi ayarları yapılır.",
              "Ödeme kurulumunu projenin ilk adımı olarak ele alıyoruz, çünkü tema ve ürünler hazır olsa bile ödeme çalışmayan mağaza açılamaz.",
            ],
          },
          {
            h2: "Shopify kurulum ücreti neye göre belirlenir?",
            paragraphs: [
              "Kurulum ücretini belirleyen dört şey var: hazır tema mı özel tasarım mı kullanılacağı, ürün sayısı ve ürün verisinin ne kadar hazır olduğu, entegrasyonlar (ödeme, kargo, muhasebe, pazaryeri) ve başka bir altyapıdan taşıma olup olmadığı. Shopify'ın kendi aylık abonelik ücreti ve uygulama ücretleri ayrıca Shopify'a ödenir.",
              "Sabit bir fiyat yayınlamıyoruz; ön görüşmede ürünlerinize ve ihtiyacınıza bakıp kapsamı ve teklifi netleştiriyoruz.",
            ],
          },
          {
            h2: "Kurulum süreci: hangi adımda ne olur?",
            steps: [
              { title: "Keşif", text: "Ürünler, satış yapılacak ülkeler, ödeme ve kargo ihtiyaçları, mevcut altyapı (varsa taşıma kapsamı)." },
              { title: "Tema ve yapı", text: "Markaya uygun tema seçimi ya da özelleştirme; koleksiyon ve ürün yapısı; mobil uyum." },
              { title: "Ödeme, kargo, yasal", text: "Yerel ödeme sağlayıcısı entegrasyonu, kargo kuralları, vergi, mesafeli satış sözleşmesi ve KVKK sayfaları." },
              { title: "Takip ve test", text: "Meta Pixel, Conversions API, GA4 ve Google Ads dönüşüm takibi; test siparişleriyle doğrulama." },
              { title: "Yayın ve büyüme", text: "Mağaza açılır. İsteğe bağlı olarak reklam, SEO ve e-posta pazarlaması başlar." },
            ],
          },
          {
            h2: "Başka altyapıdan Shopify'a taşınmak",
            paragraphs: [
              "WooCommerce, ikas, Ticimax ya da özel bir siteden Shopify'a geçerken en çok kaybedilen şey SEO'dur: eski URL'ler yönlendirilmezse Google'daki sıralamalar gider. Taşıma planımızda ürün, müşteri ve sipariş verisiyle birlikte URL eşlemesi ve 301 yönlendirmeleri de var.",
            ],
          },
          {
            h2: "Kurulumdan sonra ne olur?",
            paragraphs: [
              "Mağaza açıldığında iş bitmez, başlar. Kurulumdan sonra üç yoldan biri seçilir: markanın ekibi mağazayı kendisi yönetir ve biz yalnızca teknik destek veririz; Ordino reklam ve SEO'yu üstlenir; ya da tam kapsam ile reklam, SEO, içerik, e-posta ve CRM birlikte yürütülür. Segment, Local Makers ve Risus Heroic'in Shopify mağazalarında SEO'yu ve dijital pazarlamayı bu modelle yürütüyoruz.",
            ],
          },
          {
            h2: "Shopify ajansı seçerken sorulacak 5 soru",
            bullets: [
              "Türkiye'de ödeme almayı hangi sağlayıcıyla, kaç mağazada kurdunuz?",
              "Taşımada eski URL'ler ne olacak?",
              "Pixel ve dönüşüm takibini kim kuruyor ve test ediyor?",
              "Kurulumdan sonra reklam ve SEO'yu aynı ekip mi yönetiyor?",
              "Mağaza ve tüm hesaplar benim adıma mı açılıyor?",
            ],
          },
        ],
        offerTitle: "Shopify hizmetlerimiz",
        offer: [
          { title: "Mağaza kurulumu ve tema", text: "Tema seçimi veya özelleştirme, koleksiyon ve ürün yapısı, mobil uyum." },
          { title: "Türkiye'de ödeme alma", text: "PayTR, iyzico gibi sağlayıcıların entegrasyonu; taksit, 3D Secure, fatura." },
          { title: "Takip ve ölçüm", text: "Meta Pixel, Conversions API, GA4 ve Google Ads dönüşüm takibi." },
          { title: "Shopify SEO", text: "Ürün ve koleksiyon sayfalarının başlık, açıklama ve schema yapısı; hız." },
          { title: "Reklam ve büyüme", text: "Google, Meta ve TikTok reklamları; e-posta ve SMS otomasyonları." },
          { title: "Taşıma", text: "WooCommerce, ikas, Ticimax veya özel siteden ürün, müşteri ve URL taşıması." },
        ],
        casesTitle: "Shopify referanslarımız",
        faqTitle: "Shopify hakkında sık sorulanlar",
        faq: [
          { q: "Shopify kurulum ücreti neye göre değişir?", a: "Tema (hazır mı özel mi), ürün sayısı, entegrasyonlar ve taşıma olup olmamasına göre. Shopify'ın aylık abonelik ücreti ayrıca Shopify'a ödenir. Kapsamı ön görüşmede netleştiriyoruz." },
          { q: "Shopify ile Türkiye'de ödeme alınabilir mi?", a: "Evet. Shopify Payments Türkiye'de kullanılamadığı için PayTR, iyzico gibi yerel ödeme sağlayıcıları entegre edilerek kartla ve taksitle ödeme alınır." },
          { q: "Shopify mı, ikas mı, Ticimax mı?", a: "Yurt dışına satış yapacaksanız Shopify öne çıkar. Yalnızca Türkiye'ye satış yapan markalar için yerel altyapılar da uygun olabilir. Ön görüşmede ihtiyacınıza göre öneri veriyoruz." },
          { q: "Kurulum ne kadar sürer?", a: "Ürün verisi hazırsa hazır temalı bir mağaza birkaç hafta içinde açılabilir. Özel tasarım ve taşıma varsa süre uzar. Takvimi keşif aşamasında netleştiriyoruz." },
          { q: "Kurulumdan sonra mağazayı siz mi yönetiyorsunuz?", a: "İsterseniz evet. Reklam yönetimi, SEO, içerik üretimi ve e-posta pazarlamasını da üstlenebiliyoruz; isterseniz yalnızca teknik destek veriyoruz." },
        ],
        ctaTitle: "Shopify mağazanızı",
        ctaEm: "birlikte kuralım",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 5. Sosyal medya ajansi                                              */
  /* ------------------------------------------------------------------ */
  {
    slug: "sosyal-medya-ajansi",
    accordionSlug: "sosyal-medya-yonetimi",
    serviceType: "Social Media Marketing",
    keywords: ["sosyal medya ajansı", "sosyal medya ajansı istanbul", "sosyal medya ajansı fiyatları", "instagram reklam ajansı", "tiktok reklam ajansı"],
    cases: ["yuva-maya", "turkish-technic", "aiata"],
    content: {
      tr: {
        metaTitle: "İstanbul Sosyal Medya Ajansı | İçerik ve Reklam",
        metaDescription:
          "Instagram, TikTok, LinkedIn ve YouTube için içerik üretimi, topluluk yönetimi ve reklam. Yuva Maya lansmanında TikTok ile 8M+ erişim. İstanbul ve Londra merkezli sosyal medya ajansı.",
        label: "Sosyal Medya Ajansı",
        h1: "İstanbul Sosyal Medya Ajansı",
        h1Em: "İçerik, topluluk ve reklam aynı ekipte",
        intro: [
          "Sosyal medya hesaplarını büyütmek düzenli paylaşımdan fazlasını ister: platforma göre üretilmiş içerik, hızlı cevap veren bir topluluk yönetimi ve içeriği doğru kişiye ulaştıran reklam bütçesi. Ordino'da bu üçünü aynı ekip yürütür. Bu sayfada sosyal medya ajansının ne yaptığını, hangi platformdan başlanacağını, sonucun nasıl ölçüldüğünü ve ücretin neye göre belirlendiğini anlatıyoruz.",
        ],
        sections: [
          {
            h2: "Sosyal medya ajansı ne yapar?",
            paragraphs: [
              "Sosyal medya ajansı markanın hesapları için strateji kurar, içerik üretir ve yayınlar, takipçilerle iletişimi yönetir ve reklamlarla içeriği hedef kitleye ulaştırır. Bunların içinde en çok atlanan ikincisi: topluluk yönetimi. Yorumlara ve mesajlara geç cevap veren bir hesap, ne kadar iyi içerik üretirse üretsin güven kaybeder.",
              "Ordino'da sosyal medya işi reklam ekibiyle aynı masada yürür. İçerik üretilirken hangi parçanın reklamla destekleneceği baştan planlanır; organik ve ücretli ayrı ajanslarda olduğunda kaybolan bu bağ, bizde kurgunun merkezinde.",
            ],
          },
          {
            h2: "Hangi platformdan başlamalı?",
            paragraphs: [
              "Her platformda olmak gerekmez; doğru platformda iyi olmak gerekir. Hızlı tüketim ve gıda markaları için TikTok ve Instagram Reels öne çıkıyor: Yuva Maya'nın lansmanında TikTok tek başına 8 milyonun üzerinde erişim getirdi, toplam erişim 20 milyonu aştı. B2B ve kurumsal markalar için LinkedIn: Turkish Technic için 250 binin üzerinde takipçili bir LinkedIn topluluğu ve 100 binin üzerinde newsletter abonesi yönetiyoruz. Lüks ve tasarım markaları için Instagram ve Pinterest; uzun formatlı anlatım için YouTube.",
              "Birden fazla ülkeye hitap eden markalarda hesap yapısı da strateji sorusu. AIATA için ABD, İtalya, İspanya, Fransa ve Türkiye hesaplarını tek bir ana hesapla birlikte, aynı strateji altında yönetiyoruz.",
            ],
          },
          {
            h2: "Sosyal medyanın sonucu nasıl ölçülür?",
            paragraphs: [
              "Takipçi sayısı tek başına bir sonuç değil. Baktığımız rakamlar: erişim ve izlenme (içerik doğru kitleye ulaşıyor mu), etkileşim oranı (kitle içeriği önemsiyor mu), profil ziyareti ve siteye tıklama (ilgi eyleme dönüyor mu) ve reklam tarafında dönüşüm başına maliyet. Aylık raporda bu rakamlar tek tabloda ve her ay \"ne işe yaradı, ne değişiyor\" notuyla gelir.",
            ],
          },
          {
            h2: "Sosyal medya ajansı fiyatları neye göre belirlenir?",
            paragraphs: [
              "Sabit paket fiyatı yayınlamıyoruz, çünkü aylık 8 görsel paylaşan bir hesapla haftada 3 video üreten bir hesabın işi aynı değil. Ücreti belirleyen dört şey:",
            ],
            bullets: [
              "**Platform sayısı:** Tek bir Instagram hesabı mı, dört ülkede beş platform mu.",
              "**Aylık içerik adedi ve formatı:** Görsel, Reels ve TikTok videosu, YouTube içeriği, yapay zekâ destekli video.",
              "**Prodüksiyon:** Çekim gerekiyor mu; ürün, mekân ya da oyuncu içeren çekimler ayrı planlanır.",
              "**Reklam yönetimi ve topluluk yönetimi** kapsama dahil mi. Reklam bütçesi ajans ücretinden ayrıdır ve platforma ödenir.",
            ],
          },
          {
            h2: "İlk 90 günde ne olur?",
            steps: [
              { title: "1–14. gün: Analiz", text: "Mevcut hesaplar, rakipler, kitle ve içerik performansı incelenir. Marka sesi ve görsel dil netleşir." },
              { title: "15–30. gün: Strateji ve takvim", text: "Platform seçimi, içerik formatları, aylık takvim ve ilk kreatifler. Reklam hesapları kurulur." },
              { title: "31–60. gün: Üretim ve test", text: "İçerik yayına girer; hangi format ve mesajın erişim ve etkileşim getirdiği ölçülür. Reklamla desteklenecek içerikler seçilir." },
              { title: "61–90. gün: Ölçekleme", text: "İşe yarayan formatlara ağırlık verilir. Üç aylık rapor ve sonraki çeyrek planı." },
            ],
          },
          {
            h2: "Hangi işi kim yapar?",
            bullets: [
              "**Ordino:** strateji, içerik takvimi, metin ve görsel üretimi, video prodüksiyonu, topluluk yönetimi, reklam yönetimi, raporlama.",
              "**Marka ekibi:** ürün ve kampanya bilgisi, çekim için ürün ve mekân erişimi, onaylar, kriz anlarında karar.",
              "**Üçüncü taraflar:** influencer ve oyuncu anlaşmaları (biz yönetiriz, sözleşme markayla yapılır), platform reklam hesapları (markaya aittir).",
            ],
          },
          {
            h2: "Sosyal medya ajansı seçerken sorulacak 6 soru",
            bullets: [
              "İçeriği kim üretiyor; video ve çekim ekip içinde mi?",
              "Yorum ve mesajlara kim, ne kadar sürede cevap veriyor?",
              "Reklamı aynı ekip mi yönetiyor?",
              "Benim sektörümde hangi markayla çalıştınız, erişim ve etkileşim ne oldu?",
              "Raporda hangi rakamlar var?",
              "Takipçi ya da etkileşim satın alıyor musunuz? (Alan ajanstan uzak durun.)",
            ],
          },
        ],
        offerTitle: "Sosyal medya hizmetlerimiz",
        offer: [
          { title: "İçerik stratejisi ve takvim", text: "Marka sesine ve hedef kitleye göre aylık içerik planı." },
          { title: "Prodüksiyon", text: "Reels, TikTok ve YouTube videoları, fotoğraf çekimi, yapay zekâ destekli video üretimi." },
          { title: "Topluluk yönetimi", text: "Yorum ve mesajlara cevap, kriz anlarında hızlı iletişim." },
          { title: "Instagram ve TikTok reklamları", text: "Meta ve TikTok reklam hesaplarının kurulumu, kreatif testleri, bütçe yönetimi." },
          { title: "LinkedIn ve B2B", text: "Şirket sayfası, newsletter ve LinkedIn Ads ile B2B kitleye erişim." },
          { title: "Çok ülkeli hesap yönetimi", text: "Farklı ülkeler için ayrı hesapların aynı strateji altında yönetimi." },
        ],
        casesTitle: "Sosyal medya referanslarımız",
        faqTitle: "Sosyal medya ajansı hakkında sık sorulanlar",
        faq: [
          { q: "Sosyal medya ajansı ne yapar?", a: "Markanın hesapları için strateji kurar, içerik üretir ve yayınlar, takipçilerle iletişimi yönetir ve reklamlarla içeriği hedef kitleye ulaştırır." },
          { q: "Sosyal medya ajansı fiyatları neye göre belirlenir?", a: "Platform sayısına, aylık içerik adedine ve formatına, prodüksiyon ihtiyacına ve reklam ile topluluk yönetiminin kapsama dahil olup olmadığına göre. Reklam bütçesi ajans ücretinden ayrıdır." },
          { q: "Hangi platformlarda çalışıyorsunuz?", a: "Instagram, TikTok, LinkedIn, YouTube, X, Facebook ve Pinterest. Hangi platformun sizin için önemli olduğunu ön görüşmede birlikte belirliyoruz." },
          { q: "Yurt dışındaki hesapları da yönetebiliyor musunuz?", a: "Evet. AIATA için ABD, İtalya, İspanya, Fransa ve Türkiye hesaplarını aynı strateji altında yönetiyoruz." },
          { q: "Influencer iş birliklerini de yönetiyor musunuz?", a: "Evet. Influencer seçimi, brief, içerik onayı ve ölçümü kapsama alınabilir; sözleşme markayla influencer arasında yapılır." },
        ],
        ctaTitle: "Hesaplarınızı",
        ctaEm: "birlikte büyütelim",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 6. Google Ads ajansi                                                */
  /* ------------------------------------------------------------------ */
  {
    slug: "google-ads-ajansi",
    accordionSlug: "medya-reklam",
    serviceType: "Pay-per-click Advertising",
    keywords: ["google reklam ajansı istanbul", "google ads yönetimi", "google ads yönetimi fiyat", "google ads danışmanı", "google ads ajansı"],
    cases: ["turizm-bakanligi", "gobritanya", "segment"],
    content: {
      tr: {
        metaTitle: "Google Ads Ajansı İstanbul | Yönetim ve Danışmanlık",
        metaDescription:
          "Google Ads yönetimi: arama, Performance Max, YouTube ve dönüşüm takibi. Türkiye Bursları kampanyasında 200.000+ başvuru. İstanbul ve Londra'dan çalışan Google Partner ajans.",
        label: "Google Ads Ajansı",
        h1: "Google Ads Ajansı",
        h1Em: "Arama, Shopping, YouTube ve Performance Max yönetimi",
        intro: [
          "Google Ads'te bütçenin büyük kısmı genellikle üç yere gider: yanlış aramalara, eksik dönüşüm takibine ve test edilmemiş reklamlara. Ordino hesabınızı bu üç noktadan başlayarak kurar ya da devralır. Bu sayfada Google Ads yönetiminin ne kapsadığını, hesabınızda neye baktığımızı, ücretin neye göre belirlendiğini ve ilk 90 günde ne olacağını anlatıyoruz.",
          "Türkiye Bursları için yürüttüğümüz Google ve Meta kampanyaları programın tarihindeki en yüksek başvuru sayısına ulaştı: 200.000'in üzerinde. GoBritanya için Google ve Meta reklamlarını web sitesi ve SEO ile birlikte yönetiyor, aylık 1.000'in üzerinde müşteri dönüşümü alıyoruz.",
        ],
        sections: [
          {
            h2: "Google Ads yönetimi neleri kapsar?",
            paragraphs: [
              "Google Ads yönetimi reklam metni yazmaktan ibaret değil. Kapsam şu: hesap ve kampanya yapısı, anahtar kelime ve negatif kelime listeleri, teklif stratejisi, reklam metinleri ve varlıkları, landing page uyumu, dönüşüm takibi ve bütçe dağılımı. Bunların hepsi her hafta kontrol edilir; ay sonunda hangi aramanın kaça lead ya da satış getirdiği raporlanır.",
              "Arama kampanyalarının yanında Performance Max, YouTube, Display ve Shopping da aynı hesapta yönetilir. Hangi kampanya türünün kullanılacağı markanın satış döngüsüne göre belirlenir.",
            ],
          },
          {
            h2: "Reklam hesabı denetiminde neye bakıyoruz?",
            paragraphs: [
              "Mevcut bir hesabı devraldığımızda ilk iş denetim. Boşa giden harcamayı bulmak için şunlara bakıyoruz:",
            ],
            bullets: [
              "Dönüşüm takibi doğru mu, çift sayım ya da eksik sayım var mı?",
              "Arama terimleri raporunda alakasız aramalara ne kadar harcanmış?",
              "Negatif kelime listesi var mı, güncel mi?",
              "Kampanya yapısı hedefe uygun mu; marka aramaları ile genel aramalar ayrılmış mı?",
              "Reklam metinleri test edilmiş mi; varlıklar (site bağlantıları, açıklamalar) tam mı?",
              "Landing page reklamla uyumlu ve mobilde hızlı mı?",
              "Teklif stratejisi hesaptaki dönüşüm hacmine uygun mu?",
              "Bütçe, en iyi sonuç veren kampanyalarda mı?",
            ],
          },
          {
            h2: "Google Ads'ten ne zaman sonuç alınır?",
            paragraphs: [
              "Arama kampanyaları yayına girdiği gün trafik getirir; bu yüzden Google Ads hızlı sonuç isteyen markalar için ilk kanal. Ancak kampanyanın öğrenme döneminden çıkıp lead ya da satış maliyetinin oturması genellikle 2 ila 6 hafta sürer. Bu dönemde bütçeyi sık değiştirmek öğrenmeyi sıfırlar; sabır ilk ayın en önemli kuralı.",
            ],
          },
          {
            h2: "Google Ads yönetimi fiyatı neye göre belirlenir?",
            paragraphs: [
              "Ajans ücretini belirleyen dört şey var: kampanya ve hesap sayısı, yönetilen aylık reklam bütçesi (bütçe büyüdükçe yönetim ve optimizasyon işi de büyür), kreatif ve landing page işlerinin kapsama dahil olup olmadığı ve CRM entegrasyonu gibi ek kurulumlar. Reklam bütçesi doğrudan Google'a ödenir ve ajans ücretinden ayrıdır.",
              "Sabit fiyat listesi yayınlamıyoruz; ücretsiz hesap denetiminden sonra kapsamı ve teklifi netleştiriyoruz.",
            ],
          },
          {
            h2: "İlk 90 günde ne olur?",
            steps: [
              { title: "1–14. gün: Denetim ve takip", text: "Hesap denetimi; GA4, Google Tag Manager ve varsa CRM (HubSpot vb.) ile dönüşüm takibinin kurulması veya düzeltilmesi." },
              { title: "15–30. gün: Kurulum", text: "Kampanya yapısı, anahtar kelimeler, negatifler, reklam metinleri ve varlıklar. Landing page önerileri." },
              { title: "31–60. gün: Test", text: "Kelime, reklam metni ve hedefleme testleri. Arama terimleri haftalık temizlenir." },
              { title: "61–90. gün: Ölçekleme", text: "Lead ya da satış maliyeti hedefte kaldıkça bütçe büyütülür; Performance Max ve YouTube eklenir." },
            ],
          },
          {
            h2: "Hangi işi kim yapar?",
            bullets: [
              "**Ordino:** hesap yapısı, kampanya yönetimi, reklam metinleri, dönüşüm takibi kurulumu, landing page önerileri, haftalık optimizasyon, aylık rapor.",
              "**Marka ekibi:** teklif ve kampanya bilgisi, lead'lere satış ekibinin dönüş hızı, landing page değişikliklerinin onayı.",
              "**Google:** reklam bütçesi doğrudan Google'a ödenir; hesap markanın adına açılır ve markaya aittir.",
            ],
          },
          {
            h2: "Google Ads ajansı seçerken sorulacak 5 soru",
            bullets: [
              "Hesap benim adıma mı açılacak ve iş birliği bitince bende mi kalacak?",
              "Dönüşüm takibini kim kuruyor ve nasıl doğruluyor?",
              "Haftada kaç kez hesaba bakılıyor; arama terimleri ne sıklıkla temizleniyor?",
              "Raporda lead ya da satış başına maliyet var mı?",
              "Google Partner misiniz?",
            ],
          },
        ],
        offerTitle: "Google Ads yönetimi kapsamı",
        offer: [
          { title: "Hesap kurulumu ve denetimi", text: "Kampanya yapısı, anahtar kelimeler, negatif kelimeler ve bütçe dağılımı." },
          { title: "Dönüşüm takibi", text: "GA4, Google Tag Manager ve CRM'den gelen satış ve lead verisinin Google Ads'e aktarılması." },
          { title: "Arama ve Performance Max", text: "Satın alma niyeti yüksek aramalar ve Google'ın tüm envanterinde otomatik kampanyalar." },
          { title: "YouTube reklamları", text: "Video kampanyaları ve bu kampanyalar için kreatif üretimi." },
          { title: "Landing page ve dönüşüm optimizasyonu", text: "Reklamın gittiği sayfanın hızını ve dönüşüm oranını iyileştirme." },
          { title: "Raporlama", text: "Harcama, lead maliyeti ve gelir; her hafta kısa güncelleme, her ay detaylı rapor." },
        ],
        casesTitle: "Reklam referanslarımız",
        faqTitle: "Google Ads hakkında sık sorulanlar",
        faq: [
          { q: "Google Ads yönetimi fiyatı neye göre belirlenir?", a: "Kampanya sayısına, yönetilecek reklam bütçesine ve kreatif ile landing page işlerinin kapsama dahil olup olmadığına göre. Reklam bütçesi doğrudan Google'a ödenir ve ajans ücretinden ayrıdır." },
          { q: "Google Ads'ten ne zaman sonuç alınır?", a: "Arama kampanyaları yayına girdiği gün trafik getirir. Öğrenme döneminden çıkıp maliyetlerin oturması genellikle 2 ila 6 hafta sürer." },
          { q: "Mevcut Google Ads hesabımı devralabilir misiniz?", a: "Evet. Hesap geçmişini koruyarak devralıyor, ilk iş olarak denetim yapıp öncelikli düzeltmeleri sizinle paylaşıyoruz." },
          { q: "Google Ads ile birlikte Meta ve TikTok reklamlarını da yönetiyor musunuz?", a: "Evet. Google, Meta, TikTok, LinkedIn ve X reklamlarını tek ekipten yönetiyoruz; bütçeyi en iyi sonuç veren kanala göre dağıtıyoruz." },
          { q: "Google Ads danışmanlığı ile yönetim arasındaki fark ne?", a: "Danışmanlıkta hesabı markanın ekibi yönetir, biz denetim ve yön veririz. Yönetimde hesabı günlük olarak biz işletiriz. İkisini de sunuyoruz." },
        ],
        ctaTitle: "Google Ads hesabınıza",
        ctaEm: "ücretsiz denetim",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 7. Kurumsal SEO ajansi                                              */
  /* ------------------------------------------------------------------ */
  {
    slug: "kurumsal-seo-ajansi",
    accordionSlug: "seo-organik-buyume",
    serviceType: "Enterprise SEO",
    keywords: ["kurumsal seo ajansı", "kurumsal seo", "kurumsal seo hizmeti"],
    cases: ["marie-claire", "fortune", "turkish-technic", "aiata"],
    content: {
      tr: {
        metaTitle: "Kurumsal SEO Ajansı | Büyük Siteler İçin SEO",
        metaDescription:
          "Kurumsal SEO: binlerce sayfalı siteler, çok dilli yapılar, IT ve pazarlama ekipleriyle birlikte yürütülen SEO programları. Marie Claire, Fortune ve Turkish Technic referanslarımız.",
        label: "Kurumsal SEO Ajansı",
        h1: "Kurumsal SEO Ajansı",
        h1Em: "Büyük siteler, çok paydaşlı ekipler, ölçülebilir program",
        intro: [
          "Kurumsal SEO, küçük bir sitenin SEO'sundan ölçek olarak değil, işleyiş olarak farklıdır. Binlerce sayfa, birden fazla dil, ayrı IT ve pazarlama ekipleri, onay süreçleri ve hukuk departmanı işin içine girer. Ordino'nun kurumsal SEO programı bu gerçeğe göre kurulmuştur: teknik şartname yazar, geliştirici ekibin sprint'ine girer, içeriği marka ve hukuk onayından geçirir, sonucu yönetime raporlar.",
          "Marie Claire ve Fortune Türkiye gibi yüksek trafikli yayıncılar, Turkish Technic gibi global B2B markalar ve AIATA gibi çok ülkeli hesaplar için bu programı yürütüyoruz.",
        ],
        sections: [
          {
            h2: "Kurumsal SEO ile standart SEO arasındaki fark ne?",
            paragraphs: [
              "Üç fark var. Birincisi ölçek: binlerce sayfada tek tek sayfa düzeltmek yerine şablon ve kural düzeyinde çalışılır; bir şablon değişikliği binlerce sayfayı aynı anda düzeltir. İkincisi paydaş sayısı: SEO önerisi geliştirici, içerik ekibi, marka ve hukuk onayından geçer; ajansın işi öneriyi her ekibin diline çevirmektir. Üçüncüsü risk: büyük bir sitede yanlış bir canonical ya da robots kuralı milyonlarca gösterimi bir gecede götürür; her değişiklik önce test ortamında doğrulanır.",
            ],
          },
          {
            h2: "Kurumsal SEO programı neleri kapsar?",
            bullets: [
              "**Teknik denetim ve şartname:** Tarama bütçesi, dizin yönetimi, canonical ve hreflang, site hızı, yapısal veri. Çıktı, geliştirici ekibin doğrudan uygulayabileceği bir şartname.",
              "**Bilgi mimarisi:** Kategori, alt kategori ve içerik sayfalarının hiyerarşisi; hangi aramanın hangi sayfaya karşılık geldiği.",
              "**İçerik programı:** Aylık üretim planı, editoryal kurallar, yazar ve uzman imzaları (E-E-A-T).",
              "**Çok dilli ve çok ülkeli yapı:** hreflang, ülkeye göre içerik ve dizin kayıtları. AIATA için ABD, İtalya, İspanya, Fransa ve Türkiye hesaplarında bu yapıyı yönetiyoruz.",
              "**GEO:** Yapay zekâ aramalarında markanın kaynak gösterilmesi için llms.txt, schema ve alıntılanabilir içerik.",
              "**Yönetim raporu:** Organik trafik, sıralama ve dönüşümün iş hedefleriyle ilişkisi; aylık ve çeyreklik.",
            ],
          },
          {
            h2: "Yayıncılarda SEO nasıl işler?",
            paragraphs: [
              "Yayıncılıkta rekabet her gün yeniden başlar: aynı haber onlarca sitede aynı saatte yayınlanır. Marie Claire ve Fortune Türkiye için yürüttüğümüz programda teknik altyapı, haber ve dergi içeriğinin yapısal verisi, kategori sayfalarının otoritesi ve yapay zekâ ile sosyal medya aramalarında görünürlük (AI SEO ve sosyal medya SEO'su) birlikte ele alınıyor. Fortune için ekonomi ve iş haberleri kategorisinde organik otorite artışı bu programın sonucu.",
            ],
          },
          {
            h2: "Kurumsal SEO ajansı ücreti neye göre belirlenir?",
            paragraphs: [
              "Kurumsal programlarda ücret proje değil, program bazında belirlenir. Belirleyen unsurlar: sitenin sayfa sayısı ve teknik karmaşıklığı, dil ve ülke sayısı, aylık içerik üretim hacmi, uygulamanın kimin tarafından yapılacağı (markanın geliştirici ekibi ya da Ordino'nun web ekibi) ve raporlama ile toplantı sıklığı. Sabit fiyat listesi yayınlamıyoruz; denetimden sonra kapsam ve teklif netleşir.",
            ],
          },
          {
            h2: "İlk 90 günde ne olur?",
            steps: [
              { title: "1–30. gün: Denetim ve şartname", text: "Teknik tarama, log analizi, dizin durumu, rakipler. Geliştirici ekip için öncelikli şartname; içerik ekibi için editoryal kurallar." },
              { title: "31–60. gün: Uygulama ve mimari", text: "Teknik düzeltmeler sprint'e girer. Bilgi mimarisi ve kelime haritası onaylanır. İlk içerikler yayına girer." },
              { title: "61–90. gün: Ölçüm ve program", text: "Sıralamalar günlük takip edilir. İlk çeyrek raporu ve 12 aylık program yönetime sunulur." },
            ],
          },
          {
            h2: "Hangi işi kim yapar?",
            bullets: [
              "**Ordino:** denetim, şartname, bilgi mimarisi, içerik planı ve üretimi, GEO, raporlama, paydaş toplantıları.",
              "**Geliştirici ekip (marka ya da Ordino web ekibi):** teknik şartnamenin uygulanması, test ortamında doğrulama.",
              "**Marka ve hukuk:** içerik onayı, marka dili, yasal kısıtlar.",
            ],
          },
          {
            h2: "Kurumsal SEO ajansı seçerken sorulacak 5 soru",
            bullets: [
              "Şartnameyi geliştirici ekibimizin diliyle mi yazıyorsunuz, yoksa genel öneri listesi mi?",
              "Çok dilli ve çok ülkeli sitede hangi markayla çalıştınız?",
              "Değişiklikler test ortamında nasıl doğrulanıyor?",
              "Yönetime hangi rapor gidiyor?",
              "Yayıncı ya da B2B gibi bizim sektörümüzde referansınız var mı?",
            ],
          },
        ],
        offerTitle: "Kurumsal SEO hizmetlerimiz",
        offer: [
          { title: "Teknik SEO ve şartname", text: "Tarama bütçesi, dizin yönetimi, hız, yapısal veri; geliştirici için uygulanabilir şartname." },
          { title: "Bilgi mimarisi", text: "Sayfa hiyerarşisi ve arama-sayfa eşlemesi." },
          { title: "İçerik programı", text: "Editoryal kurallar, aylık üretim, yazar imzaları." },
          { title: "Çok dilli SEO", text: "hreflang, ülkeye göre içerik ve dizin kayıtları." },
          { title: "GEO", text: "Yapay zekâ aramalarında görünürlük." },
          { title: "Yönetim raporlaması", text: "Aylık ve çeyreklik iş etkisi raporu." },
        ],
        casesTitle: "Kurumsal referanslarımız",
        faqTitle: "Kurumsal SEO hakkında sık sorulanlar",
        faq: [
          { q: "Kurumsal SEO nedir?", a: "Büyük, çok sayfalı ve çok paydaşlı siteler için şablon ve kural düzeyinde yürütülen, geliştirici, içerik, marka ve hukuk ekipleriyle koordineli SEO programıdır." },
          { q: "Kendi geliştirici ekibimiz var; siz ne yapıyorsunuz?", a: "Şartnameyi yazıyor, önceliklendiriyor, sprint planlamasına katılıyor ve uygulamayı test ortamında doğruluyoruz. Ekibiniz yoksa uygulamayı Ordino'nun web ekibi yapar." },
          { q: "Çok dilli sitelerde çalışıyor musunuz?", a: "Evet. hreflang yapısı, ülkeye göre içerik ve dizin kayıtlarını yönetiyoruz; AIATA için beş ülkede bu yapıyı yürütüyoruz." },
          { q: "Kurumsal SEO ajansı ücreti nasıl belirlenir?", a: "Program bazında: sayfa sayısı, dil ve ülke sayısı, içerik hacmi, uygulamayı kimin yapacağı ve raporlama sıklığına göre. Denetimden sonra kapsam ve teklif netleşir." },
        ],
        ctaTitle: "Kurumsal siteniz için",
        ctaEm: "SEO program görüşmesi",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 8. E-ticaret SEO ajansi                                             */
  /* ------------------------------------------------------------------ */
  {
    slug: "e-ticaret-seo-ajansi",
    accordionSlug: "seo-organik-buyume",
    serviceType: "E-commerce SEO",
    keywords: ["e ticaret seo ajansı", "e-ticaret seo", "shopify seo", "ikas seo ajansı", "ticimax seo ajansı"],
    cases: ["segment", "midground", "local-makers", "risus-heroic", "the-north-fox"],
    content: {
      tr: {
        metaTitle: "E-Ticaret SEO Ajansı | Shopify ve ikas İçin SEO",
        metaDescription:
          "E-ticaret SEO: kategori ve ürün sayfası yapısı, ürün schema'sı, filtre URL'leri, site hızı. Shopify, ikas, Ticimax ve WooCommerce mağazaları için organik satış.",
        label: "E-Ticaret SEO Ajansı",
        h1: "E-Ticaret SEO Ajansı",
        h1Em: "Shopify ve ikas mağazalarında reklamsız gelen sipariş",
        intro: [
          "E-ticarette SEO'nun ölçüsü trafik değil, organik aramadan gelen sipariştir. Kategori sayfanız \"kadın palto\" aramasında çıkıyorsa her ay reklam ödemeden sipariş alırsınız; çıkmıyorsa o aramayı her seferinde satın alırsınız. Ordino'nun e-ticaret SEO ekibi Shopify, ikas, Ticimax ve WooCommerce mağazaları için bu sayfaları kurar.",
          "Segment, Local Makers ve Risus Heroic'in Shopify mağazaları ile Midground'un ikas mağazası için yürüttüğümüz çalışmalar bu sayfanın referansları.",
        ],
        sections: [
          {
            h2: "E-ticaret SEO'su neden farklı?",
            paragraphs: [
              "Üç nedenle. Birincisi sayfa sayısı: ürün ve filtre kombinasyonları binlerce URL üretir; hangisinin dizine gireceğine karar vermezseniz Google sizin yerinize karar verir ve genellikle yanlış karar verir. İkincisi tekrar eden içerik: aynı ürün birden fazla kategoride, farklı renk ve bedende ayrı URL'lerde yaşar; canonical yapısı kurulmazsa sayfalar birbiriyle yarışır. Üçüncüsü altyapı: Shopify, ikas ve Ticimax'ın her birinin URL, koleksiyon ve schema davranışı farklıdır; SEO planı altyapıya göre yazılır.",
            ],
          },
          {
            h2: "Hangi sayfa hangi aramayı yakalar?",
            bullets: [
              "**Kategori ve koleksiyon sayfaları:** \"kadın palto\", \"el yapımı seramik\" gibi genel ürün aramaları. En çok organik sipariş buradan gelir; en çok ihmal edilen sayfalar da bunlardır.",
              "**Ürün sayfaları:** Ürün adı ve model aramaları. Ürün schema'sı (fiyat, stok, puan) ile Google'da zengin sonuç alır.",
              "**Marka ve üretici sayfaları:** Çok markalı mağazalarda marka aramaları. Local Makers'ta üretici sayfaları bu rolü üstleniyor.",
              "**Rehber içerikler:** \"Palto nasıl seçilir\" gibi araştırma aramaları; kategori sayfasına iç link verir.",
            ],
          },
          {
            h2: "Shopify, ikas ve Ticimax'ta SEO nasıl yapılır?",
            paragraphs: [
              "Shopify'da koleksiyon ve ürün sayfalarının başlık ve açıklamaları tema düzeyinde yönetilir; filtre URL'leri ve etiket sayfaları dizin şişmesine yol açar, kontrol altına alınır; ürün schema'sı çoğu temada eksiktir, eklenir. ikas ve Ticimax'ta kategori yapısı ve URL kuralları panelden yönetilir; Midground'un ikas mağazasını biz tasarladık ve SEO'sunu yürütüyoruz. WooCommerce'de ise eklenti ve sunucu hızı başlı başına bir iş. Hangi altyapıdaysanız plan ona göre yazılır.",
            ],
          },
          {
            h2: "E-ticaret SEO'sunun sonucu nasıl ölçülür?",
            paragraphs: [
              "Organik oturumdan çok, organik aramadan gelen sipariş sayısı ve gelir. GA4'te organik kanalın e-ticaret dönüşümü, Search Console'da kategori sayfalarının tıklama ve sıralama değişimi ve ürün schema'sının zengin sonuç kazanımı. Aylık raporda bu üçü tek tabloda gelir.",
            ],
          },
          {
            h2: "E-ticaret SEO ajansı ücreti neye göre belirlenir?",
            paragraphs: [
              "Ürün ve kategori sayısına, altyapıya (tema düzeyinde değişiklik gerekip gerekmediğine), aylık içerik üretimine ve uygulamayı kimin yapacağına göre. Sabit fiyat listesi yok; mağaza denetiminden sonra kapsam ve teklif netleşir.",
            ],
          },
          {
            h2: "İlk 90 günde ne olur?",
            steps: [
              { title: "1–14. gün: Mağaza denetimi", text: "Dizin durumu, tekrar eden URL'ler, canonical, hız, schema. Kategori sayfalarının mevcut sıralamaları." },
              { title: "15–30. gün: Yapı", text: "Kategori hiyerarşisi ve arama-sayfa eşlemesi; filtre ve etiket kuralları; başlık ve açıklama şablonları." },
              { title: "31–60. gün: Uygulama", text: "Tema ve panel düzeyinde düzeltmeler, ürün schema'sı, kategori açıklamaları, iç linkler." },
              { title: "61–90. gün: İçerik ve ölçüm", text: "Rehber içerikler; organik siparişin aylık takibi; sonraki çeyrek planı." },
            ],
          },
          {
            h2: "Hangi işi kim yapar?",
            bullets: [
              "**Ordino:** denetim, yapı, şablonlar, schema, içerik, raporlama; gerekirse tema düzeyinde uygulama.",
              "**Marka ekibi:** ürün verisi (başlık, açıklama, görsel kalitesi), stok ve fiyat güncelliği, kampanya takvimi.",
              "**Altyapı sağlayıcısı:** platforma özel kısıtlar ve destek.",
            ],
          },
        ],
        offerTitle: "E-ticaret SEO hizmetlerimiz",
        offer: [
          { title: "Mağaza teknik denetimi", text: "Dizin şişmesi, canonical, hız, tarama bütçesi." },
          { title: "Kategori ve koleksiyon yapısı", text: "Hiyerarşi, başlık ve açıklama şablonları, kategori metinleri." },
          { title: "Ürün schema'sı", text: "Fiyat, stok, puan ve varyant verisi ile zengin sonuçlar." },
          { title: "Filtre ve etiket yönetimi", text: "Hangi kombinasyon dizine girer, hangisi girmez." },
          { title: "Rehber içerik", text: "Araştırma aramaları için içerik ve iç link yapısı." },
          { title: "Altyapı taşıma SEO'su", text: "Platform değişiminde URL eşleme ve 301 yönlendirmeleri." },
        ],
        casesTitle: "E-ticaret SEO referanslarımız",
        faqTitle: "E-ticaret SEO hakkında sık sorulanlar",
        faq: [
          { q: "Shopify SEO için ayrı bir çalışma gerekir mi?", a: "Evet. Shopify'ın koleksiyon, etiket ve filtre URL yapısı dizin şişmesine ve tekrar eden içeriğe yol açar; tema düzeyinde başlık, açıklama ve ürün schema'sı düzenlenmesi gerekir." },
          { q: "ikas ve Ticimax mağazalarında çalışıyor musunuz?", a: "Evet. Her iki altyapının kategori ve URL yönetimini biliyoruz; platforma özel SEO ayarlarını panelden ve gerekirse tema düzeyinde yapıyoruz." },
          { q: "Kaç ürünlük mağazalarla çalışıyorsunuz?", a: "Birkaç yüz üründen on binlerce ürüne. Ürün sayısı arttıkça iş tek tek sayfadan şablon ve kural düzeyine kayar." },
          { q: "E-ticaret SEO sonuçları ne zaman görülür?", a: "Teknik düzeltmeler birkaç hafta içinde dizin durumunu düzeltir; kategori sayfalarında sıralama 2 ila 4 ay, rekabetçi kategorilerde 6 ay ve üzeri sürer." },
          { q: "Reklamla birlikte yürütülebilir mi?", a: "Evet, önerimiz de bu. Reklam hangi kategorinin sattığını hızlı gösterir, SEO o kategoride reklam maliyetini zamanla düşürür. Segment için ikisini aynı ekipten yürütüyoruz." },
        ],
        ctaTitle: "Mağazanıza ücretsiz",
        ctaEm: "e-ticaret SEO denetimi",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* 9. Sisli SEO ajansi (bolge sayfasi)                                 */
  /* ------------------------------------------------------------------ */
  {
    slug: "sisli-seo-ajansi",
    base: "bolgeler",
    accordionSlug: "seo-organik-buyume",
    serviceType: "Local SEO",
    keywords: ["şişli seo ajansı", "şişli dijital ajans", "şişli reklam ajansı"],
    cases: ["marie-claire", "segment", "the-north-fox"],
    content: {
      tr: {
        metaTitle: "Şişli SEO Ajansı | Esentepe'deki Ofisimizden SEO",
        metaDescription:
          "Şişli SEO ajansı: ofisimiz Esentepe, Ferko Signature'da. Şişli, Levent ve Maslak'taki firmalar için yerel SEO, kurumsal SEO ve e-ticaret SEO. Yüz yüze toplantı için yakındayız.",
        label: "Şişli SEO Ajansı",
        h1: "Şişli SEO Ajansı",
        h1Em: "Ofisimiz Esentepe'de; yüz yüze çalışmak için yakındayız",
        intro: [
          "Ordino'nun İstanbul ofisi Şişli Esentepe'de, Büyükdere Caddesi üzerindeki Ferko Signature'da. Levent, Maslak ve Mecidiyeköy'deki plazalarda yerleşik kurumsal markalar, Nişantaşı ve Osmanbey'deki moda ve perakende markaları ve Şişli'nin sağlık, hukuk ve eğitim gibi yerel hizmet sektörleri için SEO yapıyoruz. Bu sayfa, Şişli'de SEO ajansı arayan bir firmanın soracağı soruları cevaplamak için yazıldı.",
          "Aynı ekibin yürüttüğü kurumsal SEO ve e-ticaret SEO programlarının ayrıntıları kendi sayfalarında; burada Şişli'ye özgü olan kısmı anlatıyoruz.",
        ],
        sections: [
          {
            h2: "Şişli'de SEO neden farklı bir plan ister?",
            paragraphs: [
              "Şişli, Türkiye'nin en yüksek ofis yoğunluğuna sahip ilçelerinden biri. Bu iki şey anlamına gelir. Birincisi, \"Şişli avukat\", \"Nişantaşı diş kliniği\", \"Mecidiyeköy muhasebe\" gibi konum içeren aramalarda rekabet ilçe değil semt düzeyinde kurulur; Google harita sonuçları ve Google Business Profile yorumları organik listeden önce gelir. İkincisi, ilçedeki kurumsal markaların çoğu ulusal ve uluslararası arama yapar; onların SEO'su yerel değil kurumsal SEO programıdır. İlk görüşmede hangisine girdiğinizi birlikte belirleriz.",
            ],
          },
          {
            h2: "Şişli'deki hizmet firmaları için yerel SEO neleri kapsar?",
            bullets: [
              "**Google Business Profile:** Kategori, hizmet listesi, fotoğraf, yorum toplama ve yorumlara cevap. Harita sıralamasında en belirleyici unsur.",
              "**Semt sayfaları (gerektiğinde):** Birden fazla semtte şubesi olan firmalar için her şube ve semt için gerçek içerikli ayrı sayfa; şablondan çoğaltılmış sayfalar değil.",
              "**Yerel yapısal veri:** LocalBusiness schema, adres ve çalışma saatleri, hizmet bölgeleri.",
              "**Yerel dizinler ve atıflar:** Firmanın ad, adres ve telefon bilgisinin dizinlerde tutarlı olması.",
            ],
          },
          {
            h2: "Nişantaşı ve Osmanbey'deki moda ve perakende markaları için",
            paragraphs: [
              "Şişli'nin moda ve perakende markaları için iş yerel SEO'dan çok e-ticaret SEO'sudur: mağazanın Google haritada görünmesi önemli, ama satış online mağazadan gelir. Lüks kadın giyim markası Segment için Shopify mağazasının SEO'sunu ve reklamlarını bu mantıkla yürütüyoruz. Ayrıntılar e-ticaret SEO sayfasında.",
            ],
          },
          {
            h2: "Levent ve Maslak'taki kurumsal markalar için",
            paragraphs: [
              "Plazalardaki kurumsal markalar için SEO, binlerce sayfalı siteler, çok dilli yapılar ve IT ile pazarlama ekipleri arasında yürüyen bir program. Marie Claire ve Fortune Türkiye gibi yayıncılar ve Turkish Technic gibi B2B markalar için bu programı yürütüyoruz. Ayrıntılar kurumsal SEO sayfasında.",
            ],
          },
          {
            h2: "Yüz yüze çalışmak mümkün mü?",
            paragraphs: [
              "Evet. Ofisimiz Esentepe'de olduğu için Şişli, Levent, Maslak ve Beşiktaş'taki markalarla düzenli yüz yüze toplantı yapıyoruz; başlangıç çalıştayı ve çeyreklik değerlendirmeleri genellikle ofiste ya da sizin ofisinizde yapıyoruz. Haftalık takip online.",
            ],
          },
          {
            h2: "SEO ajansı ücreti neye göre belirlenir?",
            paragraphs: [
              "Yerel bir hizmet firması, bir e-ticaret mağazası ve bir kurumsal site için kapsam çok farklı olduğundan sabit fiyat listesi yayınlamıyoruz. Ücret; sitenin büyüklüğüne, hedef aramaların rekabetine, içerik üretim hacmine ve uygulamayı kimin yapacağına göre belirlenir. Ücretsiz ön denetimden sonra teklif verilir.",
            ],
          },
        ],
        offerTitle: "Şişli'den sunduğumuz SEO hizmetleri",
        offer: [
          { title: "Yerel SEO", text: "Google Business Profile, harita sıralaması, semt aramaları." },
          { title: "Kurumsal SEO", text: "Büyük siteler ve çok paydaşlı ekipler için program." },
          { title: "E-ticaret SEO", text: "Shopify, ikas, Ticimax ve WooCommerce mağazaları." },
          { title: "GEO", text: "Yapay zekâ aramalarında görünürlük." },
          { title: "İçerik", text: "Aranan sorulara cevap veren sayfa ve yazılar." },
          { title: "Reklam ile entegrasyon", text: "Google Ads ve SEO'nun tek plandan yönetimi." },
        ],
        casesTitle: "Referanslarımızdan",
        faqTitle: "Şişli SEO ajansı hakkında sık sorulanlar",
        faq: [
          { q: "Ofisiniz nerede?", a: "Ferko Signature, Büyükdere Caddesi No:175, Esentepe, Şişli. Metrobüs Zincirlikuyu ve metro Gayrettepe durağına yürüme mesafesinde." },
          { q: "Sadece Şişli'deki firmalarla mı çalışıyorsunuz?", a: "Hayır. İstanbul ve Londra ofislerimizden Türkiye ve Birleşik Krallık'taki markalara hizmet veriyoruz. Şişli'deki markalarla yüz yüze çalışma kolaylığımız var." },
          { q: "Harita sonuçlarında çıkmak için ne gerekiyor?", a: "Doğru kategori ve bilgilerle kurulmuş bir Google Business Profile, düzenli ve cevaplanmış yorumlar, tutarlı adres bilgisi ve sitede yerel yapısal veri." },
          { q: "Semt semt ayrı sayfa açmalı mıyız?", a: "Yalnızca o semtte gerçek bir şube ya da hizmet farkı varsa. Aynı metni semt adı değiştirerek çoğaltmak Google'ın politikalarına takılır; önermiyoruz." },
        ],
        ctaTitle: "Şişli'de yüz yüze",
        ctaEm: "ücretsiz SEO ön görüşmesi",
      },
    },
  },
];

export function landingBase(l: ServiceLanding): LandingBase {
  return l.base ?? "hizmetler";
}

export function landingPathname(l: ServiceLanding) {
  return landingBase(l) === "bolgeler"
    ? ("/bolgeler/[slug]" as const)
    : ("/hizmetler/[slug]" as const);
}

export function getLanding(slug: string, base: LandingBase = "hizmetler") {
  return serviceLandings.find((l) => l.slug === slug && landingBase(l) === base);
}

export function landingLocales(landing: ServiceLanding): Locale[] {
  return Object.keys(landing.content) as Locale[];
}

export function landingForAccordion(accordionSlug: string) {
  return serviceLandings.find(
    (l) => l.accordionSlug === accordionSlug && landingBase(l) === "hizmetler",
  );
}
