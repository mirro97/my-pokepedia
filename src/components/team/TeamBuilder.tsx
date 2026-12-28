'use client';

import { useEffect, useRef, useState } from 'react';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import TeamAnalysis from '@/components/team/TeamAnalysis';
import TeamMemberCard from '@/components/team/TeamMemberCard';
import TeamPickerDialog from '@/components/team/TeamPickerDialog';
import { usePokedexData } from '@/hooks/useQueries';
import { MAX_TEAM_SIZE, type TeamMember } from '@/lib/team';
import type { PokedexPokemon } from '@/lib/types';

const SLOTS = Array.from({ length: MAX_TEAM_SIZE }, (_, index) => index);

export default function TeamBuilder() {
  const translate = useDictionary();
  const { data } = usePokedexData();
  const nextKeyRef = useRef(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  // 추가하거나 빼면 누른 버튼이 사라질 수 있어 키보드 위치를 다음 빈자리로 옮긴다
  // biome-ignore lint/correctness/useExhaustiveDependencies: 마릿수가 바뀔 때만 옮긴다
  useEffect(() => {
    const isUntouched = nextKeyRef.current === 0;
    if (!isUntouched) (addButtonRef.current ?? headingRef.current)?.focus({ preventScroll: true });
  }, [members.length]);

  const handleSelect = (pokemon: PokedexPokemon) => {
    const member = { key: nextKeyRef.current++, pokemon, abilityId: pokemon.abilities[0].id };
    setMembers((prev) => [...prev, member]);
  };

  const handleAbilityChange = (key: number, abilityId: string) => {
    setMembers((prev) =>
      prev.map((member) => (member.key === key ? { ...member, abilityId } : member)),
    );
  };

  const handleRemove = (key: number) => {
    setMembers((prev) => prev.filter((member) => member.key !== key));
  };

  return (
    <>
      <h2 ref={headingRef} tabIndex={-1} className="mb-3 mt-6 outline-none text-base font-semibold">
        {translate('teamMembers')}{' '}
        <span className="font-medium text-muted-foreground">
          {members.length}/{MAX_TEAM_SIZE}
        </span>
      </h2>
      <ul className="grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {members.map((member) => (
          <li key={member.key}>
            <TeamMemberCard
              member={member}
              abilities={data?.abilities ?? []}
              onAbilityChange={(abilityId) => handleAbilityChange(member.key, abilityId)}
              onRemove={() => handleRemove(member.key)}
            />
          </li>
        ))}
        {/* 좁은 화면에서는 빈자리를 하나만 보여 분석까지 멀지 않게 한다 */}
        {SLOTS.slice(members.length).map((slot, index) => (
          <li key={`empty-${slot}`} className={index > 0 ? 'max-md:hidden' : ''}>
            <button
              ref={index === 0 ? addButtonRef : undefined}
              type="button"
              onClick={() => setIsPickerOpen(true)}
              className="h-full min-h-[72px] w-full rounded-xl border border-dashed border-input font-medium text-muted-foreground hover:bg-accent hover:text-foreground md:min-h-[142px]"
            >
              + {translate('teamAdd')}
            </button>
          </li>
        ))}
      </ul>
      <TeamAnalysis members={members} />
      {isPickerOpen && (
        <TeamPickerDialog onSelect={handleSelect} onClose={() => setIsPickerOpen(false)} />
      )}
    </>
  );
}
