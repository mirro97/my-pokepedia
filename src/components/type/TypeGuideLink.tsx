import Link from 'next/link';
import type { PokemonTypeName } from '@/constants/pokemon';
import { LATEST_TYPE_ERA_ID, type TypeEraId } from '@/constants/typeChart';
import type { Locale } from '@/lib/i18n/config';
import TypeTag from './TypeTag';

interface TypeGuideLinkProps {
  type: PokemonTypeName;
  language: Locale;
  eraId?: TypeEraId;
}

export default function TypeGuideLink({
  type,
  language,
  eraId = LATEST_TYPE_ERA_ID,
}: TypeGuideLinkProps) {
  return (
    <Link
      href={`/${language}/types/${type}${eraId === LATEST_TYPE_ERA_ID ? '' : `?era=${eraId}`}`}
      className="-mx-1 -my-0.5 inline-flex rounded-md px-1 py-0.5 hover:bg-accent"
    >
      <TypeTag type={type} language={language} />
    </Link>
  );
}
