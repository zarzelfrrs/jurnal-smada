// src/components/public/stats-section.tsx
"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { BookOpen, Camera, Users, Eye } from "lucide-react";

function CountUp({ target, duration = 2 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const step = target / (duration * 60);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(Math.floor(current));
      if (current >= target) clearInterval(timer);
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{count.toLocaleString("id-ID")}</span>;
}

export function StatsSection() {
  const [stats, setStats] = useState({
    articles: 0,
    photos: 0,
    videos: 0,
    members: 0,
    views: 0,
  });

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((data) => {
        if (data) setStats(data);
      })
      .catch(() => {});
  }, []);

  const items = [
    { icon: BookOpen, label: "Artikel Diterbitkan", value: stats.articles, color: "blue" },
    { icon: Camera, label: "Foto & Video", value: stats.photos + stats.videos, color: "indigo" },
    { icon: Users, label: "Anggota Aktif", value: stats.members, color: "violet" },
    { icon: Eye, label: "Total Pengunjung", value: stats.views, color: "sky" },
  ];

  return (
    <section className="bg-gradient-to-br from-blue-800 to-blue-900 dark:from-blue-950 dark:to-slate-950 rounded-3xl p-8 sm:p-12">
      <div className="text-center mb-10">
        <p className="text-blue-300 text-sm font-semibold uppercase tracking-wider mb-2">
          Statistik Portal
        </p>
        <h2 className="font-display text-3xl font-bold text-white">
          Jurnal SMADA dalam Angka
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map(({ icon: Icon, label, value }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icon className="w-7 h-7 text-blue-300" />
            </div>
            <p className="font-display font-bold text-4xl text-white mb-1">
              <CountUp target={value} />
              <span className="text-blue-300">+</span>
            </p>
            <p className="text-blue-200/70 text-sm">{label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
