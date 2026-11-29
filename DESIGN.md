---
name: Hilal Office
description: Çok firmalı İK, bordro ve ön muhasebe yönetimi için yüksek veri yoğunluklu ve hatasız operasyonel tasarım sistemi.
colors:
  primary: "oklch(0.205 0 0)"
  primary-foreground: "oklch(0.985 0 0)"
  neutral-bg: "oklch(1 0 0)"
  neutral-fg: "oklch(0.145 0 0)"
  muted: "oklch(0.97 0 0)"
  muted-foreground: "oklch(0.556 0 0)"
  border: "oklch(0.922 0 0)"
  destructive: "oklch(0.577 0.245 27.325)"
typography:
  display:
    fontFamily: "var(--font-sans), Inter, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.2
  headline:
    fontFamily: "var(--font-sans), Inter, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
  title:
    fontFamily: "var(--font-sans), Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "var(--font-sans), Inter, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "var(--font-sans), Inter, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "14px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    padding: "0 10px"
    height: "32px"
  button-primary-hover:
    backgroundColor: "oklch(0.3 0 0)"
  button-secondary:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.neutral-fg}"
    rounded: "{rounded.md}"
    padding: "0 10px"
    height: "32px"
---

# Design System: Hilal Office

## Overview

**Creative North Star: "Hassas Defter" (The Precision Ledger)**

Hilal Office tasarım sistemi, yoğun veri girişlerinin, kritik maaş hesaplamalarının ve karmaşık personel operasyonlarının yürütüldüğü kurumsal muhasebe ortamları için inşa edilmiştir. Amacı, kullanıcının dikkatini dağıtan yapay görsel efektleri tamamen dışarıda bırakıp; göz yormayan, yüksek kontrastlı ve taranabilirliği en üst seviyeye çıkaran sakin bir çalışma alanı sunmaktır.

Sistem, geleneksel masaüstü muhasebe yazılımlarının basık ve karmaşık pencereleriyle modern web tasarımının yüzeysel/boş alan israfı arasında net bir denge kurar. Bilgi yoğunluğu sıkıştırılmış fakat nefes alan ızgaralar, net yatay veri satırları ve 1px ince sınır çizgileriyle ayrışır.

**Key Characteristics:**
- Sıfır gürültü: Mor/indigo gradyanlar, yapay süslemeler ve neon vurgular kesinlikle bulunmaz.
- Yüksek veri yoğunluğu: Kompakt tablolar (32px satırlar), hızlı form geçişleri ve tam klavye erişilebilirliği.
- Tonal ve yapısal hiyerarşi: Derinlik gölgelerle değil, ince sınır çizgileri (`border`) ve hafif zemin ton farklarıyla verilir.

## Colors

Palet, siyah, beyaz ve nötr arduvaz grileri üzerine kurulu monokrom bir yapıya sahiptir; renk yalnızca anlamsal geri bildirim veya durum bildirimlerinde kullanılır.

### Primary
- **Arduvaz Kömürü** (`oklch(0.205 0 0)`): Birincil eylem butonları, aktif sekme göstergeleri ve en üst hiyerarşideki vurgular.

### Neutral
- **Temiz Zemin** (`oklch(1 0 0)` / Koyu modda `oklch(0.145 0 0)`): Sayfa ve kart arka planları.
- **Koyuluk / Mürekkep** (`oklch(0.145 0 0)` / Koyu modda `oklch(0.985 0 0)`): Okunabilirliği yüksek birincil metin rengi.
- **Sakin Gri / Muted** (`oklch(0.97 0 0)` / Koyu modda `oklch(0.269 0 0)`): İkincil yüzeyler, tablo başlıkları, pasif alanlar.
- **Ayrım Çizgisi / Border** (`oklch(0.922 0 0)` / Koyu modda `oklch(1 0 0 / 10%)`): Kart, tablo ve girdi çerçeveleri.

### Tertiary (Durum Renkleri)
- **Kritik Kırmızı / Destructive** (`oklch(0.577 0.245 27.325)`): Hata bildirimleri, silme ve kritik iptal işlemleri.

### Named Rules
**The Monokrom Disiplin Kuralı.** Renk asla dekorasyon amaçlı kullanılamaz. Sayfadaki her renkli piksel ya bir sistem durumunu (başarı/hata/uyarı) ya da kullanıcının onaylaması gereken kritik bir veriyi temsil eder.

## Typography

**Display Font:** Inter (`--font-sans`)  
**Body Font:** Inter (`--font-sans`)  
**Label/Mono Font:** Geist Mono (`--font-geist-mono`)

**Character:** Finansal dökümler, sayılar ve isimler için kusursuz yatay hizalama sunan, rakamları tabular (sabit genişlikli) karakterde, yüksek okunabilirlikli sans-serif tipografi.

### Hierarchy
- **Display** (Semibold 600, 1.75rem / 28px, 1.2): Ana sayfa ve genel dashboard başlıkları.
- **Headline** (Semibold 600, 1.25rem / 20px, 1.3): Modül ve sayfa içi ana bölüm başlıkları (örneğin "Bordro Dönem Listesi").
- **Title** (Medium 500, 1rem / 16px, 1.4): Kart başlıkları, modal başlıkları ve panel isimleri.
- **Body** (Regular 400, 0.875rem / 14px, 1.5): Standart açıklamalar, form etiketleri ve genel metinler.
- **Label** (Medium 500, 0.75rem / 12px, 1.4): Tablo başlıkları (uppercase değil, temiz title case), badge/rozet içi durum metinleri.
- **Data/Mono** (Regular 400, 0.8125rem / 13px, 1.2): Para tutarları, IBAN'lar, TC Kimlik numaraları ve tarih alanları.

### Named Rules
**The Tabular Rakam Kuralı.** Para tutarları, maaşlar ve sayısal veriler içeren tüm tablolarda rakamlar mutlaka tabular font varyasyonuyla (`tabular-nums`) ve sağa dayalı gösterilmelidir.

## Layout

Ekran yerleşimi, yan menü (Sidebar) ve ana çalışma alanından oluşan klasik operasyonel konsol modelidir.
- **Sidebar:** Sabit sol eksen (240px–260px), hızlı modül geçişleri.
- **Çalışma Alanı:** Maksimum genişlik sınırlaması olmayan (fluid), ekran alanını verimli kullanan esnek ızgara.
- **Boşluk Ritmi:** 4px katları kuralı (`gap-1.5` = 6px, `gap-2` = 8px, `gap-3` = 12px, `gap-4` = 16px). Veri tabloları ve araç çubuklarında kompakt aralıklar tercih edilir.

## Elevation & Depth

Hilal Office arayüzü düz ve yapısal katmanlama (Flat & Structural Tonal Layering) prensibini benimser. Dinamik süzülen bileşenler hariç hiçbir statik kartta veya panelde gölge kullanılmaz.

### Shadow Vocabulary
- **Süzülen Çubuk / Floating Bar** (`0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)`): Tablo satırları seçildiğinde ekranın altında beliren toplu işlem çubuğu (`TableFloatingBar`).
- **Açılır Menü & Popover** (`0 4px 6px -1px rgba(0, 0, 0, 0.08)`): Dropdown ve Select açılır menüleri.

### Named Rules
**The Gövde Düzlüğü Kuralı.** Sayfadaki kartlar, tablolar ve form panelleri arka plandan gölgeyle değil; 1px sınır çizgisi (`border-border`) ve zemin kontrastı ile ayrışır.

## Shapes

- **Düğmeler & Form Girdileri:** 8px hafif kavis (`rounded-lg` / `rounded-md`).
- **Kartlar & Paneller:** 12px-14px (`rounded-xl`).
- **Etiketler & Rozetler (Badge):** 6px (`rounded-md`).
- **Hap/Pill Formu:** Yalnızca tekil durum çipleri veya filtre sayaçlarında istisnai olarak kullanılır.

## Components

### Buttons
- **Shape:** `rounded-lg` (8px), kompakt 32px yükseklik (`h-8`).
- **Primary:** Kömür arduvaz arka plan (`bg-primary`), beyaz metin, hover durumunda hafif açılma (`bg-primary/80`).
- **Secondary / Outline:** İnce sınır çizgili (`border-border`), zemin rengi, hover durumunda grileşme (`hover:bg-muted`).
- **Destructive:** Açık kırmızı zemin (`bg-destructive/10`), kırmızı metin (`text-destructive`).

### Cards / Containers
- **Corner Style:** `rounded-xl` (12px).
- **Background:** `bg-card` (`oklch(1 0 0)` veya dark modda `oklch(0.205 0 0)`).
- **Border:** 1px ince sınır (`ring-1 ring-foreground/10` veya `border border-border`).
- **Internal Padding:** Kompakt 16px (`p-4`).

### Inputs / Fields
- **Style:** 32px yükseklik (`h-8`), 1px nötr sınır (`border-input`), 8px kavis (`rounded-lg`).
- **Focus:** Nötr halka vurgusu (`focus-visible:ring-3 focus-visible:ring-ring/50`).

### Tables (İmza Bileşen)
- **Satır Yüksekliği:** 36px–40px kompakt satırlar.
- **Başlıklar:** Hafif gri arka plan (`bg-muted/50`), küçük ve net etiketler.
- **Seçim & İşlem:** Seçilen satırlarda hafif mavi/gri zemin vurgusu ve altta beliren `TableFloatingBar`.

## Do's and Don'ts

### Do:
- **Do** Tüm para tutarlarında `formatPara`, tarihlerde `formatTarih` yardımcılarını kullanın.
- **Do** Sayısal sütunları sağa yaslayın ve `tabular-nums` sınıfını uygulayın.
- **Do** Ekran alanını boşa harcamamak için form ve filtrelerde kompakt boyutları (`h-8`, `px-2.5`) tercih edin.
- **Do** Tüm renk geçişlerinde Tailwind v4 oklch CSS değişkenlerini kullanın.

### Don't:
- **Don't** Arayüze mor, neon pembe, cyan veya yapay zeka jenerik gradyanları eklemeyin.
- **Don't** Statik kartlara ağır gölgeler (`shadow-xl`, `shadow-2xl`) vermeyin.
- **Don't** Masaüstü eski muhasebe programları gibi basık, okunaksız ve hiyerarşisiz gridler kurmayın.
- **Don't** Tablo içi işlemlerde her satıra çok sayıda büyük buton yığmayın; satır üstü (hover) veya toplu işlem çubuğu kullanın.
