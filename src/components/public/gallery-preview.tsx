// src/components/public/gallery-preview.tsx
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { ArrowRight, Play } from "lucide-react";

export async function GalleryPreview() {
  const items = await prisma.galleryItem.findMany({
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  if (items.length === 0) return null;

  return (
    <section>
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-blue-700 dark:text-blue-400 text-sm font-semibold uppercase tracking-wider mb-1">
            Dokumentasi
          </p>
          <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Galeri Kegiatan
          </h2>
        </div>
        <Link
          href="/galeri"
          className="hidden sm:flex items-center gap-1.5 text-blue-700 dark:text-blue-400 hover:text-blue-800 font-semibold text-sm transition-colors group"
        >
          Lihat semua
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {items.map((item, i) => (
          <Link
            key={item.id}
            href="/galeri"
            className={`group relative overflow-hidden rounded-2xl bg-slate-200 dark:bg-slate-800 ${
              i === 0 ? "col-span-2 row-span-2 h-72" : "h-32 sm:h-40"
            }`}
          >
            {item.fileType === "image" ? (
              <Image
                src={item.fileUrl}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            ) : (
              <>
                {item.thumbnail && (
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                    <Play className="w-5 h-5 text-blue-700 fill-blue-700 ml-0.5" />
                  </div>
                </div>
              </>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-white text-xs font-medium line-clamp-1">
                {item.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
