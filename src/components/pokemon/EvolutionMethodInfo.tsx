'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';
import { useLang } from '@/hooks/useLang';
import { useNamedResource } from '@/hooks/useQueries';
import type { EvolutionLabel, EvolutionMethod } from '@/lib/evolution';
import { getTypeLabel } from '@/lib/typeChart';
import type { PokemonItem } from '@/lib/types';
import { findLocalizedName } from '@/lib/utils';

function EvolutionLabelText({ label }: { label: EvolutionLabel }) {
  const language = useLang();
  const translate = useDictionary();
  const { data } = useNamedResource(label.resource?.url);
  const value = label.typeName
    ? getTypeLabel(label.typeName, language)
    : label.resource
      ? (findLocalizedName(data?.names, language) ?? label.resource.name)
      : label.value;

  return <span>{translate(label.key).replace('{value}', String(value))}</span>;
}

export default function EvolutionMethodInfo({ method }: { method: EvolutionMethod }) {
  const language = useLang();
  const { data: item } = useNamedResource<PokemonItem>(method.item?.url);

  return (
    <span className="flex flex-col items-center break-keep text-[13px] leading-snug text-muted-foreground">
      {method.item && (
        <span className="mt-1 flex flex-col items-center text-foreground">
          <span className="size-[30px]">
            {item?.sprites.default && (
              <img src={item.sprites.default} alt="" width={30} height={30} className="pixelated" />
            )}
          </span>
          {findLocalizedName(item?.names, language) ?? method.item.name}
        </span>
      )}
      {method.labels.map((label) => (
        <EvolutionLabelText key={label.key} label={label} />
      ))}
    </span>
  );
}
