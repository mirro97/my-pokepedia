import PokemonWindow from '@/components/pokemon/PokemonWindow';
import { getTypeColorStyle } from '@/lib/utils';

interface TypeWindowProps {
  type: string;
  spriteUrl: string;
  className: string;
}

// 포켓몬 카드의 그림 창과 같은 속성 색 배경에 도트를 보여준다. 이름은 옆 글이 알려주므로 그림은 장식이다
export default function TypeWindow({ type, spriteUrl, className }: TypeWindowProps) {
  return (
    <div className={`holo-card-still ${className}`} style={getTypeColorStyle(type)}>
      <PokemonWindow mainType={type} spriteUrl={spriteUrl} alt="" />
    </div>
  );
}
