// src/app/(admin)/dashboard/divisi/page.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { PlusCircle, Trash2, Edit2, Layers, X, Save, Loader2 } from "lucide-react";
import { ConfirmModal } from "@/components/admin/confirm-modal";

interface Division {
  id: string;
  name: string;
  description?: string | null;
  order: number;
  members: { id: string }[];
}

interface DivisionForm {
  name: string;
  description: string;
  order: number;
}

export default function AdminDivisiPage() {
  const [divisions, setDivisions] = useState<Division[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Division | null>(null);
  const [form, setForm] = useState<DivisionForm>({ name: "", description: "", order: 0 });
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchDivisions = useCallback(async () => {
    const res = await fetch("/api/divisions");
    const data = await res.json();
    setDivisions(data.divisions || []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchDivisions(); }, [fetchDivisions]);

  function openEdit(div: Division) {
    setEditing(div);
    setForm({ name: div.name, description: div.description || "", order: div.order });
    setShowModal(true);
  }

  function openNew() {
    setEditing(null);
    setForm({ name: "", description: "", order: divisions.length });
    setShowModal(true);
  }

  async function handleSave() {
    if (!form.name.trim()) { toast.error("Nama divisi wajib diisi"); return; }
    setSaving(true);

    const url = editing ? `/api/divisions/${editing.id}` : "/api/divisions";
    const method = editing ? "PUT" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      toast.success(editing ? "Divisi diperbarui" : "Divisi ditambahkan");
      setShowModal(false);
      fetchDivisions();
    } else {
      toast.error("Gagal menyimpan divisi");
    }
    setSaving(false);
  }

  async function handleDelete(id: string) {
    const div = divisions.find((d) => d.id === id);
    if (div && div.members.length > 0) {
      toast.error(`Tidak bisa menghapus – masih ada ${div.members.length} anggota di divisi ini`);
      setDeleteId(null);
      return;
    }
    const res = await fetch(`/api/divisions/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Divisi dihapus");
      setDivisions((prev) => prev.filter((d) => d.id !== id));
    } else {
      toast.error("Gagal menghapus divisi");
    }
    setDeleteId(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Divisi
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Kelola divisi dalam ekstrakurikuler jurnalistik
          </p>
        </div>
        <button onClick={openNew} className="btn-primary flex items-center gap-2 text-sm">
          <PlusCircle className="w-4 h-4" />
          Tambah Divisi
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card p-5 skeleton h-20" />
          ))}
        </div>
      ) : divisions.length === 0 ? (
        <div className="text-center py-20">
          <Layers className="w-12 h-12 text-slate-200 dark:text-slate-700 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">Belum ada divisi</p>
          <button onClick={openNew} className="btn-primary mt-4 text-sm">
            Buat divisi pertama
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {divisions.map((div, i) => (
            <motion.div
              key={div.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card p-5 flex items-center gap-4 group"
            >
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5 text-blue-700 dark:text-blue-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    {div.name}
                  </h3>
                  <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">
                    {div.members.length} anggota
                  </span>
                </div>
                {div.description && (
                  <p className="text-sm text-slate-400 mt-0.5">{div.description}</p>
                )}
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => openEdit(div)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-400 hover:text-blue-600 transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleteId(div.id)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 text-slate-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {editing ? "Edit Divisi" : "Tambah Divisi"}
                </h2>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="label">Nama Divisi *</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="input"
                    placeholder="cth. Divisi Fotografi"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="label">Deskripsi</label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                    rows={2}
                    className="input resize-none"
                    placeholder="Deskripsi singkat divisi..."
                  />
                </div>
                <div>
                  <label className="label">Urutan Tampil</label>
                  <input
                    type="number"
                    value={form.order}
                    onChange={(e) => setForm((f) => ({ ...f, order: +e.target.value }))}
                    className="input"
                    min={0}
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowModal(false)} className="btn-secondary flex-1 text-sm py-2.5">
                  Batal
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="btn-primary flex-1 text-sm py-2.5 flex items-center justify-center gap-2"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  {editing ? "Simpan" : "Tambah"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmModal
        open={!!deleteId}
        title="Hapus Divisi"
        message="Yakin ingin menghapus divisi ini? Pastikan tidak ada anggota di dalamnya."
        onConfirm={() => deleteId && handleDelete(deleteId)}
        onCancel={() => setDeleteId(null)}
        danger
      />
    </div>
  );
}
