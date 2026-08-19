import Image from 'next/image';
import { profileUrl } from '@/lib/tmdb';
import type { CastMember } from '@/lib/types';

export default function CastCarousel({ cast }: { cast: CastMember[] }) {
  if (!cast || cast.length === 0) {
    return <p className="text-sm text-zinc-500">Cast information unavailable.</p>;
  }

  const sorted = [...cast].sort((a, b) => a.order - b.order).slice(0, 20);

  return (
    <div className="scroll-row flex gap-5 overflow-x-auto pb-2">
      {sorted.map((member) => {
        const photo = profileUrl(member.profile_path, 'w185');
        return (
          <div key={`${member.id}-${member.character}`} className="w-24 sm:w-28 shrink-0 text-center">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full overflow-hidden border border-cine-border bg-cine-charcoal">
              {photo ? (
                <Image src={photo} alt={member.name} fill sizes="112px" className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-600 text-2xl">
                  🎭
                </div>
              )}
            </div>
            <p className="text-sm font-medium text-zinc-100 mt-2 line-clamp-1">{member.name}</p>
            <p className="text-xs text-zinc-500 line-clamp-1">{member.character}</p>
          </div>
        );
      })}
    </div>
  );
}
