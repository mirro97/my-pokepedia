'use client';

import Link from 'next/link';
import PokemonSprite from '@/components/pokemon/PokemonSprite';
import TypeTag from '@/components/type/TypeTag';
import { useHoloTilt } from '@/hooks/useHoloTilt';
import { useLang } from '@/hooks/useLang';
import type { PokemonType } from '@/lib/types';
import { formatPokemonNumber, getTypeColorStyle } from '@/lib/utils';

const LONG_NAME_LENGTH = 6;

// 갈무리9는 10px의 배수에서 가장 또렷하다
const CARD_SIZES = {
  list: {
    face: 'rounded-xl p-2 sm:p-3',
    name: 'text-[15px] sm:text-[20px]',
    longName: 'text-[15px]',
    number: 'text-[10px] sm:text-[15px]',
  },
  detail: {
    face: 'rounded-2xl p-4',
    name: 'text-[30px]',
    longName: 'text-[20px]',
    number: 'text-[20px]',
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
}

export default function PokemonHoloCard({
  size,
  name,
  number,
  types,
  spriteUrl,
  href,
}: PokemonHoloCardProps) {
  const language = useLang();
  const holoTilt = useHoloTilt();
  const classNames = CARD_SIZES[size];
  const [mainType, subType] = types;
  const nameClassName = `line-clamp-2 break-keep font-galmuri leading-tight ${
    name.length > LONG_NAME_LENGTH ? classNames.longName : classNames.name
  }`;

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
        <div className="holo-card-window">
          <div className="holo-card-foil" />
          <div
            className={`holo-card-accent ${subType ? '' : 'holo-card-accent-wide'}`}
            style={getTypeColorStyle((subType ?? mainType).type.name)}
          />
          <div className="holo-card-shadow" />
          {spriteUrl && <PokemonSprite src={spriteUrl} alt={name} />}
        </div>
        <div className="flex flex-wrap gap-x-2.5 px-0.5 pt-2 sm:pt-2.5">
          {types.map(({ type }) => (
            <Link
              key={type.name}
              href={`/${language}/pokemon/type/${type.name}`}
              className="relative z-[4] inline-flex rounded underline-offset-4 hover:underline"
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
