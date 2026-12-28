'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeIcon from '@/components/type/TypeIcon';
import TypeTag from '@/components/type/TypeTag';
import Section from '@/components/ui/Section';
import { useLang } from '@/hooks/useLang';
import { getPokedexName, getTeamDamages, getTeamWeaknesses, type TeamMember } from '@/lib/team';
import { getSpriteUrl } from '@/lib/utils';

const LEGEND = [
  { swatch: 'rounded-sm bg-foreground', label: 'teamLegendWeak' },
  { swatch: 'rounded-sm bg-input', label: 'teamLegendResist' },
] as const;

// 약점은 색을 뒤집어 표에서 먼저 눈에 띄게 한다
const getDamageClassName = (multiplier: number): string => {
  if (multiplier > 1) return 'bg-foreground font-semibold text-background';
  if (multiplier < 1) return 'bg-accent text-muted-foreground';
  return 'text-muted-foreground';
};

interface TeamAnalysisProps {
  members: TeamMember[];
}

export default function TeamAnalysis({ members }: TeamAnalysisProps) {
  const language = useLang();
  const translate = useDictionary();

  if (members.length === 0)
    return (
      <Section title={translate('teamWeakness')}>
        <p className="break-keep text-muted-foreground">{translate('teamWeaknessEmpty')}</p>
      </Section>
    );

  const teamDamages = getTeamDamages(members);
  const weaknesses = getTeamWeaknesses(teamDamages);

  return (
    <>
      <Section title={translate('teamWeakness')}>
        <p className="-mt-2 break-keep text-muted-foreground">
          {translate(weaknesses.length > 0 ? 'teamWeaknessDescription' : 'teamWeaknessNone')}
        </p>
        <ul className="mt-4 grid gap-3 empty:hidden min-[560px]:grid-cols-2 lg:grid-cols-3">
          {weaknesses.map(({ type, weak, resist }) => (
            <li key={type} className="surface-card px-4 py-3">
              <TypeTag type={type} language={language} />
              <dl className="mt-1.5 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                {[
                  { label: translate('teamWeak'), damages: weak },
                  { label: translate('teamResist'), damages: resist },
                ].map(({ label, damages }) => (
                  <div key={label} className="contents">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="break-keep">
                      {damages.length > 0
                        ? damages
                            .map(({ member }) => getPokedexName(member.pokemon, language))
                            .join(', ')
                        : translate('typeGuideNone')}
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={translate('teamDamageTable')}>
        <p className="-mt-2 break-keep text-muted-foreground">
          {translate('teamDamageTableDescription')}
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted-foreground">
          {LEGEND.map(({ swatch, label }) => (
            <li key={label} className="flex items-center gap-1.5">
              <span aria-hidden="true" className={`size-3 ${swatch}`} />
              {translate(label)}
            </li>
          ))}
          <li>- {translate('teamLegendNormal')}</li>
          <li>
            <s>×2</s> {translate('teamLegendBeforeAbility')}
          </li>
        </ul>
        <table className="mt-4 w-full max-w-2xl table-fixed text-center text-[13px]">
          <thead>
            <tr>
              <th
                scope="col"
                className="w-20 text-left font-medium text-muted-foreground sm:w-[88px]"
              >
                {translate('teamAttackType')}
              </th>
              {members.map(({ key, pokemon }) => (
                <th key={key} scope="col" className="pb-2">
                  <img
                    src={getSpriteUrl(pokemon.pokemonId)}
                    alt={getPokedexName(pokemon, language)}
                    title={getPokedexName(pokemon, language)}
                    className="pixelated mx-auto size-10 object-contain md:size-14"
                  />
                  {/* 아르세우스처럼 속성이 달라도 그림이 같은 모습이 있다 */}
                  <span className="flex justify-center">
                    {pokemon.types.map((type) => (
                      <TypeIcon key={type} type={type} className="size-4 text-type" />
                    ))}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y border-t">
            {teamDamages.map(({ type, damages }) => (
              <tr key={type}>
                <th scope="row" className="py-1.5 text-left">
                  <TypeTag type={type} language={language} />
                </th>
                {damages.map(({ member, typeMultiplier, multiplier }) => (
                  <td key={member.key} className="px-px py-1">
                    {typeMultiplier !== multiplier && (
                      <s className="block text-[11px] leading-4 text-muted-foreground">
                        ×{typeMultiplier}
                      </s>
                    )}
                    <span
                      className={`inline-block w-full max-w-9 rounded text-[11px] tabular-nums leading-6 min-[400px]:text-[12px] md:max-w-10 md:text-[13px] ${getDamageClassName(multiplier)}`}
                    >
                      {multiplier === 1 && typeMultiplier === 1 ? '-' : `×${multiplier}`}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 break-keep text-[13px] text-muted-foreground">
          {translate('teamBasis')}
        </p>
      </Section>
    </>
  );
}
