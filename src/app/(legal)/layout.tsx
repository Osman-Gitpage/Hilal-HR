import Link from "next/link";
import { Building2, ArrowLeft } from "lucide-react";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased flex flex-col">
      {/* ─── ÜST GEZİNME (HEADER) ────────────────────────────────────── */}
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold tracking-tight text-foreground hover:opacity-90 transition-opacity"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-foreground text-background">
                <Building2 className="h-4 w-4" />
              </div>
              <span className="text-sm font-semibold tracking-wide">
                HİLAL OFFİCE
              </span>
            </Link>

            <span className="text-border hidden sm:inline">|</span>

            <nav className="hidden sm:flex items-center gap-4 text-xs font-medium text-muted-foreground">
              <Link
                href="/gizlilik-politikasi"
                className="hover:text-foreground transition-colors"
              >
                Gizlilik Politikası
              </Link>
              <Link
                href="/kullanim-sartlari"
                className="hover:text-foreground transition-colors"
              >
                Kullanım Şartları
              </Link>
              <Link
                href="/kvkk"
                className="hover:text-foreground transition-colors"
              >
                KVKK Aydınlatma
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Ana Sayfaya Dön</span>
            </Link>
          </div>
        </div>
      </header>

      {/* ─── İÇERİK ALANI ────────────────────────────────────────────── */}
      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">{children}</div>
      </main>

      {/* ─── ALT BİLGİ (FOOTER) ──────────────────────────────────────── */}
      <footer className="border-t border-border py-8 text-xs text-muted-foreground bg-muted/20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Hilal Office. Tüm hakları saklıdır.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/gizlilik-politikasi"
              className="hover:text-foreground transition-colors"
            >
              Gizlilik Politikası
            </Link>
            <Link
              href="/kullanim-sartlari"
              className="hover:text-foreground transition-colors"
            >
              Kullanım Şartları
            </Link>
            <Link
              href="/kvkk"
              className="hover:text-foreground transition-colors"
            >
              KVKK
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
