import { formatRating, formatVoteCount } from '@/lib/utils';

export default function RatingBadge({
  rating,
  voteCount,
  size = 'md',
}: {
  rating: number | null | undefined;
  voteCount?: number | null;
  size?: 'sm' | 'md' | 'lg';
}) {
  const hasRating = rating !== null && rating !== undefined && rating > 0;
  const sizes = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-sm px-2.5 py-1 gap-1.5',
    lg: 'text-base px-3 py-1.5 gap-2',
  };

  return (
    <div className="inline-flex items-center gap-2">
      <span
        className={`inline-flex items-center rounded-full font-semibold ${sizes[size]} ${
          hasRating
            ? 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30'
            : 'bg-zinc-500/10 text-zinc-400 border border-zinc-600/30'
        }`}
      >
        <span aria-hidden>★</span>
        <span>{hasRating ? `${formatRating(rating)}/10` : 'No rating'}</span>
      </span>
      {hasRating && voteCount ? (
        <span className="text-xs text-zinc-500">{formatVoteCount(voteCount)} votes</span>
      ) : null}
    </div>
  );
}
