# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Kendi personeli ve bordrosunu tek merkezden yönetmek isteyen bağımsız KOBİ'ler:
- Şirket sahipleri ve yöneticileri
- Ön muhasebe ve finans sorumluları
- İnsan kaynakları ve bordro uzmanları

## Product Purpose

KOBİ'lerin personel özlük işlerini, puantaj takibini, maaş/bordro hesaplamalarını, yasal bildirim hazırlıklarını ve cari/evrak arşivini bürokrasiden arındırarak tek ekrandan hatasız, hızlı ve güvenli şekilde yönetmelerini sağlamak.

## Positioning

Geleneksel, hantal ve yüksek maliyetli ERP sistemlerinin aksine kurulum gerektirmeyen, doğrudan modern web tarayıcısı üzerinden çalışan; Türkiye mevzuatına (SGK, vergi muafiyetleri, asgari ücret istisnası) tam uyumlu, sade ve pratik KOBİ İK & Ön Muhasebe platformu.

## Operating Context

- **Ortam:** Web tarayıcısı üzerinden masaüstü ve tablet ağırlıklı operasyonel kullanım.
- **Rutin İş Akışları:**
  - Aylık puantaj dönemi kapanışı, mesai/izin hesaplamaları
  - Bordro hesaplama, maaş zammı simülasyonu ve onaylama
  - Banka ödeme listesi (Excel) ve bordro pusulası (PDF) üretimi
  - Yeni personel işe giriş evrakları, zimmet sözleşmeleri oluşturma (Word/PDF)
  - Şirket araçları (garaj) ve cari evrak takibi

## Capabilities and Constraints

- **Temel Modüller:**
  - `Personel`: Özlük kartları, sözleşmeler, zimmet, departman ve unvan yönetimi, maaş zam geçmişi.
  - `Bordro`: Maaş listeleri, banka ödeme formatları, zam planlama, yasal kesinti parametreleri.
  - `Puantaj`: Günlük/aylık devam durumu, izin ve mesai takibi.
  - `Cari & Evrak`: Belge arşivi, sözleşme şablonları (docxtemplater), S3 depolama.
  - `Garaj`: Şirket araçları, muayene ve bakım takibi.
- **Teknik Kısıtlar & Kurallar:**
  - Stack: Next.js 16 (App Router), React 19, TypeScript, Supabase (RLS ile `sirket_id` zorunlu izolasyon), TanStack Query v5, Zustand v5, Tailwind CSS v4, Zod.
  - Merkezi yardımcılar: `formatPara`, `formatTarih` (`@/lib/utils`).
  - Dosya kodlaması: UTF-8 BOM'suz.

## Brand Commitments

- **Marka Adı:** Hilal Office
- **Ses Tonu:** Net, profesyonel, güven veren, süsten uzak ve operasyonel hıza odaklı.
- **Tasarım Yaklaşımı:** Code-first (doğrudan bileşen ve kod ile modüler geliştirme).

## Evidence on Hand

- Aktif çalışan modüller ve arayüzler: `src/components/modules/` (personel, bordro, cari, puantaj, evrak, garaj).
- Veritabanı şeması ve güçlü tipler: `src/supabase/app-types.ts`.
- Tasarım temelleri: `@/components/ui/` (shadcn/ui primitifleri) ve `src/app/globals.css`.

## Product Principles

1. **Operasyonel Hız ve Kolaylık:** Her işlem en az tıkla tamamlanmalı; karmaşık tablolarda gezinmek ve veri girmek akıcı olmalıdır.
2. **Mevzuata Tam Uyum ve Güvenilirlik:** Hesaplamalar kuruşu kuruşuna doğru olmalı, veri tabanında RLS ile şirket verileri kesinlikle izole edilmelidir.
3. **Sade ve Odaklı Arayüz:** Gereksiz dekorasyon ve göz yoran renklerden kaçınılmalı, bilgi hiyerarşisi ve okunabilirlik ön planda tutulmalıdır.
4. **Hızlı ve Hatasız Dışa Aktarım:** Bordro, personel listesi ve banka ödeme dosyaları tek tıkla Excel, PDF ve Word formatında dışa aktarılabilmelidir.

## Accessibility & Inclusion

- WCAG 2.1 AA kontrast standartlarına uyum.
- Geniş veri tablolarında ve modallarda tam klavye navigasyonu.
- Sistem/kullanıcı tercihine duyarlı açık ve koyu tema desteği.
