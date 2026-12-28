'use client';

import { useEffect, useRef, useState } from 'react';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import TeamAnalysis from '@/components/team/TeamAnalysis';
import TeamMemberCard from '@/components/team/TeamMemberCard';
import TeamPickerDialog from '@/components/team/TeamPickerDialog';
import Button from '@/components/ui/Button';
import LoadError from '@/components/ui/LoadError';
import SegmentedControl from '@/components/ui/SegmentedControl';
import { usePokedexData } from '@/hooks/useQueries';
import { useSavedTeams } from '@/hooks/useSavedTeams';
import { getTeamMembers, MAX_TEAM_SIZE } from '@/lib/team';
import type { PokedexPokemon } from '@/lib/types';

const SLOTS = Array.from({ length: MAX_TEAM_SIZE }, (_, index) => index);
const TAB_WIDTH = 76;

export default function TeamBuilder() {
  const translate = useDictionary();
  const { data, isLoadingError, refetch } = usePokedexData();
  const {
    isReady,
    isSaved,
    isSaveFailed,
    members: savedMembers,
    selectedId,
    teamIds,
    undoableChange,
    selectTeam,
    addMember,
    changeAbility,
    removeMember,
    saveTeam,
    clearTeam,
    removeTeam,
    undo,
  } = useSavedTeams();
  const shouldMoveFocusRef = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const addButtonRef = useRef<HTMLButtonElement>(null);
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const members = data ? getTeamMembers(savedMembers, data.pokemon) : [];
  const isLoadingMembers = !data && savedMembers.length > 0;
  const memberCount = data ? members.length : savedMembers.length;

  // 추가하거나 빼면 누른 버튼이 사라질 수 있어 키보드 위치를 다음 빈자리로 옮긴다
  // biome-ignore lint/correctness/useExhaustiveDependencies: 마릿수가 바뀔 때만 옮긴다
  useEffect(() => {
    if (!shouldMoveFocusRef.current) return;
    shouldMoveFocusRef.current = false;
    (addButtonRef.current ?? headingRef.current)?.focus({ preventScroll: true });
  }, [memberCount]);

  const handleSelect = ({ id, abilities }: PokedexPokemon) => {
    shouldMoveFocusRef.current = true;
    addMember({ pokemonId: id, abilityId: abilities[0].id });
  };

  const handleRemove = (key: string) => {
    shouldMoveFocusRef.current = true;
    removeMember(key);
  };

  const getStatusLabel = () => {
    if (isSaveFailed) return 'teamSaveFailed';
    if (undoableChange) return undoableChange === 'clear' ? 'teamCleared' : 'teamDeleted';
    return isSaved ? 'teamSavedDescription' : 'teamDraftDescription';
  };

  // 누른 버튼이 사라지거나 누를 수 없게 되므로 제목으로 옮긴다
  const runAndFocusHeading = (action: () => void) => {
    action();
    headingRef.current?.focus({ preventScroll: true });
  };
  const handleSave = () => runAndFocusHeading(saveTeam);
  const handleClear = () => runAndFocusHeading(clearTeam);
  const handleRemoveTeam = () => runAndFocusHeading(removeTeam);
  const handleUndo = () => runAndFocusHeading(undo);

  return (
    <>
      {teamIds.length > 1 && (
        <div className="mt-5 max-w-full" style={{ width: teamIds.length * TAB_WIDTH }}>
          <SegmentedControl
            label={translate('teamMembers')}
            options={teamIds.map((value, index) => ({
              value,
              label: translate('teamNumber').replace('{value}', String(index + 1)),
            }))}
            value={selectedId}
            onChange={selectTeam}
          />
        </div>
      )}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 ref={headingRef} tabIndex={-1} className="outline-none text-base font-semibold">
          {translate('teamMembers')}{' '}
          <span className="font-medium text-muted-foreground">
            {memberCount}/{MAX_TEAM_SIZE}
          </span>
        </h2>
        <div className="flex gap-1.5">
          <Button variant="ghost" size="sm" disabled={memberCount === 0} onClick={handleClear}>
            {translate('teamClear')}
          </Button>
          {isSaved ? (
            <Button variant="outline" size="sm" onClick={handleRemoveTeam}>
              {translate('teamDelete')}
            </Button>
          ) : (
            <Button variant="outline" size="sm" disabled={memberCount === 0} onClick={handleSave}>
              {translate('teamSave')}
            </Button>
          )}
        </div>
      </div>
      <p role="status" className="mb-3 mt-1 break-keep text-[13px] leading-5 text-muted-foreground">
        {translate(getStatusLabel())}{' '}
        {undoableChange && (
          <button
            type="button"
            onClick={handleUndo}
            className="font-semibold text-foreground underline underline-offset-2"
          >
            {translate('teamUndo')}
          </button>
        )}
      </p>
      {isLoadingMembers && isLoadingError && <LoadError onRetry={refetch} />}
      <ul className="grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {isLoadingMembers &&
          !isLoadingError &&
          savedMembers.map(({ key }) => (
            <li key={key} className="h-[142px] animate-pulse rounded-xl bg-accent" />
          ))}
        {members.map((member) => (
          <li key={member.key}>
            <TeamMemberCard
              member={member}
              abilities={data?.abilities ?? []}
              onAbilityChange={(abilityId) => changeAbility(member.key, abilityId)}
              onRemove={() => handleRemove(member.key)}
            />
          </li>
        ))}
        {/* 좁은 화면에서는 빈자리를 하나만 보여 분석까지 멀지 않게 한다 */}
        {SLOTS.slice(memberCount).map((slot, index) => (
          <li key={`empty-${slot}`} className={index > 0 ? 'max-md:hidden' : ''}>
            <button
              ref={index === 0 ? addButtonRef : undefined}
              type="button"
              disabled={!isReady}
              onClick={() => setIsPickerOpen(true)}
              className="h-full min-h-[72px] w-full rounded-xl border border-dashed border-input font-medium text-muted-foreground hover:bg-accent hover:text-foreground md:min-h-[142px]"
            >
              + {translate('teamAdd')}
            </button>
          </li>
        ))}
      </ul>
      {!isLoadingMembers && <TeamAnalysis members={members} />}
      {isPickerOpen && (
        <TeamPickerDialog onSelect={handleSelect} onClose={() => setIsPickerOpen(false)} />
      )}
    </>
  );
}
