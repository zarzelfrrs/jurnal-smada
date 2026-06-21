// src/app/api/divisions/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET() {
  const divisions = await prisma.division.findMany({
    include: { members: { select: { id: true } } },
    orderBy: { order: "asc" },
  });
  return NextResponse.json({ divisions });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const division = await prisma.division.create({
    data: {
      name: body.name,
      description: body.description,
      order: body.order || 0,
    },
  });
  return NextResponse.json({ division }, { status: 201 });
}
