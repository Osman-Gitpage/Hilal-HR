"use client";

import * as React from "react";
import {
  Building2,
  ChevronRight,
  Edit3,
  FilePlus2,
  Mail,
  Phone,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { paraFormat } from "@/lib/cari";
import type { FirmaListItem, ParaBirimi } from "@/types/cari";

// ─── Yardımcı Hesaplamalar ────────────────────────────────────────────────────

export type FirmaDurum = "acik" | "kapandi" | "bos";

export function firmaDurumHesapla(firma: FirmaListItem): {
  durum: FirmaDurum;
  toplamAlacak: number;
  toplamOdenen: number;
  toplamKalan: number;
  tahsilatYuzde: number;
} {
  if (firma.bakiye.length === 0) {
    return {
      durum: "bos",
      toplamAlacak: 0,
      toplamOdenen: 0,
      toplamKalan: 0,
      tahsilatYuzde: 0,
    };
  }
  const toplamAlacak = firma.bakiye.reduce((s, b) => s + b.alacak, 0);
  const toplamOdenen = firma.bakiye.reduce((s, b) => s + b.odenen, 0);
  const toplamKalan = firma.bakiye.reduce((s, b) => s + b.kalan, 0);
  const tahsilatYuzde =
    toplamAlacak > 0
      ? Math.min(100, Math.round((toplamOdenen / toplamAlacak) * 100))
      : 0;

  const durum: FirmaDurum =
    toplamKalan > 0 ? "acik" : toplamAlacak > 0 ? "kapandi" : "bos";

  return { durum, toplamAlacak, toplamOdenen, toplamKalan, tahsilatYuzde };
}

const PB_BADGE: Record<ParaBirimi, string> = {
  TRY: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800/50",
  EUR: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/50",
  USD: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/40 dark:text-violet-300 dark:border-violet-800/50",
};

function DurumRozeti({ durum }: { durum: FirmaDurum }) {
  if (durum === "acik") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/50">
        Açık Bakiye
      </span>
    );
  }
  if (durum === "kapandi") {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/50">
        Kapandı
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-muted text-muted-foreground border border-border">
      Belge Yok
    </span>
  );
}

function FirmaAvatar({ ad, durum }: { ad: string; durum: FirmaDurum }) {
  const harf = ad.trim().charAt(0).toUpperCase() || "?";
  const renk =
    durum === "kapandi"
      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
      : durum === "acik"
        ? "bg-primary/10 text-primary border-primary/20"
        : "bg-muted text-muted-foreground border-border";

  return (
    <div
      className={`h-9 w-9 rounded-lg border flex items-center justify-center shrink-0 text-xs font-bold ${renk}`}
    >
      {harf}
    </div>
  );
}

// ─── Tablo Görünümü ───────────────────────────────────────────────────────────

interface FirmaListeOgeProps {
  firmalar: FirmaListItem[];
  onDetay: (id: string) => void;
  onYeniBelge: (id: string) => void;
  onDuzenle: (firma: FirmaListItem) => void;
  onSilIste: (firma: FirmaListItem) => void;
}

export function FirmaTablo({
  firmalar,
  onDetay,
  onYeniBelge,
  onDuzenle,
  onSilIste,
}: FirmaListeOgeProps) {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/40 hover:bg-muted/40">
            <TableHead className="w-[280px]">Firma</TableHead>
            <TableHead className="hidden md:table-cell">İletişim</TableHead>
            <TableHead>Açık Bakiye</TableHead>
            <TableHead className="hidden lg:table-cell w-[150px]">Tahsilat</TableHead>
            <TableHead className="hidden sm:table-cell w-[120px]">Durum</TableHead>
            <TableHead className="text-right w-[130px]">İşlemler</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {firmalar.map((firma) => {
            const { durum, tahsilatYuzde } = firmaDurumHesapla(firma);
            const acikBakiyeler = firma.bakiye.filter((b) => b.kalan > 0);

            return (
              <TableRow
                key={firma.id}
                onClick={() => onDetay(firma.id)}
                className="group cursor-pointer hover:bg-muted/30 transition-colors"
              >
                <TableCell>
                  <div className="flex items-center gap-3 min-w-0">
                    <FirmaAvatar ad={firma.ad} durum={durum} />
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-foreground truncate group-hover:text-primary transition-colors">
                        {firma.ad}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {firma.vergi_no ? `VN: ${firma.vergi_no}` : firma.notlar || "—"}
                      </p>
                    </div>
                  </div>
                </TableCell>

                <TableCell className="hidden md:table-cell">
                  <div className="space-y-0.5 text-xs text-muted-foreground">
                    {firma.telefon ? (
                      <div className="flex items-center gap-1.5">
                        <Phone className="h-3 w-3 shrink-0 opacity-70" />
                        <span className="tabular-nums">{firma.telefon}</span>
                      </div>
                    ) : null}
                    {firma.email ? (
                      <div className="flex items-center gap-1.5 truncate max-w-[200px]">
                        <Mail className="h-3 w-3 shrink-0 opacity-70" />
                        <span className="truncate">{firma.email}</span>
                      </div>
                    ) : null}
                    {!firma.telefon && !firma.email && (
                      <span className="text-muted-foreground/50">—</span>
                    )}
                  </div>
                </TableCell>

                <TableCell>
                  {acikBakiyeler.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {acikBakiyeler.map((b) => (
                        <span
                          key={b.para_birimi}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold tabular-nums border ${PB_BADGE[b.para_birimi]}`}
                        >
                          {paraFormat(b.kalan, b.para_birimi)}
                        </span>
                      ))}
                    </div>
                  ) : firma.bakiye.length > 0 ? (
                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 tabular-nums">
                      0,00 (Kapalı)
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground/50">—</span>
                  )}
                </TableCell>

                <TableCell className="hidden lg:table-cell">
                  {firma.bakiye.length > 0 ? (
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            durum === "kapandi" ? "bg-emerald-500" : "bg-primary"
                          }`}
                          style={{ width: `${tahsilatYuzde}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium tabular-nums text-muted-foreground w-9 text-right">
                        %{tahsilatYuzde}
                      </span>
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground/50">—</span>
                  )}
                </TableCell>

                <TableCell className="hidden sm:table-cell">
                  <DurumRozeti durum={durum} />
                </TableCell>

                <TableCell className="text-right">
                  <div
                    className="inline-flex items-center justify-end gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-primary"
                      title="Yeni Belge Ekle"
                      onClick={() => onYeniBelge(firma.id)}
                    >
                      <FilePlus2 className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-foreground"
                      title="Firmayı Düzenle"
                      onClick={() => onDuzenle(firma)}
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                      title="Firmayı Sil"
                      onClick={() => onSilIste(firma)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

// ─── Kart Görünümü ────────────────────────────────────────────────────────────

export function FirmaKartGrid({
  firmalar,
  onDetay,
  onYeniBelge,
  onDuzenle,
  onSilIste,
}: FirmaListeOgeProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {firmalar.map((firma) => {
        const { durum, tahsilatYuzde } = firmaDurumHesapla(firma);
        const acikBakiyeler = firma.bakiye.filter((b) => b.kalan > 0);

        return (
          <div
            key={firma.id}
            onClick={() => onDetay(firma.id)}
            className="group relative rounded-xl border border-border bg-card p-5 cursor-pointer transition-all hover:border-primary/40 hover:shadow-sm flex flex-col justify-between gap-4"
          >
            {/* Üst Satır */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <FirmaAvatar ad={firma.ad} durum={durum} />
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm text-foreground truncate group-hover:text-primary transition-colors">
                    {firma.ad}
                  </h3>
                  <p className="text-xs text-muted-foreground truncate mt-0.5">
                    {firma.vergi_no ? `VN: ${firma.vergi_no}` : firma.telefon || firma.email || "İletişim bilgisi yok"}
                  </p>
                </div>
              </div>
              <DurumRozeti durum={durum} />
            </div>

            {/* Bakiye Özeti */}
            <div className="space-y-2.5">
              {acikBakiyeler.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {acikBakiyeler.map((b) => (
                    <span
                      key={b.para_birimi}
                      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold tabular-nums border ${PB_BADGE[b.para_birimi]}`}
                    >
                      {paraFormat(b.kalan, b.para_birimi)}
                    </span>
                  ))}
                </div>
              ) : firma.bakiye.length > 0 ? (
                <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  Tüm borçlar tahsil edildi
                </p>
              ) : (
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground/60">
                  <Building2 className="h-3.5 w-3.5" />
                  <span>Henüz belge eklenmemiş</span>
                </div>
              )}

              {firma.bakiye.length > 0 && (
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>Tahsilat Oranı</span>
                    <span className="font-semibold tabular-nums">%{tahsilatYuzde}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        durum === "kapandi" ? "bg-emerald-500" : "bg-primary"
                      }`}
                      style={{ width: `${tahsilatYuzde}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Alt Aksiyonlar */}
            <div
              className="pt-3 border-t border-border/60 flex items-center justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2 text-xs text-muted-foreground hover:text-primary gap-1"
                  onClick={() => onYeniBelge(firma.id)}
                >
                  <FilePlus2 className="h-3 w-3" /> Belge
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground gap-1"
                  onClick={() => onDuzenle(firma)}
                >
                  <Edit3 className="h-3 w-3" /> Düzenle
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  onClick={() => onSilIste(firma)}
                  title="Sil"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
