"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Edit3, Trash2, AlertCircle,
  Building2, Calendar, Ship, Banknote,
  CreditCard, CheckCircle2, Clock, Loader2,
  Save, Plus, Paperclip, StickyNote,
  FileText, ExternalLink, X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HelpInfo } from "@/components/ui/help-info";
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

import {
  useBelgeDetay,
  useBelgeSil,
  useOdemeSil,
  useBelgeNotlarGuncelle,
} from "@/hooks/useCari";
import {
  paraFormat,
  formatKur,
  tarihFormat,
  odemeYontemEtiket,
  odemeYontemBadgeClass,
} from "@/lib/cari";
import type { BelgeTur, OdemeDurumu, Odeme } from "@/types/cari";
import { OdemeEkleModal } from "./OdemeEkleModal";
import { BelgeDosyaPanel } from "./BelgeDosyaPanel";
import { belgeDetayPdf } from "@/lib/pdf/cariPdf";

// ─── Konfigürasyon ────────────────────────────────────────────────────────────

const TUR_CFG: Record<string, { label: string; color: string }> = {
  fatura:        { label: "Resmi Fatura",  color: "#3b82f6" },
  proforma:      { label: "Proforma",      color: "#8b5cf6" },
  hesap_bilgisi: { label: "Hesap Bilgisi", color: "#64748b" },
};

type DurumKey = "odendi" | "kismi" | "odenmedi" | "gecikmiş";
const DURUM_CFG: Record<DurumKey, {
  label: string;
  textCls: string;
  bgCls: string;
  borderCls: string;
  barCls: string;
  icon: React.ElementType;
}> = {
  odendi: {
    label: "Ödendi",
    textCls: "text-emerald-700 dark:text-emerald-400",
    bgCls: "bg-emerald-50 dark:bg-emerald-950/30",
    borderCls: "border-emerald-200 dark:border-emerald-800/50",
    barCls: "bg-emerald-500",
    icon: CheckCircle2,
  },
  kismi: {
    label: "Kısmi Ödendi",
    textCls: "text-amber-700 dark:text-amber-400",
    bgCls: "bg-amber-50 dark:bg-amber-950/30",
    borderCls: "border-amber-200 dark:border-amber-800/50",
    barCls: "bg-amber-500",
    icon: Clock,
  },
  odenmedi: {
    label: "Ödenmedi",
    textCls: "text-slate-600 dark:text-slate-400",
    bgCls: "bg-slate-50 dark:bg-slate-800/30",
    borderCls: "border-slate-200 dark:border-slate-700/50",
    barCls: "bg-slate-300 dark:bg-slate-600",
    icon: Clock,
  },
  gecikmiş: {
    label: "Gecikmiş",
    textCls: "text-rose-700 dark:text-rose-400",
    bgCls: "bg-rose-50 dark:bg-rose-950/30",
    borderCls: "border-rose-200 dark:border-rose-800/50",
    barCls: "bg-rose-500",
    icon: AlertCircle,
  },
};

function getDurum(durum: OdemeDurumu, gecikmiş: boolean): DurumKey {
  if (gecikmiş) return "gecikmiş";
  return durum;
}

// ─── Ödeme Satırı ─────────────────────────────────────────────────────────────

function OdemeItem({ odeme, belgeId, index }: { odeme: Odeme; belgeId: string; index: number }) {
  const { mutateAsync: sil, isPending } = useOdemeSil();
  const [silOnay, setSilOnay] = React.useState(false);

  const handleSil = async () => {
    const sonuc = await sil({ odemeId: odeme.id, belgeId });
    if (sonuc.basarili) toast.success("Ödeme silindi.");
    else toast.error(`Hata: ${sonuc.hata}`);
    setSilOnay(false);
  };

  return (
    <>
      <div className="relative group px-4 py-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-semibold text-foreground">
                  {tarihFormat(odeme.tarih)}
                </span>
                <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold ${odemeYontemBadgeClass(odeme.yontem)}`}>
                  {odemeYontemEtiket(odeme.yontem)}
                </span>
              </div>
              {odeme.aciklama && (
                <p className="text-xs text-muted-foreground mt-0.5 truncate">{odeme.aciklama}</p>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="text-right">
                <p className="text-sm font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                  +{paraFormat(odeme.tutar, odeme.para_birimi)}
                </p>
                {odeme.kur !== 1 && (
                  <p className="text-[10px] text-muted-foreground tabular-nums">
                    = {paraFormat(odeme.tutar * odeme.kur, "TRY")}
                  </p>
                )}
              </div>
              <button
                onClick={() => setSilOnay(true)}
                disabled={isPending}
                className="opacity-0 group-hover:opacity-100 h-7 w-7 rounded-lg flex items-center justify-center
                  text-muted-foreground/50 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30
                  transition-all shrink-0"
              >
                {isPending
                  ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  : <Trash2 className="h-3.5 w-3.5" />
                }
              </button>
            </div>
          </div>
        </div>
      </div>

      <AlertDialog open={silOnay} onOpenChange={setSilOnay}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Ödemeyi sil?</AlertDialogTitle>
            <AlertDialogDescription>
              {tarihFormat(odeme.tarih)} tarihli {paraFormat(odeme.tutar, odeme.para_birimi)} tutarındaki
              ödeme kalıcı olarak silinecek.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>İptal</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleSil}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >Evet, Sil</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

// ─── Not Paneli ───────────────────────────────────────────────────────────────

function NotPanel({ belgeId, notlar }: { belgeId: string; notlar: string | null }) {
  const { mutateAsync: kaydet, isPending } = useBelgeNotlarGuncelle();
  const [not, setNot] = React.useState(notlar ?? "");
  const degisti = not !== (notlar ?? "");

  const handle = async () => {
    const sonuc = await kaydet({ id: belgeId, notlar: not.trim() || null });
    if (sonuc.basarili) toast.success("Notlar kaydedildi.");
    else toast.error(`Hata: ${sonuc.hata}`);
  };

  return (
    <div className="space-y-3">
      <Textarea
        value={not}
        onChange={(e) => setNot(e.target.value)}
        placeholder="Bu belge hakkında notlarınızı buraya yazın…"
        className="min-h-[160px] resize-none text-sm bg-muted/20 border-border/50 focus:bg-background transition-colors rounded-xl"
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {not.length > 0 ? `${not.length} karakter` : ""}
        </span>
        <Button onClick={handle} disabled={!degisti || isPending} size="sm" className="gap-1.5 h-8 text-xs">
          {isPending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
          {isPending ? "Kaydediliyor…" : "Kaydet"}
        </Button>
      </div>
    </div>
  );
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function DetaySheetSkeleton() {
  return (
    <div className="space-y-5 animate-pulse p-6">
      <Skeleton className="h-6 w-32 rounded-lg" />
      <Skeleton className="h-24 rounded-xl" />
      <Skeleton className="h-16 rounded-xl" />
      <Skeleton className="h-32 rounded-xl" />
      <Skeleton className="h-48 rounded-xl" />
    </div>
  );
}

// ─── Ana Bileşen ──────────────────────────────────────────────────────────────

interface BelgeDetaySheetProps {
  belgeId: string | null;
  acik: boolean;
  onKapat: () => void;
  onDuzenle?: (belgeId: string) => void;
  onSilIste?: (belgeId: string) => void;
  varsayilanSekme?: "odemeler" | "dosyalar" | "notlar";
}

export function BelgeDetaySheet({
  belgeId,
  acik,
  onKapat,
  onDuzenle,
  onSilIste,
  varsayilanSekme = "odemeler",
}: BelgeDetaySheetProps) {
  const router = useRouter();
  const { data: belge, isLoading } = useBelgeDetay(belgeId ?? "");
  const { mutateAsync: belgeSil, isPending: siliniyor } = useBelgeSil();

  const [odemeModalAcik, setOdemeModalAcik] = React.useState(false);
  const [silOnay, setSilOnay] = React.useState(false);

  const handleBelgeSil = async () => {
    if (!belge) return;
    const sonuc = await belgeSil(belge.id);
    if (sonuc.basarili) {
      toast.success("Belge silindi.");
      onKapat();
    } else {
      toast.error(`Hata: ${sonuc.hata}`);
    }
    setSilOnay(false);
  };

  const handlePdfIndir = async () => {
    if (!belge) return;
    try {
      await belgeDetayPdf(belge);
      toast.success("PDF fişi başarıyla indirildi.");
    } catch {
      toast.error("PDF oluşturulurken hata oluştu.");
    }
  };

  if (!belgeId) return null;

  const renderIcerik = () => {
    if (isLoading || !belge) return <DetaySheetSkeleton />;

    const tlTutari = belge.tutar * belge.kur;
    const pct = tlTutari > 0 ? Math.min(100, (belge.odenen_toplam_tl / tlTutari) * 100) : 0;
    const durumKey = getDurum(belge.odeme_durumu, belge.gecikmiş);
    const dc = DURUM_CFG[durumKey];
    const DurumIcon = dc.icon;
    const tc = TUR_CFG[belge.tur] ?? TUR_CFG.fatura;

    return (
      <div className="flex flex-col h-full">
        {/* Durum renkli üst çizgi */}
        <div className={`h-[3px] shrink-0 ${dc.barCls}`} />

        {/* Header */}
        <div className="px-5 pt-4 pb-3 border-b border-border/40 shrink-0">
          <div className="flex items-start justify-between gap-3 pr-7">
            <div className="min-w-0">
              {/* Tür + Belge No */}
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg text-[10px] font-bold border"
                  style={{
                    background: `${tc.color}14`,
                    color: tc.color,
                    borderColor: `${tc.color}35`,
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: tc.color }} />
                  {tc.label}
                </span>
                <span className="font-mono text-xs font-bold text-muted-foreground tracking-widest">
                  {belge.belge_no}
                </span>
              </div>
              <h2 className="text-base font-black tracking-tight leading-snug truncate">
                {belge.aciklama || "Açıklama yok"}
              </h2>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border mt-1.5 ${dc.textCls} ${dc.bgCls} ${dc.borderCls}`}>
                <DurumIcon className="h-3 w-3" />
                {dc.label}
              </span>
            </div>
          </div>

          {/* Hızlı Aksiyonlar */}
          <div className="flex items-center gap-1.5 mt-3 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePdfIndir}
              className="gap-1.5 h-7 text-xs"
            >
              <FileText className="h-3 w-3" />
              PDF
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push(`/cari/belge/${belge.id}`)}
              className="gap-1.5 h-7 text-xs"
            >
              <ExternalLink className="h-3 w-3" />
              Tam Görünüm
            </Button>
            {onDuzenle && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => { onKapat(); onDuzenle(belge.id); }}
                className="gap-1.5 h-7 text-xs"
              >
                <Edit3 className="h-3 w-3" />
                Düzenle
              </Button>
            )}
            {onSilIste && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSilOnay(true)}
                className="gap-1.5 h-7 text-xs text-destructive border-destructive/40 hover:bg-destructive/10 hover:border-destructive"
              >
                <Trash2 className="h-3 w-3" />
                Sil
              </Button>
            )}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto">

          {/* Gecikmiş Uyarı */}
          {belge.gecikmiş && (
            <div className="mx-4 mt-4 flex items-center gap-3 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/50 px-4 py-2.5">
              <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0" />
              <p className="text-xs text-rose-700 dark:text-rose-400">
                <strong>30 gün geçti</strong> — bu belge hâlâ ödenmedi.
              </p>
            </div>
          )}

          {/* Tutar Özeti */}
          <div className="px-5 py-4 space-y-3">
            {/* Büyük Tutar */}
            <div>
              <p className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground mb-0.5">
                Toplam Alacak
              </p>
              <p className="text-3xl font-black tracking-tight tabular-nums leading-none">
                {paraFormat(belge.tutar, belge.para_birimi)}
              </p>
              {belge.kur !== 1 && (
                <p className="text-xs text-muted-foreground tabular-nums mt-1">
                  × {formatKur(belge.kur)} kur ={" "}
                  <strong className="text-foreground">{paraFormat(tlTutari, "TRY")}</strong>
                </p>
              )}
            </div>

            {/* Progress */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-muted-foreground flex items-center gap-1">
                  Tahsilat oranı
                  <HelpInfo
                    title="Tahsilat Oranı"
                    description="Belgenin toplam alacak tutarına karşılık şimdiye kadar tahsil edilen ödemelerin yüzdesel tamamlanma oranıdır."
                    side="right"
                  />
                </span>
                <span className="font-bold tabular-nums">{Math.round(pct)}%</span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ease-out ${dc.barCls}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>

            {/* Ödenen / Kalan / Tahsilat */}
            <div className="grid grid-cols-3 rounded-xl border border-border/40 overflow-hidden divide-x divide-border/40">
              <div className="px-3 py-2.5">
                <p className="text-[9px] text-muted-foreground font-medium uppercase tracking-wider mb-0.5">Ödenen</p>
                <p className="text-sm font-black tabular-nums text-emerald-600 dark:text-emerald-400">
                  {paraFormat(belge.odenen_toplam_tl, "TRY")}
                </p>
              </div>
              <div className="px-3 py-2.5">
                <p className="text-[9px] text-muted-foreground font-medium uppercase tracking-wider mb-0.5">Kalan</p>
                <p className={`text-sm font-black tabular-nums ${
                  belge.kalan <= 0
                    ? "text-emerald-600 dark:text-emerald-400"
                    : belge.gecikmiş
                    ? "text-rose-600 dark:text-rose-400"
                    : "text-amber-600 dark:text-amber-400"
                }`}>
                  {belge.kalan > 0 ? paraFormat(belge.kalan, "TRY") : "Kapandı ✓"}
                </p>
              </div>
              <div className="px-3 py-2.5">
                <p className="text-[9px] text-muted-foreground font-medium uppercase tracking-wider mb-0.5">Tahsilat</p>
                <p className="text-sm font-black tabular-nums">{Math.round(pct)}%</p>
              </div>
            </div>

            {/* Meta bilgiler */}
            <div className="grid grid-cols-2 gap-2 pt-1 border-t border-border/40">
              <div className="flex items-center gap-2.5 rounded-xl bg-muted/30 px-3 py-2.5">
                <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <p className="text-[9px] text-muted-foreground font-medium uppercase tracking-wider">Tarih</p>
                  <p className="text-xs font-semibold truncate">{tarihFormat(belge.tarih)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-muted/30 px-3 py-2.5">
                <Building2 className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <p className="text-[9px] text-muted-foreground font-medium uppercase tracking-wider">Firma</p>
                  <p className="text-xs font-semibold truncate">{belge.firma?.ad ?? "—"}</p>
                </div>
              </div>
              {belge.gemi_adi && (
                <div className="flex items-center gap-2.5 rounded-xl bg-muted/30 px-3 py-2.5">
                  <Ship className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[9px] text-muted-foreground font-medium uppercase tracking-wider">Gemi</p>
                    <p className="text-xs font-semibold truncate">{belge.gemi_adi}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2.5 rounded-xl bg-muted/30 px-3 py-2.5">
                <Banknote className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <p className="text-[9px] text-muted-foreground font-medium uppercase tracking-wider">Para Birimi</p>
                  <p className="text-xs font-semibold">{belge.para_birimi}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="px-4 pb-6">
            <Tabs key={`${belge.id}-${varsayilanSekme}`} defaultValue={varsayilanSekme}>
              <div className="rounded-2xl border border-border/50 bg-card overflow-hidden">
                <TabsList className="w-full h-auto p-0 bg-transparent rounded-none border-b border-border/40 grid grid-cols-3">
                  <TabsTrigger
                    value="odemeler"
                    className="rounded-none border-0 border-b-2 border-transparent data-[state=active]:border-foreground
                      data-[state=active]:bg-transparent data-[state=active]:shadow-none
                      h-10 gap-1 text-[11px] font-medium text-muted-foreground data-[state=active]:text-foreground"
                  >
                    <CreditCard className="h-3 w-3" />
                    Ödemeler
                    {belge.odemeler.length > 0 && (
                      <span className="h-4 min-w-[16px] px-1 rounded-full bg-primary/15 text-primary text-[9px] font-black flex items-center justify-center">
                        {belge.odemeler.length}
                      </span>
                    )}
                  </TabsTrigger>
                  <TabsTrigger
                    value="dosyalar"
                    className="rounded-none border-0 border-b-2 border-transparent data-[state=active]:border-foreground
                      data-[state=active]:bg-transparent data-[state=active]:shadow-none
                      h-10 gap-1 text-[11px] font-medium text-muted-foreground data-[state=active]:text-foreground"
                  >
                    <Paperclip className="h-3 w-3" />
                    Dosyalar
                    {belge.dosyalar.length > 0 && (
                      <span className="h-4 min-w-[16px] px-1 rounded-full bg-primary/15 text-primary text-[9px] font-black flex items-center justify-center">
                        {belge.dosyalar.length}
                      </span>
                    )}
                  </TabsTrigger>
                  <TabsTrigger
                    value="notlar"
                    className="rounded-none border-0 border-b-2 border-transparent data-[state=active]:border-foreground
                      data-[state=active]:bg-transparent data-[state=active]:shadow-none
                      h-10 gap-1 text-[11px] font-medium text-muted-foreground data-[state=active]:text-foreground"
                  >
                    <StickyNote className="h-3 w-3" />
                    Notlar
                    {belge.notlar && <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />}
                  </TabsTrigger>
                </TabsList>

                {/* Ödemeler */}
                <TabsContent value="odemeler" className="mt-0">
                  <div className="p-3 flex items-center justify-between border-b border-border/30">
                    <p className="text-xs text-muted-foreground">
                      {belge.odemeler.length > 0 ? `${belge.odemeler.length} kayıt` : "Kayıt yok"}
                    </p>
                    <Button
                      size="sm"
                      onClick={() => setOdemeModalAcik(true)}
                      disabled={belge.odeme_durumu === "odendi"}
                      className="gap-1.5 h-7 text-xs"
                    >
                      <Plus className="h-3 w-3" />
                      Ödeme Ekle
                    </Button>
                  </div>

                  {belge.odemeler.length === 0 ? (
                    <div className="py-10 flex flex-col items-center justify-center text-center gap-2">
                      <div className="h-9 w-9 rounded-xl bg-muted/40 flex items-center justify-center">
                        <CreditCard className="h-4 w-4 text-muted-foreground/30" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground/60">Ödeme yok</p>
                        <p className="text-xs text-muted-foreground/50 mt-0.5">İlk ödemeyi ekleyin</p>
                      </div>
                    </div>
                  ) : (
                    <div className="divide-y divide-border/30">
                      {belge.odemeler.map((odeme, i) => (
                        <OdemeItem key={odeme.id} odeme={odeme} belgeId={belge.id} index={i} />
                      ))}
                    </div>
                  )}

                  {belge.odemeler.length > 0 && (
                    <div className="px-4 py-2.5 border-t border-border/30 bg-muted/20 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Toplam ödenen</span>
                      <span className="text-xs font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                        {paraFormat(belge.odenen_toplam_tl, "TRY")}
                      </span>
                    </div>
                  )}
                </TabsContent>

                {/* Dosyalar */}
                <TabsContent value="dosyalar" className="mt-0 p-4">
                  <BelgeDosyaPanel
                    belgeId={belge.id}
                    sirketId={belge.sirket_id}
                    dosyalar={belge.dosyalar}
                  />
                </TabsContent>

                {/* Notlar */}
                <TabsContent value="notlar" className="mt-0 p-4">
                  <NotPanel belgeId={belge.id} notlar={belge.notlar} />
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>

        {/* Ödeme Modal */}
        {odemeModalAcik && belge && (
          <OdemeEkleModal
            belgeId={belge.id}
            kalanTutar={belge.kalan}
            belgePb={belge.para_birimi}
            acik={odemeModalAcik}
            onKapat={() => setOdemeModalAcik(false)}
          />
        )}

        {/* Silme Onay */}
        <AlertDialog open={silOnay} onOpenChange={setSilOnay}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Belgeyi sil?</AlertDialogTitle>
              <AlertDialogDescription>
                <strong>{belge?.belge_no}</strong> numaralı belge ve tüm ödemeleri/dosyaları kalıcı olarak silinecek.
                Bu işlem geri alınamaz.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>İptal</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleBelgeSil}
                disabled={siliniyor}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {siliniyor && <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />}
                Evet, Sil
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  };

  return (
    <Sheet open={acik} onOpenChange={(o) => !o && onKapat()}>
      <SheetContent
        side="right"
        showCloseButton={true}
        className="w-full sm:max-w-[520px] p-0 gap-0 overflow-hidden flex flex-col"
      >
        <SheetTitle className="sr-only">Belge Detayı</SheetTitle>
        {renderIcerik()}
      </SheetContent>
    </Sheet>
  );
}
