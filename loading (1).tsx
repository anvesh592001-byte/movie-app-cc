import { SearchResultsSkeleton } from '@/components/Skeletons';

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="skeleton animate-shimmer h-9 w-64 rounded mb-6" />
      <SearchResultsSkeleton />
    </div>
  );
}
