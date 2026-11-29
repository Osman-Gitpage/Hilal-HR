import type { Metadata } from "next";
import { Scale, FileCheck, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Kullanım Şartları — Hilal Office",
  description:
    "Hilal Office İK ve Bordro Yönetim Sistemi Hizmet ve Kullanım Koşulları.",
};

export default function KullanimSartlariPage() {
  return (
    <article className="space-y-10 text-foreground">
      {/* Başlık Alanı */}
      <header className="border-b border-border pb-8">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-3">
          <Scale className="h-4 w-4 text-emerald-500" />
          <span>Hilal Office Yasal Belgeler</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          Kullanım Şartları
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">
          Son Güncelleme: 10 Kasım 2026 · Sürüm 2.4
        </p>
      </header>

      {/* Önemli Bilgilendirme Kutusu */}
      <div className="rounded-lg border border-border bg-muted/30 p-5 text-xs sm:text-sm leading-relaxed text-muted-foreground space-y-2">
        <div className="flex items-center gap-2 font-semibold text-foreground">
          <AlertCircle className="h-4 w-4 text-foreground" />
          <span>Lütfen Dikkatle Okuyunuz</span>
        </div>
        <p>
          Hilal Office platformuna (&quot;Platform&quot;) üye olarak, giriş yaparak veya
          hizmetleri kullanarak işbu Kullanım Şartları&apos;nın tamamını okuduğunuzu,
          anladığınızı ve belirtilen şartlarla bağlı olmayı kabul etmiş
          sayılırsınız. Şartları kabul etmiyorsanız lütfen Platformu kullanmayınız.
        </p>
      </div>

      {/* Maddeler */}
      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          1. Taraflar ve Tanımlar
        </h2>
        <p>
          İşbu Kullanım Şartları, Hilal Office (&quot;Hizmet Sağlayıcı&quot;) ile Platforma
          üye olan, şirket hesabı açan veya yetkili kullanıcı sıfatıyla sisteme
          erişen işletmeler ve gerçek/tüzel kişiler (&quot;Kullanıcı&quot; veya &quot;Müşteri&quot;)
          arasında akdedilmiştir.
        </p>
        <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
          <li>
            <strong className="text-foreground">Platform:</strong> Hilal Office
            web tabanlı İK, puantaj, bordro ve kurumsal evrak yönetim yazılımını,
          </li>
          <li>
            <strong className="text-foreground">Hizmet:</strong> Platform
            üzerinden sunulan dijital bordro hesaplama, veri depolama ve raporlama
            servislerini ifade eder.
          </li>
        </ul>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          2. Hizmetin Kapsamı ve Lisans
        </h2>
        <p>
          Hilal Office, KOBİ&apos;lerin çalışan yönetimi, devam takip (puantaj), SGK
          uyumlu bordro hesaplama, banka ödeme formatı üretimi ve evrak arşivleme
          süreçlerini bulut üzerinden yönetmelerini sağlayan bir Hizmet Olarak
          Yazılım (SaaS) sunar.
        </p>
        <p>
          Müşteriye, sözleşme süresi boyunca ve abonelik şartlarına uygun olarak
          Platformu kullanması için münhasır olmayan, devredilemez ve sınırlı bir
          kullanım lisansı tanınmaktadır. Platformun kaynak kodları, fikri hakları
          ve mülkiyeti Hizmet Sağlayıcı&apos;ya aittir.
        </p>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          3. Hesap Güvenliği ve Kullanıcı Sorumluluğu
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
          <li>
            Kullanıcı, sisteme tanımladığı şirket yöneticisi, muhasebe sorumlusu
            ve İK personeline ait hesapların şifre güvenliğinden doğrudan
            sorumludur.
          </li>
          <li>
            Hesap bilgilerinin yetkisiz kişilerce kullanıldığından şüphelenilmesi
            halinde Kullanıcı, derhal Hilal Office&apos;e bildirimde bulunmakla
            yükümlüdür.
          </li>
          <li>
            Bir kullanıcı hesabının birden fazla kişi tarafından ortaklaşa
            kullanılması yasaktır; her şirket personeli için ayrı alt kullanıcı
            veya yetki profili tanımlanmalıdır.
          </li>
        </ul>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          4. Veri Doğruluğu ve Yasal Beyan Sorumluluğu
        </h2>
        <p>
          Hilal Office, yürürlükteki SGK prim oranları, gelir vergisi tarifeleri ve
          asgari ücret vergi istisnaları gibi yasal parametreleri sistemde güncel
          tutmak için azami teknik özeni gösterir.
        </p>
        <div className="p-4 rounded-md border border-border bg-card text-xs space-y-2">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <FileCheck className="h-4 w-4 text-emerald-500" />
            <span>İşverenin Yasal Beyan Sorumluluğu</span>
          </div>
          <p>
            Bununla birlikte; sisteme girilen çalışan verilerinin (brüt/net ücret,
            çalışma günleri, rapor/izinler, fazla mesai saatleri, T.C. kimlik
            numaraları vb.) doğruluğu ve resmi kurumlara (SGK, Gelir İdaresi
            Başkanlığı vb.) yapılan beyanların nihai sorumluluğu tamamen işverene /
            Müşteri&apos;ye aittir. Hilal Office bir mali müşavirlik, bağımsız denetim
            veya resmi tasdik kurumu niteliğinde değildir.
          </p>
        </div>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          5. Yasaklanan Faaliyetler
        </h2>
        <p>Platformu kullanırken aşağıdaki eylemlerde bulunulması kesinlikle yasaktır:</p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          <li>
            Platformun altyapısına zarar verecek, aşırı yük bindirecek veya tersine
            mühendislik girişiminde bulunacak işlemler yapmak,
          </li>
          <li>
            Yetkisiz erişim, açık tarama (penetration) veya veri çekme (scraping)
            araçları kullanmak,
          </li>
          <li>
            Platforma zararlı kod, virüs veya kötü amaçlı yazılım yüklemek,
          </li>
          <li>
            Başkasına ait kimlik, SGK veya banka bilgilerini hukuka aykırı şekilde
            sisteme girmek.
          </li>
        </ul>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          6. Hizmet Sürekliliği ve Bakım
        </h2>
        <p>
          Hilal Office, Platformun 7/24 kesintisiz ve yüksek performansla
          çalışması için makul ticari ve teknik çabayı gösterir. Sistem
          güvenliğini artırmak ve yeni modüller eklemek amacıyla yapılacak planlı
          bakım çalışmaları Kullanıcılara önceden duyurulur.
        </p>
        <p>
          İnternet servis sağlayıcılarından kaynaklanan genel altyapı arızaları,
          doğal afetler, siber saldırılar veya mücbir sebepler nedeniyle meydana
          gelebilecek geçici kesintilerden ötürü doğrudan veya dolaylı zararlardan
          Hilal Office sorumlu tutulamaz.
        </p>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          7. Sözleşmenin Feshi ve Veri İadesi
        </h2>
        <p>
          Kullanıcı, dilediği zaman şirket hesabını kapatma talebinde bulunabilir.
          Aboneliğin sonlanması durumunda Kullanıcıya; personel özlük listelerini,
          bordro geçmişini ve puantaj kayıtlarını Excel veya PDF formatında dışa
          aktarması için makul bir süre tanınır.
        </p>
        <p>
          Hesap kapatıldıktan ve yasal saklama süreleri tamamlandıktan sonra
          şirkete ait veriler veritabanından güvenli biçimde silinir.
        </p>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          8. Uygulanacak Hukuk ve Yetki
        </h2>
        <p>
          İşbu Kullanım Şartları&apos;nın uygulanmasında ve yorumlanmasında Türkiye
          Cumhuriyeti Kanunları uygulanır. İşbu şartlardan doğabilecek her türlü
          uyuşmazlıkta İstanbul (Çağlayan) Mahkemeleri ve İcra Daireleri
          yetkilidir.
        </p>
      </section>
    </article>
  );
}
