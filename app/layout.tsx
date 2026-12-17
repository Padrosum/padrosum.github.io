import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/logo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://padrosum.uk"),
  title: "Padrosum: Alihan Padros Karakuş",
  description:
    "Felsefe, ilahiyat, CS ve mitoloji üzerine yazılar. Alihan Padros Karakuş'un kişisel blogu.",
  openGraph: { siteName: "Padrosum", locale: "tr_TR", type: "website" },
  twitter: { site: "@padrosum" },
  other: { "theme-color": "#0d0b0a" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const year = new Date().getFullYear();
  return (
    <html lang="tr">
      <body>
        <header className="top">
          <Link href="/" aria-label="Padrosum, ana sayfa" className="brand">
            <Logo size={26} />
            <span>padrosum</span>
          </Link>
          <a href="https://alihankarakus.com" className="pill site-switch">
            Kişisel site <span aria-hidden="true">↗</span>
          </a>
        </header>
        <div className="page-shell">
          {children}
          <footer className="site-footer mono">
            <p>© {year} Alihan Padros Karakuş. Çerez yok, izleme yok, dış yazı tipi yok.</p>
            <p className="footer-links">
              <a href="https://alihankarakus.com" className="link">Kişisel site</a>
              <a href="https://www.mustakildergi.com" className="link" target="_blank" rel="noopener">
                Mustakil Dergi
              </a>
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
