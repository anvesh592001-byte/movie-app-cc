import { SearchResultsSkeleton } from '@/components/Skeletons';

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="skeleton animate-shimmer h-9 w-72 rounded mb-6" />
      <SearchResultsSkeleton />
    </div>
  );
}
