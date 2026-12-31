import { Skeleton } from "@/components/ui/skeleton";

const SkeletonScreen = () => {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 p-4">
      {/* User message */}
      <div className="flex justify-end">
        <Skeleton className="h-12 w-2/5 rounded-2xl" />
      </div>

      {/* Assistant response */}
      <div className="flex w-full flex-col gap-3">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="mt-3 h-24 w-full rounded-xl" />
      </div>

      {/* Another message */}
      <div className="flex justify-end">
        <Skeleton className="h-12 w-1/3 rounded-2xl" />
      </div>

      <div className="flex w-full flex-col gap-3">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5" />
      </div>
    </div>
  );
};

export default SkeletonScreen;