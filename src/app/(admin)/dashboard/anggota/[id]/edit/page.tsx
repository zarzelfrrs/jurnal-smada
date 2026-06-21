// src/app/(admin)/dashboard/anggota/[id]/edit/page.tsx
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { MemberForm } from "@/components/admin/member-form";

interface Props {
  params: { id: string };
}

export default async function EditAnggotaPage({ params }: Props) {
  const member = await prisma.member.findUnique({
    where: { id: params.id },
  });
  if (!member) notFound();
  return <MemberForm initialData={member} />;
}
