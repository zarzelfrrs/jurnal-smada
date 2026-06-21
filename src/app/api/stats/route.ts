// src/app/api/stats/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const revalidate = 60;

export async function GET() {
  try {
    const [articles, photos, videos, members, views] = await Promise.all([
      prisma.article.count({ where: { status: "published" } }),
      prisma.galleryItem.count({ where: { fileType: "image" } }),
      prisma.galleryItem.count({ where: { fileType: "video" } }),
      prisma.member.count(),
      prisma.article.aggregate({ _sum: { views: true } }),
    ]);

    return NextResponse.json({
      articles,
      photos,
      videos,
      members,
      views: views._sum.views || 0,
    });
  } catch {
    return NextResponse.json({ articles: 0, photos: 0, videos: 0, members: 0, views: 0 });
  }
}
