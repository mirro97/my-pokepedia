import type { Locale } from '@/lib/i18n/config';
import { getTypeLabel, isPokemonTypeName } from '@/lib/typeChart';
import TypeIcon from './TypeIcon';

interface TypeTagProps {
  type: string;
  language: Locale;
}

export default function TypeTag({ type, language }: TypeTagProps) {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-foreground">
      {isPokemonTypeName(type) && <TypeIcon type={type} />}
      {getTypeLabel(type, language)}
    </span>
  );
}
