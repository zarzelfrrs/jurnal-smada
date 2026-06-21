// src/components/admin/member-form.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  ArrowLeft, Upload, X, Loader2, User,
  Instagram, Mail, Phone, Save
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface FormData {
  name: string;
  position: string;
  grade: string;
  divisionId: string;
  bio: string;
  motivation: string;
  instagram: string;
  tiktok: string;
  email: string;
  whatsapp: string;
  order: number;
  isLeader: boolean;
}

interface Division {
  id: string;
  name: string;
}

interface Props {
  initialData?: {
    id?: string;
    name?: string;
    position?: string;
    grade?: string | null;
    divisionId?: string | null;
    photo?: string | null;
    bio?: string | null;
    motivation?: string | null;
    instagram?: string | null;
    tiktok?: string | null;
    email?: string | null;
    whatsapp?: string | null;
    order?: number;
    isLeader?: boolean;
  };
}

const POSITIONS = [
  "Pembina", "Pelatih", "Ketua", "Wakil Ketua",
  "Sekretaris", "Bendahara",
  "Koordinator Kelas 10", "Koordinator Kelas 11", "Koordinator Kelas 12",
  "Kepala Divisi", "Anggota",
];

const GRADES = [
  "Kelas X", "Kelas XI", "Kelas XII",
  "X-1", "X-2", "X-3", "X-4", "X-5", "X-6", "X-7", "X-8",
  "XI-1", "XI-2", "XI-3", "XI-4", "XI-5", "XI-6", "XI-7", "XI-8",
  "XII-1", "XII-2", "XII-3", "XII-4", "XII-5", "XII-6", "XII-7", "XII-8",
  "Alumni", "Guru/Staff",
];

export function MemberForm({ initialData }: Props) {
  const router = useRouter();
  const [divisions, setDivisions] = useState<Division[]>([]);
  const [photo, setPhoto] = useState(initialData?.photo || "");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const isEdit = !!initialData?.id;

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      name: initialData?.name || "",
      position: initialData?.position || "Anggota",
      grade: initialData?.grade || "",
      divisionId: initialData?.divisionId || "",
      bio: initialData?.bio || "",
      motivation: initialData?.motivation || "",
      instagram: initialData?.instagram || "",
      tiktok: initialData?.tiktok || "",
      email: initialData?.email || "",
      whatsapp: initialData?.whatsapp || "",
      order: initialData?.order || 0,
      isLeader: initialData?.isLeader || false,
    },
  });

  useEffect(() => {
    fetch("/api/divisions")
      .then((r) => r.json())
      .then((d) => setDivisions(d.divisions || []));
  }, []);

  async function handlePhotoUpload(file: File) {
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", "members");
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (data.url) {
      setPhoto(data.url);
      toast.success("Foto berhasil diupload");
    } else {
      toast.error("Gagal upload foto");
    }
    setUploading(false);
  }

  async function onSubmit(data: FormData) {
    setSaving(true);
    const fd = new FormData();

    Object.entries(data).forEach(([key, val]) => {
      fd.append(key, String(val));
    });

    if (photo && !photo.startsWith("/")) {
      // URL from previous upload, send as text
      fd.append("photoUrl", photo);
    }

    const url = isEdit ? `/api/members/${initialData!.id}` : "/api/members";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, { method, body: fd });
    if (res.ok) {
      toast.success(isEdit ? "Anggota diperbarui" : "Anggota ditambahkan");
      router.push("/dashboard/anggota");
    } else {
      const err = await res.json();
      toast.error(err.error || "Gagal menyimpan");
    }
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/anggota"
          className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {isEdit ? "Edit Anggota" : "Tambah Anggota"}
          </h1>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="ml-auto btn-primary flex items-center gap-2 text-sm"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {isEdit ? "Simpan Perubahan" : "Tambah Anggota"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left – Photo */}
        <div className="space-y-4">
          <div className="card p-5">
            <p className="label mb-3">Foto Profil</p>
            <div className="flex flex-col items-center gap-4">
              {/* Photo Preview */}
              <div className="relative w-32 h-32 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/30 dark:to-slate-800 flex items-center justify-center border-2 border-slate-200 dark:border-slate-700">
                {photo ? (
                  <>
                    <Image src={photo} alt="Foto" fill className="object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhoto("")}
                      className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </>
                ) : (
                  <User className="w-12 h-12 text-blue-200" />
                )}
                {uploading && (
                  <div className="absolute inset-0 bg-white/70 dark:bg-slate-900/70 flex items-center justify-center">
                    <Loader2 className="w-6 h-6 text-blue-700 animate-spin" />
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="btn-secondary flex items-center gap-2 text-sm w-full justify-center"
              >
                <Upload className="w-4 h-4" />
                {photo ? "Ganti Foto" : "Upload Foto"}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handlePhotoUpload(f);
                }}
              />
              <p className="text-xs text-slate-400 text-center">
                JPG, PNG, WebP · Maks 10MB
              </p>
            </div>
          </div>

          {/* Social Media */}
          <div className="card p-5 space-y-4">
            <p className="font-semibold text-slate-900 dark:text-white text-sm">
              Media Sosial
            </p>
            <div>
              <label className="label">
                <span className="flex items-center gap-1.5">
                  <Instagram className="w-3.5 h-3.5 text-pink-500" />
                  Instagram
                </span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">@</span>
                <input {...register("instagram")} className="input pl-7" placeholder="username" />
              </div>
            </div>
            <div>
              <label className="label">TikTok</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">@</span>
                <input {...register("tiktok")} className="input pl-7" placeholder="username" />
              </div>
            </div>
            <div>
              <label className="label">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-blue-500" />
                  Email
                </span>
              </label>
              <input {...register("email")} type="email" className="input" placeholder="email@example.com" />
            </div>
            <div>
              <label className="label">
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-green-500" />
                  WhatsApp
                </span>
              </label>
              <input {...register("whatsapp")} className="input" placeholder="628xxxxxxxxxx" />
            </div>
          </div>
        </div>

        {/* Right – Info */}
        <div className="lg:col-span-2 space-y-4">
          <div className="card p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="label">Nama Lengkap *</label>
              <input
                {...register("name", { required: "Nama wajib diisi" })}
                className="input"
                placeholder="Nama anggota"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className="label">Jabatan *</label>
              <select {...register("position", { required: true })} className="input">
                {POSITIONS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="label">Kelas</label>
              <select {...register("grade")} className="input">
                <option value="">Pilih kelas</option>
                {GRADES.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="label">Divisi</label>
              <select {...register("divisionId")} className="input">
                <option value="">Tidak ada divisi</option>
                {divisions.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="label">Urutan Tampil</label>
              <input
                {...register("order", { valueAsNumber: true })}
                type="number"
                className="input"
                placeholder="0"
              />
            </div>

            <div className="sm:col-span-2 flex items-center gap-3">
              <input
                {...register("isLeader")}
                type="checkbox"
                id="isLeader"
                className="w-4 h-4 rounded accent-blue-600"
              />
              <label htmlFor="isLeader" className="text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                Tandai sebagai pemimpin / pengurus inti
              </label>
            </div>
          </div>

          <div className="card p-5 space-y-4">
            <div>
              <label className="label">Bio / Tentang</label>
              <textarea
                {...register("bio")}
                rows={3}
                className="input resize-none"
                placeholder="Ceritakan sedikit tentang anggota ini..."
              />
            </div>
            <div>
              <label className="label">Kata Motivasi</label>
              <textarea
                {...register("motivation")}
                rows={2}
                className="input resize-none"
                placeholder="Kutipan motivasi atau motto hidup..."
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
