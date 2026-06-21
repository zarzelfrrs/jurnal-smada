// src/app/api/members/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { uploadFile } from "@/lib/upload";

export async function GET() {
  const members = await prisma.member.findMany({
    include: { division: true },
    orderBy: [{ order: "asc" }, { name: "asc" }],
  });

  return NextResponse.json({ members });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const formData = await req.formData();
    const photo = formData.get("photo") as File | null;

    let photoUrl: string | undefined;
    if (photo && photo.size > 0) {
      photoUrl = await uploadFile(photo, "members");
    }

    const member = await prisma.member.create({
      data: {
        name: formData.get("name") as string,
        position: formData.get("position") as string,
        grade: formData.get("grade") as string | null,
        divisionId: (formData.get("divisionId") as string) || null,
        photo: photoUrl,
        bio: formData.get("bio") as string | null,
        motivation: formData.get("motivation") as string | null,
        instagram: formData.get("instagram") as string | null,
        tiktok: formData.get("tiktok") as string | null,
        email: formData.get("email") as string | null,
        whatsapp: formData.get("whatsapp") as string | null,
        order: parseInt((formData.get("order") as string) || "0"),
        isLeader: formData.get("isLeader") === "true",
      },
      include: { division: true },
    });

    return NextResponse.json({ member }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create member" }, { status: 500 });
  }
}
