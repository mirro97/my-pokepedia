import { useEffect, useState } from 'react';
import {
  createId,
  createTeam,
  getVisibleTeams,
  readSavedTeams,
  type SavedMember,
  type SavedTeams,
  TEAM_STORAGE_KEY,
  writeSavedTeams,
} from '@/lib/teamStorage';

interface UndoableChange {
  type: 'clear' | 'remove';
  previous: SavedTeams;
}

const EMPTY_STATE: SavedTeams = { selectedId: '', teams: [], draft: { id: '', members: [] } };

// 다른 탭에서 바꾼 내용을 가져오되 이 탭에서 보던 팀은 그대로 둔다
const syncTeams = (prev: SavedTeams | null): SavedTeams => {
  const next = readSavedTeams();
  if (!prev) return next;

  const nextTeams = getVisibleTeams(next);
  if (nextTeams.some(({ id }) => id === prev.selectedId))
    return { ...next, selectedId: prev.selectedId };
  // 보던 팀이 없어졌으면 같은 자리의 팀을 보여준다
  const prevIndex = getVisibleTeams(prev).findIndex(({ id }) => id === prev.selectedId);
  return { ...next, selectedId: nextTeams[Math.min(prevIndex, nextTeams.length - 1)].id };
};

export const useSavedTeams = () => {
  // 서버에서는 저장된 팀을 알 수 없어 화면이 뜬 뒤에 읽는다
  const [state, setState] = useState<SavedTeams | null>(null);
  const [undoableChange, setUndoableChange] = useState<UndoableChange | null>(null);
  const [isSaveFailed, setIsSaveFailed] = useState(false);

  useEffect(() => {
    setState(readSavedTeams());

    const syncWithStorage = () => {
      setState(syncTeams);
      setUndoableChange(null);
    };
    const handleStorage = ({ key }: StorageEvent) => {
      if (key === TEAM_STORAGE_KEY) syncWithStorage();
    };
    // 뒤로 가기로 되살아난 화면은 그사이의 변경 알림을 받지 못한다
    const handlePageShow = ({ persisted }: PageTransitionEvent) => {
      if (persisted) syncWithStorage();
    };
    window.addEventListener('storage', handleStorage);
    window.addEventListener('pageshow', handlePageShow);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []);

  const current = state ?? EMPTY_STATE;
  const { selectedId, teams, draft } = current;
  const visibleTeams = getVisibleTeams(current);
  const savedTeam = teams.find(({ id }) => id === selectedId);
  const { members } = savedTeam ?? draft;

  const save = (next: SavedTeams, undoable: UndoableChange | null = null) => {
    setState(next);
    setIsSaveFailed(!writeSavedTeams(next));
    setUndoableChange(undoable);
  };

  const withMembers = (nextMembers: SavedMember[]): SavedTeams =>
    savedTeam
      ? {
          ...current,
          teams: teams.map((team) =>
            team.id === selectedId ? { ...team, members: nextMembers } : team,
          ),
        }
      : { ...current, draft: { ...draft, members: nextMembers } };

  return {
    isReady: state !== null,
    isSaved: savedTeam !== undefined,
    isSaveFailed,
    members,
    selectedId,
    teamIds: visibleTeams.map(({ id }) => id),
    undoableChange: undoableChange?.type,
    // 팀을 옮겨 다녀도 방금 지운 것은 되돌릴 수 있다
    selectTeam: (id: string) => save({ ...current, selectedId: id }, undoableChange),
    addMember: (member: Omit<SavedMember, 'key'>) =>
      save(withMembers([...members, { ...member, key: createId() }])),
    changeAbility: (key: string, abilityId: string) =>
      save(
        withMembers(
          members.map((member) => (member.key === key ? { ...member, abilityId } : member)),
        ),
      ),
    removeMember: (key: string) =>
      save(withMembers(members.filter((member) => member.key !== key))),
    saveTeam: () => save({ ...current, teams: [...teams, draft], draft: createTeam() }),
    clearTeam: () => save(withMembers([]), { type: 'clear', previous: current }),
    removeTeam: () => {
      const rest = teams.filter(({ id }) => id !== selectedId);
      const index = Math.min(
        teams.findIndex(({ id }) => id === selectedId),
        rest.length - 1,
      );
      save(
        { ...current, teams: rest, selectedId: (rest[index] ?? draft).id },
        { type: 'remove', previous: current },
      );
    },
    undo: () => {
      if (undoableChange) save(undoableChange.previous);
    },
  };
};
