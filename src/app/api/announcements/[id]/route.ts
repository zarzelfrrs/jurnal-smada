// src/app/api/announcements/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const announcement = await prisma.announcement.update({
    where: { id: params.id },
    data: {
      title: body.title,
      content: body.content,
      isActive: body.isActive,
    },
  });
  return NextResponse.json({ announcement });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await prisma.announcement.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
