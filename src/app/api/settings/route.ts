// src/app/api/settings/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET() {
  try {
    const settings = await prisma.siteSettings.findFirst();
    return NextResponse.json({ settings });
  } catch {
    return NextResponse.json({ settings: null });
  }
}

export async function PUT(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();

  const settings = await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {
      siteName: body.siteName,
      siteDescription: body.siteDescription,
      emailContact: body.emailContact,
      instagramUrl: body.instagramUrl,
      youtubeUrl: body.youtubeUrl,
      tiktokUrl: body.tiktokUrl,
      aboutText: body.aboutText,
    },
    create: {
      id: "default",
      siteName: body.siteName || "Jurnal SMADA",
      siteDescription: body.siteDescription || "",
      emailContact: body.emailContact,
      instagramUrl: body.instagramUrl,
      youtubeUrl: body.youtubeUrl,
      tiktokUrl: body.tiktokUrl,
      aboutText: body.aboutText,
    },
  });

  return NextResponse.json({ settings });
}
