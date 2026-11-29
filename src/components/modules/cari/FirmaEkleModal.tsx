"use client";

import * as React from "react";
import { toast } from "sonner";
import { Building2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

import { useFirmaEkle, useFirmaGuncelle } from "@/hooks/useCari";
import { firmaSchema } from "@/lib/validations/cari";
import type { Firma, FirmaPayload } from "@/types/cari";

// ─── Yeni Firma Modal ─────────────────────────────────────────────────────────

interface FirmaEkleModalProps {
  acik: boolean;
  onKapat: () => void;
  /** Düzenleme modunda dolu gelir */
  mevcutFirma?: Firma;
}

export function FirmaEkleModal({ acik, onKapat, mevcutFirma }: FirmaEkleModalProps) {
  const duzenleme = !!mevcutFirma;
  const { mutateAsync: firmaEkle, isPending: ekleniyor } = useFirmaEkle();
  const { mutateAsync: firmaGuncelle, isPending: guncelleniyor } = useFirmaGuncelle();
  const isPending = ekleniyor || guncelleniyor;

  const [ad, setAd] = React.useState(mevcutFirma?.ad ?? "");
  const [vergiNo, setVergiNo] = React.useState(mevcutFirma?.vergi_no ?? "");
  const [telefon, setTelefon] = React.useState(mevcutFirma?.telefon ?? "");
  const [email, setEmail] = React.useState(mevcutFirma?.email ?? "");
  const [adres, setAdres] = React.useState(mevcutFirma?.adres ?? "");
  const [notlar, setNotlar] = React.useState(mevcutFirma?.notlar ?? "");

  // Render-time prop-change sync: modal açıldığında veya firma değiştiğinde alanları sıfırla/doldur
  const [oncekiAcik, setOncekiAcik] = React.useState(acik);
  const [oncekiFirma, setOncekiFirma] = React.useState(mevcutFirma);

  if (acik !== oncekiAcik || mevcutFirma !== oncekiFirma) {
    setOncekiAcik(acik);
    setOncekiFirma(mevcutFirma);
    if (acik) {
      setAd(mevcutFirma?.ad ?? "");
      setVergiNo(mevcutFirma?.vergi_no ?? "");
      setTelefon(mevcutFirma?.telefon ?? "");
      setEmail(mevcutFirma?.email ?? "");
      setAdres(mevcutFirma?.adres ?? "");
      setNotlar(mevcutFirma?.notlar ?? "");
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const hamPayload: FirmaPayload = {
      ad: ad.trim(),
      vergi_no: vergiNo.trim() || null,
      telefon: telefon.trim() || null,
      email: email.trim() || null,
      adres: adres.trim() || null,
      notlar: notlar.trim() || null,
    };

    const dogrulama = firmaSchema.safeParse(hamPayload);
    if (!dogrulama.success) {
      toast.error(dogrulama.error.issues[0]?.message ?? "Lütfen firma bilgilerini kontrol edin.");
      return;
    }

    const payload: FirmaPayload = dogrulama.data;

    if (duzenleme && mevcutFirma) {
      const sonuc = await firmaGuncelle({ id: mevcutFirma.id, payload });
      if (!sonuc.basarili) { toast.error(`Hata: ${sonuc.hata}`); return; }
      toast.success("Firma güncellendi.");
    } else {
      const sonuc = await firmaEkle(payload);
      if (!sonuc.basarili) { toast.error(`Hata: ${sonuc.hata}`); return; }
      toast.success("Firma eklendi.");
    }
    onKapat();
  };

  return (
    <Dialog open={acik} onOpenChange={(o) => !o && onKapat()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-primary" />
            {duzenleme ? "Firmayı Düzenle" : "Yeni Firma Ekle"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Firma Adı — tam genişlik, zorunlu */}
          <div className="space-y-1.5">
            <Label htmlFor="firma-ad" className="text-xs font-semibold">
              Firma Adı <span className="text-destructive">*</span>
            </Label>
            <Input
              id="firma-ad"
              value={ad}
              onChange={(e) => setAd(e.target.value)}
              placeholder="Acme Ltd."
              required
              className="h-8 text-sm"
              autoFocus
            />
          </div>

          {/* Vergi No + Telefon — 2 kolon */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="firma-vergi-no" className="text-xs font-semibold">
                Vergi No{" "}
                <span className="text-muted-foreground/60 font-normal">(isteğe bağlı)</span>
              </Label>
              <Input
                id="firma-vergi-no"
                value={vergiNo}
                onChange={(e) => setVergiNo(e.target.value)}
                placeholder="1234567890"
                className="h-8 text-sm font-mono"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="firma-telefon" className="text-xs font-semibold">
                Telefon{" "}
                <span className="text-muted-foreground/60 font-normal">(isteğe bağlı)</span>
              </Label>
              <Input
                id="firma-telefon"
                type="tel"
                value={telefon}
                onChange={(e) => setTelefon(e.target.value)}
                placeholder="+90 212 000 00 00"
                className="h-8 text-sm"
              />
            </div>
          </div>

          {/* E-posta — tam genişlik */}
          <div className="space-y-1.5">
            <Label htmlFor="firma-email" className="text-xs font-semibold">
              E-posta{" "}
              <span className="text-muted-foreground/60 font-normal">(isteğe bağlı)</span>
            </Label>
            <Input
              id="firma-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="iletisim@firma.com"
              className="h-8 text-sm"
            />
          </div>

          {/* Adres — tam genişlik */}
          <div className="space-y-1.5">
            <Label htmlFor="firma-adres" className="text-xs font-semibold">
              Adres{" "}
              <span className="text-muted-foreground/60 font-normal">(isteğe bağlı)</span>
            </Label>
            <Input
              id="firma-adres"
              value={adres}
              onChange={(e) => setAdres(e.target.value)}
              placeholder="Atatürk Cad. No:1 İstanbul"
              className="h-8 text-sm"
            />
          </div>

          {/* Notlar — tam genişlik */}
          <div className="space-y-1.5">
            <Label htmlFor="firma-notlar" className="text-xs font-semibold">
              Notlar{" "}
              <span className="text-muted-foreground/60 font-normal">(isteğe bağlı)</span>
            </Label>
            <Textarea
              id="firma-notlar"
              value={notlar}
              onChange={(e) => setNotlar(e.target.value)}
              placeholder="İç notlar, özel bilgiler…"
              className="resize-none h-20 text-sm"
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={onKapat} disabled={isPending}>
              İptal
            </Button>
            <Button type="submit" disabled={isPending} className="gap-1.5">
              {isPending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Building2 className="h-3.5 w-3.5" />
              )}
              {isPending ? "Kaydediliyor…" : duzenleme ? "Güncelle" : "Ekle"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
