// src/app/(admin)/dashboard/galeri/page.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useDropzone } from "react-dropzone";
import { toast } from "sonner";
import {
  Upload, Trash2, Play, Image as ImageIcon, Video,
  X, Loader2, Plus
} from "lucide-react";
import { ConfirmModal } from "@/components/admin/confirm-modal";

interface GalleryItem {
  id: string;
  title: string;
  description?: string | null;
  fileUrl: string;
  fileType: string;
  category: string;
  createdAt: string;
}

interface UploadQueue {
  file: File;
  preview: string;
  title: string;
  uploading: boolean;
  done: boolean;
  error?: string;
}

export default function AdminGaleriPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [queue, setQueue] = useState<UploadQueue[]>([]);
  const [showUpload, setShowUpload] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "image" | "video">("all");

  const fetchItems = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/gallery?limit=100");
    const data = await res.json();
    setItems(data.items || []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newQueue: UploadQueue[] = acceptedFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      title: file.name.replace(/\.[^.]+$/, ""),
      uploading: false,
      done: false,
    }));
    setQueue((prev) => [...prev, ...newQueue]);
    setShowUpload(true);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpg", ".jpeg", ".png", ".gif", ".webp"],
      "video/*": [".mp4", ".mov", ".avi", ".webm"],
    },
    maxSize: 50 * 1024 * 1024,
  });

  async function uploadAll() {
    for (let i = 0; i < queue.length; i++) {
      if (queue[i].done || queue[i].uploading) continue;

      setQueue((prev) =>
        prev.map((q, idx) => (idx === i ? { ...q, uploading: true } : q))
      );

      const fd = new FormData();
      fd.append("file", queue[i].file);
      fd.append("title", queue[i].title);

      const res = await fetch("/api/gallery", { method: "POST", body: fd });

      if (res.ok) {
        setQueue((prev) =>
          prev.map((q, idx) =>
            idx === i ? { ...q, uploading: false, done: true } : q
          )
        );
      } else {
        setQueue((prev) =>
          prev.map((q, idx) =>
            idx === i ? { ...q, uploading: false, error: "Gagal upload" } : q
          )
        );
      }
    }
    toast.success("Upload selesai!");
    fetchItems();
    setQueue([]);
    setShowUpload(false);
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/gallery/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Media dihapus");
      setItems((prev) => prev.filter((i) => i.id !== id));
    } else {
      toast.error("Gagal menghapus");
    }
    setDeleteId(null);
  }

  const filtered = filter === "all" ? items : items.filter((i) => i.fileType === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Galeri
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Kelola foto dan video kegiatan
          </p>
        </div>
        <button
          onClick={() => setShowUpload(true)}
          className="btn-primary flex items-center gap-2 text-sm"
        >
          <Plus className="w-4 h-4" />
          Upload Media
        </button>
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUpload && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  Upload Media
                </h2>
                <button
                  onClick={() => { setShowUpload(false); setQueue([]); }}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Dropzone */}
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all mb-4 ${
                  isDragActive
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-950/20"
                    : "border-slate-200 dark:border-slate-700 hover:border-blue-400"
                }`}
              >
                <input {...getInputProps()} />
                <Upload className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <p className="font-medium text-slate-700 dark:text-slate-300">
                  {isDragActive ? "Lepaskan file di sini" : "Drag & drop atau klik untuk pilih file"}
                </p>
                <p className="text-sm text-slate-400 mt-1">
                  Gambar (JPG, PNG, WebP, GIF) · Video (MP4, MOV, WebM) · Max 50MB/file
                </p>
              </div>

              {/* Queue Preview */}
              {queue.length > 0 && (
                <div className="space-y-2 mb-5 max-h-64 overflow-y-auto">
                  {queue.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800 rounded-xl p-3"
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-700 shrink-0">
                        {item.file.type.startsWith("image/") ? (
                          <img
                            src={item.preview}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Play className="w-5 h-5 text-slate-400" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <input
                          value={item.title}
                          onChange={(e) =>
                            setQueue((prev) =>
                              prev.map((q, idx) =>
                                idx === i ? { ...q, title: e.target.value } : q
                              )
                            )
                          }
                          className="w-full text-sm bg-transparent border-0 border-b border-slate-200 dark:border-slate-600 focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white pb-0.5"
                          placeholder="Nama media..."
                        />
                        <p className="text-xs text-slate-400 mt-0.5">
                          {(item.file.size / 1024 / 1024).toFixed(1)} MB
                        </p>
                      </div>
                      <div className="shrink-0">
                        {item.uploading && <Loader2 className="w-4 h-4 animate-spin text-blue-600" />}
                        {item.done && <span className="text-green-500 text-xs font-medium">✓ Done</span>}
                        {item.error && <span className="text-red-500 text-xs">{item.error}</span>}
                        {!item.uploading && !item.done && (
                          <button
                            onClick={() => setQueue((prev) => prev.filter((_, idx) => idx !== i))}
                            className="text-slate-400 hover:text-red-500"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => { setShowUpload(false); setQueue([]); }}
                  className="btn-secondary flex-1 text-sm py-2"
                >
                  Batal
                </button>
                <button
                  onClick={uploadAll}
                  disabled={queue.length === 0}
                  className="btn-primary flex-1 text-sm py-2 flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Upload {queue.length > 0 ? `(${queue.length} file)` : ""}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter */}
      <div className="flex gap-2">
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
                : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-blue-300"
            }`}
          >
            {Icon && <Icon className="w-4 h-4" />}
            {label}
          </button>
        ))}
        <span className="ml-auto flex items-center text-sm text-slate-400 self-center">
          {filtered.length} item
        </span>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="skeleton aspect-square rounded-2xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <ImageIcon className="w-12 h-12 text-slate-200 dark:text-slate-700 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">Belum ada media</p>
          <button
            onClick={() => setShowUpload(true)}
            className="btn-primary mt-4 text-sm"
          >
            Upload sekarang
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03 }}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800"
            >
              {item.fileType === "image" ? (
                <Image
                  src={item.fileUrl}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
                  <Play className="w-8 h-8 text-white/60" />
                </div>
              )}

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-slate-900/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 p-3">
                <p className="text-white text-xs font-medium text-center line-clamp-2">
                  {item.title}
                </p>
                <button
                  onClick={() => setDeleteId(item.id)}
                  className="flex items-center gap-1.5 bg-red-500 hover:bg-red-600 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Hapus
                </button>
              </div>

              {/* Type badge */}
              <div className="absolute top-2 left-2">
                <span className="bg-slate-900/60 text-white text-[10px] px-1.5 py-0.5 rounded-md">
                  {item.fileType === "image" ? "📷" : "🎬"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={!!deleteId}
        title="Hapus Media"
        message="Yakin ingin menghapus media ini? File akan dihapus permanen."
        onConfirm={() => deleteId && handleDelete(deleteId)}
        onCancel={() => setDeleteId(null)}
        danger
      />
    </div>
  );
}
