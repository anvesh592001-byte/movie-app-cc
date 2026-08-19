export function CardSkeleton() {
  return (
    <div className="w-[160px] sm:w-[180px] shrink-0">
      <div className="skeleton animate-shimmer aspect-[2/3] rounded-xl" />
      <div className="skeleton animate-shimmer h-3 w-3/4 rounded mt-2" />
      <div className="skeleton animate-shimmer h-3 w-1/2 rounded mt-1.5" />
    </div>
  );
}

export function RowSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="flex gap-4 overflow-hidden px-4 sm:px-6">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="relative w-full h-[70vh] min-h-[480px] skeleton animate-shimmer">
      <div className="absolute bottom-16 left-6 sm:left-10 max-w-xl space-y-4">
        <div className="h-4 w-24 bg-cine-charcoal rounded" />
        <div className="h-10 w-80 bg-cine-charcoal rounded" />
        <div className="h-3 w-full bg-cine-charcoal rounded" />
        <div className="h-3 w-2/3 bg-cine-charcoal rounded" />
      </div>
    </div>
  );
}

export function CastSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="flex gap-4 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="w-24 shrink-0 text-center">
          <div className="skeleton animate-shimmer w-24 h-24 rounded-full" />
          <div className="skeleton animate-shimmer h-3 w-16 mx-auto rounded mt-2" />
        </div>
      ))}
    </div>
  );
}

export function DetailsSkeleton() {
  return (
    <div className="animate-fadeIn">
      <HeroSkeleton />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="skeleton animate-shimmer h-4 w-full rounded" />
        <div className="skeleton animate-shimmer h-4 w-5/6 rounded" />
        <CastSkeleton />
      </div>
    </div>
  );
}

export function SearchResultsSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i}>
          <div className="skeleton animate-shimmer aspect-[2/3] rounded-xl" />
          <div className="skeleton animate-shimmer h-3 w-3/4 rounded mt-2" />
        </div>
      ))}
    </div>
  );
}
