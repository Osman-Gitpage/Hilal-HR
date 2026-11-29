"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Clock,
  LayoutGrid,
  List,
  Loader2,
  Plus,
  Search,
  Users,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { useFirmaList, useFirmaSil } from "@/hooks/useCari";
import { paraFormat } from "@/lib/cari";
import type { FirmaListItem, ParaBirimi } from "@/types/cari";
import { FirmaEkleModal } from "./FirmaEkleModal";
import {
  FirmaKartGrid,
  FirmaTablo,
  firmaDurumHesapla,
  type FirmaDurum,
} from "./FirmaListesiOgeleri";

// ─── Tipler ───────────────────────────────────────────────────────────────────

type DurumFiltre = "tumu" | FirmaDurum;
type SiralamaSecim = "kalan_desc" | "alacak_desc" | "ad_asc";
type GorunumTipi = "tablo" | "kart";

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function FirmaListesiSkeleton() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-20 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-10 rounded-xl" />
      <Skeleton className="h-80 rounded-xl" />
    </div>
  );
}

// ─── Ana Bileşen ──────────────────────────────────────────────────────────────

export function FirmaListesiView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const aramaInputRef = React.useRef<HTMLInputElement>(null);

  const { data: firmalar = [], isLoading } = useFirmaList();
  const { mutateAsync: firmaSil } = useFirmaSil();

  const [arama, setArama] = React.useState("");
  const [durumFiltre, setDurumFiltre] = React.useState<DurumFiltre>("tumu");
  const [siralama, setSiralama] = React.useState<SiralamaSecim>("kalan_desc");
  const [gorunum, setGorunum] = React.useState<GorunumTipi>("tablo");

  const [modalAcik, setModalAcik] = React.useState(
    searchParams.get("yeni") === "1"
  );
  const [duzenlenecek, setDuzenlenecek] = React.useState<
    FirmaListItem | undefined
  >();
  const [silinecek, setSilinecek] = React.useState<FirmaListItem | null>(null);
  const [siliniyor, setSiliniyor] = React.useState(false);

  // "/" kısayolu ile arama kutusuna odaklan
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        aramaInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // ── İstatistikler ──
  const ozet = React.useMemo(() => {
    let acikSayisi = 0;
    let kapandiSayisi = 0;
    let bosSayisi = 0;
    const kalanlar: Record<ParaBirimi, number> = { TRY: 0, EUR: 0, USD: 0 };

    for (const f of firmalar) {
      const { durum } = firmaDurumHesapla(f);
      if (durum === "acik") acikSayisi++;
      else if (durum === "kapandi") kapandiSayisi++;
      else bosSayisi++;

      for (const b of f.bakiye) {
        kalanlar[b.para_birimi] = (kalanlar[b.para_birimi] ?? 0) + b.kalan;
      }
    }

    return { acikSayisi, kapandiSayisi, bosSayisi, kalanlar };
  }, [firmalar]);

  // ── Filtreleme ve Sıralama ──
  const gosterilenFirmalar = React.useMemo(() => {
    const q = arama.trim().toLowerCase();

    const filtreli = firmalar.filter((f) => {
      if (durumFiltre !== "tumu") {
        const { durum } = firmaDurumHesapla(f);
        if (durum !== durumFiltre) return false;
      }
      if (!q) return true;
      return (
        f.ad.toLowerCase().includes(q) ||
        (f.vergi_no ?? "").toLowerCase().includes(q) ||
        (f.telefon ?? "").toLowerCase().includes(q) ||
        (f.email ?? "").toLowerCase().includes(q) ||
        (f.notlar ?? "").toLowerCase().includes(q)
      );
    });

    return [...filtreli].sort((a, b) => {
      if (siralama === "ad_asc") {
        return a.ad.localeCompare(b.ad, "tr");
      }
      const hesapA = firmaDurumHesapla(a);
      const hesapB = firmaDurumHesapla(b);
      if (siralama === "kalan_desc") {
        return hesapB.toplamKalan - hesapA.toplamKalan;
      }
      return hesapB.toplamAlacak - hesapA.toplamAlacak;
    });
  }, [firmalar, arama, durumFiltre, siralama]);

  // ── İşlemler ──
  const handleSil = async () => {
    if (!silinecek) return;
    setSiliniyor(true);
    try {
      const sonuc = await firmaSil(silinecek.id);
      if (sonuc.basarili) {
        toast.success(`"${silinecek.ad}" silindi.`);
      } else {
        toast.error(`Hata: ${sonuc.hata}`);
      }
    } finally {
      setSiliniyor(false);
      setSilinecek(null);
    }
  };

  const handleDuzenle = (firma: FirmaListItem) => {
    setDuzenlenecek(firma);
    setModalAcik(true);
  };

  const handleModalKapat = () => {
    setModalAcik(false);
    setDuzenlenecek(undefined);
  };

  const acikParaBirimleri = (["TRY", "EUR", "USD"] as ParaBirimi[]).filter(
    (pb) => ozet.kalanlar[pb] > 0
  );

  return (
    <div className="space-y-5 pb-10">
      {/* ── Başlık ── */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push("/cari")}
            className="h-9 w-9 rounded-lg shrink-0"
            title="Cari Modülüne Dön"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-foreground">
              Firmalar
            </h1>
            <p className="text-xs text-muted-foreground">
              Cari hesaplar, açık bakiyeler ve tahsilat takibi
            </p>
          </div>
        </div>

        <Button
          onClick={() => {
            setDuzenlenecek(undefined);
            setModalAcik(true);
          }}
          className="gap-1.5"
        >
          <Plus className="h-4 w-4" />
          Yeni Firma
        </Button>
      </div>

      {isLoading ? (
        <FirmaListesiSkeleton />
      ) : (
        <>
          {/* ── KPI Şeridi ── */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl border border-border bg-card px-4 py-3.5 flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Toplam Firma</p>
                <p className="text-lg font-bold tabular-nums leading-tight">
                  {firmalar.length}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card px-4 py-3.5 flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Açık Bakiyeli</p>
                <p className="text-lg font-bold tabular-nums leading-tight">
                  {ozet.acikSayisi}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card px-4 py-3.5 flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Kapanmış Hesap</p>
                <p className="text-lg font-bold tabular-nums leading-tight">
                  {ozet.kapandiSayisi}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card px-4 py-3.5 flex flex-col justify-center">
              <p className="text-xs text-muted-foreground mb-1">
                Toplam Kalan Alacak
              </p>
              {acikParaBirimleri.length > 0 ? (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {acikParaBirimleri.map((pb) => (
                    <span
                      key={pb}
                      className="text-sm font-bold tabular-nums text-foreground"
                    >
                      {paraFormat(ozet.kalanlar[pb], pb)}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                  {paraFormat(0, "TRY")}
                </p>
              )}
            </div>
          </div>

          {/* ── Filtre, Sıralama ve Görünüm Çubuğu ── */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Sol: Durum Filtreleri */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {(
                [
                  { id: "tumu", etiket: "Tümü", sayi: firmalar.length },
                  { id: "acik", etiket: "Açık Bakiye", sayi: ozet.acikSayisi },
                  { id: "kapandi", etiket: "Kapandı", sayi: ozet.kapandiSayisi },
                  { id: "bos", etiket: "Belge Yok", sayi: ozet.bosSayisi },
                ] as { id: DurumFiltre; etiket: string; sayi: number }[]
              ).map((tab) => {
                const aktif = durumFiltre === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDurumFiltre(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                      aktif
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-muted-foreground border-border hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <span>{tab.etiket}</span>
                    <span
                      className={`tabular-nums text-[11px] ${
                        aktif ? "opacity-80" : "opacity-60"
                      }`}
                    >
                      {tab.sayi}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Sağ: Arama + Sıralama + Görünüm */}
            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
                <Input
                  ref={aramaInputRef}
                  value={arama}
                  onChange={(e) => setArama(e.target.value)}
                  placeholder="Firma, vergi no, tel ara… (/)"
                  className="pl-8 pr-7 h-9 text-xs"
                />
                {arama && (
                  <button
                    type="button"
                    onClick={() => setArama("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <Select
                value={siralama}
                onValueChange={(v) => setSiralama(v as SiralamaSecim)}
              >
                <SelectTrigger className="h-9 text-xs w-[170px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kalan_desc">Kalan Bakiye (Yüksek)</SelectItem>
                  <SelectItem value="alacak_desc">Toplam Alacak (Yüksek)</SelectItem>
                  <SelectItem value="ad_asc">Firma Adı (A → Z)</SelectItem>
                </SelectContent>
              </Select>

              <div className="inline-flex items-center rounded-lg border border-border bg-card p-0.5">
                <Button
                  type="button"
                  variant={gorunum === "tablo" ? "secondary" : "ghost"}
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setGorunum("tablo")}
                  title="Tablo Görünümü"
                >
                  <List className="h-3.5 w-3.5" />
                </Button>
                <Button
                  type="button"
                  variant={gorunum === "kart" ? "secondary" : "ghost"}
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setGorunum("kart")}
                  title="Kart Görünümü"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>

          {/* ── Liste / Boş Durum ── */}
          {gosterilenFirmalar.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card/50 py-16 px-4 text-center">
              <div className="h-12 w-12 rounded-xl bg-muted flex items-center justify-center mx-auto mb-3">
                <Building2 className="h-5 w-5 text-muted-foreground" />
              </div>
              {arama || durumFiltre !== "tumu" ? (
                <>
                  <p className="text-sm font-semibold text-foreground">
                    Eşleşen firma bulunamadı
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Arama veya durum filtresini değiştirerek tekrar deneyin.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    onClick={() => {
                      setArama("");
                      setDurumFiltre("tumu");
                    }}
                  >
                    Filtreleri Temizle
                  </Button>
                </>
              ) : (
                <>
                  <p className="text-sm font-semibold text-foreground">
                    Henüz kayıtlı firma yok
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Cari hesap ve belge takibi için ilk firmanızı ekleyin.
                  </p>
                  <Button
                    size="sm"
                    className="mt-4 gap-1.5"
                    onClick={() => setModalAcik(true)}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Yeni Firma Ekle
                  </Button>
                </>
              )}
            </div>
          ) : gorunum === "tablo" ? (
            <FirmaTablo
              firmalar={gosterilenFirmalar}
              onDetay={(id) => router.push(`/cari/firma/${id}`)}
              onYeniBelge={(id) => router.push(`/cari/belge/yeni?firma_id=${id}`)}
              onDuzenle={handleDuzenle}
              onSilIste={setSilinecek}
            />
          ) : (
            <FirmaKartGrid
              firmalar={gosterilenFirmalar}
              onDetay={(id) => router.push(`/cari/firma/${id}`)}
              onYeniBelge={(id) => router.push(`/cari/belge/yeni?firma_id=${id}`)}
              onDuzenle={handleDuzenle}
              onSilIste={setSilinecek}
            />
          )}
        </>
      )}

      {/* ── Firma Ekle / Düzenle Modal ── */}
      <FirmaEkleModal
        acik={modalAcik}
        onKapat={handleModalKapat}
        mevcutFirma={duzenlenecek}
      />

      {/* ── Silme Onay Dialog ── */}
      <AlertDialog
        open={!!silinecek}
        onOpenChange={(o) => !o && setSilinecek(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Firmayı Sil</AlertDialogTitle>
            <AlertDialogDescription>
              <strong>{silinecek?.ad}</strong> firmasını silmek istediğinize emin
              misiniz?{" "}
              {silinecek && silinecek.bakiye.length > 0
                ? "Bu firmaya bağlı belgeler firma bağlantısından ayrılacaktır."
                : "Bu işlem geri alınamaz."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={siliniyor}>Vazgeç</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleSil}
              disabled={siliniyor}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {siliniyor ? (
                <Loader2 className="h-4 w-4 animate-spin mr-1.5" />
              ) : null}
              Sil
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
