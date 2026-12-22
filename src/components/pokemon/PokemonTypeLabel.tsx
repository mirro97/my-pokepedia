'use client';

import { useRouter } from 'next/navigation';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { POKEMON_TYPE_BG } from '@/constants/pokemon';
import { useLang } from '@/hooks/useLang';
import { getTypeLabel } from '@/lib/typeChart';
import type { PokemonType } from '@/lib/types';
import { getTypeIconUrl } from '@/lib/utils';

interface PokemonTypeLabelProps {
  typeData: PokemonType;
  onClick?: () => void;
}

export default function PokemonTypeLabel({ typeData, onClick }: PokemonTypeLabelProps) {
  const language = useLang();
  const router = useRouter();
  const typeName = typeData?.type?.name;
  const label = getTypeLabel(typeName, language);

  return (
    <button
      type="button"
      onClick={onClick ?? (() => router.push(`/${language}/pokemon/type/${typeName}`))}
      className={`flex justify-center group-[.is-card]:flex-1 group-[.is-tab]:m-1 group-[.is-tab]:w-fit px-[26px] w-1/2 py-3px type-label mr-1 font-semibold ${POKEMON_TYPE_BG[typeName] ?? ''}`}
      key={typeName}
    >
      {typeName !== 'unknown' && typeName !== 'shadow' && (
        <LazyLoadImage
          key={typeName}
          src={getTypeIconUrl(typeName)}
          alt={typeName}
          className="mr-1"
          width={20}
        />
      )}
      <span className="text-sm">{label}</span>
    </button>
  );
}
