// ─── Cari Modülü — Saf Yardımcı Fonksiyonlar ────────────────────────────────
// Hiçbir DB / I/O bağımlılığı yoktur; her yerden import edilebilir.

import type {
  ParaBirimi,
  BelgeTur,
  OdemeDurumu,
  Odeme,
  OdemeYontem,
  BelgeListItem,
  FirmaBakiye,
  CiftDosyaDurumu,
  DosyaKategori,
} from "@/types/cari";

// ── Para Birimi & Kur Formatla ───────────────────────────────────────────────

const formatCache: Partial<Record<ParaBirimi, Intl.NumberFormat>> = {};

/**
 * Tutarı yerelleştirilmiş para birimi formatında döndürür.
 * @example paraFormat(1234.5, "EUR") → "€1.234,50"
 */
export function paraFormat(tutar: number, pb: ParaBirimi): string {
  if (!formatCache[pb]) {
    formatCache[pb] = new Intl.NumberFormat("tr-TR", {
      style: "currency",
      currency: pb,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
  return formatCache[pb]!.format(tutar);
}

/**
 * Döviz kurunu standart olarak en az 4, girilmişse 10 ondalık basamağa kadar gösterir.
 * @example formatKur(1.0001) → "1.0001"
 * @example formatKur(34.5) → "34.5000"
 * @example formatKur(1.0000000001) → "1.0000000001"
 */
export function formatKur(kur: number): string {
  if (typeof kur !== "number" || isNaN(kur)) return "1.0000";
  return kur.toLocaleString("tr-TR", {
    minimumFractionDigits: 4,
    maximumFractionDigits: 10,
    useGrouping: false,
  });
}

// ── Ödeme Hesaplamaları ──────────────────────────────────────────────────────

/**
 * Tek bir ödemenin TL karşılığını hesaplar.
 * TL cinsinden belgeler için kur = 1 olduğundan tutar aynen döner.
 */
export function odemeTlKarsiligi(odeme: Odeme): number {
  return odeme.tutar * odeme.kur;
}

/**
 * Ödeme listesinin TL cinsinden toplamını hesaplar.
 */
export function odenenToplamTl(odemeler: Odeme[]): number {
  return odemeler.reduce((sum, o) => sum + odemeTlKarsiligi(o), 0);
}

export const ODEME_TOLERANS_TL = 0.05;

/**
 * Belgenin kalan borcunu hesaplar (negatif olamaz).
 * Kuruş/ondalık yuvarlama farkları için 0.05 TL tolerans uygulanır.
 * @param belgeNormalTutar  belge.tutar (TL cinsinden)
 * @param odenenTl          SUM(odeme.tutar × odeme.kur)
 */
export function kalanHesapla(belgeNormalTutar: number, odenenTl: number): number {
  const fark = belgeNormalTutar - odenenTl;
  if (fark <= 0 || Math.abs(fark) < ODEME_TOLERANS_TL) return 0;
  return fark;
}

/**
 * Girilen ödemenin TL karşılığının kalan borcu (%100 + 0.05 TL tolerans) aşıp aşmadığını kontrol eder.
 */
export function odemeAsimiVarMi(kalanTl: number, eklenecekTl: number): boolean {
  return eklenecekTl > Math.max(0, kalanTl) + ODEME_TOLERANS_TL;
}

// ── Ödeme Durumu ─────────────────────────────────────────────────────────────

/**
 * Belgenin ödeme durumunu hesaplar.
 *
 * Ödenmedi → SUM(ödemeler) == 0
 * Kısmi    → 0 < SUM(ödemeler) < belge.tutar - 0.05
 * Ödendi   → SUM(ödemeler) >= belge.tutar - 0.05
 */
export function calcOdemeDurumu(
  belgeTutar: number,
  odenenTl: number
): OdemeDurumu {
  if (belgeTutar <= 0) return "odendi";
  if (odenenTl <= 0) return "odenmedi";
  if (odenenTl >= belgeTutar - 0.05) return "odendi";
  return "kismi";
}

// ── Gecikme Kontrolü ─────────────────────────────────────────────────────────

const GECIKME_GUN = 30;

/**
 * Belgenin gecikmiş olup olmadığını kontrol eder.
 * Koşul: bugün - belge.tarih > 30 gün AND durum != 'odendi'
 */
export function isGecikmiş(tarih: string, durum: OdemeDurumu): boolean {
  if (durum === "odendi") return false;
  const belgeGun = new Date(tarih).getTime();
  const bugun = Date.now();
  const farkGun = (bugun - belgeGun) / (1000 * 60 * 60 * 24);
  return farkGun > GECIKME_GUN;
}

// ── Belge No Üretimi ─────────────────────────────────────────────────────────

/**
 * Belge türüne ve sıra numarasına göre belge numarası önerisi üretir.
 * @example belgeNoOner("proforma", 3) → "PRF-003"
 * @example belgeNoOner("fatura", 12) → "FAT-012"
 * @example belgeNoOner("hesap_bilgisi", 1) → "HB-001"
 */
export function belgeNoOner(tur: BelgeTur, sira: number): string {
  const prefix: Record<BelgeTur, string> = {
    proforma: "PRF",
    fatura: "FAT",
    hesap_bilgisi: "HB",
  };
  const no = String(sira).padStart(3, "0");
  return `${prefix[tur]}-${no}`;
}

// ── Belge Türü Etiket ────────────────────────────────────────────────────────

/** Belge türünün Türkçe görüntü adını döndürür. */
export function belgeTypeName(tur: BelgeTur): string {
  const names: Record<BelgeTur, string> = {
    fatura: "Fatura",
    proforma: "Proforma",
    hesap_bilgisi: "Hesap Bilgisi",
  };
  return names[tur];
}

// ── Dosya Boyutu Formatla ────────────────────────────────────────────────────

/**
 * Bayt cinsinden dosya boyutunu okunabilir formata çevirir.
 * @example formatBoyut(1536000) → "1.5 MB"
 */
export function formatBoyut(byte: number | null): string {
  if (!byte || byte <= 0) return "—";
  if (byte < 1024) return `${byte} B`;
  if (byte < 1024 * 1024) return `${(byte / 1024).toFixed(1)} KB`;
  return `${(byte / (1024 * 1024)).toFixed(1)} MB`;
}

// ── Tarih Yardımcıları ───────────────────────────────────────────────────────

/** YYYY-MM-DD formatındaki tarihi Türkçe görüntüye çevirir. */
export function tarihFormat(tarih: string): string {
  const d = new Date(tarih + "T00:00:00");
  return d.toLocaleDateString("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

/** Bugünün tarihini YYYY-MM-DD formatında döndürür. */
export function bugunYYYYMMDD(): string {
  return new Date().toISOString().split("T")[0];
}

// ── Ödeme Yöntemi Yardımcıları ────────────────────────────────────────────────

/** Ödeme yönteminin Türkçe etiketini döndürür. */
export function odemeYontemEtiket(yontem: OdemeYontem): string {
  switch (yontem) {
    case "banka":
      return "Banka";
    case "elden":
      return "Elden";
    case "cek":
      return "Çek";
    default:
      return yontem;
  }
}

/** Ödeme yönteminin UI rozet (badge) CSS sınıflarını döndürür. */
export function odemeYontemBadgeClass(yontem: OdemeYontem): string {
  switch (yontem) {
    case "banka":
      return "bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400";
    case "elden":
      return "bg-slate-100 dark:bg-slate-800/40 text-slate-600 dark:text-slate-400";
    case "cek":
      return "bg-purple-100 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400";
    default:
      return "bg-slate-100 dark:bg-slate-800/40 text-slate-600 dark:text-slate-400";
  }
}

// ── Firma Bakiye Hesaplama ───────────────────────────────────────────────────

/**
 * Belge listesinden para birimi bazlı firma bakiye özetini hesaplar.
 * Alacak belgenin kendi para biriminde toplanır; ödenen tutar ise
 * TL karşılığı belge kuruna bölünerek belgenin para birimine çevrilir.
 */
export function hesaplaFirmaBakiyeleri(belgeler: BelgeListItem[]): FirmaBakiye[] {
  const PB_LIST: ParaBirimi[] = ["TRY", "EUR", "USD"];
  const ozet: Record<ParaBirimi, { alacak: number; odenen: number }> = {
    TRY: { alacak: 0, odenen: 0 },
    EUR: { alacak: 0, odenen: 0 },
    USD: { alacak: 0, odenen: 0 },
  };

  for (const b of belgeler) {
    const pb = b.para_birimi;
    if (!ozet[pb]) continue;
    ozet[pb].alacak += b.tutar;
    ozet[pb].odenen += b.odenen_toplam_tl / Math.max(b.kur, 0.0001);
  }

  return PB_LIST.map((pb) => {
    const alacak = ozet[pb].alacak;
    const odenen = ozet[pb].odenen;
    const kalan = alacak - odenen < 0.005 ? 0 : alacak - odenen;
    return {
      para_birimi: pb,
      alacak,
      odenen,
      kalan,
    };
  }).filter((b) => b.alacak > 0);
}

// ── Çift Dosya Tamlık Kontrolü ───────────────────────────────────────────────

export interface CiftDosyaAnaliz {
  durum: CiftDosyaDurumu;
  ozet: string | null;
}

/**
 * Belgeye bağlı dosyaları inceleyerek çiftlerdeki belge/dekont eksikliğini tespit eder.
 * Yalnızca `kategori` değeri 'belge' veya 'dekont' olup `cift_no` atanmış kayıtlar çift sayılır.
 */
export function hesaplaCiftDosyaDurumu(
  dosyalar: ReadonlyArray<{ kategori?: DosyaKategori | string | null; cift_no?: number | null }>
): CiftDosyaAnaliz {
  const ciftler = new Map<number, { belge: boolean; dekont: boolean }>();

  for (const d of dosyalar) {
    if ((d.kategori !== "belge" && d.kategori !== "dekont") || d.cift_no == null) {
      continue;
    }
    const mevcut = ciftler.get(d.cift_no) ?? { belge: false, dekont: false };
    if (d.kategori === "belge") mevcut.belge = true;
    if (d.kategori === "dekont") mevcut.dekont = true;
    ciftler.set(d.cift_no, mevcut);
  }

  if (ciftler.size === 0) {
    return { durum: "cift_yok", ozet: "Belge & dekont çifti yok" };
  }

  const dekontEksikNolar: number[] = [];
  const belgeEksikNolar: number[] = [];

  for (const [ciftNo, v] of [...ciftler.entries()].sort((a, b) => a[0] - b[0])) {
    if (v.belge && !v.dekont) dekontEksikNolar.push(ciftNo);
    else if (!v.belge && v.dekont) belgeEksikNolar.push(ciftNo);
  }

  if (dekontEksikNolar.length === 0 && belgeEksikNolar.length === 0) {
    return { durum: "tam", ozet: null };
  }

  if (dekontEksikNolar.length > 0 && belgeEksikNolar.length > 0) {
    return {
      durum: "her_ikisi_eksik",
      ozet: `Dekont (#${dekontEksikNolar.join(", #")}) ve Belge (#${belgeEksikNolar.join(", #")}) eksik`,
    };
  }

  if (dekontEksikNolar.length > 0) {
    return {
      durum: "dekont_eksik",
      ozet: dekontEksikNolar.length === 1 && ciftler.size === 1
        ? "Dekont eksik"
        : `Dekont eksik (#${dekontEksikNolar.join(", #")})`,
    };
  }

  return {
    durum: "belge_eksik",
    ozet: belgeEksikNolar.length === 1 && ciftler.size === 1
      ? "Belge eksik"
      : `Belge eksik (#${belgeEksikNolar.join(", #")})`,
  };
}

