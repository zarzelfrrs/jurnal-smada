// src/components/public/footer.tsx
import Link from "next/link";
import { Newspaper, Instagram, Youtube, Mail, MapPin } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center">
                <Newspaper className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-display font-bold text-white text-lg leading-none">
                  Jurnal SMADA
                </p>
                <p className="text-xs text-slate-500 leading-none">
                  SMAN 2 Pekalongan
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4 text-slate-400">
              Menyajikan informasi, berita, dan karya jurnalistik siswa SMA
              Negeri 2 Pekalongan. Wadah kreativitas dan ekspresi siswa dalam
              bidang jurnalistik dan multimedia.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>Jl. Veteran No. 26, Pekalongan, Jawa Tengah</span>
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Navigasi</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/", label: "Beranda" },
                { href: "/berita", label: "Berita" },
                { href: "/galeri", label: "Galeri Kegiatan" },
                { href: "/tentang", label: "Tentang Kami" },
                { href: "/organisasi", label: "Struktur Organisasi" },
                { href: "/anggota", label: "Profil Anggota" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Kontak</h4>
            <div className="space-y-3 text-sm">
              <a
                href="mailto:jurnalsmada@smada-pekalongan.sch.id"
                className="flex items-center gap-2 hover:text-blue-400 transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>jurnalsmada@smada.sch.id</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-pink-400 transition-colors"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span>@jurnal.smada</span>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-red-400 transition-colors"
              >
                <Youtube className="w-4 h-4 shrink-0" />
                <span>Jurnal SMADA</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {year} Jurnal SMADA – Ekstrakurikuler Jurnalistik SMA Negeri 2
            Pekalongan. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            Dibuat dengan ❤️ oleh Tim Jurnalistik SMADA
          </p>
        </div>
      </div>
    </footer>
  );
}
