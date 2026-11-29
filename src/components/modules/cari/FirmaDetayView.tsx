"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  CalendarDays,
  ChevronDown,
  Copy,
  CreditCard,
  Download,
  Edit3,
  FileDown,
  FileSpreadsheet,
  FileText,
  Hash,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Plus,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

import { useBelgeList, useFirmaDetay, useFirmaSil } from "@/hooks/useCari";
import { hesaplaFirmaBakiyeleri, paraFormat } from "@/lib/cari";
import { cariListeExcel } from "@/lib/excel/cariExport";
import { firmaEkstrePdf } from "@/lib/pdf/cariPdf";
import type { FirmaBakiye } from "@/types/cari";
import { FirmaBelgelerTab } from "./FirmaBelgelerTab";
import { FirmaBilgileriTab } from "./FirmaBilgileriTab";
import { FirmaEkleModal } from "./FirmaEkleModal";
import { FirmaOdemelerTab } from "./FirmaOdemelerTab";
import { TopluOdemeModal } from "./TopluOdemeModal";

// ─── Yıl Seçenekleri ──────────────────────────────────────────────────────────

const mevcutYil = new Date().getFullYear();
const yilSecenekleri = Array.from(
  { length: mevcutYil - 2019 },
  (_, i) => mevcutYil - i
);

const PB_SEMBOL: Record<string, string> = { TRY: "₺", EUR: "€", USD: "$" };
const PB_ISIM: Record<string, string> = {
  TRY: "Türk Lirası",
  EUR: "Euro",
  USD: "Amerikan Doları",
};

// ─── Bakiye Kartı ─────────────────────────────────────────────────────────────

function BakiyeKart({ bakiye }: { bakiye: FirmaBakiye }) {
  const sembol = PB_SEMBOL[bakiye.para_birimi] ?? bakiye.para_birimi;
  const isim = PB_ISIM[bakiye.para_birimi] ?? bakiye.para_birimi;
  const pct =
    bakiye.alacak > 0
      ? Math.min(100, Math.round((bakiye.odenen / bakiye.alacak) * 100))
      : 0;
  const kapandi = bakiye.kalan === 0 && bakiye.alacak > 0;

  return (
    <div className="rounded-xl border border-border bg-card p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-7 w-7 rounded-md bg-muted flex items-center justify-center text-sm font-bold tabular-nums">
            {sembol}
          </span>
          <div>
            <p className="text-xs font-semibold text-foreground leading-none">
              {bakiye.para_birimi}
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{isim}</p>
          </div>
        </div>
        {kapandi ? (
          <span className="inline-flex items-center text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 px-2 py-0.5 rounded-md">
            Kapandı
          </span>
        ) : (
          <span className="inline-flex items-center text-[11px] font-semibold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 px-2 py-0.5 rounded-md">
            Açık
          </span>
        )}
      </div>

      <div>
        <p className="text-[11px] text-muted-foreground mb-0.5">Toplam Alacak</p>
        <p className="text-xl font-bold tabular-nums tracking-tight leading-none">
          {paraFormat(bakiye.alacak, bakiye.para_birimi)}
        </p>
      </div>

      <div className="space-y-1">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-muted-foreground">Tahsilat</span>
          <span className="tabular-nums font-semibold">%{pct}</span>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              kapandi ? "bg-emerald-500" : "bg-primary"
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 divide-x divide-border pt-1">
        <div className="pr-3">
          <p className="text-[11px] text-muted-foreground mb-0.5">Ödenen</p>
          <p className="text-sm font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
            {paraFormat(bakiye.odenen, bakiye.para_birimi)}
          </p>
        </div>
        <div className="pl-3">
          <p className="text-[11px] text-muted-foreground mb-0.5">Kalan</p>
          <p
            className={`text-sm font-semibold tabular-nums ${
              bakiye.kalan > 0
                ? "text-amber-600 dark:text-amber-400"
                : "text-muted-foreground/50"
            }`}
          >
            {bakiye.kalan > 0 ? paraFormat(bakiye.kalan, bakiye.para_birimi) : "—"}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function FirmaDetaySkeleton() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-8 w-24 rounded-lg" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-32 rounded-lg" />
          <Skeleton className="h-8 w-28 rounded-lg" />
          <Skeleton className="h-8 w-24 rounded-lg" />
        </div>
      </div>
      <Skeleton className="h-32 rounded-xl" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-40 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-96 rounded-xl" />
    </div>
  );
}

// ─── Ana Bileşen ──────────────────────────────────────────────────────────────

export function FirmaDetayView({ firmaId }: { firmaId: string }) {
  const router = useRouter();
  const { data: firma, isLoading: firmaYukleniyor } = useFirmaDetay(firmaId);
  const { mutateAsync: firmaSil, isPending: siliniyor } = useFirmaSil();

  const [yil, setYil] = React.useState<"tumu" | number>("tumu");
  const [aktifTab, setAktifTab] = React.useState("belgeler");
  const [modalAcik, setModalAcik] = React.useState(false);
  const [odemeModalAcik, setOdemeModalAcik] = React.useState(false);
  const [silOnayAcik, setSilOnayAcik] = React.useState(false);

  const { data: belgeler = [], isLoading: belgeYukleniyor } = useBelgeList({
    firma_id: firmaId,
    yil: yil === "tumu" ? undefined : yil,
  });

  const bakiyeler = React.useMemo(
    () => hesaplaFirmaBakiyeleri(belgeler),
    [belgeler]
  );

  const acikBelgeler = React.useMemo(
    () => belgeler.filter((b) => b.kalan > 0),
    [belgeler]
  );

  const gecikmisSayisi = React.useMemo(
    () => belgeler.filter((b) => b.gecikmiş).length,
    [belgeler]
  );

  const toplamOdemeSayisi = React.useMemo(
    () => belgeler.reduce((s, b) => s + (b.odemeler?.length ?? 0), 0),
    [belgeler]
  );

  const [exportMenuAcik, setExportMenuAcik] = React.useState(false);
  const [exportYukleniyor, setExportYukleniyor] = React.useState<
    "pdf" | "excel" | null
  >(null);
  const exportMenuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        exportMenuRef.current &&
        !exportMenuRef.current.contains(e.target as Node)
      ) {
        setExportMenuAcik(false);
      }
    };
    if (exportMenuAcik) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [exportMenuAcik]);

  const handleKopyala = async (deger: string, etiket: string) => {
    try {
      await navigator.clipboard.writeText(deger);
      toast.success(`${etiket} kopyalandı.`);
    } catch {
      toast.error("Kopyalanamadı.");
    }
  };

  const handlePdfExport = async () => {
    if (!firma) return;
    setExportYukleniyor("pdf");
    setExportMenuAcik(false);
    try {
      await firmaEkstrePdf({ ...firma, bakiye: bakiyeler }, belgeler, {
        donem: yil === "tumu" ? "Tüm Yıllar" : `${yil} Yılı`,
      });
    } catch {
      toast.error("PDF oluşturulurken hata oluştu.");
    } finally {
      setExportYukleniyor(null);
    }
  };

  const handleExcelExport = () => {
    if (!firma) return;
    setExportYukleniyor("excel");
    setExportMenuAcik(false);
    try {
      cariListeExcel(belgeler, {
        dosyaAdi: `firma-${firma.ad}`,
        yil: yil === "tumu" ? undefined : yil,
      });
    } finally {
      setExportYukleniyor(null);
    }
  };

  const handleSil = async () => {
    if (!firma) return;
    try {
      const sonuc = await firmaSil(firma.id);
      if (sonuc.basarili) {
        toast.success(`"${firma.ad}" silindi.`);
        router.push("/cari/firma");
      } else {
        toast.error(`Hata: ${sonuc.hata}`);
      }
    } finally {
      setSilOnayAcik(false);
    }
  };

  if (firmaYukleniyor) return <FirmaDetaySkeleton />;

  if (!firma) {
    return (
      <div className="flex flex-col items-center justify-center py-28 text-center">
        <div className="h-14 w-14 rounded-xl bg-muted border border-border flex items-center justify-center mb-4">
          <Building2 className="h-6 w-6 text-muted-foreground" />
        </div>
        <p className="text-base font-semibold text-foreground">
          Firma bulunamadı
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Bu firma mevcut değil veya silinmiş olabilir.
        </p>
        <Button
          className="mt-5 gap-1.5"
          onClick={() => router.push("/cari/firma")}
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Firmalar Listesi
        </Button>
      </div>
    );
  }

  const harf = firma.ad.trim().charAt(0).toUpperCase() || "?";
  const acikBakiyeVar = acikBelgeler.length > 0;
  const hicHareketYok = bakiyeler.length === 0 && !belgeYukleniyor;

  return (
    <div className="space-y-5 pb-10">
      {/* ── Üst Aksiyon Barı ── */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push("/cari/firma")}
          className="gap-1.5 h-8 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Firmalar
        </Button>

        <div className="flex flex-wrap items-center gap-2">
          {/* Yıl Filtresi */}
          <Select
            value={String(yil)}
            onValueChange={(v) =>
              setYil(!v || v === "tumu" ? "tumu" : Number(v))
            }
          >
            <SelectTrigger className="h-8 text-xs w-[132px]">
              <CalendarDays className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tumu">Tüm Yıllar</SelectItem>
              {yilSecenekleri.map((y) => (
                <SelectItem key={y} value={String(y)}>
                  {y} Yılı
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Hızlı Ödeme Al */}
          {acikBakiyeVar && (
            <Button
              size="sm"
              variant="secondary"
              className="h-8 text-xs gap-1.5"
              onClick={() => setOdemeModalAcik(true)}
            >
              <CreditCard className="h-3.5 w-3.5" />
              Hızlı Ödeme Al
            </Button>
          )}

          {/* Yeni Belge */}
          <Button
            size="sm"
            className="h-8 text-xs gap-1.5"
            onClick={() =>
              router.push(`/cari/belge/yeni?firma_id=${firma.id}`)
            }
          >
            <Plus className="h-3.5 w-3.5" />
            Yeni Belge
          </Button>

          {/* Dışa Aktar */}
          <div className="relative" ref={exportMenuRef}>
            <Button
              variant="outline"
              size="sm"
              className="h-8 text-xs gap-1.5"
              disabled={!!exportYukleniyor || belgeler.length === 0}
              onClick={() => setExportMenuAcik((p) => !p)}
            >
              {exportYukleniyor ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              Dışa Aktar
              <ChevronDown className="h-3 w-3 opacity-60" />
            </Button>

            {exportMenuAcik && (
              <div className="absolute right-0 mt-1.5 w-44 rounded-xl border border-border bg-popover p-1 shadow-md z-30">
                <button
                  type="button"
                  onClick={handlePdfExport}
                  className="w-full flex items-center gap-2 px-2.5 py-2 text-xs rounded-lg hover:bg-muted transition-colors text-left"
                >
                  <FileDown className="h-3.5 w-3.5 text-rose-500" />
                  PDF Ekstre İndir
                </button>
                <button
                  type="button"
                  onClick={handleExcelExport}
                  className="w-full flex items-center gap-2 px-2.5 py-2 text-xs rounded-lg hover:bg-muted transition-colors text-left"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-600" />
                  Excel Tablo İndir
                </button>
              </div>
            )}
          </div>

          <Button
            variant="outline"
            size="sm"
            className="h-8 text-xs gap-1.5"
            onClick={() => setModalAcik(true)}
          >
            <Edit3 className="h-3.5 w-3.5" />
            Düzenle
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
            onClick={() => setSilOnayAcik(true)}
            title="Firmayı Sil"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* ── Firma Kimlik ve İletişim Bandı ── */}
      <div className="rounded-xl border border-border bg-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center text-base font-bold shrink-0">
              {harf}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg font-bold tracking-tight text-foreground truncate">
                  {firma.ad}
                </h1>
                {hicHareketYok ? (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-muted text-muted-foreground border border-border">
                    Hareket Yok
                  </span>
                ) : acikBakiyeVar ? (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/50">
                    Açık Bakiye
                  </span>
                ) : (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/50">
                    Hesap Kapandı
                  </span>
                )}

                {gecikmisSayisi > 0 && (
                  <button
                    type="button"
                    onClick={() => setAktifTab("belgeler")}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/50 hover:opacity-80 transition-opacity"
                  >
                    <AlertTriangle className="h-3 w-3" />
                    {gecikmisSayisi} Gecikmiş Belge
                  </button>
                )}
              </div>

              {firma.notlar && (
                <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                  {firma.notlar}
                </p>
              )}
            </div>
          </div>

          <div className="text-xs text-muted-foreground tabular-nums shrink-0">
            {belgeler.length} belge · {toplamOdemeSayisi} ödeme
          </div>
        </div>

        {/* İletişim Meta Satırı */}
        <div className="pt-3 border-t border-border/60 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
          {firma.vergi_no && (
            <button
              type="button"
              onClick={() => handleKopyala(firma.vergi_no!, "Vergi No")}
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              title="Vergi numarasını kopyala"
            >
              <Hash className="h-3.5 w-3.5 opacity-70" />
              <span className="font-mono">{firma.vergi_no}</span>
              <Copy className="h-3 w-3 opacity-50" />
            </button>
          )}
          {firma.telefon && (
            <a
              href={`tel:${firma.telefon}`}
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <Phone className="h-3.5 w-3.5 opacity-70" />
              <span className="tabular-nums">{firma.telefon}</span>
            </a>
          )}
          {firma.email && (
            <a
              href={`mailto:${firma.email}`}
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <Mail className="h-3.5 w-3.5 opacity-70" />
              <span>{firma.email}</span>
            </a>
          )}
          {firma.adres && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 opacity-70 shrink-0" />
              <span>{firma.adres}</span>
            </span>
          )}
          {!firma.vergi_no && !firma.telefon && !firma.email && !firma.adres && (
            <span className="text-muted-foreground/60">
              İletişim bilgisi eklenmemiş —{" "}
              <button
                type="button"
                onClick={() => setAktifTab("bilgiler")}
                className="underline hover:text-foreground"
              >
                Firma Bilgileri
              </button>{" "}
              sekmesinden ekleyebilirsiniz.
            </span>
          )}
        </div>
      </div>

      {/* ── Finansal Özet Kartları ── */}
      {belgeYukleniyor ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-40 rounded-xl" />
          ))}
        </div>
      ) : bakiyeler.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {bakiyeler.map((b) => (
            <BakiyeKart key={b.para_birimi} bakiye={b} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border bg-card/50 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
              <FileText className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {yil === "tumu"
                  ? "Bu firmaya ait henüz belge yok"
                  : `${yil} yılına ait belge bulunamadı`}
              </p>
              <p className="text-xs text-muted-foreground">
                Fatura, proforma veya hesap bilgisi ekleyerek cari takibi
                başlatabilirsiniz.
              </p>
            </div>
          </div>
          <Button
            size="sm"
            className="gap-1.5 shrink-0"
            onClick={() =>
              router.push(`/cari/belge/yeni?firma_id=${firma.id}`)
            }
          >
            <Plus className="h-3.5 w-3.5" />
            İlk Belgeyi Oluştur
          </Button>
        </div>
      )}

      {/* ── Sekmeler ── */}
      <Tabs value={aktifTab} onValueChange={setAktifTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="belgeler" className="gap-1.5">
            Belgeler
            <span className="text-[11px] tabular-nums opacity-70">
              ({belgeler.length})
            </span>
          </TabsTrigger>
          <TabsTrigger value="odemeler" className="gap-1.5">
            Ödemeler
            <span className="text-[11px] tabular-nums opacity-70">
              ({toplamOdemeSayisi})
            </span>
          </TabsTrigger>
          <TabsTrigger value="bilgiler">Firma Bilgileri</TabsTrigger>
        </TabsList>

        <TabsContent value="belgeler" className="mt-0">
          <FirmaBelgelerTab
            firmaId={firma.id}
            belgeler={belgeler}
            yukleniyor={belgeYukleniyor}
          />
        </TabsContent>

        <TabsContent value="odemeler" className="mt-0">
          <FirmaOdemelerTab belgeler={belgeler} yukleniyor={belgeYukleniyor} />
        </TabsContent>

        <TabsContent value="bilgiler" className="mt-0">
          <FirmaBilgileriTab firma={firma} />
        </TabsContent>
      </Tabs>

      {/* ── Modallar ── */}
      <FirmaEkleModal
        acik={modalAcik}
        onKapat={() => setModalAcik(false)}
        mevcutFirma={firma}
      />

      {acikBakiyeVar && (
        <TopluOdemeModal
          belgeler={acikBelgeler}
          acik={odemeModalAcik}
          onKapat={() => setOdemeModalAcik(false)}
        />
      )}

      <AlertDialog open={silOnayAcik} onOpenChange={setSilOnayAcik}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Firmayı Sil</AlertDialogTitle>
            <AlertDialogDescription>
              <strong>{firma.ad}</strong> firmasını silmek istediğinize emin
              misiniz?{" "}
              {belgeler.length > 0
                ? `Bu firmaya bağlı ${belgeler.length} belge firma bağlantısından ayrılacaktır.`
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
