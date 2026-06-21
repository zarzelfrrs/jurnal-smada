// src/app/api/articles/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { calculateReadTime, generateSlug } from "@/lib/utils";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  const article = await prisma.article.findFirst({
    where: {
      OR: [{ id }, { slug: id }],
    },
  });

  if (!article) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const session = await auth();
  if (article.status !== "published" && !session) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Increment views (non-blocking)
  prisma.article
    .update({
      where: { id: article.id },
      data: { views: { increment: 1 } },
    })
    .catch(console.error);

  return NextResponse.json({ article });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const readTime = body.content ? calculateReadTime(body.content) : undefined;

  const updateData: Record<string, unknown> = {};
  if (body.title !== undefined) {
    updateData.title = body.title;
    if (!body.slug) updateData.slug = generateSlug(body.title);
  }
  if (body.slug !== undefined) updateData.slug = body.slug;
  if (body.content !== undefined) {
    updateData.content = body.content;
    updateData.readTime = readTime;
    if (!body.excerpt) {
      updateData.excerpt = body.content.replace(/<[^>]*>/g, "").slice(0, 200);
    }
  }
  if (body.excerpt !== undefined) updateData.excerpt = body.excerpt;
  if (body.thumbnail !== undefined) updateData.thumbnail = body.thumbnail;
  if (body.category !== undefined) updateData.category = body.category;
  if (body.tags !== undefined) updateData.tags = JSON.stringify(body.tags);
  if (body.author !== undefined) updateData.author = body.author;
  if (body.status !== undefined) {
    updateData.status = body.status;
    if (body.status === "published") {
      const existing = await prisma.article.findUnique({ where: { id: params.id } });
      if (!existing?.publishedAt) {
        updateData.publishedAt = new Date();
      }
    }
  }

  try {
    const article = await prisma.article.update({
      where: { id: params.id },
      data: updateData,
    });
    return NextResponse.json({ article });
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await prisma.article.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
