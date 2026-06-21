// src/app/(public)/organisasi/page.tsx
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { Crown, User } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Struktur Organisasi Jurnalistik SMADA",
};

const POSITION_ORDER = [
  "Pembina",
  "Pelatih",
  "Ketua",
  "Wakil Ketua",
  "Sekretaris",
  "Bendahara",
  "Koordinator Kelas 10",
  "Koordinator Kelas 11",
  "Koordinator Kelas 12",
];

export default async function OrganisasiPage() {
  const allMembers = await prisma.member.findMany({
    include: { division: true },
    orderBy: [{ order: "asc" }, { name: "asc" }],
  });

  // Group by position for structured display
  const leaders = allMembers.filter((m) =>
    POSITION_ORDER.includes(m.position)
  ).sort(
    (a, b) =>
      POSITION_ORDER.indexOf(a.position) - POSITION_ORDER.indexOf(b.position)
  );

  const divisions = await prisma.division.findMany({
    include: {
      members: {
        orderBy: [{ order: "asc" }, { name: "asc" }],
      },
    },
    orderBy: { order: "asc" },
  });

  const otherMembers = allMembers.filter(
    (m) =>
      !POSITION_ORDER.includes(m.position) &&
      !m.divisionId
  );

  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-900 to-blue-800 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-blue-300 text-sm font-semibold uppercase tracking-wider mb-2">
            Kepengurusan
          </p>
          <h1 className="font-display text-4xl font-bold text-white mb-3">
            Struktur Organisasi
          </h1>
          <p className="text-blue-200/70">
            Susunan kepengurusan Ekstrakurikuler Jurnalistik SMAN 2 Pekalongan
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Leadership */}
        {leaders.length > 0 && (
          <div className="mb-16">
            <div className="text-center mb-10">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Pimpinan & Pengurus Inti
              </h2>
            </div>

            {/* Pembina & Pelatih row */}
            {["Pembina", "Pelatih"].some((pos) =>
              leaders.find((m) => m.position === pos)
            ) && (
              <div className="flex flex-wrap justify-center gap-6 mb-8">
                {leaders
                  .filter((m) => ["Pembina", "Pelatih"].includes(m.position))
                  .map((member) => (
                    <MemberOrgCard key={member.id} member={member} size="lg" />
                  ))}
              </div>
            )}

            {/* Ketua & Wakil */}
            {["Ketua", "Wakil Ketua"].some((pos) =>
              leaders.find((m) => m.position === pos)
            ) && (
              <div className="flex flex-wrap justify-center gap-6 mb-8">
                {leaders
                  .filter((m) => ["Ketua", "Wakil Ketua"].includes(m.position))
                  .map((member) => (
                    <MemberOrgCard key={member.id} member={member} size="md" highlight />
                  ))}
              </div>
            )}

            {/* Sekretaris, Bendahara, Koordinator */}
            {leaders
              .filter(
                (m) =>
                  !["Pembina", "Pelatih", "Ketua", "Wakil Ketua"].includes(m.position)
              )
              .length > 0 && (
              <div className="flex flex-wrap justify-center gap-4">
                {leaders
                  .filter(
                    (m) =>
                      !["Pembina", "Pelatih", "Ketua", "Wakil Ketua"].includes(m.position)
                  )
                  .map((member) => (
                    <MemberOrgCard key={member.id} member={member} size="sm" />
                  ))}
              </div>
            )}
          </div>
        )}

        {/* Divisions */}
        {divisions.filter((d) => d.members.length > 0).length > 0 && (
          <div className="mb-16">
            <div className="text-center mb-10">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Divisi-Divisi
              </h2>
            </div>

            <div className="space-y-10">
              {divisions
                .filter((d) => d.members.length > 0)
                .map((division) => (
                  <div key={division.id}>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
                      <div className="bg-blue-700 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                        {division.name}
                      </div>
                      <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
                    </div>
                    {division.description && (
                      <p className="text-center text-slate-500 dark:text-slate-400 text-sm mb-6">
                        {division.description}
                      </p>
                    )}
                    <div className="flex flex-wrap justify-center gap-4">
                      {division.members.map((member) => (
                        <MemberOrgCard key={member.id} member={member} size="sm" />
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Other members */}
        {otherMembers.length > 0 && (
          <div>
            <div className="text-center mb-10">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Anggota Lain
              </h2>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {otherMembers.map((member) => (
                <MemberOrgCard key={member.id} member={member} size="xs" />
              ))}
            </div>
          </div>
        )}

        {allMembers.length === 0 && (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">👥</p>
            <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-300">
              Belum ada data anggota
            </h3>
          </div>
        )}
      </div>
    </div>
  );
}

interface MemberCardProps {
  member: {
    id: string;
    name: string;
    position: string;
    grade?: string | null;
    photo?: string | null;
    isLeader: boolean;
  };
  size: "lg" | "md" | "sm" | "xs";
  highlight?: boolean;
}

function MemberOrgCard({ member, size, highlight }: MemberCardProps) {
  const photoSize = {
    lg: "w-28 h-28",
    md: "w-24 h-24",
    sm: "w-20 h-20",
    xs: "w-16 h-16",
  }[size];

  const nameSize = {
    lg: "text-base",
    md: "text-sm",
    sm: "text-sm",
    xs: "text-xs",
  }[size];

  const cardPad = {
    lg: "p-6",
    md: "p-5",
    sm: "p-4",
    xs: "p-3",
  }[size];

  const width = {
    lg: "w-44",
    md: "w-40",
    sm: "w-36",
    xs: "w-28",
  }[size];

  return (
    <div
      className={`${width} card ${cardPad} flex flex-col items-center text-center gap-3 hover:-translate-y-1 transition-transform ${
        highlight
          ? "ring-2 ring-blue-700 shadow-lg shadow-blue-700/15"
          : ""
      }`}
    >
      <div
        className={`${photoSize} rounded-full overflow-hidden bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/30 dark:to-slate-800 flex items-center justify-center relative shrink-0`}
      >
        {member.photo ? (
          <Image
            src={member.photo}
            alt={member.name}
            fill
            className="object-cover"
          />
        ) : (
          <User className="w-1/2 h-1/2 text-blue-300" />
        )}
        {(member.isLeader || highlight) && (
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
            <Crown className="w-3 h-3 text-yellow-800" />
          </div>
        )}
      </div>
      <div>
        <p className={`font-semibold text-slate-900 dark:text-white ${nameSize} leading-snug`}>
          {member.name}
        </p>
        <p className="text-blue-700 dark:text-blue-400 text-xs font-medium mt-0.5">
          {member.position}
        </p>
        {member.grade && (
          <p className="text-slate-400 text-xs mt-0.5">{member.grade}</p>
        )}
      </div>
    </div>
  );
}
