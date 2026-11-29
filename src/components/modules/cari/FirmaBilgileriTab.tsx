"use client";

import * as React from "react";
import { toast } from "sonner";
import { Loader2, RotateCcw, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { useFirmaGuncelle } from "@/hooks/useCari";
import type { Firma, FirmaPayload } from "@/types/cari";

// ─── Props ────────────────────────────────────────────────────────────────────

interface FirmaBilgileriTabProps {
  firma: Firma;
}

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
  ad: string;
  vergi_no: string;
  telefon: string;
  email: string;
  adres: string;
  notlar: string;
}

function firmaToFormState(firma: Firma): FormState {
  return {
    ad: firma.ad ?? "",
    vergi_no: firma.vergi_no ?? "",
    telefon: firma.telefon ?? "",
    email: firma.email ?? "",
    adres: firma.adres ?? "",
    notlar: firma.notlar ?? "",
  };
}

function formStateDegisti(a: FormState, b: FormState): boolean {
  return (
    a.ad !== b.ad ||
    a.vergi_no !== b.vergi_no ||
    a.telefon !== b.telefon ||
    a.email !== b.email ||
    a.adres !== b.adres ||
    a.notlar !== b.notlar
  );
}

// ─── Ana Bileşen ──────────────────────────────────────────────────────────────

export function FirmaBilgileriTab({ firma }: FirmaBilgileriTabProps) {
  const { mutateAsync: firmaGuncelle, isPending } = useFirmaGuncelle();

  const [form, setForm] = React.useState<FormState>(() => firmaToFormState(firma));
  const [oncekiFirma, setOncekiFirma] = React.useState<Firma>(firma);

  // firma prop değişince form'u sıfırla
  if (firma !== oncekiFirma) {
    setOncekiFirma(firma);
    setForm(firmaToFormState(firma));
  }

  const baslangic = firmaToFormState(firma);
  const degisti = formStateDegisti(form, baslangic);

  const set = (alan: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [alan]: e.target.value }));
  };

  const handleSifirla = () => {
    setForm(firmaToFormState(firma));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.ad.trim()) {
      toast.error("Firma adı zorunludur.");
      return;
    }

    const payload: FirmaPayload = {
      ad: form.ad.trim(),
      vergi_no: form.vergi_no.trim() || null,
      telefon: form.telefon.trim() || null,
      email: form.email.trim() || null,
      adres: form.adres.trim() || null,
      notlar: form.notlar.trim() || null,
    };

    try {
      const sonuc = await firmaGuncelle({ id: firma.id, payload });
      if (!sonuc.basarili) {
        toast.error(`Hata: ${sonuc.hata}`);
        return;
      }
      toast.success("Firma bilgileri güncellendi.");
    } catch {
      toast.error("Kaydetme sırasında beklenmeyen bir hata oluştu.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* ── Kart ── */}
      <div className="rounded-xl border border-border bg-card p-5 space-y-4">

        {/* Firma Adı */}
        <div className="space-y-1.5">
          <Label htmlFor="bilgi-ad" className="text-xs font-semibold">
            Firma Adı <span className="text-destructive">*</span>
          </Label>
          <Input
            id="bilgi-ad"
            value={form.ad}
            onChange={set("ad")}
            placeholder="Acme Lojistik Ltd."
            required
            className="h-8 text-sm"
            autoComplete="organization"
          />
        </div>

        {/* 2 sütun: Vergi No + Telefon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="bilgi-vno" className="text-xs font-semibold">
              Vergi No{" "}
              <span className="text-muted-foreground/60 font-normal">(isteğe bağlı)</span>
            </Label>
            <Input
              id="bilgi-vno"
              value={form.vergi_no}
              onChange={set("vergi_no")}
              placeholder="1234567890"
              className="h-8 text-sm font-mono"
              autoComplete="off"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="bilgi-tel" className="text-xs font-semibold">
              Telefon{" "}
              <span className="text-muted-foreground/60 font-normal">(isteğe bağlı)</span>
            </Label>
            <Input
              id="bilgi-tel"
              value={form.telefon}
              onChange={set("telefon")}
              placeholder="+90 212 000 00 00"
              className="h-8 text-sm"
              type="tel"
              autoComplete="tel"
            />
          </div>
        </div>

        {/* E-posta */}
        <div className="space-y-1.5">
          <Label htmlFor="bilgi-email" className="text-xs font-semibold">
            E-posta{" "}
            <span className="text-muted-foreground/60 font-normal">(isteğe bağlı)</span>
          </Label>
          <Input
            id="bilgi-email"
            value={form.email}
            onChange={set("email")}
            placeholder="info@acme.com"
            className="h-8 text-sm"
            type="email"
            autoComplete="email"
          />
        </div>

        {/* Adres */}
        <div className="space-y-1.5">
          <Label htmlFor="bilgi-adres" className="text-xs font-semibold">
            Adres{" "}
            <span className="text-muted-foreground/60 font-normal">(isteğe bağlı)</span>
          </Label>
          <Textarea
            id="bilgi-adres"
            value={form.adres}
            onChange={set("adres")}
            placeholder="Firma adresi…"
            className="resize-none text-sm min-h-16"
            autoComplete="street-address"
          />
        </div>

        {/* Notlar */}
        <div className="space-y-1.5">
          <Label htmlFor="bilgi-notlar" className="text-xs font-semibold">
            Notlar{" "}
            <span className="text-muted-foreground/60 font-normal">(isteğe bağlı)</span>
          </Label>
          <Textarea
            id="bilgi-notlar"
            value={form.notlar}
            onChange={set("notlar")}
            placeholder="Özel notlar, hatırlatmalar…"
            className="resize-none text-sm min-h-20"
          />
        </div>
      </div>

      {/* ── Footer Strip ── */}
      <div className="flex items-center justify-between gap-3 flex-wrap">

        {/* Metadata */}
        <div className="flex items-center gap-4 text-[11px] text-muted-foreground/60">
          {firma.created_at && (
            <span>
              Oluşturulma:{" "}
              <span className="text-muted-foreground font-medium">
                {new Date(firma.created_at).toLocaleDateString("tr-TR")}
              </span>
            </span>
          )}
          {firma.updated_at && (
            <span>
              Güncelleme:{" "}
              <span className="text-muted-foreground font-medium">
                {new Date(firma.updated_at).toLocaleDateString("tr-TR")}
              </span>
            </span>
          )}
        </div>

        {/* Butonlar */}
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleSifirla}
            disabled={!degisti || isPending}
            className="h-8 rounded-lg gap-1.5 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Değişiklikleri Sıfırla
          </Button>
          <Button
            type="submit"
            size="sm"
            disabled={!degisti || isPending}
            className="h-8 rounded-lg gap-1.5 text-xs"
          >
            {isPending ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            {isPending ? "Kaydediliyor…" : "Kaydet"}
          </Button>
        </div>
      </div>
    </form>
  );
}
