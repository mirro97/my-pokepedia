import type { ReactNode, Ref } from 'react';
import PokemonCardSkeleton from '@/components/pokemon/PokemonCardSkeleton';

const SKELETON_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8'];

interface PokemonGridProps {
  children?: ReactNode;
  isLoading?: boolean;
  sentinelRef?: Ref<HTMLDivElement>;
}

export default function PokemonGrid({ children, isLoading, sentinelRef }: PokemonGridProps) {
  return (
    <div
      aria-busy={isLoading}
      className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-[repeat(auto-fill,minmax(236px,1fr))] md:gap-x-5 md:gap-y-6"
    >
      {isLoading ? SKELETON_KEYS.map((key) => <PokemonCardSkeleton key={key} />) : children}
      {sentinelRef && <div ref={sentinelRef} className="col-span-full h-px" />}
    </div>
  );
}
