export const MAX_TEAM_COUNT = 5;
export const TEAM_STORAGE_KEY = 'pokemon-teams';
// 팀을 옮겨 다니는 것만으로 다른 탭에 변경 알림이 가지 않게 따로 저장한다
const SELECTED_TEAM_STORAGE_KEY = 'pokemon-selected-team';

export interface SavedMember {
  // 같은 포켓몬을 두 번 골라도 구분되는 값
  key: string;
  pokemonId: string;
  abilityId: string;
}

export interface Team {
  // 앞의 팀을 제거하면 순서가 바뀌므로 순서 대신 이 값으로 구분한다
  id: string;
  members: SavedMember[];
}

export interface SavedTeams {
  selectedId: string;
  teams: Team[];
  // 아직 저장하지 않은 팀. 최대 개수를 채우면 화면에 나오지 않는다
  draft: Team;
}

export const createId = (): string => Math.random().toString(36).slice(2);

export const createTeam = (): Team => ({ id: createId(), members: [] });

export const getVisibleTeams = ({ teams, draft }: Pick<SavedTeams, 'teams' | 'draft'>): Team[] =>
  [...teams, draft].slice(0, MAX_TEAM_COUNT);

const isSavedMember = (value: unknown): value is SavedMember => {
  const member = value as SavedMember | null;
  return [member?.key, member?.pokemonId, member?.abilityId].every(
    (item) => typeof item === 'string',
  );
};

const isTeam = (value: unknown): value is Team => {
  const team = value as Team | null;
  return (
    typeof team?.id === 'string' && Array.isArray(team.members) && team.members.every(isSavedMember)
  );
};

export const readSavedTeams = (): SavedTeams => {
  let saved: Partial<SavedTeams> | null = null;
  let selectedId: string | null = null;
  try {
    selectedId = localStorage.getItem(SELECTED_TEAM_STORAGE_KEY);
    saved = JSON.parse(localStorage.getItem(TEAM_STORAGE_KEY) ?? 'null');
  } catch {
    // 저장소가 막혀 있거나 값이 깨졌으면 빈 팀으로 시작한다
  }

  const teams = Array.isArray(saved?.teams)
    ? saved.teams.filter(isTeam).slice(0, MAX_TEAM_COUNT)
    : [];
  const draft = isTeam(saved?.draft) ? saved.draft : createTeam();
  const visibleTeams = getVisibleTeams({ teams, draft });
  const selectedTeam = visibleTeams.find(({ id }) => id === selectedId) ?? visibleTeams[0];
  return { selectedId: selectedTeam.id, teams, draft };
};

// 저장소가 막혀 있거나 가득 차면 false를 돌려준다
export const writeSavedTeams = ({ selectedId, teams, draft }: SavedTeams): boolean => {
  try {
    localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify({ teams, draft }));
    localStorage.setItem(SELECTED_TEAM_STORAGE_KEY, selectedId);
    return true;
  } catch {
    return false;
  }
};
