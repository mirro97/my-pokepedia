import Link from 'next/link';
import type { PokemonTypeName } from '@/constants/pokemon';
import { LATEST_TYPE_ERA_ID, type TypeEraId } from '@/constants/typeChart';
import type { Locale } from '@/lib/i18n/config';
import { getTypeLabel, getTypeLabelClassName } from '@/lib/typeChart';

interface TypeChipProps {
  type: PokemonTypeName;
  language: Locale;
  eraId: TypeEraId;
}

export default function TypeChip({ type, language, eraId }: TypeChipProps) {
  return (
    <Link
      href={`/${language}/types/${type}${eraId === LATEST_TYPE_ERA_ID ? '' : `?era=${eraId}`}`}
      className={`inline-flex items-center px-3 py-3px text-sm font-semibold ${getTypeLabelClassName(type)}`}
    >
      <img src={`/images/pokemon-type-images/${type}.svg`} alt="" width={18} className="mr-1" />
      {getTypeLabel(type, language)}
    </Link>
  );
}
