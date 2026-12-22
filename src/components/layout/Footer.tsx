const FOOTER_TEXTS = {
  ko: {
    purpose: '본 페이지는 상업적 목적이 아닌 개인 포트폴리오용으로 제작되었습니다.',
    rights:
      '포켓몬 관련 이미지와 명칭의 권리는 Nintendo, Creatures Inc., GAME FREAK inc.에 있으며, 이 사이트는 공식 사이트가 아닙니다.',
    source: '데이터·이미지 출처',
  },
  en: {
    purpose: 'This page was created for personal portfolio purposes only, not for commercial use.',
    rights:
      'Pokémon images and names belong to Nintendo, Creatures Inc. and GAME FREAK inc. This is not an official site.',
    source: 'Data and images from',
  },
};

interface FooterProps {
  language: string;
}

export default function Footer({ language }: FooterProps) {
  const texts = language === 'en' ? FOOTER_TEXTS.en : FOOTER_TEXTS.ko;

  return (
    <footer className="bg-accent text-[13px] leading-relaxed text-muted-foreground">
      <div className="mx-auto max-w-[1200px] break-keep px-4 py-12 md:px-6 md:py-14 lg:px-8">
        <p>{texts.purpose}</p>
        <p>{texts.rights}</p>
        <p>
          {texts.source}{' '}
          <a
            href="https://pokeapi.co"
            target="_blank"
            rel="noreferrer"
            className="-mx-1 rounded-md px-1 py-0.5 font-semibold hover:bg-accent"
          >
            PokeAPI
          </a>
        </p>
        <p className="mt-4">© 2023 Kang, Su-Jeong. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
