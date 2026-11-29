"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Search, Ship, CheckSquare, Square, AlertCircle, FileCheck2,
  FileClock, ReceiptText, ChevronUp, ChevronDown, ChevronsUpDown,
  FileText, ChevronRight, Sparkles, Edit3, Trash2, Loader2, Plus, X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
} from "@/components/ui/context-menu";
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

import { useBelgeSil } from "@/hooks/useCari";
import { formatKur, paraFormat, tarihFormat } from "@/lib/cari";
import { cariListeExcel } from "@/lib/excel/cariExport";
import { seciliBelgelerPdf } from "@/lib/pdf/cariPdf";
import type { BelgeListItem, BelgeTur, OdemeDurumu } from "@/types/cari";
import { TopluOdemeModal } from "./TopluOdemeModal";
import { HizliDuzenleModal } from "./HizliDuzenleModal";
import { TableFloatingBar } from "@/components/ui/TableFloatingBar";

// ─── Tipler ───────────────────────────────────────────────────────────────────

type TurSecim = BelgeTur | "tumu";
type SiralamaSutun = "belge_no" | "tarih" | "tutar" | "kalan" | "odeme_durumu";
interface Siralama { sutun: SiralamaSutun; yon: "asc" | "desc" }

interface FirmaBelgelerTabProps {
  firmaId: string;
  belgeler: BelgeListItem[];
  yukleniyor: boolean;
}

// ─── Durum Badge ──────────────────────────────────────────────────────────────

function DurumBadge({ durum, gecikmiş }: { durum: OdemeDurumu; gecikmiş: boolean }) {
  if (gecikmiş) {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 border border-rose-200 dark:border-rose-800/50">
        <AlertCircle className="h-2.5 w-2.5" /> Gecikmiş
      </span>
    );
  }
  if (durum === "odendi") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
        <FileCheck2 className="h-2.5 w-2.5" /> Ödendi
      </span>
    );
  }
  if (durum === "kismi") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border border-amber-200 dark:border-amber-800/50">
        <FileClock className="h-2.5 w-2.5" /> Kısmi
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 dark:bg-slate-800/50 dark:text-slate-400 border border-slate-200 dark:border-slate-700/50">
      <ReceiptText className="h-2.5 w-2.5" /> Ödenmedi
    </span>
  );
}

// ─── Tür Badge ────────────────────────────────────────────────────────────────

function TurBadge({ tur }: { tur: BelgeTur }) {
  const labels: Record<BelgeTur, string> = {
    fatura: "FAT",
    proforma: "PRF",
    hesap_bilgisi: "HB",
  };
  return (
    <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-semibold tracking-wider border border-border bg-muted/60 text-foreground/80">
      {labels[tur]}
    </span>
  );
}

// ─── Sıralama Başlık ──────────────────────────────────────────────────────────

function SiralamaBaslik({
  label, sutun, aktif, yon, onClick, className = "",
}: {
  label: string;
  sutun: SiralamaSutun;
  aktif: SiralamaSutun | null;
  yon: "asc" | "desc" | null;
  onClick: (s: SiralamaSutun) => void;
  className?: string;
}) {
  const isAktif = aktif === sutun;
  return (
    <button
      onClick={() => onClick(sutun)}
      className={`flex items-center gap-1 text-xs font-semibold hover:text-foreground transition-colors group select-none ${
        isAktif ? "text-foreground" : "text-muted-foreground"
      } ${className}`}
    >
      {label}
      <span className={`transition-colors ${isAktif ? "text-primary" : "text-muted-foreground/30 group-hover:text-muted-foreground"}`}>
        {isAktif && yon === "asc" ? (
          <ChevronUp className="h-3 w-3" />
        ) : isAktif && yon === "desc" ? (
          <ChevronDown className="h-3 w-3" />
        ) : (
          <ChevronsUpDown className="h-3 w-3" />
        )}
      </span>
    </button>
  );
}

// ─── Tablo Satırı ─────────────────────────────────────────────────────────────

function BelgeSatiri({
  belge,
  secili,
  onSecToggle,
  onClick,
  onHizliDuzenle,
  onDuzenle,
  onSil,
}: {
  belge: BelgeListItem;
  secili: boolean;
  onSecToggle: () => void;
  onClick: () => void;
  onHizliDuzenle: (b: BelgeListItem) => void;
  onDuzenle: (b: BelgeListItem) => void;
  onSil: (b: BelgeListItem) => void;
}) {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        render={(triggerProps) => (
          <TableRow
            {...triggerProps}
            className={`group cursor-pointer transition-all duration-150 border-0 border-b border-border/50
              ${belge.gecikmiş ? "bg-rose-50/40 dark:bg-rose-950/15 hover:bg-rose-50/70 dark:hover:bg-rose-950/25" : "hover:bg-muted/40"}
              ${secili ? "bg-primary/5 dark:bg-primary/8" : ""}
              ${triggerProps.className ?? ""}
            `}
          >
            <TableCell className="w-10 py-2" onClick={(e) => { e.stopPropagation(); onSecToggle(); }}>
              <button className="flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
                {secili ? (
                  <CheckSquare className="h-3.5 w-3.5 text-primary" />
                ) : (
                  <Square className="h-3.5 w-3.5 opacity-30 group-hover:opacity-60" />
                )}
              </button>
            </TableCell>
            <TableCell onClick={onClick} className="py-2 font-mono text-xs font-semibold tracking-wide text-foreground/80">
              {belge.belge_no}
            </TableCell>
            <TableCell onClick={onClick} className="py-2">
              <TurBadge tur={belge.tur} />
            </TableCell>
            <TableCell onClick={onClick} className="py-2 text-xs text-muted-foreground whitespace-nowrap tabular-nums">
              {tarihFormat(belge.tarih)}
            </TableCell>
            <TableCell onClick={onClick} className="py-2">
              {belge.gemi_adi ? (
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Ship className="h-3 w-3 shrink-0" />
                  <span className="truncate max-w-[120px]">{belge.gemi_adi}</span>
                </span>
              ) : (
                <span className="text-muted-foreground/25 text-xs">—</span>
              )}
            </TableCell>
            <TableCell onClick={onClick} className="py-2 max-w-[220px] truncate text-sm text-foreground/90">
              {belge.aciklama}
            </TableCell>
            <TableCell onClick={onClick} className="py-2 text-right font-semibold tabular-nums text-sm">
              {paraFormat(belge.tutar, belge.para_birimi)}
              {belge.para_birimi !== "TRY" && belge.kur !== 1 && (
                <div className="text-[10px] text-muted-foreground/60 font-normal">kur {formatKur(belge.kur)}</div>
              )}
            </TableCell>
            <TableCell onClick={onClick} className="py-2 text-right tabular-nums text-sm">
              {belge.kalan > 0 ? (
                <span className={`font-semibold ${belge.gecikmiş ? "text-rose-600 dark:text-rose-400" : "text-amber-600 dark:text-amber-400"}`}>
                  {paraFormat(
                    belge.para_birimi !== "TRY" && belge.kur > 0
                      ? belge.kalan / belge.kur
                      : belge.kalan,
                    belge.para_birimi
                  )}
                </span>
              ) : (
                <span className="text-emerald-600 dark:text-emerald-400 text-[11px] font-semibold">✓ Kapandı</span>
              )}
            </TableCell>
            <TableCell onClick={onClick} className="py-2">
              <DurumBadge durum={belge.odeme_durumu} gecikmiş={belge.gecikmiş} />
            </TableCell>
            <TableCell onClick={onClick} className="py-2 w-8">
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/20 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </TableCell>
          </TableRow>
        )}
      />
      <ContextMenuContent className="w-48">
        <ContextMenuItem
          onClick={() => onHizliDuzenle(belge)}
          className="gap-2 cursor-pointer text-xs"
        >
          <Sparkles className="h-3.5 w-3.5 text-muted-foreground" />
          <span>Hızlı Düzenle</span>
        </ContextMenuItem>
        <ContextMenuItem
          onClick={() => onDuzenle(belge)}
          className="gap-2 cursor-pointer text-xs"
        >
          <Edit3 className="h-3.5 w-3.5 text-muted-foreground" />
          <span>Düzenle</span>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem
          variant="destructive"
          onClick={() => onSil(belge)}
          className="gap-2 cursor-pointer text-xs text-rose-600 dark:text-rose-400"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Sil</span>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

// ─── Tablo Skeleton ───────────────────────────────────────────────────────────

function ListeSkeleton() {
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-4 py-3.5 border-b border-border/30 last:border-0">
          <Skeleton className="h-3.5 w-3.5 rounded shrink-0" />
          <Skeleton className="h-3 w-20 rounded" />
          <Skeleton className="h-4 w-8 rounded" />
          <Skeleton className="h-3 w-16 rounded" />
          <Skeleton className="h-3 w-32 rounded flex-1" />
          <Skeleton className="h-3 w-16 rounded ml-auto" />
          <Skeleton className="h-4 w-14 rounded-full" />
        </div>
      ))}
    </div>
  );
}

// ─── Ana Bileşen ──────────────────────────────────────────────────────────────

export function FirmaBelgelerTab({ firmaId, belgeler, yukleniyor }: FirmaBelgelerTabProps) {
  const router = useRouter();
  const { mutateAsync: belgeSilMutation, isPending: siliniyor } = useBelgeSil();

  // ── Filtre state ──
  const [arama, setArama] = React.useState("");
  const [tur, setTur] = React.useState<TurSecim>("tumu");
  const [seciliDurumlar, setSeciliDurumlar] = React.useState<Set<OdemeDurumu>>(new Set());

  // ── Seçim state ──
  const [seciliIds, setSeciliIds] = React.useState<Set<string>>(new Set());
  const [topluOdemeAcik, setTopluOdemeAcik] = React.useState(false);
  const [hizliDuzenleBelge, setHizliDuzenleBelge] = React.useState<BelgeListItem | null>(null);
  const [silinecekBelge, setSilinecekBelge] = React.useState<BelgeListItem | null>(null);

  // ── Sıralama ──
  const [siralama, setSiralama] = React.useState<Siralama | null>(null);

  const siralamaToggle = (sutun: SiralamaSutun) => {
    setSiralama((prev) => {
      if (!prev || prev.sutun !== sutun) return { sutun, yon: "asc" };
      if (prev.yon === "asc") return { sutun, yon: "desc" };
      return null;
    });
  };

  // ── Tür sayıları ──
  const turSayilari = React.useMemo(() => {
    const sayim: Record<TurSecim, number> = { tumu: belgeler.length, fatura: 0, proforma: 0, hesap_bilgisi: 0 };
    for (const b of belgeler) sayim[b.tur] = (sayim[b.tur] ?? 0) + 1;
    return sayim;
  }, [belgeler]);

  // ── Filtrelenmiş + sıralanmış belgeler ──
  const filtrelenmis = React.useMemo(() => {
    let sonuc = belgeler;

    if (arama.trim()) {
      const q = arama.trim().toLowerCase();
      sonuc = sonuc.filter(
        (b) =>
          b.belge_no.toLowerCase().includes(q) ||
          (b.aciklama ?? "").toLowerCase().includes(q) ||
          (b.gemi_adi ?? "").toLowerCase().includes(q)
      );
    }

    if (tur !== "tumu") {
      sonuc = sonuc.filter((b) => b.tur === tur);
    }

    if (seciliDurumlar.size > 0) {
      sonuc = sonuc.filter((b) => {
        if (b.gecikmiş && seciliDurumlar.has("odenmedi")) return true;
        return seciliDurumlar.has(b.odeme_durumu);
      });
    }

    if (siralama) {
      sonuc = [...sonuc].sort((a, b) => {
        const { sutun, yon } = siralama;
        let cmp = 0;
        if (sutun === "belge_no") cmp = a.belge_no.localeCompare(b.belge_no, "tr");
        else if (sutun === "tarih") cmp = a.tarih.localeCompare(b.tarih);
        else if (sutun === "tutar") cmp = a.tutar * a.kur - b.tutar * b.kur;
        else if (sutun === "kalan") cmp = a.kalan - b.kalan;
        else if (sutun === "odeme_durumu") {
          const s: Record<string, number> = { odenmedi: 0, kismi: 1, odendi: 2 };
          cmp = (s[a.odeme_durumu] ?? 0) - (s[b.odeme_durumu] ?? 0);
        }
        return yon === "asc" ? cmp : -cmp;
      });
    }

    return sonuc;
  }, [belgeler, arama, tur, seciliDurumlar, siralama]);

  const toggleSec = (id: string) => {
    setSeciliIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const tumunuSec = () => {
    const hepsiSecili = filtrelenmis.every((b) => seciliIds.has(b.id));
    setSeciliIds((prev) => {
      const next = new Set(prev);
      if (hepsiSecili) {
        filtrelenmis.forEach((b) => next.delete(b.id));
      } else {
        filtrelenmis.forEach((b) => next.add(b.id));
      }
      return next;
    });
  };

  const seciliBelgeler = belgeler.filter((b) => seciliIds.has(b.id));
  const seciliAcikBelgeler = seciliBelgeler.filter((b) => b.odeme_durumu !== "odendi");

  const handleBelgeSil = async () => {
    if (!silinecekBelge) return;
    try {
      const res = await belgeSilMutation(silinecekBelge.id);
      if (res.basarili) {
        toast.success("Belge silindi.");
        setSeciliIds((prev) => { const next = new Set(prev); next.delete(silinecekBelge.id); return next; });
      } else {
        toast.error(`Hata: ${res.hata}`);
      }
    } catch {
      toast.error("Belge silinirken hata oluştu.");
    } finally {
      setSilinecekBelge(null);
    }
  };

  // ── Durum chip renkleri ──
  const DURUM_CHIPS: { deger: OdemeDurumu; etiket: string; aktif: string; pasif: string }[] = [
    { deger: "odenmedi", etiket: "Ödenmedi", aktif: "bg-slate-700 text-white border-slate-700", pasif: "border-slate-200 text-slate-600 hover:border-slate-400 dark:border-slate-700 dark:text-slate-400" },
    { deger: "kismi", etiket: "Kısmi", aktif: "bg-amber-500 text-white border-amber-500", pasif: "border-amber-200 text-amber-700 hover:border-amber-400 dark:border-amber-800 dark:text-amber-400" },
    { deger: "odendi", etiket: "Ödendi", aktif: "bg-emerald-600 text-white border-emerald-600", pasif: "border-emerald-200 text-emerald-700 hover:border-emerald-400 dark:border-emerald-800 dark:text-emerald-400" },
  ];

  const herhangiBirFiltre = !!(arama || tur !== "tumu" || seciliDurumlar.size > 0);

  return (
    <div className="space-y-4 pb-24">

      {/* ── Üst Araç Çubuğu ── */}
      <div className="flex flex-wrap items-center gap-2">

        {/* Arama */}
        <div className="relative min-w-0 w-56">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground/60 pointer-events-none" />
          <Input
            placeholder="Belge, açıklama, gemi…"
            value={arama}
            onChange={(e) => setArama(e.target.value)}
            className="pl-8 h-8 rounded-lg text-xs border-input bg-background"
          />
          {arama && (
            <button
              onClick={() => setArama("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>

        {/* Tür filter pills */}
        <div className="flex items-center gap-1">
          {(["tumu", "fatura", "proforma", "hesap_bilgisi"] as TurSecim[]).map((t) => {
            const labels: Record<TurSecim, string> = { tumu: "Tümü", fatura: "Fatura", proforma: "Proforma", hesap_bilgisi: "Hesap Bilgisi" };
            const aktif = tur === t;
            return (
              <button
                key={t}
                onClick={() => setTur(t)}
                className={`h-8 px-3 rounded-lg border text-xs font-semibold transition-all duration-150 flex items-center gap-1.5
                  ${aktif
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-background border-border/60 text-muted-foreground hover:text-foreground hover:border-border"
                  }`}
              >
                {labels[t]}
                <span className={`text-[10px] font-black tabular-nums ${aktif ? "opacity-70" : "opacity-50"}`}>
                  {turSayilari[t]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Durum chips */}
        <div className="flex items-center gap-1">
          {DURUM_CHIPS.map(({ deger, etiket, aktif, pasif }) => {
            const isAktif = seciliDurumlar.has(deger);
            return (
              <button
                key={deger}
                onClick={() => {
                  setSeciliDurumlar((prev) => {
                    const next = new Set(prev);
                    if (next.has(deger)) next.delete(deger);
                    else next.add(deger);
                    return next;
                  });
                }}
                className={`flex items-center gap-1 h-8 px-3 rounded-lg border text-xs font-semibold transition-all duration-150
                  ${isAktif ? aktif + " shadow-sm" : "bg-background " + pasif}`}
              >
                {isAktif && <CheckSquare className="h-3 w-3" />}
                {etiket}
              </button>
            );
          })}
        </div>

        <div className="flex-1" />

        {/* Toplu Ödeme */}
        {seciliIds.size > 0 && (
          <Button
            size="sm"
            onClick={() => setTopluOdemeAcik(true)}
            className="h-8 rounded-lg gap-1.5 text-xs"
          >
            Toplu Ödeme Al ({seciliIds.size})
          </Button>
        )}
      </div>

      {/* ── İçerik ── */}
      {yukleniyor ? (
        <ListeSkeleton />
      ) : filtrelenmis.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="h-14 w-14 rounded-xl bg-muted/40 border border-border/40 flex items-center justify-center mb-4">
            <FileText className="h-6 w-6 text-muted-foreground/30" />
          </div>
          <p className="text-sm font-semibold text-foreground/70">
            {herhangiBirFiltre ? "Sonuç bulunamadı" : "Henüz belge yok"}
          </p>
          <p className="text-xs text-muted-foreground/50 mt-1 max-w-xs">
            {herhangiBirFiltre
              ? "Filtrelerinizi değiştirerek tekrar deneyin"
              : "Bu firmaya ait ilk belgeyi ekleyin"}
          </p>
          {!herhangiBirFiltre && (
            <Button
              size="sm"
              className="mt-4 h-8 gap-1.5 text-xs"
              onClick={() => router.push(`/cari/belge/yeni?firmaId=${firmaId}`)}
            >
              <Plus className="h-3.5 w-3.5" /> Yeni Belge
            </Button>
          )}
          {herhangiBirFiltre && (
            <button
              onClick={() => { setArama(""); setTur("tumu"); setSeciliDurumlar(new Set()); }}
              className="mt-3 text-xs text-primary hover:underline flex items-center gap-1"
            >
              <X className="h-3 w-3" /> Filtreleri temizle
            </button>
          )}
        </div>
      ) : (
        <div className="rounded-xl border border-border overflow-hidden bg-card">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/20 hover:bg-muted/20 border-b border-border/50">
                <TableHead className="w-10 py-3">
                  <button
                    onClick={tumunuSec}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {filtrelenmis.length > 0 && filtrelenmis.every((b) => seciliIds.has(b.id)) ? (
                      <CheckSquare className="h-3.5 w-3.5 text-primary" />
                    ) : (
                      <Square className="h-3.5 w-3.5 opacity-40" />
                    )}
                  </button>
                </TableHead>
                <TableHead className="py-3">
                  <SiralamaBaslik label="Belge No" sutun="belge_no" aktif={siralama?.sutun ?? null} yon={siralama?.yon ?? null} onClick={siralamaToggle} />
                </TableHead>
                <TableHead className="py-3 text-xs font-semibold text-muted-foreground">Tür</TableHead>
                <TableHead className="py-3">
                  <SiralamaBaslik label="Tarih" sutun="tarih" aktif={siralama?.sutun ?? null} yon={siralama?.yon ?? null} onClick={siralamaToggle} />
                </TableHead>
                <TableHead className="py-3 text-xs font-semibold text-muted-foreground">Gemi</TableHead>
                <TableHead className="py-3 text-xs font-semibold text-muted-foreground">Açıklama</TableHead>
                <TableHead className="py-3 text-right">
                  <SiralamaBaslik label="Tutar" sutun="tutar" aktif={siralama?.sutun ?? null} yon={siralama?.yon ?? null} onClick={siralamaToggle} className="justify-end w-full" />
                </TableHead>
                <TableHead className="py-3 text-right">
                  <SiralamaBaslik label="Kalan" sutun="kalan" aktif={siralama?.sutun ?? null} yon={siralama?.yon ?? null} onClick={siralamaToggle} className="justify-end w-full" />
                </TableHead>
                <TableHead className="py-3">
                  <SiralamaBaslik label="Durum" sutun="odeme_durumu" aktif={siralama?.sutun ?? null} yon={siralama?.yon ?? null} onClick={siralamaToggle} />
                </TableHead>
                <TableHead className="w-8 py-3" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtrelenmis.map((belge) => (
                <BelgeSatiri
                  key={belge.id}
                  belge={belge}
                  secili={seciliIds.has(belge.id)}
                  onSecToggle={() => toggleSec(belge.id)}
                  onClick={() => router.push(`/cari/belge/${belge.id}`)}
                  onHizliDuzenle={setHizliDuzenleBelge}
                  onDuzenle={(b) => router.push(`/cari/belge/${b.id}/duzenle`)}
                  onSil={setSilinecekBelge}
                />
              ))}
            </TableBody>
          </Table>
          <div className="px-4 py-2 border-t border-border/30 bg-muted/10 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {filtrelenmis.length} belge
              {seciliIds.size > 0 && (
                <span className="text-primary font-semibold ml-2">· {seciliIds.size} seçili</span>
              )}
            </span>
          </div>
        </div>
      )}

      {/* ── Toplu Seçim Çubuğu ── */}
      <TableFloatingBar
        seciliCount={seciliIds.size}
        onTemizle={() => setSeciliIds(new Set())}
        onPdf={() => seciliBelgelerPdf(seciliBelgeler)}
        onXlsx={() => cariListeExcel(seciliBelgeler)}
        goster={{ pdf: true, xlsx: true, docx: false }}
      />

      {/* ── Toplu Ödeme Modal ── */}
      {topluOdemeAcik && (
        <TopluOdemeModal
          belgeler={seciliAcikBelgeler.length > 0 ? seciliAcikBelgeler : seciliBelgeler}
          acik={topluOdemeAcik}
          onKapat={() => {
            setTopluOdemeAcik(false);
            setSeciliIds(new Set());
          }}
        />
      )}

      {/* ── Hızlı Düzenle Modal ── */}
      <HizliDuzenleModal
        belge={hizliDuzenleBelge}
        acik={!!hizliDuzenleBelge}
        onKapat={() => setHizliDuzenleBelge(null)}
      />

      {/* ── Silme Onay ── */}
      <AlertDialog
        open={!!silinecekBelge}
        onOpenChange={(open) => { if (!open) setSilinecekBelge(null); }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Belgeyi Sil?</AlertDialogTitle>
            <AlertDialogDescription>
              <span className="font-semibold text-foreground">{silinecekBelge?.belge_no}</span> numaralı belge ve ilişkili tüm ödeme/dosya kayıtları kalıcı olarak silinecek. Bu işlem geri alınamaz.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={siliniyor}>İptal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleBelgeSil}
              disabled={siliniyor}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 gap-1.5"
            >
              {siliniyor && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {siliniyor ? "Siliniyor…" : "Evet, Sil"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
