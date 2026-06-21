// src/app/(admin)/dashboard/artikel/page.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  PlusCircle, Search, Edit2, Trash2, Eye, EyeOff,
  FileText, ArrowUpDown
} from "lucide-react";
import { toast } from "sonner";
import { formatDateShort } from "@/lib/utils";
import { ConfirmModal } from "@/components/admin/confirm-modal";

interface Article {
  id: string;
  title: string;
  category: string;
  status: string;
  views: number;
  author: string;
  readTime: number;
  publishedAt: string | null;
  createdAt: string;
}

export default function AdminArtikelPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({
      page: page.toString(),
      limit: "15",
      ...(search ? { q: search } : {}),
      ...(statusFilter !== "all" ? { status: statusFilter } : {}),
    });
    const res = await fetch(`/api/articles?${params}`);
    const data = await res.json();
    setArticles(data.articles || []);
    setTotalPages(data.pagination?.pages || 1);
    setLoading(false);
  }, [page, search, statusFilter]);

  useEffect(() => {
    const t = setTimeout(fetchArticles, 300);
    return () => clearTimeout(t);
  }, [fetchArticles]);

  async function toggleStatus(id: string, currentStatus: string) {
    const newStatus = currentStatus === "published" ? "draft" : "published";
    const res = await fetch(`/api/articles/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) {
      toast.success(newStatus === "published" ? "Artikel ditayangkan" : "Artikel dijadikan draft");
      fetchArticles();
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/articles/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Artikel dihapus");
      setDeleteId(null);
      fetchArticles();
    } else {
      toast.error("Gagal menghapus artikel");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Artikel
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Kelola semua artikel berita</p>
        </div>
        <Link href="/dashboard/artikel/baru" className="btn-primary flex items-center gap-2 text-sm">
          <PlusCircle className="w-4 h-4" />
          Artikel Baru
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Cari artikel..."
            className="input pl-10"
          />
        </div>
        <div className="flex gap-2">
          {[
            { value: "all", label: "Semua" },
            { value: "published", label: "Tayang" },
            { value: "draft", label: "Draft" },
          ].map(({ value, label }) => (
            <button
              key={value}
              onClick={() => { setStatusFilter(value); setPage(1); }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                statusFilter === value
                  ? "bg-blue-700 text-white"
                  : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-blue-300"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-8 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-blue-700 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : articles.length === 0 ? (
          <div className="p-12 text-center">
            <FileText className="w-12 h-12 text-slate-200 dark:text-slate-700 mx-auto mb-3" />
            <p className="text-slate-500 font-medium">Tidak ada artikel ditemukan</p>
            <Link href="/dashboard/artikel/baru" className="btn-primary inline-flex mt-4 text-sm">
              Tulis artikel pertama
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <th className="text-left px-5 py-3.5 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider">
                    <div className="flex items-center gap-1">Judul <ArrowUpDown className="w-3 h-3" /></div>
                  </th>
                  <th className="text-left px-3 py-3.5 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider hidden md:table-cell">
                    Kategori
                  </th>
                  <th className="text-left px-3 py-3.5 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-left px-3 py-3.5 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider hidden lg:table-cell">
                    Views
                  </th>
                  <th className="text-left px-3 py-3.5 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider hidden lg:table-cell">
                    Tanggal
                  </th>
                  <th className="px-5 py-3.5" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {articles.map((article, i) => (
                  <motion.tr
                    key={article.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-slate-900 dark:text-white line-clamp-1 max-w-xs">
                        {article.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{article.author} · {article.readTime} mnt</p>
                    </td>
                    <td className="px-3 py-3.5 hidden md:table-cell">
                      <span className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs px-2 py-0.5 rounded-full">
                        {article.category}
                      </span>
                    </td>
                    <td className="px-3 py-3.5">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          article.status === "published"
                            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                            : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                        }`}
                      >
                        {article.status === "published" ? "Tayang" : "Draft"}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 text-slate-500 hidden lg:table-cell text-xs">
                      {article.views}
                    </td>
                    <td className="px-3 py-3.5 text-slate-400 text-xs hidden lg:table-cell">
                      {formatDateShort(article.publishedAt || article.createdAt)}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1 justify-end">
                        <button
                          onClick={() => toggleStatus(article.id, article.status)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-blue-600 transition-colors"
                          title={article.status === "published" ? "Jadikan Draft" : "Tayangkan"}
                        >
                          {article.status === "published" ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                        <Link
                          href={`/dashboard/artikel/${article.id}/edit`}
                          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-blue-600 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => setDeleteId(article.id)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 text-slate-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-9 h-9 rounded-xl text-sm font-medium transition-all ${
                page === p
                  ? "bg-blue-700 text-white"
                  : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-300"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      )}

      <ConfirmModal
        open={!!deleteId}
        title="Hapus Artikel"
        message="Apakah kamu yakin ingin menghapus artikel ini? Tindakan ini tidak dapat dibatalkan."
        onConfirm={() => deleteId && handleDelete(deleteId)}
        onCancel={() => setDeleteId(null)}
        danger
      />
    </div>
  );
}
