// src/app/api/articles/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { calculateReadTime, generateSlug } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const category = searchParams.get("category");
    const q = searchParams.get("q");
    const status = searchParams.get("status");
    const skip = (page - 1) * limit;

    const session = await auth();
    const isAdmin = !!session;

    const where = {
      ...(isAdmin ? {} : { status: "published" }),
      ...(status && isAdmin ? { status } : {}),
      ...(category ? { category } : {}),
      ...(q
        ? {
            OR: [
              { title: { contains: q } },
              { content: { contains: q } },
              { excerpt: { contains: q } },
              { author: { contains: q } },
            ],
          }
        : {}),
    };

    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where,
        orderBy: { publishedAt: "desc" },
        skip,
        take: limit,
        select: {
          id: true,
          title: true,
          slug: true,
          excerpt: true,
          thumbnail: true,
          category: true,
          tags: true,
          author: true,
          status: true,
          views: true,
          readTime: true,
          publishedAt: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
      prisma.article.count({ where }),
    ]);

    return NextResponse.json({
      articles,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const slug = body.slug || generateSlug(body.title);
    const readTime = calculateReadTime(body.content);

    const article = await prisma.article.create({
      data: {
        title: body.title,
        slug,
        content: body.content,
        excerpt: body.excerpt || body.content.replace(/<[^>]*>/g, "").slice(0, 200),
        thumbnail: body.thumbnail,
        category: body.category || "Umum",
        tags: JSON.stringify(body.tags || []),
        author: body.author || "Tim Redaksi",
        status: body.status || "draft",
        readTime,
        publishedAt: body.status === "published" ? new Date() : null,
      },
    });

    return NextResponse.json({ article }, { status: 201 });
  } catch (error: unknown) {
    if (
      error instanceof Error &&
      error.message.includes("Unique constraint")
    ) {
      return NextResponse.json({ error: "Slug sudah digunakan" }, { status: 400 });
    }
    console.error(error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
