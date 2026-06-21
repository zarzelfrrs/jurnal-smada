// src/app/(public)/page.tsx
import { Suspense } from "react";
import { HeroSection } from "@/components/public/hero-section";
import { LatestArticles } from "@/components/public/latest-articles";
import { PopularArticles } from "@/components/public/popular-articles";
import { GalleryPreview } from "@/components/public/gallery-preview";
import { AnnouncementBanner } from "@/components/public/announcement-banner";
import { StatsSection } from "@/components/public/stats-section";
import { ArticleCardSkeleton } from "@/components/ui/skeleton";

export const revalidate = 60;

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AnnouncementBanner />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        <Suspense
          fallback={
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <ArticleCardSkeleton key={i} />
              ))}
            </div>
          }
        >
          <LatestArticles />
        </Suspense>

        <Suspense fallback={<div className="h-64 skeleton rounded-2xl" />}>
          <PopularArticles />
        </Suspense>

        <Suspense fallback={<div className="h-64 skeleton rounded-2xl" />}>
          <GalleryPreview />
        </Suspense>

        <StatsSection />
      </div>
    </>
  );
}
