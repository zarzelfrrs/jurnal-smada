// src/app/(admin)/dashboard/page.tsx
import { prisma } from "@/lib/prisma";
import { formatRelativeTime } from "@/lib/utils";
import {
  FileText, Image, Users, Eye, TrendingUp,
  PlusCircle, Layers
} from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const [
    totalArticles,
    publishedArticles,
    draftArticles,
    totalGallery,
    totalMembers,
    totalDivisions,
    viewsAgg,
    recentArticles,
    recentMembers,
  ] = await Promise.all([
    prisma.article.count(),
    prisma.article.count({ where: { status: "published" } }),
    prisma.article.count({ where: { status: "draft" } }),
    prisma.galleryItem.count(),
    prisma.member.count(),
    prisma.division.count(),
    prisma.article.aggregate({ _sum: { views: true } }),
    prisma.article.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, title: true, status: true, createdAt: true, views: true },
    }),
    prisma.member.findMany({
      orderBy: { createdAt: "desc" },
      take: 3,
      select: { id: true, name: true, position: true, createdAt: true },
    }),
  ]);

  const totalViews = viewsAgg._sum.views || 0;

  const stats = [
    {
      label: "Total Artikel",
      value: totalArticles,
      sub: `${publishedArticles} tayang · ${draftArticles} draft`,
      icon: FileText,
      color: "blue",
      href: "/dashboard/artikel",
    },
    {
      label: "Media Galeri",
      value: totalGallery,
      sub: "foto & video",
      icon: Image,
      color: "indigo",
      href: "/dashboard/galeri",
    },
    {
      label: "Total Anggota",
      value: totalMembers,
      sub: `${totalDivisions} divisi`,
      icon: Users,
      color: "violet",
      href: "/dashboard/anggota",
    },
    {
      label: "Total Penayangan",
      value: totalViews.toLocaleString("id-ID"),
      sub: "semua artikel",
      icon: Eye,
      color: "sky",
      href: "/dashboard/artikel",
    },
  ];

  const colorMap: Record<string, string> = {
    blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
    indigo: "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400",
    violet: "bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-400",
    sky: "bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-400",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Selamat datang di panel admin Jurnal SMADA
          </p>
        </div>
        <Link href="/dashboard/artikel/baru" className="btn-primary flex items-center gap-2 text-sm">
          <PlusCircle className="w-4 h-4" />
          Artikel Baru
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map(({ label, value, sub, icon: Icon, color, href }) => (
          <Link
            key={label}
            href={href}
            className="card p-5 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorMap[color]}`}>
                <Icon className="w-5 h-5" />
              </div>
              <TrendingUp className="w-4 h-4 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="font-display font-bold text-2xl text-slate-900 dark:text-white">
              {value}
            </p>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-0.5">
              {label}
            </p>
            <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Articles */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-slate-900 dark:text-white">
              Artikel Terbaru
            </h2>
            <Link
              href="/dashboard/artikel"
              className="text-xs text-blue-700 dark:text-blue-400 hover:underline"
            >
              Lihat semua
            </Link>
          </div>
          <div className="space-y-3">
            {recentArticles.length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-4">
                Belum ada artikel
              </p>
            ) : (
              recentArticles.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center gap-3 py-2.5 border-b border-slate-50 dark:border-slate-800 last:border-0"
                >
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-blue-700 dark:text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                      {a.title}
                    </p>
                    <p className="text-xs text-slate-400">
                      {formatRelativeTime(a.createdAt)} · {a.views} views
                    </p>
                  </div>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      a.status === "published"
                        ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                        : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                    }`}
                  >
                    {a.status === "published" ? "Tayang" : "Draft"}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions + Recent Members */}
        <div className="space-y-4">
          {/* Quick Actions */}
          <div className="card p-5">
            <h2 className="font-semibold text-slate-900 dark:text-white mb-4">
              Aksi Cepat
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { href: "/dashboard/artikel/baru", label: "Tulis Artikel", icon: FileText, color: "blue" },
                { href: "/dashboard/galeri", label: "Upload Media", icon: Image, color: "indigo" },
                { href: "/dashboard/anggota/baru", label: "Tambah Anggota", icon: Users, color: "violet" },
                { href: "/dashboard/divisi", label: "Kelola Divisi", icon: Layers, color: "sky" },
              ].map(({ href, label, icon: Icon, color }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors group"
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${colorMap[color]}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-700 dark:group-hover:text-blue-400">
                    {label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Members */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-slate-900 dark:text-white">
                Anggota Terbaru
              </h2>
              <Link
                href="/dashboard/anggota"
                className="text-xs text-blue-700 dark:text-blue-400 hover:underline"
              >
                Lihat semua
              </Link>
            </div>
            <div className="space-y-3">
              {recentMembers.length === 0 ? (
                <p className="text-slate-400 text-sm text-center py-2">
                  Belum ada anggota
                </p>
              ) : (
                recentMembers.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center gap-3"
                  >
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center shrink-0">
                      <span className="text-blue-700 dark:text-blue-400 text-xs font-bold">
                        {m.name[0]}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {m.name}
                      </p>
                      <p className="text-xs text-slate-400">{m.position}</p>
                    </div>
                    <span className="ml-auto text-xs text-slate-400">
                      {formatRelativeTime(m.createdAt)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
