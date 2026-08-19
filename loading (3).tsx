import { SearchResultsSkeleton } from '@/components/Skeletons';

export default function Loading() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="skeleton animate-shimmer h-8 w-64 rounded mb-8" />
      <SearchResultsSkeleton />
    </div>
  );
}
