// prisma/seed.ts
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD || "JURNALSMADA21_",
    12
  );
  await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || "jurnalsmada99@gmail.com" },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || "jurnalsmada99@gmail.com",
      password: hashedPassword,
      name: "Administrator",
      role: "admin",
    },
  });

  // Create site settings
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      siteName: "Jurnal SMADA",
      siteDescription:
        "Menyajikan informasi dan karya siswa SMA Negeri 2 Pekalongan",
      emailContact: "jurnalsmada99@gmail.com",
      aboutText:
        "Ekstrakurikuler Jurnalistik SMA Negeri 2 Pekalongan adalah wadah bagi siswa yang memiliki minat dan bakat di bidang jurnalistik, fotografi, dan multimedia.",
    },
  });

  // Create divisions
  const divisions = [
    { name: "Redaksi", description: "Divisi pengelolaan konten berita", order: 1 },
    { name: "Fotografi", description: "Divisi dokumentasi foto", order: 2 },
    { name: "Videografi", description: "Divisi produksi video", order: 3 },
    { name: "Desain Grafis", description: "Divisi desain visual", order: 4 },
    { name: "Media Sosial", description: "Divisi pengelolaan media sosial", order: 5 },
  ];

  for (const div of divisions) {
    await prisma.division.upsert({
      where: { id: div.name.toLowerCase().replace(/ /g, "-") },
      update: {},
      create: {
        id: div.name.toLowerCase().replace(/ /g, "-"),
        ...div,
      },
    });
  }

  // Create sample articles
  const articles = [
    {
      title: "Selamat Datang di Portal Jurnal SMADA",
      slug: "selamat-datang-jurnal-smada",
      content:
        "<p>Portal Jurnal SMADA hadir sebagai media informasi dan karya jurnalistik siswa SMA Negeri 2 Pekalongan. Kami berkomitmen untuk menyajikan berita, artikel, dan dokumentasi kegiatan sekolah secara akurat dan informatif.</p><p>Melalui portal ini, kami berharap dapat memberikan kontribusi nyata dalam dunia jurnalistik sekolah dan menjadi jembatan informasi antara sekolah dan masyarakat luas.</p>",
      excerpt:
        "Portal Jurnal SMADA hadir sebagai media informasi dan karya jurnalistik siswa SMA Negeri 2 Pekalongan.",
      category: "Pengumuman",
      tags: JSON.stringify(["jurnal", "smada", "pekalongan"]),
      author: "Tim Redaksi",
      status: "published",
      readTime: 2,
      publishedAt: new Date(),
    },
    {
      title: "Prestasi Gemilang Siswa SMADA di Olimpiade Sains",
      slug: "prestasi-olimpiade-sains",
      content:
        "<p>SMA Negeri 2 Pekalongan kembali menorehkan prestasi membanggakan di tingkat nasional. Beberapa siswa berhasil meraih medali dalam Olimpiade Sains Nasional (OSN) yang diselenggarakan baru-baru ini.</p><p>Prestasi ini tidak lepas dari kerja keras siswa dan bimbingan intensif dari para guru pembimbing yang berdedikasi tinggi.</p>",
      excerpt:
        "Siswa SMADA berhasil meraih medali dalam Olimpiade Sains Nasional.",
      category: "Prestasi",
      tags: JSON.stringify(["prestasi", "osn", "akademik"]),
      author: "Tim Redaksi",
      status: "published",
      readTime: 3,
      views: 150,
      publishedAt: new Date(Date.now() - 86400000),
    },
  ];

  for (const article of articles) {
    await prisma.article.upsert({
      where: { slug: article.slug },
      update: {},
      create: article,
    });
  }

  // Create announcement
  await prisma.announcement.create({
    data: {
      title: "Rekrutmen Anggota Baru Jurnalistik SMADA",
      content:
        "Bagi siswa-siswi SMAN 2 Pekalongan yang ingin bergabung dengan Ekstrakurikuler Jurnalistik, pendaftaran dibuka mulai tanggal 1-15 bulan ini. Hubungi pembina atau ketua ekskul untuk informasi lebih lanjut.",
      isActive: true,
    },
  });

  console.log("✅ Seed completed successfully!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
