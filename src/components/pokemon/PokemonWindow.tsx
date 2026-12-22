import PokemonSprite from '@/components/pokemon/PokemonSprite';
import { getTypeColorStyle } from '@/lib/utils';

interface PokemonWindowProps {
  // 배경색은 바깥 요소의 속성 색을 물려받고, 여기 값은 오른쪽 아래 색에만 쓴다
  mainType: string;
  subType?: string;
  spriteUrl?: string;
  alt: string;
}

export default function PokemonWindow({ mainType, subType, spriteUrl, alt }: PokemonWindowProps) {
  return (
    <div className="holo-card-window">
      <div className="holo-card-foil" />
      <div
        className={`holo-card-accent ${subType ? '' : 'holo-card-accent-wide'}`}
        style={getTypeColorStyle(subType ?? mainType)}
      />
      <div className="holo-card-shadow" />
      {spriteUrl && <PokemonSprite src={spriteUrl} alt={alt} />}
    </div>
  );
}
