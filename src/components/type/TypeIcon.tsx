import { POKEMON_TYPE_BG, type PokemonTypeName } from '@/constants/pokemon';
import { getTypeIconUrl } from '@/lib/utils';

interface TypeIconProps {
  type: PokemonTypeName;
}

export default function TypeIcon({ type }: TypeIconProps) {
  return (
    <span className={`p-2 rounded-full ${POKEMON_TYPE_BG[type]}`}>
      <img src={getTypeIconUrl(type)} alt="" width={24} height={24} />
    </span>
  );
}
