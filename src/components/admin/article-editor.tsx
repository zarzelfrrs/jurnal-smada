// src/components/admin/article-editor.tsx
"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Upload, X, Save, Eye, Loader2, Tag, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

const ReactQuill = dynamic(() => import("react-quill"), {
  ssr: false,
  loading: () => <div className="h-64 skeleton rounded-xl" />,
});

const CATEGORIES = [
  "Umum", "Prestasi", "Kegiatan", "Pengumuman", "Berita",
  "Opini", "Teknologi", "Seni & Budaya", "Olahraga",
];

interface ArticleFormData {
  title: string;
  excerpt: string;
  category: string;
  author: string;
  tags: string;
  status: "draft" | "published";
}

interface Props {
  initialData?: {
    id?: string;
    title?: string;
    excerpt?: string;
    content?: string;
    category?: string;
    author?: string;
    tags?: string;
    status?: string;
    thumbnail?: string;
  };
}

export function ArticleEditor({ initialData }: Props) {
  const router = useRouter();
  const [content, setContent] = useState(initialData?.content || "");
  const [thumbnail, setThumbnail] = useState(initialData?.thumbnail || "");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const isEdit = !!initialData?.id;

  const { register, handleSubmit, formState: { errors }, watch } = useForm<ArticleFormData>({
    defaultValues: {
      title: initialData?.title || "",
      excerpt: initialData?.excerpt || "",
      category: initialData?.category || "Umum",
      author: initialData?.author || "Tim Redaksi",
      tags: initialData?.tags
        ? JSON.parse(initialData.tags).join(", ")
        : "",
      status: (initialData?.status as "draft" | "published") || "draft",
    },
  });

  async function handleThumbnailUpload(file: File) {
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", "thumbnails");
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (data.url) {
      setThumbnail(data.url);
      toast.success("Thumbnail berhasil diupload");
    } else {
      toast.error("Gagal upload thumbnail");
    }
    setUploading(false);
  }

  async function onSubmit(data: ArticleFormData) {
    if (!content.trim()) {
      toast.error("Isi artikel tidak boleh kosong");
      return;
    }
    setSaving(true);

    const payload = {
      ...data,
      content,
      thumbnail,
      tags: data.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    const url = isEdit
      ? `/api/articles/${initialData.id}`
      : "/api/articles";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      toast.success(isEdit ? "Artikel berhasil diperbarui" : "Artikel berhasil disimpan");
      router.push("/dashboard/artikel");
    } else {
      const err = await res.json();
      toast.error(err.error || "Gagal menyimpan artikel");
    }
    setSaving(false);
  }

  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["blockquote", "code-block"],
      ["link", "image"],
      ["clean"],
    ],
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/artikel"
            className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {isEdit ? "Edit Artikel" : "Artikel Baru"}
            </h1>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={saving}
            onClick={() => {}}
            className="btn-secondary flex items-center gap-2 text-sm"
          >
            <Save className="w-4 h-4" />
            Simpan Draft
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={async () => {
              const data = watch();
              await onSubmit({ ...data, status: "published" });
            }}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
            Tayangkan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-4">
          {/* Title */}
          <div>
            <input
              {...register("title", { required: "Judul wajib diisi" })}
              placeholder="Judul artikel..."
              className="w-full text-2xl font-display font-bold bg-transparent border-0 border-b-2 border-slate-200 dark:border-slate-700 focus:border-blue-600 dark:focus:border-blue-500 outline-none py-3 text-slate-900 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-600 transition-colors"
            />
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>
            )}
          </div>

          {/* Excerpt */}
          <div>
            <label className="label">Ringkasan / Excerpt</label>
            <textarea
              {...register("excerpt")}
              rows={2}
              placeholder="Ringkasan singkat artikel (opsional, otomatis dari isi jika kosong)..."
              className="input resize-none"
            />
          </div>

          {/* Content Editor */}
          <div>
            <label className="label">Isi Artikel</label>
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-white dark:bg-slate-900">
              <ReactQuill
                theme="snow"
                value={content}
                onChange={setContent}
                modules={quillModules}
                placeholder="Tulis isi artikel di sini..."
                style={{ minHeight: "400px" }}
              />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Thumbnail */}
          <div className="card p-4">
            <label className="label">Thumbnail</label>
            {thumbnail ? (
              <div className="relative rounded-xl overflow-hidden aspect-video bg-slate-100 dark:bg-slate-800 mb-2">
                <Image
                  src={thumbnail}
                  alt="Thumbnail"
                  fill
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setThumbnail("")}
                  className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="w-full aspect-video rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center gap-2 text-slate-400 hover:border-blue-400 hover:text-blue-600 transition-colors"
              >
                {uploading ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <>
                    <Upload className="w-6 h-6" />
                    <span className="text-xs font-medium">Upload Thumbnail</span>
                    <span className="text-xs opacity-60">JPG, PNG, WebP · Max 10MB</span>
                  </>
                )}
              </button>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleThumbnailUpload(f);
              }}
            />
          </div>

          {/* Category */}
          <div className="card p-4">
            <label className="label">Kategori</label>
            <select {...register("category")} className="input">
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Author */}
          <div className="card p-4">
            <label className="label">Penulis</label>
            <input
              {...register("author")}
              className="input"
              placeholder="Tim Redaksi"
            />
          </div>

          {/* Tags */}
          <div className="card p-4">
            <label className="label">
              <div className="flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" />
                Tags
              </div>
            </label>
            <input
              {...register("tags")}
              className="input"
              placeholder="berita, smada, pekalongan"
            />
            <p className="text-xs text-slate-400 mt-1.5">
              Pisahkan dengan koma
            </p>
          </div>

          {/* Status */}
          <div className="card p-4">
            <label className="label">Status</label>
            <select {...register("status")} className="input">
              <option value="draft">Draft</option>
              <option value="published">Tayangkan</option>
            </select>
          </div>
        </div>
      </div>
    </form>
  );
}
