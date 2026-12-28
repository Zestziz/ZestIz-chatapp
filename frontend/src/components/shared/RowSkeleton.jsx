export function RowSkeleton() {
  return (
    <div className="flex items-center gap-3 p-3 w-full">
      <div className="size-10 animate-pulse rounded-full bg-surface-secondary" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-1/3 animate-pulse rounded bg-surface-secondary" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-surface-secondary" />
      </div>
    </div>
  );
}
