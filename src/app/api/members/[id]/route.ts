// src/app/api/members/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { uploadFile } from "@/lib/upload";

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const contentType = req.headers.get("content-type") || "";
  let updateData: Record<string, unknown> = {};

  if (contentType.includes("multipart/form-data")) {
    const formData = await req.formData();
    const photo = formData.get("photo") as File | null;

    if (photo && photo.size > 0) {
      updateData.photo = await uploadFile(photo, "members");
    }

    const fields = ["name", "position", "grade", "bio", "motivation", "instagram", "tiktok", "email", "whatsapp"];
    fields.forEach((f) => {
      const v = formData.get(f);
      if (v !== null) updateData[f] = v || null;
    });

    const divisionId = formData.get("divisionId");
    if (divisionId !== null) updateData.divisionId = divisionId || null;

    const order = formData.get("order");
    if (order) updateData.order = parseInt(order as string);

    const isLeader = formData.get("isLeader");
    if (isLeader !== null) updateData.isLeader = isLeader === "true";
  } else {
    updateData = await req.json();
  }

  const member = await prisma.member.update({
    where: { id: params.id },
    data: updateData,
    include: { division: true },
  });

  return NextResponse.json({ member });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await prisma.member.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
