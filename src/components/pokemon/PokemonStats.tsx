'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';
import Section from '@/components/ui/Section';
import type { Dictionary } from '@/lib/i18n/dictionaries';
import type { PokemonDetailType } from '@/lib/types';
import { getTypeColorStyle } from '@/lib/utils';

// 이 값부터는 막대가 가득 찬다. 대부분의 포켓몬이 180 아래라 차이가 잘 보인다
const FULL_BAR_STAT = 180;

const STAT_LABELS: Record<string, keyof Dictionary> = {
  hp: 'statHp',
  attack: 'statAttack',
  defense: 'statDefense',
  'special-attack': 'statSpecialAttack',
  'special-defense': 'statSpecialDefense',
  speed: 'statSpeed',
};

interface PokemonStatsProps {
  stats: PokemonDetailType['stats'];
  // 막대 색에 쓰는 대표 속성
  mainType: string;
}

export default function PokemonStats({ stats, mainType }: PokemonStatsProps) {
  const translate = useDictionary();

  return (
    <Section title={translate('stats')}>
      <dl style={getTypeColorStyle(mainType)}>
        {stats.map(({ stat, base_stat: value }) => (
          <div key={stat.name} className="grid grid-cols-[84px_40px_1fr] items-center gap-3 py-1">
            <dt className="text-muted-foreground">{translate(STAT_LABELS[stat.name])}</dt>
            <dd className="text-right font-semibold tabular-nums">{value}</dd>
            <dd aria-hidden="true" className="h-[7px] overflow-hidden rounded-full bg-accent">
              <div
                className="h-full rounded-full bg-type"
                style={{ width: `${Math.min(100, (value / FULL_BAR_STAT) * 100)}%` }}
              />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
