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
        <header className="mx-auto flex max-w-[1100px] items-center justify-between px-5 py-[0.9rem]">
          <Link href="/" aria-label="Padrosum, ana sayfa" className="flex items-center gap-[0.6rem] font-mono text-base font-semibold">
            <Logo size={26} />
            <span>padrosum</span>
          </Link>
          <a href="https://alihankarakus.com" className="pill">
            alihankarakus.com
          </a>
        </header>
        <div className="border-t" />
        <div className="mx-auto max-w-[760px] px-5">
          {children}
          <footer className="mt-24 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t pt-8 pb-12 font-mono text-[0.75rem] text-faint">
            <p>© {year} Alihan Padros Karakuş. Çerez yok, izleme yok, dış yazı tipi yok.</p>
            <p className="flex gap-4">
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
