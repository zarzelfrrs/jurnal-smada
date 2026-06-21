// src/app/(public)/layout.tsx
import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { BackToTop } from "@/components/ui/back-to-top";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <BackToTop />
    </div>
  );
}
