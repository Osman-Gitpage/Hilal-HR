import { Suspense } from "react";
import { BelgeFormView } from "@/components/modules/cari/BelgeFormView";
import { Skeleton } from "@/components/ui/skeleton";

interface Props {
  params: Promise<{ belgeId: string }>;
}

export default async function BelgeDuzenlemePage({ params }: Props) {
  const { belgeId } = await params;
  return (
    <Suspense
      fallback={
        <div className="max-w-2xl space-y-6">
          <Skeleton className="h-8 w-44" />
          <Skeleton className="h-[520px] rounded-2xl" />
        </div>
      }
    >
      <BelgeFormView belgeId={belgeId} />
    </Suspense>
  );
}
