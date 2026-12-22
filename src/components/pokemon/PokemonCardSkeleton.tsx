import { CARD_SIZES } from '@/components/pokemon/PokemonHoloCard';

// 카드와 크기가 같아 불러온 뒤에도 화면이 밀리지 않는다
export default function PokemonCardSkeleton() {
  return (
    <div className="holo-card w-full" aria-hidden="true">
      <div className={`holo-card-face ${CARD_SIZES.list.face}`}>
        <div className="mx-1 mb-2.5 h-5 w-1/2 rounded bg-accent" />
        <div className="holo-card-window animate-pulse" />
        <div className="mx-1 mt-2.5 h-4 w-2/5 rounded bg-accent" />
      </div>
    </div>
  );
}
