// src/components/ui/skeleton.tsx
import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse",
        className
      )}
    />
  );
}

export function ArticleCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <Skeleton className="h-48 rounded-none rounded-t-2xl" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <div className="flex justify-between pt-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-16" />
        </div>
      </div>
    </div>
  );
}

export function MemberCardSkeleton() {
  return (
    <div className="card p-6 flex flex-col items-center gap-4">
      <Skeleton className="w-24 h-24 rounded-full" />
      <div className="space-y-2 w-full text-center">
        <Skeleton className="h-5 w-32 mx-auto" />
        <Skeleton className="h-4 w-24 mx-auto" />
        <Skeleton className="h-4 w-16 mx-auto" />
      </div>
    </div>
  );
}
