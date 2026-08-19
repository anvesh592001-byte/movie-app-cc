import { HeroSkeleton, RowSkeleton } from '@/components/Skeletons';

export default function Loading() {
  return (
    <div>
      <HeroSkeleton />
      <div className="py-6 space-y-10 mt-4">
        <RowSkeleton />
        <RowSkeleton />
        <RowSkeleton />
      </div>
    </div>
  );
}
