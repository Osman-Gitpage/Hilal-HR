"use client";

// ─── TableFloatingBar ─────────────────────────────────────────────────────────
// Satır seçilince ekranın altında animasyonlu çıkan küçük pill action bar.
// Export butonları şimdilik görsel — işlevsellik sonra bağlanacak.

import Image from "next/image";
import { X } from "lucide-react";

interface TableFloatingBarProps {
  seciliCount: number;
  onTemizle: () => void;
  onPdf?: () => void;
  onXlsx?: () => void;
  onDocx?: () => void;
  /** Hangi export butonları gösterilsin */
  goster?: {
    pdf?: boolean;
    xlsx?: boolean;
    docx?: boolean;
  };
}

export function TableFloatingBar({
  seciliCount,
  onTemizle,
  onPdf,
  onXlsx,
  onDocx,
  goster = { pdf: true, xlsx: true, docx: false },
}: TableFloatingBarProps) {
  if (seciliCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-3 duration-200">
      <div className="flex items-center gap-2 bg-foreground text-background rounded-full shadow-2xl shadow-black/25 px-4 py-2 border border-white/10">
        {/* Seçim sayısı */}
        <span className="text-xs font-semibold whitespace-nowrap pl-1">
          {seciliCount} seçildi
        </span>

        {/* Ayırıcı */}
        <div className="h-4 w-px bg-white/20" />

        {/* Export ikonları */}
        <div className="flex items-center gap-1">
          {goster.pdf && (
            <button
              onClick={onPdf}
              className="h-7 w-7 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors"
              title="PDF olarak dışa aktar"
            >
              <Image
                src="/icons/pdf.png"
                alt="PDF"
                width={20}
                height={20}
                className="object-contain"
              />
            </button>
          )}

          {goster.xlsx && (
            <button
              onClick={onXlsx}
              className="h-7 w-7 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors"
              title="Excel olarak dışa aktar"
            >
              <Image
                src="/icons/xlsx.png"
                alt="Excel"
                width={20}
                height={20}
                className="object-contain"
              />
            </button>
          )}

          {goster.docx && (
            <button
              onClick={onDocx}
              className="h-7 w-7 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors"
              title="Word olarak dışa aktar"
            >
              <Image
                src="/icons/docx.png"
                alt="Word"
                width={20}
                height={20}
                className="object-contain"
              />
            </button>
          )}
        </div>

        {/* Ayırıcı */}
        <div className="h-4 w-px bg-white/20" />

        {/* Temizle */}
        <button
          onClick={onTemizle}
          className="flex items-center gap-1 text-[11px] opacity-60 hover:opacity-100 transition-opacity pr-1"
        >
          <X className="h-3 w-3" />
          Temizle
        </button>
      </div>
    </div>
  );
}
