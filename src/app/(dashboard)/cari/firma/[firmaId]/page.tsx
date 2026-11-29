import { FirmaDetayView } from "@/components/modules/cari/FirmaDetayView";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

function FirmaDetaySkeleton() {
  return (
    <div className="space-y-5">
      {/* Action bar */}
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-8 w-24 rounded-lg" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-32 rounded-lg" />
          <Skeleton className="h-8 w-28 rounded-lg" />
          <Skeleton className="h-8 w-24 rounded-lg" />
          <Skeleton className="h-8 w-20 rounded-lg" />
          <Skeleton className="h-8 w-16 rounded-lg" />
        </div>
      </div>
      {/* Profil kartı */}
      <Skeleton className="h-36 rounded-xl" />
      {/* KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-40 rounded-xl" />
        ))}
      </div>
      {/* Tab panel */}
      <Skeleton className="h-96 rounded-xl" />
    </div>
  );
}

export default async function FirmaDetayPage({
  params,
}: {
  params: Promise<{ firmaId: string }>;
}) {
  const { firmaId } = await params;
  return (
    <Suspense fallback={<FirmaDetaySkeleton />}>
      <FirmaDetayView firmaId={firmaId} />
    </Suspense>
  );
}
