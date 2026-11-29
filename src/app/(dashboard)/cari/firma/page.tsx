import { FirmaListesiView } from "@/components/modules/cari/FirmaListesiView";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function FirmaPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <Skeleton className="h-9 w-48" />
            <Skeleton className="h-9 w-28" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-10 rounded-xl" />
          <Skeleton className="h-80 rounded-xl" />
        </div>
      }
    >
      <FirmaListesiView />
    </Suspense>
  );
}
