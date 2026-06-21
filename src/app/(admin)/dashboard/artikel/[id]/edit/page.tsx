// src/app/(admin)/dashboard/artikel/[id]/edit/page.tsx
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ArticleEditor } from "@/components/admin/article-editor";

interface Props {
  params: { id: string };
}

export default async function EditArtikelPage({ params }: Props) {
  const article = await prisma.article.findUnique({
    where: { id: params.id },
  });

  if (!article) notFound();

  return <ArticleEditor initialData={article} />;
}
