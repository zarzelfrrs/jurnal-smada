// src/app/(public)/anggota/page.tsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  User, X, Instagram, Mail, Phone, Search,
  ExternalLink, Crown, BookOpen
} from "lucide-react";

interface Member {
  id: string;
  name: string;
  position: string;
  grade?: string | null;
  photo?: string | null;
  bio?: string | null;
  motivation?: string | null;
  instagram?: string | null;
  tiktok?: string | null;
  email?: string | null;
  whatsapp?: string | null;
  isLeader: boolean;
  order: number;
  division?: { id: string; name: string } | null;
}

export default function AnggotaPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedDivision, setSelectedDivision] = useState("Semua");
  const [selected, setSelected] = useState<Member | null>(null);
  const [divisions, setDivisions] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/members")
      .then((r) => r.json())
      .then((d) => {
        const m: Member[] = d.members || [];
        setMembers(m);
        const divs = Array.from(
          new Set(m.map((x) => x.division?.name).filter(Boolean) as string[])
        );
        setDivisions(divs);
        setLoading(false);
      });
  }, []);

  const filtered = members.filter((m) => {
    const matchSearch =
      !search ||
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.position.toLowerCase().includes(search.toLowerCase());
    const matchDiv =
      selectedDivision === "Semua" ||
      m.division?.name === selectedDivision ||
      (!m.division && selectedDivision === "Umum");
    return matchSearch && matchDiv;
  });

  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-900 to-blue-800 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-blue-300 text-sm font-semibold uppercase tracking-wider mb-2">
            Tim Kami
          </p>
          <h1 className="font-display text-4xl font-bold text-white mb-3">
            Profil Anggota
          </h1>
          <p className="text-blue-200/70">
            Kenali lebih dekat para anggota Jurnalistik SMADA.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Search & filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari anggota..."
              className="input pl-11"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {["Semua", ...divisions].map((div) => (
              <button
                key={div}
                onClick={() => setSelectedDivision(div)}
                className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  selectedDivision === div
                    ? "bg-blue-700 text-white"
                    : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-blue-300"
                }`}
              >
                {div}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="card p-5 flex flex-col items-center gap-3">
                <div className="skeleton w-20 h-20 rounded-full" />
                <div className="skeleton h-4 w-24" />
                <div className="skeleton h-3 w-16" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">👤</p>
            <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300">
              Tidak ada anggota ditemukan
            </h3>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filtered.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => setSelected(member)}
                className="card p-5 flex flex-col items-center text-center gap-3 cursor-pointer hover:-translate-y-1 hover:shadow-md transition-all duration-200 group"
              >
                <div className="relative w-20 h-20 rounded-full overflow-hidden bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/30 dark:to-slate-800 flex items-center justify-center shrink-0">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <User className="w-8 h-8 text-blue-300" />
                  )}
                  {member.isLeader && (
                    <div className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center">
                      <Crown className="w-2.5 h-2.5 text-yellow-800" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 w-full">
                  <p className="font-semibold text-slate-900 dark:text-white text-sm leading-snug group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                    {member.name}
                  </p>
                  <p className="text-blue-700 dark:text-blue-400 text-xs font-medium mt-1">
                    {member.position}
                  </p>
                  {member.grade && (
                    <p className="text-slate-400 text-xs mt-0.5">{member.grade}</p>
                  )}
                  {member.division && (
                    <span className="inline-block mt-1.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[10px] px-2 py-0.5 rounded-full">
                      {member.division.name}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Member Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-md w-full overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top gradient */}
              <div className="h-28 bg-gradient-to-br from-blue-700 to-blue-500 relative">
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Photo - overlapping */}
              <div className="flex justify-center -mt-14 mb-4">
                <div className="relative w-28 h-28 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900 dark:to-slate-800 border-4 border-white dark:border-slate-900 shadow-xl flex items-center justify-center">
                  {selected.photo ? (
                    <Image
                      src={selected.photo}
                      alt={selected.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <User className="w-12 h-12 text-blue-300" />
                  )}
                  {selected.isLeader && (
                    <div className="absolute -top-1 -right-1 w-7 h-7 bg-yellow-400 rounded-full flex items-center justify-center border-2 border-white dark:border-slate-900">
                      <Crown className="w-3.5 h-3.5 text-yellow-800" />
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 pb-6">
                <div className="text-center mb-5">
                  <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                    {selected.name}
                  </h2>
                  <p className="text-blue-700 dark:text-blue-400 font-semibold text-sm mt-1">
                    {selected.position}
                  </p>
                  <div className="flex items-center justify-center gap-2 mt-2 flex-wrap">
                    {selected.grade && (
                      <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs px-3 py-1 rounded-full">
                        {selected.grade}
                      </span>
                    )}
                    {selected.division && (
                      <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs px-3 py-1 rounded-full">
                        {selected.division.name}
                      </span>
                    )}
                  </div>
                </div>

                {selected.bio && (
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-4 h-4 text-slate-400" />
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Bio
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-800 rounded-xl p-3">
                      {selected.bio}
                    </p>
                  </div>
                )}

                {selected.motivation && (
                  <div className="mb-5">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-4 h-4 text-slate-400" />
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Motivasi
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 italic leading-relaxed bg-blue-50 dark:bg-blue-950/30 rounded-xl p-3 border-l-2 border-blue-400">
                      &ldquo;{selected.motivation}&rdquo;
                    </p>
                  </div>
                )}

                {/* Social links */}
                {(selected.instagram || selected.tiktok || selected.email || selected.whatsapp) && (
                  <div className="flex gap-2 flex-wrap justify-center">
                    {selected.instagram && (
                      <a
                        href={`https://instagram.com/${selected.instagram.replace("@", "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-medium px-3 py-2 rounded-xl hover:opacity-90 transition-opacity"
                      >
                        <Instagram className="w-3.5 h-3.5" />
                        Instagram
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {selected.tiktok && (
                      <a
                        href={`https://tiktok.com/@${selected.tiktok.replace("@", "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 bg-slate-900 dark:bg-slate-700 text-white text-xs font-medium px-3 py-2 rounded-xl hover:opacity-90 transition-opacity"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        TikTok
                      </a>
                    )}
                    {selected.email && (
                      <a
                        href={`mailto:${selected.email}`}
                        className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium px-3 py-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Email
                      </a>
                    )}
                    {selected.whatsapp && (
                      <a
                        href={`https://wa.me/${selected.whatsapp.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 bg-green-500 text-white text-xs font-medium px-3 py-2 rounded-xl hover:bg-green-600 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
