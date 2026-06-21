// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: {
    default: "Jurnal SMADA – Portal Jurnalistik SMA Negeri 2 Pekalongan",
    template: "%s | Jurnal SMADA",
  },
  description:
    "Menyajikan informasi dan karya siswa SMA Negeri 2 Pekalongan. Portal berita, galeri, dan profil anggota jurnalistik SMADA.",
  keywords: ["jurnal smada", "sman 2 pekalongan", "smada pekalongan", "berita sekolah", "jurnalistik"],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Jurnal SMADA",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${plusJakarta.variable} font-sans antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
