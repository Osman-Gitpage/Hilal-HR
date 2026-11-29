import type { Metadata } from "next";
import { ShieldCheck, Lock, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Gizlilik Politikası — Hilal Office",
  description:
    "Hilal Office İK ve Bordro Yönetim Platformu Kişisel Verilerin Korunması ve Gizlilik Politikası.",
};

export default function GizlilikPolitikasiPage() {
  return (
    <article className="space-y-10 text-foreground">
      {/* Başlık Alanı */}
      <header className="border-b border-border pb-8">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-3">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span>Hilal Office Yasal Belgeler</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          Gizlilik Politikası
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">
          Son Güncelleme: 10 Kasım 2026 · Sürüm 2.4
        </p>
      </header>

      {/* Özet Vurgu Kutusu */}
      <div className="rounded-lg border border-border bg-muted/30 p-5 text-xs sm:text-sm leading-relaxed text-muted-foreground space-y-2">
        <p className="font-semibold text-foreground">
          Özet Taahhüdümüz
        </p>
        <p>
          Hilal Office; KOBİ&apos;lerin personel özlük işlerini, puantaj kayıtlarını,
          maaş/bordro hesaplamalarını ve şirket evraklarını yönettiği profesyonel
          bir bulut platformudur. Şirket verileriniz ve çalışanlarınıza ait tüm
          kişisel bilgiler veritabanı seviyesinde Row-Level Security (RLS)
          politikalarıyla kesin sınırlarla izole edilir; hiçbir veri üçüncü
          şahıslarla reklam veya pazarlama amacıyla paylaşılmaz veya satılmaz.
        </p>
      </div>

      {/* Maddeler */}
      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          1. Giriş ve Kapsam
        </h2>
        <p>
          Bu Gizlilik Politikası, Hilal Office platformunu (&quot;Platform&quot;) kullanan
          şirketler, şirket yetkilileri, sistem yöneticileri ve platform üzerinden
          özlük/bordro süreçleri takip edilen çalışanlara ait kişisel verilerin
          hangi esaslarla toplandığını, işlendiğini, saklandığını ve korunduğunu
          açıklamaktadır.
        </p>
        <p>
          Hilal Office, 6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;),
          4857 sayılı İş Kanunu ve 5510 sayılı Sosyal Sigortalar ve Genel Sağlık
          Sigortası Kanunu başta olmak üzere yürürlükteki Türkiye Cumhuriyeti
          mevzuatına tam uyumlu hareket etmeyi taahhüt eder.
        </p>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          2. Toplanan Kişisel Veri Kategorileri
        </h2>
        <p>
          Platformumuzun sağladığı İK ve bordro hesaplama hizmetlerinin eksiksiz
          yürütülebilmesi amacıyla aşağıdaki veri kategorileri işlenmektedir:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="rounded-md border border-border p-4 bg-card">
            <h3 className="font-medium text-foreground text-xs uppercase tracking-wide">
              Kimlik ve İletişim Verileri
            </h3>
            <p className="mt-2 text-xs">
              Ad, soyad, T.C. Kimlik Numarası, doğum tarihi, uyruk, cep telefonu,
              kurumsal/şahsi e-posta adresi ve ikametgâh bilgileri.
            </p>
          </div>

          <div className="rounded-md border border-border p-4 bg-card">
            <h3 className="font-medium text-foreground text-xs uppercase tracking-wide">
              Özlük ve Çalışma Verileri
            </h3>
            <p className="mt-2 text-xs">
              Departman, unvan, işe giriş/çıkış tarihleri, meslek kodu, SGK sicil
              numarası, sözleşme türü, zimmetli cihaz/araç bilgileri.
            </p>
          </div>

          <div className="rounded-md border border-border p-4 bg-card">
            <h3 className="font-medium text-foreground text-xs uppercase tracking-wide">
              Maaş, Bordro ve Finansal Veriler
            </h3>
            <p className="mt-2 text-xs">
              Net/brüt ücret, IBAN ve banka hesap bilgileri, SGK prim kesintileri,
              gelir ve damga vergisi matrahları, asgari ücret muafiyetleri, avans
              ve icra kesintisi kayıtları.
            </p>
          </div>

          <div className="rounded-md border border-border p-4 bg-card">
            <h3 className="font-medium text-foreground text-xs uppercase tracking-wide">
              Puantaj ve Devam Durumu
            </h3>
            <p className="mt-2 text-xs">
              Aylık çalışma günleri, yıllık/mazeret/rapor izinleri, fazla mesai
              saatleri ve vardiya/hafta tatili kayıtları.
            </p>
          </div>

          <div className="rounded-md border border-border p-4 bg-card md:col-span-2">
            <h3 className="font-medium text-foreground text-xs uppercase tracking-wide">
              Teknik ve İşlem Güvenliği Verileri
            </h3>
            <p className="mt-2 text-xs">
              Kullanıcı oturum logları, IP adresleri, tarayıcı türü, parola özetleri
              (kriptografik hash olarak), sisteme erişim tarih-saat kayıtları ve
              denetim izi (audit log).
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          3. Verilerin İşlenme Amaçları
        </h2>
        <p>Toplanan veriler aşağıdaki meşru amaçlarla sınırlı olarak işlenir:</p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          <li>
            Maaş bordrolarının, yasal kesintilerin ve asgari ücret vergi
            istisnalarının hatasız hesaplanması,
          </li>
          <li>
            Bankalara iletilecek toplu maaş ödeme listelerinin (Excel formatında)
            oluşturulması,
          </li>
          <li>
            Çalışanlara ait imzalı/onaylı aylık ücret pusulalarının PDF olarak
            üretilmesi,
          </li>
          <li>
            SGK aylık prim ve hizmet bildirgelerine esas teşkil eden yasal
            kayıtların arşivlenmesi,
          </li>
          <li>
            Zimmet tutanakları, iş sözleşmeleri ve kurumsal belgelerin güvenli
            ortamda saklanması,
          </li>
          <li>
            Sistem güvenliğinin, kullanıcı yetkilendirmelerinin ve şirketler arası
            veri izolasyonunun (RLS) temin edilmesi.
          </li>
        </ul>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          4. Veri Güvenliği ve Koruma Standartları
        </h2>
        <p>
          Hilal Office, verilerin gizliliğini ve bütünlüğünü korumak adına
          aşağıdaki teknik ve idari güvenlik önlemlerini uygulamaktadır:
        </p>
        <div className="space-y-3 pt-1">
          <div className="flex items-start gap-3 p-3 rounded-md border border-border bg-card">
            <Lock className="h-4 w-4 text-foreground shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-semibold text-foreground">
                Row-Level Security (RLS):
              </span>{" "}
              Veritabanı seviyesinde çalışan erişim kuralları sayesinde, hiçbir
              şirket bir diğerinin personeline, bordrosuna veya belgesine yetkisiz
              erişemez.
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-md border border-border bg-card">
            <ShieldCheck className="h-4 w-4 text-foreground shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-semibold text-foreground">
                Kriptografik İletişim & Depolama:
              </span>{" "}
              Tüm veri trafiği TLS 1.3 protokolüyle şifrelenir. Veritabanı ve S3
              uyumlu dosya depolarında saklanan belgeler AES-256 standartlarında
              muhafaza edilir.
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-md border border-border bg-card">
            <FileText className="h-4 w-4 text-foreground shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-semibold text-foreground">
                Düzenli Otomatik Yedekleme:
              </span>{" "}
              Veriler donanım arızaları ve olağanüstü durumlara karşı günlük olarak
              yedeklenir ve felaket kurtarma senaryoları test edilir.
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          5. Verilerin Saklanma Süresi ve İmha
        </h2>
        <p>
          Kişisel veriler; Türk Ticaret Kanunu, Vergi Usul Kanunu, İş Kanunu ve
          Sosyal Sigortalar Kanunu&apos;nda öngörülen yasal saklama süreleri boyunca
          (genel olarak 10 ila 15 yıl) güvenli biçimde muhafaza edilir.
        </p>
        <p>
          Yasal saklama süresi dolan veya işleme amacı ortadan kalkan veriler,
          KVKK mevzuatına ve ilgili Kişisel Veri Saklama ve İmha Politikası&apos;na
          uygun olarak resen veya ilgili şirketin talebi doğrultusunda silinir, yok
          edilir veya anonim hale getirilir.
        </p>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          6. Çerezler (Cookies)
        </h2>
        <p>
          Platformumuzda yalnızca oturumun açık kalmasını sağlayan, kullanıcı
          güvenliğini doğrulayan ve tema tercihini (açık/koyu mod) hatırlayan
          zorunlu teknik çerezler kullanılmaktadır. Üçüncü taraf reklam, izleme
          veya profil çıkarma çerezleri kesinlikle kullanılmaz.
        </p>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          7. İletişim ve Başvuru
        </h2>
        <p>
          Gizlilik Politikamız, veri güvenliği süreçlerimiz veya kişisel verilerinizle
          ilgili her türlü soru ve talebiniz için destek ekibimizle iletişime
          geçebilirsiniz:
        </p>
        <div className="p-4 rounded-md border border-border bg-card text-xs space-y-1">
          <div>
            <span className="font-semibold text-foreground">Platform Adı:</span>{" "}
            Hilal Office
          </div>
          <div>
            <span className="font-semibold text-foreground">E-posta:</span>{" "}
            destek@hilaloffice.com
          </div>
          <div>
            <span className="font-semibold text-foreground">Web:</span>{" "}
            https://hilaloffice.com
          </div>
        </div>
      </section>
    </article>
  );
}
