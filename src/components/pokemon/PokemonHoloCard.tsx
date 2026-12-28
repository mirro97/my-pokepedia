'use client';

import Link from 'next/link';
import PokemonWindow from '@/components/pokemon/PokemonWindow';
import TypeTag from '@/components/type/TypeTag';
import { useHoloTilt } from '@/hooks/useHoloTilt';
import { useLang } from '@/hooks/useLang';
import type { PokemonType } from '@/lib/types';
import { formatPokemonNumber, getTypeColorStyle } from '@/lib/utils';

// 갈무리9는 도트 폰트라 10px의 1.5배, 2배처럼 정해진 크기에서 또렷하다
export const CARD_SIZES = {
  list: {
    face: 'rounded-xl p-2 lg:p-3',
    name: 'text-[15px]',
    number: 'text-[10px] lg:text-[15px]',
  },
  detail: {
    face: 'rounded-2xl p-4',
    name: 'text-[20px]',
    number: 'text-[15px]',
  },
};

interface PokemonHoloCardProps {
  size: keyof typeof CARD_SIZES;
  name: string;
  number: number | string;
  types: PokemonType[];
  spriteUrl?: string;
  // 있으면 카드 전체가 링크가 된다
  href?: string;
  // 폰을 기울이면 카드도 따라 기운다
  followsDevice?: boolean;
}

export default function PokemonHoloCard({
  size,
  name,
  number,
  types,
  spriteUrl,
  href,
  followsDevice,
}: PokemonHoloCardProps) {
  const language = useLang();
  const holoTilt = useHoloTilt(followsDevice);
  const classNames = CARD_SIZES[size];
  const [mainType, subType] = types;
  const nameClassName = `line-clamp-2 break-keep font-galmuri leading-tight ${classNames.name}`;

  return (
    <div className="holo-card w-full" style={getTypeColorStyle(mainType.type.name)} {...holoTilt}>
      <div className={`holo-card-face ${classNames.face}`}>
        <div className="flex items-baseline justify-between gap-2 px-1 pb-2 sm:pb-2.5">
          {href ? (
            <Link
              href={href}
              className={`${nameClassName} after:absolute after:inset-0 after:z-[3]`}
            >
              {name}
            </Link>
          ) : (
            <span className={nameClassName}>{name}</span>
          )}
          <span className={`font-galmuri text-muted-foreground ${classNames.number}`}>
            {formatPokemonNumber(number)}
          </span>
        </div>
        <PokemonWindow
          mainType={mainType.type.name}
          subType={subType?.type.name}
          spriteUrl={spriteUrl}
          alt={name}
        />
        <div className="flex flex-wrap gap-x-2.5 px-0.5 pt-2 sm:pt-2.5">
          {types.map(({ type }) => (
            <Link
              key={type.name}
              href={`/${language}/pokemon/type/${type.name}`}
              className="hover-chip relative z-[4]"
            >
              <TypeTag type={type.name} language={language} />
            </Link>
          ))}
        </div>
        <div className="holo-card-glare" />
      </div>
    </div>
  );
}
