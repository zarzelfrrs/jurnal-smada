// src/components/public/latest-articles.tsx
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ArticleCard } from "./article-card";
import { ArrowRight } from "lucide-react";

export async function LatestArticles() {
  const articles = await prisma.article.findMany({
    where: { status: "published" },
    orderBy: { publishedAt: "desc" },
    take: 6,
  });

  return (
    <section>
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-blue-700 dark:text-blue-400 text-sm font-semibold uppercase tracking-wider mb-1">
            Terbaru
          </p>
          <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Berita Terkini
          </h2>
        </div>
        <Link
          href="/berita"
          className="hidden sm:flex items-center gap-1.5 text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-semibold text-sm transition-colors group"
        >
          Lihat semua
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {articles.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <p className="text-lg font-medium">Belum ada artikel.</p>
          <p className="text-sm mt-1">Artikel akan segera hadir.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <ArticleCard key={article.id} article={article} index={i} />
          ))}
        </div>
      )}

      <div className="mt-6 sm:hidden">
        <Link href="/berita" className="btn-secondary w-full text-center block">
          Lihat semua berita
        </Link>
      </div>
    </section>
  );
}
