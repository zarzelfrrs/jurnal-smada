// src/app/(admin)/dashboard/pengaturan/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Save, Loader2, Bell, Trash2, Plus, X } from "lucide-react";

interface SiteSettings {
  siteName: string;
  siteDescription: string;
  emailContact: string;
  instagramUrl: string;
  youtubeUrl: string;
  tiktokUrl: string;
  aboutText: string;
}

interface Announcement {
  id: string;
  title: string;
  content: string;
  isActive: boolean;
  createdAt: string;
}

export default function PengaturanPage() {
  const [saving, setSaving] = useState(false);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loadingAnn, setLoadingAnn] = useState(true);
  const [newAnn, setNewAnn] = useState({ title: "", content: "" });
  const [addingAnn, setAddingAnn] = useState(false);
  const [showAddAnn, setShowAddAnn] = useState(false);

  const { register, handleSubmit, reset } = useForm<SiteSettings>();

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => { if (d.settings) reset(d.settings); });

    fetch("/api/announcements")
      .then((r) => r.json())
      .then((d) => {
        setAnnouncements(d.announcements || []);
        setLoadingAnn(false);
      });
  }, [reset]);

  async function onSubmit(data: SiteSettings) {
    setSaving(true);
    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      toast.success("Pengaturan berhasil disimpan");
    } else {
      toast.error("Gagal menyimpan pengaturan");
    }
    setSaving(false);
  }

  async function addAnnouncement() {
    if (!newAnn.title || !newAnn.content) {
      toast.error("Judul dan isi wajib diisi");
      return;
    }
    setAddingAnn(true);
    const res = await fetch("/api/announcements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newAnn, isActive: true }),
    });
    if (res.ok) {
      const data = await res.json();
      setAnnouncements((prev) => [data.announcement, ...prev]);
      setNewAnn({ title: "", content: "" });
      setShowAddAnn(false);
      toast.success("Pengumuman ditambahkan");
    }
    setAddingAnn(false);
  }

  async function deleteAnnouncement(id: string) {
    const res = await fetch(`/api/announcements/${id}`, { method: "DELETE" });
    if (res.ok) {
      setAnnouncements((prev) => prev.filter((a) => a.id !== id));
      toast.success("Pengumuman dihapus");
    }
  }

  async function toggleAnnouncement(id: string, current: boolean) {
    await fetch(`/api/announcements/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !current }),
    });
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isActive: !current } : a))
    );
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Pengaturan
        </h1>
        <p className="text-slate-500 text-sm mt-0.5">
          Konfigurasi umum portal Jurnal SMADA
        </p>
      </div>

      {/* Site Settings */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="card p-5 space-y-4">
          <h2 className="font-semibold text-slate-900 dark:text-white">
            Informasi Portal
          </h2>
          <div>
            <label className="label">Nama Situs</label>
            <input {...register("siteName")} className="input" />
          </div>
          <div>
            <label className="label">Deskripsi Situs</label>
            <input {...register("siteDescription")} className="input" />
          </div>
          <div>
            <label className="label">Email Kontak</label>
            <input {...register("emailContact")} type="email" className="input" />
          </div>
          <div>
            <label className="label">Tentang Jurnalistik (teks panjang)</label>
            <textarea {...register("aboutText")} rows={4} className="input resize-none" />
          </div>
        </div>

        <div className="card p-5 space-y-4">
          <h2 className="font-semibold text-slate-900 dark:text-white">
            Media Sosial
          </h2>
          <div>
            <label className="label">Instagram URL</label>
            <input {...register("instagramUrl")} className="input" placeholder="https://instagram.com/..." />
          </div>
          <div>
            <label className="label">YouTube URL</label>
            <input {...register("youtubeUrl")} className="input" placeholder="https://youtube.com/..." />
          </div>
          <div>
            <label className="label">TikTok URL</label>
            <input {...register("tiktokUrl")} className="input" placeholder="https://tiktok.com/@..." />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="btn-primary flex items-center gap-2"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Simpan Pengaturan
          </button>
        </div>
      </form>

      {/* Announcements */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-700 dark:text-blue-400" />
            <h2 className="font-semibold text-slate-900 dark:text-white">
              Pengumuman Banner
            </h2>
          </div>
          <button
            onClick={() => setShowAddAnn(!showAddAnn)}
            className="btn-primary text-sm flex items-center gap-1.5 py-2"
          >
            <Plus className="w-4 h-4" />
            Tambah
          </button>
        </div>

        {showAddAnn && (
          <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 mb-4 space-y-3">
            <input
              value={newAnn.title}
              onChange={(e) => setNewAnn((n) => ({ ...n, title: e.target.value }))}
              placeholder="Judul pengumuman"
              className="input"
            />
            <textarea
              value={newAnn.content}
              onChange={(e) => setNewAnn((n) => ({ ...n, content: e.target.value }))}
              placeholder="Isi pengumuman..."
              rows={2}
              className="input resize-none"
            />
            <div className="flex gap-2">
              <button onClick={() => setShowAddAnn(false)} className="btn-secondary text-sm flex-1 py-2">
                Batal
              </button>
              <button
                onClick={addAnnouncement}
                disabled={addingAnn}
                className="btn-primary text-sm flex-1 py-2 flex items-center justify-center gap-2"
              >
                {addingAnn ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                Tambahkan
              </button>
            </div>
          </div>
        )}

        {loadingAnn ? (
          <div className="space-y-2">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="skeleton h-14 rounded-xl" />
            ))}
          </div>
        ) : announcements.length === 0 ? (
          <p className="text-slate-400 text-sm text-center py-6">
            Tidak ada pengumuman aktif
          </p>
        ) : (
          <div className="space-y-2">
            {announcements.map((ann) => (
              <div
                key={ann.id}
                className={`flex items-start gap-3 p-3 rounded-xl border transition-colors ${
                  ann.isActive
                    ? "border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/20"
                    : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 opacity-60"
                }`}
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-slate-900 dark:text-white">
                    {ann.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">{ann.content}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => toggleAnnouncement(ann.id, ann.isActive)}
                    className={`text-xs font-medium px-2 py-1 rounded-lg transition-colors ${
                      ann.isActive
                        ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 hover:bg-green-200"
                        : "bg-slate-200 dark:bg-slate-700 text-slate-500 hover:bg-slate-300"
                    }`}
                  >
                    {ann.isActive ? "Aktif" : "Nonaktif"}
                  </button>
                  <button
                    onClick={() => deleteAnnouncement(ann.id)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
