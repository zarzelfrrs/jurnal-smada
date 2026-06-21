// src/app/(public)/tentang/page.tsx
import { motion } from "framer-motion";
import { prisma } from "@/lib/prisma";
import { Target, Eye, Heart, Award, BookOpen, Camera, Users } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Jurnalistik SMADA",
  description: "Mengenal lebih dekat Ekstrakurikuler Jurnalistik SMA Negeri 2 Pekalongan",
};

export default async function TentangPage() {
  const settings = await prisma.siteSettings.findFirst();

  const programs = [
    {
      icon: BookOpen,
      title: "Jurnalisme Tulis",
      desc: "Melatih kemampuan menulis berita, feature, artikel opini, dan laporan investigasi yang akurat dan informatif.",
    },
    {
      icon: Camera,
      title: "Fotografi & Videografi",
      desc: "Mengembangkan keterampilan dokumentasi visual melalui fotografi jurnalistik dan produksi video berita.",
    },
    {
      icon: Users,
      title: "Media Digital",
      desc: "Pengelolaan portal berita online, media sosial, dan konten digital untuk menjangkau pembaca yang lebih luas.",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Akurasi",
      desc: "Setiap informasi yang kami sampaikan telah melalui proses verifikasi yang ketat.",
      color: "blue",
    },
    {
      icon: Eye,
      title: "Objektivitas",
      desc: "Menyajikan berita secara berimbang tanpa keberpihakan kepada pihak manapun.",
      color: "indigo",
    },
    {
      icon: Heart,
      title: "Integritas",
      desc: "Menjunjung tinggi etika jurnalistik dan kejujuran dalam setiap karya.",
      color: "violet",
    },
    {
      icon: Award,
      title: "Kreativitas",
      desc: "Terus berinovasi dalam menyajikan konten yang menarik dan berkualitas.",
      color: "sky",
    },
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 to-blue-800 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-blue-300 text-sm font-semibold uppercase tracking-wider mb-3">
            Mengenal Kami
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
            Tentang Jurnalistik SMADA
          </h1>
          <p className="text-blue-200/80 text-lg leading-relaxed max-w-2xl mx-auto">
            {settings?.aboutText ||
              "Ekstrakurikuler Jurnalistik SMA Negeri 2 Pekalongan adalah wadah bagi siswa yang memiliki minat dan bakat di bidang jurnalistik, fotografi, dan multimedia."}
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-20 items-center">
          <div>
            <p className="text-blue-700 dark:text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">
              Sejarah
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white mb-6">
              Perjalanan Jurnalistik SMADA
            </h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                Ekstrakurikuler Jurnalistik SMA Negeri 2 Pekalongan berdiri sebagai
                wadah bagi siswa yang memiliki minat dan bakat di bidang jurnalistik,
                fotografi, dan multimedia. Dengan semangat "Menulis untuk Mencerdaskan",
                kami berkomitmen untuk menghasilkan karya jurnalistik berkualitas tinggi.
              </p>
              <p>
                Sejak berdiri, ekskul ini telah melahirkan banyak jurnalis muda berbakat
                yang kini berkontribusi di berbagai media, baik lokal maupun nasional.
                Kami bangga dengan alumni yang terus membawa nama baik SMADA Pekalongan.
              </p>
              <p>
                Kini, dengan semangat yang sama, generasi penerus terus berkarya
                melalui portal digital Jurnal SMADA, menjadi suara bagi seluruh
                warga SMAN 2 Pekalongan.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Tahun Berdiri", value: "2005" },
              { label: "Total Alumni", value: "500+" },
              { label: "Prestasi", value: "25+" },
              { label: "Anggota Aktif", value: "30+" },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="card p-6 text-center hover:-translate-y-1 transition-transform"
              >
                <p className="font-display font-bold text-4xl text-blue-700 dark:text-blue-400 mb-2">
                  {value}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="py-12 border-t border-slate-100 dark:border-slate-800">
          <div className="text-center mb-12">
            <p className="text-blue-700 dark:text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">
              Nilai Kami
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
              Prinsip Jurnalistik SMADA
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-6 text-center group hover:-translate-y-1 transition-transform">
                <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-700 transition-colors">
                  <Icon className="w-7 h-7 text-blue-700 dark:text-blue-400 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Programs */}
        <div className="py-12 border-t border-slate-100 dark:border-slate-800">
          <div className="text-center mb-12">
            <p className="text-blue-700 dark:text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">
              Program Kami
            </p>
            <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
              Apa yang Kami Lakukan
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {programs.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card p-8 group hover:-translate-y-1 transition-transform">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-700 to-blue-500 rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-blue-700/25">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-3">
                  {title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Vision Mission */}
        <div className="py-12 border-t border-slate-100 dark:border-slate-800">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-700 to-blue-600 rounded-3xl p-8 text-white">
              <h3 className="font-display text-2xl font-bold mb-4">Visi</h3>
              <p className="text-blue-100 leading-relaxed">
                Menjadi ekstrakurikuler jurnalistik terbaik di Jawa Tengah yang
                melahirkan jurnalis muda berkarakter, kreatif, dan berintegritas
                tinggi untuk menyebarkan informasi yang bermanfaat bagi masyarakat.
              </p>
            </div>
            <div className="card p-8">
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Misi
              </h3>
              <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                {[
                  "Mengembangkan kemampuan jurnalistik siswa secara profesional",
                  "Memproduksi konten berita yang akurat, berimbang, dan bertanggung jawab",
                  "Mendokumentasikan setiap kegiatan sekolah secara komprehensif",
                  "Memanfaatkan teknologi digital dalam penyebaran informasi",
                  "Menanamkan nilai etika jurnalistik dalam setiap karya",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-700 dark:text-blue-400 text-xs font-bold shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
