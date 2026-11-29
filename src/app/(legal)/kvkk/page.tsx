import type { Metadata } from "next";
import { Shield, CheckCircle2, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni — Hilal Office",
  description:
    "6698 Sayılı Kişisel Verilerin Korunması Kanunu Kapsamında Genel Aydınlatma Metni.",
};

export default function KvkkPage() {
  return (
    <article className="space-y-10 text-foreground">
      {/* Başlık Alanı */}
      <header className="border-b border-border pb-8">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-3">
          <Shield className="h-4 w-4 text-emerald-500" />
          <span>Hilal Office Yasal Belgeler</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          KVKK Aydınlatma Metni
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">
          6698 Sayılı Kişisel Verilerin Korunması Kanunu Uyarınca · Sürüm 2.4
        </p>
      </header>

      {/* Giriş & Yasal Dayanak */}
      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <p>
          Hilal Office (&quot;Şirket&quot; veya &quot;Platform&quot;) olarak; 6698 sayılı Kişisel
          Verilerin Korunması Kanunu (&quot;KVKK&quot;) ve ilgili ikincil mevzuat
          çerçevesinde, kişisel verilerinizin güvenliğine ve gizliliğine en üst
          düzeyde hassasiyet göstermekteyiz.
        </p>
        <p>
          İşbu Aydınlatma Metni; Platformu kullanan kurumsal müşterilerimiz,
          müşteri yetkilileri, çalışanlar ve web sitemizi ziyaret eden gerçek
          kişileri, kişisel verilerinin toplanma yöntemleri, işlenme amaçları,
          hukuki sebepleri ve sahip oldukları haklar konusunda şeffaf biçimde
          bilgilendirmek amacıyla hazırlanmıştır.
        </p>
      </section>

      {/* Veri Sorumlusu & Veri İşleyen Ayrımı */}
      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          1. Veri Sorumlusu ve Veri İşleyen Sıfatı
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-md border border-border bg-card">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-foreground">
              A) Platform Kullanıcıları Yönünden
            </h3>
            <p className="mt-2 text-xs leading-relaxed">
              Hilal Office hesabı açan şirket yetkilileri, yöneticiler ve bireysel
              kullanıcıların üyelik, iletişim ve faturalandırma verileri
              bakımından Hilal Office, doğrudan{" "}
              <strong className="text-foreground">Veri Sorumlusu</strong>{" "}
              konumundadır.
            </p>
          </div>

          <div className="p-4 rounded-md border border-border bg-card">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-foreground">
              B) Çalışanların Özlük & Bordro Verileri Yönünden
            </h3>
            <p className="mt-2 text-xs leading-relaxed">
              Müşteri şirketlerin sisteme girdiği kendi çalışanlarına ait özlük,
              puantaj ve maaş verileri bakımından ilgili Müşteri Şirket{" "}
              <strong className="text-foreground">Veri Sorumlusu</strong>; bu
              verilere teknik altyapı ve yazılım sağlayan Hilal Office ise{" "}
              <strong className="text-foreground">Veri İşleyen</strong>{" "}
              sıfatını haizdir.
            </p>
          </div>
        </div>
      </section>

      {/* Hukuki Sebepler */}
      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          2. Kişisel Verilerin İşlenmesinin Hukuki Sebepleri
        </h2>
        <p>
          Kişisel verileriniz, KVKK&apos;nın 5. ve 6. maddelerinde öngörülen aşağıdaki
          hukuki sebeplere dayanılarak otomatik veya kısmen otomatik yollarla
          işlenmektedir:
        </p>
        <div className="space-y-2.5 pt-1 text-xs sm:text-sm">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
            <span>
              <strong className="text-foreground">
                Kanunlarda açıkça öngörülmesi:
              </strong>{" "}
              4857 sayılı İş Kanunu, 5510 sayılı Sosyal Sigortalar ve Genel Sağlık
              Sigortası Kanunu, 6102 sayılı Türk Ticaret Kanunu ve 213 sayılı
              Vergi Usul Kanunu.
            </span>
          </div>

          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
            <span>
              <strong className="text-foreground">
                Sözleşmenin kurulması veya ifası:
              </strong>{" "}
              Platform abonelik sözleşmesinin kurulması, kullanıcı hesabı
              oluşturulması ve bordro hizmetlerinin yürütülmesi.
            </span>
          </div>

          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
            <span>
              <strong className="text-foreground">Hukuki yükümlülük:</strong>{" "}
              Resmi makamların denetim talepleri, mahkeme müzekkereleri ve yasal
              belge saklama sürelerine uyum sağlanması.
            </span>
          </div>

          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
            <span>
              <strong className="text-foreground">Meşru menfaat:</strong> Temel
              hak ve özgürlüklerinize zarar vermemek kaydıyla; bilgi güvenliğinin
              sağlanması, sahteciliğin önlenmesi ve yazılım kalitesinin
              geliştirilmesi.
            </span>
          </div>
        </div>
      </section>

      {/* Verilerin Aktarımı */}
      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          3. Kişisel Verilerin Aktarıldığı Taraflar ve Amaçları
        </h2>
        <p>Toplanan kişisel veriler, yalnızca yasal zorunluluklar ve hizmet ifası gereği:</p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          <li>
            Kanunen yetkili kamu kurum ve kuruluşlarına (SGK, Gelir İdaresi
            Başkanlığı, Çalışma ve Sosyal Güvenlik Bakanlığı, adli merciler),
          </li>
          <li>
            Maaş ve yan hak ödemelerinin gerçekleştirilmesi amacıyla Müşteri
            tarafından yetkilendirilen anlaşmalı bankalara (özel formatlı Excel
            listeleri aracılığıyla),
          </li>
          <li>
            Platform altyapısını sağlayan ve KVKK uyumlu veri barındırma / bulut
            sunucu tedarikçilerine (şifrelenmiş olarak) aktarılabilmektedir.
          </li>
        </ul>
        <p className="text-xs italic">
          Kişisel verileriniz hiçbir surette ticari reklam, pazarlama veya üçüncü
          şahıslara satış amacıyla üçüncü taraflarla paylaşılmaz.
        </p>
      </section>

      {/* İlgili Kişinin Hakları */}
      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          4. KVKK&apos;nın 11. Maddesi Uyarınca Haklarınız
        </h2>
        <p>Veri sahibi olarak Şirketimize başvurarak aşağıdaki haklarınızı kullanabilirsiniz:</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
          <div className="p-3 rounded border border-border bg-card">
            Kişisel verilerinizin işlenip işlenmediğini öğrenme,
          </div>
          <div className="p-3 rounded border border-border bg-card">
            İşlenmişse buna ilişkin bilgi talep etme,
          </div>
          <div className="p-3 rounded border border-border bg-card">
            İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,
          </div>
          <div className="p-3 rounded border border-border bg-card">
            Yurt içinde veya yurt dışında verilerin aktarıldığı 3. kişileri bilme,
          </div>
          <div className="p-3 rounded border border-border bg-card">
            Eksik veya yanlış işlenmişse düzeltilmesini isteme,
          </div>
          <div className="p-3 rounded border border-border bg-card">
            KVKK 7. maddesi uyarınca silinmesini veya yok edilmesini isteme,
          </div>
          <div className="p-3 rounded border border-border bg-card">
            Düzeltme ve silme işlemlerinin aktarılan 3. kişilere bildirilmesini isteme,
          </div>
          <div className="p-3 rounded border border-border bg-card">
            Kanuna aykırı işleme sebebiyle zarara uğraması halinde zararın giderilmesini talep etme.
          </div>
        </div>
      </section>

      {/* Başvuru Usulü */}
      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          5. Başvuru Usul ve Yöntemi
        </h2>
        <p>
          Yukarıda belirtilen haklarınızı kullanmak için, kimliğinizi tevsik edici
          belgelerle birlikte talebinizi yazılı olarak veya Veri Sorumlusuna
          Başvuru Usul ve Esasları Hakkında Tebliğ&apos;e uygun şekilde aşağıdaki
          iletişim kanalından Hilal Office&apos;e iletebilirsiniz:
        </p>
        <div className="p-4 rounded-md border border-border bg-card text-xs space-y-1.5">
          <div>
            <span className="font-semibold text-foreground">Veri Sorumlusu:</span>{" "}
            Hilal Office Yönetimi
          </div>
          <div>
            <span className="font-semibold text-foreground">Kayıtlı E-Posta / Destek:</span>{" "}
            kvkk@hilaloffice.com
          </div>
          <div>
            <span className="font-semibold text-foreground">Yanıt Süresi:</span>{" "}
            Talepleriniz, niteliğine göre en kısa sürede ve en geç 30 (otuz) gün
            içinde ücretsiz olarak sonuçlandırılacaktır.
          </div>
        </div>
      </section>
    </article>
  );
}
