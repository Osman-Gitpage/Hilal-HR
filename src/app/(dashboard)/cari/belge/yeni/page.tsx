import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { BelgeFormView } from "@/components/modules/cari/BelgeFormView";

function BelgeSkeleton() {
  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Skeleton className="h-8 w-20 rounded-lg" />
        <div className="space-y-1.5">
          <Skeleton className="h-6 w-36" />
          <Skeleton className="h-4 w-48" />
        </div>
      </div>
      <Skeleton className="h-[520px] rounded-2xl" />
    </div>
  );
}

export default function YeniBelgePage() {
  return (
    <Suspense fallback={<BelgeSkeleton />}>
      <BelgeFormView />
    </Suspense>
  );
}
