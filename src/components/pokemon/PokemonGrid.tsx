import type { ReactNode, Ref } from 'react';
import PokemonCardSkeleton from '@/components/pokemon/PokemonCardSkeleton';

const SKELETON_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8'];

interface PokemonGridProps {
  children?: ReactNode;
  isLoading?: boolean;
  sentinelRef?: Ref<HTMLDivElement>;
}

// 560px 미만 2장, 768px부터 4장, 그 사이는 3장. 카드가 줄 단위로 읽히게 세로 간격을 더 넓게 둔다
export default function PokemonGrid({ children, isLoading, sentinelRef }: PokemonGridProps) {
  return (
    <div
      aria-busy={isLoading}
      className="grid w-full grid-cols-2 gap-x-3 gap-y-6 min-[560px]:grid-cols-3 md:grid-cols-4 lg:gap-x-4 lg:gap-y-8"
    >
      {isLoading ? SKELETON_KEYS.map((key) => <PokemonCardSkeleton key={key} />) : children}
      {sentinelRef && <div ref={sentinelRef} className="col-span-full h-px" />}
    </div>
  );
}
