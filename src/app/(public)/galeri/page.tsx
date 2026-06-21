// src/app/(public)/galeri/page.tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Play, Image as ImageIcon, Video, ZoomIn } from "lucide-react";

interface GalleryItem {
  id: string;
  title: string;
  description?: string | null;
  fileUrl: string;
  fileType: string;
  category: string;
  createdAt: string;
}

export default function GaleriPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "image" | "video">("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    fetch(`/api/gallery?limit=50`)
      .then((r) => r.json())
      .then((d) => {
        setItems(d.items || []);
        setLoading(false);
      });
  }, []);

  const filtered =
    filter === "all" ? items : items.filter((i) => i.fileType === filter);

  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-900 to-blue-800 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-blue-300 text-sm font-semibold uppercase tracking-wider mb-2">
            Dokumentasi
          </p>
          <h1 className="font-display text-4xl font-bold text-white mb-3">
            Galeri Kegiatan
          </h1>
          <p className="text-blue-200/70">
            Koleksi foto dan video kegiatan Jurnalistik SMADA.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Filter */}
        <div className="flex gap-2 mb-8">
          {[
            { value: "all", label: "Semua", icon: null },
            { value: "image", label: "Foto", icon: ImageIcon },
            { value: "video", label: "Video", icon: Video },
          ].map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => setFilter(value as typeof filter)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === value
                  ? "bg-blue-700 text-white"
                  : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-300"
              }`}
            >
              {Icon && <Icon className="w-4 h-4" />}
              {label}
            </button>
          ))}
          <span className="ml-auto flex items-center text-sm text-slate-400">
            {filtered.length} item
          </span>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="skeleton aspect-square rounded-2xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🖼️</p>
            <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Galeri kosong
            </h3>
            <p className="text-slate-500">Belum ada media yang ditambahkan.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 cursor-pointer"
                onClick={() => setSelected(item)}
              >
                {item.fileType === "image" ? (
                  <Image
                    src={item.fileUrl}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-slate-900 flex items-center justify-center">
                    <Play className="w-10 h-10 text-white/60" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-xs font-medium line-clamp-1">
                    {item.title}
                  </p>
                </div>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.fileType === "image" ? (
                    <ZoomIn className="w-5 h-5 text-white drop-shadow" />
                  ) : (
                    <Play className="w-5 h-5 text-white drop-shadow" />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-12 right-0 text-white/60 hover:text-white transition-colors"
              >
                <X className="w-8 h-8" />
              </button>

              {selected.fileType === "image" ? (
                <div className="relative rounded-2xl overflow-hidden">
                  <Image
                    src={selected.fileUrl}
                    alt={selected.title}
                    width={1200}
                    height={800}
                    className="w-full h-auto max-h-[80vh] object-contain"
                  />
                </div>
              ) : (
                <div className="rounded-2xl overflow-hidden bg-black">
                  <video
                    src={selected.fileUrl}
                    controls
                    autoPlay
                    className="w-full max-h-[80vh]"
                  />
                </div>
              )}

              <div className="mt-4 text-center">
                <h3 className="text-white font-semibold text-lg">{selected.title}</h3>
                {selected.description && (
                  <p className="text-white/60 text-sm mt-1">{selected.description}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
