"use client";

import * as React from "react";
import Link from "next/link";
import { Search, Ship, CreditCard, X } from "lucide-react";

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

import { paraFormat, tarihFormat, odemeYontemEtiket, odemeYontemBadgeClass } from "@/lib/cari";
import type { BelgeListItem, OdemeYontem, Odeme, ParaBirimi } from "@/types/cari";

// ─── Genişletilmiş Ödeme Tipi ─────────────────────────────────────────────────

interface OdemeSatirItem extends Odeme {
  belge_no: string;
  belge_id: string;
  gemi_adi: string | null;
  belge_para_birimi: ParaBirimi;
  belge_kur: number;
}

// ─── Yöntem Seçenekleri ───────────────────────────────────────────────────────

type YontemSecim = OdemeYontem | "tumu";

const YONTEM_SECENEKLERI: { deger: YontemSecim; etiket: string }[] = [
  { deger: "tumu", etiket: "Tümü" },
  { deger: "banka", etiket: "Banka" },
  { deger: "elden", etiket: "Elden" },
  { deger: "cek", etiket: "Çek" },
];

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function OdemeSkeleton() {
  return (
    <div className="rounded-xl border border-border overflow-hidden">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-4 py-3.5 border-b border-border/30 last:border-0">
          <Skeleton className="h-3 w-20 rounded" />
          <Skeleton className="h-3 w-16 rounded" />
          <Skeleton className="h-3 w-24 rounded flex-1" />
          <Skeleton className="h-4 w-14 rounded-full" />
          <Skeleton className="h-3 w-20 rounded ml-auto" />
        </div>
      ))}
    </div>
  );
}

// ─── Ana Bileşen ──────────────────────────────────────────────────────────────

interface FirmaOdemelerTabProps {
  belgeler: BelgeListItem[];
  yukleniyor: boolean;
}

export function FirmaOdemelerTab({ belgeler, yukleniyor }: FirmaOdemelerTabProps) {
  const [arama, setArama] = React.useState("");
  const [yontem, setYontem] = React.useState<YontemSecim>("tumu");

  // ── Tüm ödemeleri belgelerden düzleştir ──
  const tumOdemeler = React.useMemo<OdemeSatirItem[]>(() => {
    const liste: OdemeSatirItem[] = [];
    for (const belge of belgeler) {
      for (const odeme of belge.odemeler ?? []) {
        liste.push({
          ...odeme,
          belge_no: belge.belge_no,
          belge_id: belge.id,
          gemi_adi: belge.gemi_adi,
          belge_para_birimi: belge.para_birimi,
          belge_kur: belge.kur,
        });
      }
    }
    // Yeniden eskiye sırala
    return liste.sort((a, b) => b.tarih.localeCompare(a.tarih));
  }, [belgeler]);

  // ── Özet hesapla ──
  const ozet = React.useMemo(() => {
    const yontemSayilari: Record<string, number> = { banka: 0, elden: 0, cek: 0 };
    const paraBirimiToplam: Record<string, number> = {};

    for (const o of tumOdemeler) {
      yontemSayilari[o.yontem] = (yontemSayilari[o.yontem] ?? 0) + 1;
      paraBirimiToplam[o.para_birimi] = (paraBirimiToplam[o.para_birimi] ?? 0) + o.tutar;
    }
    return { yontemSayilari, paraBirimiToplam };
  }, [tumOdemeler]);

  // ── Filtreleme ──
  const filtrelenmis = React.useMemo(() => {
    let sonuc = tumOdemeler;

    if (yontem !== "tumu") {
      sonuc = sonuc.filter((o) => o.yontem === yontem);
    }

    if (arama.trim()) {
      const q = arama.trim().toLowerCase();
      sonuc = sonuc.filter(
        (o) =>
          o.belge_no.toLowerCase().includes(q) ||
          (o.aciklama ?? "").toLowerCase().includes(q) ||
          (o.gemi_adi ?? "").toLowerCase().includes(q)
      );
    }

    return sonuc;
  }, [tumOdemeler, yontem, arama]);

  if (yukleniyor) return <OdemeSkeleton />;

  return (
    <div className="space-y-4">

      {/* ── Özet Strip ── */}
      {tumOdemeler.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 px-4 py-3 rounded-xl border border-border bg-muted/20 text-xs">
          <span className="font-semibold text-foreground">
            {tumOdemeler.length} ödeme
          </span>
          <div className="h-3 w-px bg-border/60" />
          <div className="flex items-center gap-2 text-muted-foreground">
            {ozet.yontemSayilari.banka > 0 && (
              <span>Banka <span className="font-semibold text-foreground tabular-nums">{ozet.yontemSayilari.banka}</span></span>
            )}
            {ozet.yontemSayilari.elden > 0 && (
              <span>Elden <span className="font-semibold text-foreground tabular-nums">{ozet.yontemSayilari.elden}</span></span>
            )}
            {ozet.yontemSayilari.cek > 0 && (
              <span>Çek <span className="font-semibold text-foreground tabular-nums">{ozet.yontemSayilari.cek}</span></span>
            )}
          </div>
          {Object.keys(ozet.paraBirimiToplam).length > 0 && (
            <>
              <div className="h-3 w-px bg-border/60" />
              <div className="flex items-center gap-2 text-muted-foreground">
                {Object.entries(ozet.paraBirimiToplam).map(([pb, toplam]) => (
                  <span key={pb} className="font-semibold text-foreground tabular-nums">
                    {paraFormat(toplam, pb as ParaBirimi)}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* ── Filtre Çubuğu ── */}
      <div className="flex flex-wrap items-center gap-2">

        {/* Yöntem pills */}
        <div className="flex items-center gap-1">
          {YONTEM_SECENEKLERI.map(({ deger, etiket }) => {
            const aktif = yontem === deger;
            return (
              <button
                key={deger}
                onClick={() => setYontem(deger)}
                className={`h-8 px-3 rounded-lg border text-xs font-semibold transition-all duration-150
                  ${aktif
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-background border-border/60 text-muted-foreground hover:text-foreground hover:border-border"
                  }`}
              >
                {etiket}
              </button>
            );
          })}
        </div>

        {/* Arama */}
        <div className="relative min-w-0 w-52">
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
      </div>

      {/* ── Tablo ── */}
      {filtrelenmis.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="h-14 w-14 rounded-xl bg-muted/40 border border-border/40 flex items-center justify-center mb-4">
            <CreditCard className="h-6 w-6 text-muted-foreground/30" />
          </div>
          <p className="text-sm font-semibold text-foreground/70">
            {tumOdemeler.length === 0 ? "Henüz ödeme yok" : "Sonuç bulunamadı"}
          </p>
          <p className="text-xs text-muted-foreground/50 mt-1">
            {tumOdemeler.length === 0
              ? "Bu firmaya ait belgelerde ödeme hareketi bulunmuyor"
              : "Filtrenizi değiştirerek tekrar deneyin"}
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-border overflow-hidden bg-card">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/20 hover:bg-muted/20 border-b border-border/50">
                <TableHead className="py-3 text-xs font-semibold text-muted-foreground">Ödeme Tarihi</TableHead>
                <TableHead className="py-3 text-xs font-semibold text-muted-foreground">Belge No</TableHead>
                <TableHead className="py-3 text-xs font-semibold text-muted-foreground">Gemi</TableHead>
                <TableHead className="py-3 text-xs font-semibold text-muted-foreground">Yöntem</TableHead>
                <TableHead className="py-3 text-xs font-semibold text-muted-foreground">Açıklama</TableHead>
                <TableHead className="py-3 text-right text-xs font-semibold text-muted-foreground">Tahsil Edilen</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtrelenmis.map((odeme) => (
                <TableRow
                  key={odeme.id}
                  className="border-0 border-b border-border/50 hover:bg-muted/30 transition-colors"
                >
                  <TableCell className="py-2 text-xs text-muted-foreground whitespace-nowrap tabular-nums">
                    {tarihFormat(odeme.tarih)}
                  </TableCell>
                  <TableCell className="py-2">
                    <Link
                      href={`/cari/belge/${odeme.belge_id}`}
                      className="font-mono text-xs font-semibold text-primary hover:underline"
                    >
                      {odeme.belge_no}
                    </Link>
                  </TableCell>
                  <TableCell className="py-2">
                    {odeme.gemi_adi ? (
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Ship className="h-3 w-3 shrink-0" />
                        <span className="truncate max-w-[100px]">{odeme.gemi_adi}</span>
                      </span>
                    ) : (
                      <span className="text-muted-foreground/25 text-xs">—</span>
                    )}
                  </TableCell>
                  <TableCell className="py-2">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold border ${odemeYontemBadgeClass(odeme.yontem)}`}>
                      {odemeYontemEtiket(odeme.yontem)}
                    </span>
                  </TableCell>
                  <TableCell className="py-2 max-w-[200px] truncate text-xs text-muted-foreground">
                    {odeme.aciklama ?? <span className="opacity-30">—</span>}
                  </TableCell>
                  <TableCell className="py-2 text-right tabular-nums">
                    <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                      +{paraFormat(odeme.tutar, odeme.para_birimi)}
                    </span>
                    {odeme.kur !== 1 && (
                      <div className="text-[10px] text-muted-foreground/60 font-normal">
                        ≈ {paraFormat(odeme.tutar * odeme.kur, "TRY")}
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="px-4 py-2 border-t border-border/30 bg-muted/10">
            <span className="text-xs text-muted-foreground">{filtrelenmis.length} ödeme hareketi</span>
          </div>
        </div>
      )}
    </div>
  );
}
