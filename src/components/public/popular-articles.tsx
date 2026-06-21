// src/components/public/popular-articles.tsx
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { Eye, Clock } from "lucide-react";
import { formatDateShort } from "@/lib/utils";

export async function PopularArticles() {
  const articles = await prisma.article.findMany({
    where: { status: "published" },
    orderBy: { views: "desc" },
    take: 4,
  });

  if (articles.length === 0) return null;

  return (
    <section>
      <div className="mb-8">
        <p className="text-blue-700 dark:text-blue-400 text-sm font-semibold uppercase tracking-wider mb-1">
          Populer
        </p>
        <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Artikel Terpopuler
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Featured large card */}
        <Link href={`/berita/${articles[0].slug}`} className="group block">
          <div className="relative h-72 rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800">
            {articles[0].thumbnail ? (
              <Image
                src={articles[0].thumbnail}
                alt={articles[0].title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-blue-700 to-blue-500 flex items-center justify-center">
                <span className="text-7xl font-display font-bold text-blue-300/30">
                  {articles[0].category[0]}
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <span className="bg-blue-700 text-white text-xs font-semibold px-3 py-1 rounded-full mb-3 inline-block">
                {articles[0].category}
              </span>
              <h3 className="font-display font-bold text-white text-xl leading-snug group-hover:text-blue-300 transition-colors line-clamp-2 mb-2">
                {articles[0].title}
              </h3>
              <div className="flex items-center gap-3 text-white/60 text-xs">
                <span>{formatDateShort(articles[0].publishedAt || articles[0].createdAt)}</span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  {articles[0].views}
                </span>
              </div>
            </div>
          </div>
        </Link>

        {/* Small cards list */}
        <div className="space-y-3">
          {articles.slice(1).map((article, i) => (
            <Link
              key={article.id}
              href={`/berita/${article.slug}`}
              className="group flex gap-4 card p-4 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
            >
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <span className="text-blue-700 dark:text-blue-400 font-bold text-sm">
                  {i + 2}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-blue-700 dark:text-blue-400 font-medium mb-1">
                  {article.category}
                </p>
                <h4 className="font-semibold text-slate-900 dark:text-white text-sm leading-snug group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors line-clamp-2 mb-2">
                  {article.title}
                </h4>
                <div className="flex items-center gap-3 text-slate-400 text-xs">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {article.views}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime} mnt
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
