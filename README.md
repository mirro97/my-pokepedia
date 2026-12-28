# 나만의 포켓몬 도감 (my-pokepedia)

1세대부터 9세대까지 포켓몬 1,025마리를 볼 수 있는 웹 도감입니다. 한국어와 영어를 지원합니다.

**바로 가기:** https://my-pokepedia.pages.dev

쇼핑몰보다 귀엽고 재미있는 걸 만들어 보려고 시작했습니다. 최대한 깔끔하고, 알아보기 쉽고, 협업하기 좋은 코드를 남겨 두고 언제든 참고하는 것이 목표입니다.

## 기능

### 포켓몬 목록

- 무한 스크롤로 전체 포켓몬 보기, 속성별로 모아 보기
- 이름이나 번호로 검색
- 마우스나 폰 기울기를 따라 움직이고 빛나는 홀로그램 카드와 움직이는 도트 이미지

### 포켓몬 상세

- 앞모습·뒷모습·이로치·암컷 모습 전환
- 능력치, 특성(숨겨진 특성 포함), 공격받을 때 속성별 피해
- 진화 단계와 조건: 레벨, 진화 아이템, 친밀도, 시간대, 통신교환 등
- 시리즈별 도트 이미지

### 속성 도감

- 18개 속성의 특징과 상성
- 시기별 상성 비교(1세대, 2~5세대, 6세대 이후)
- 대전에서 자주 쓰이는 포켓몬

### 팀 만들기

- 포켓몬을 6마리까지 고르고 특성 선택
- 상성과 특성을 반영해 팀이 조심할 공격과 속성별 피해 표시
- 팀을 5개까지 브라우저에 저장

### 공통

- 한국어·영어 전환(주소에 언어가 없으면 브라우저 언어를 따름)
- 밝은 테마·어두운 테마
- 모바일부터 PC까지 화면 폭에 맞춘 배치

## 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| 프레임워크 | Next.js 15 (App Router), React 18, TypeScript |
| 데이터 조회 | TanStack Query 5, [PokeAPI](https://pokeapi.co) |
| 스타일 | Tailwind CSS 3, CSS 변수로 만든 테마 색 |
| 코드 검사 | Biome |
| 배포 | Cloudflare Pages (`@cloudflare/next-on-pages`, Edge Runtime) |

## 시작하기

```bash
npm install
npm run dev
```

http://localhost:3000 을 열면 브라우저 언어에 따라 `/ko` 또는 `/en`으로 이동합니다. 따로 설정할 환경 변수는 없습니다. 다른 주소로 배포할 때만 `NEXT_PUBLIC_SITE_URL`에 그 주소를 넣습니다.

### 명령어

| 명령 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run preview` | Cloudflare Pages용으로 빌드해 로컬에서 실행 |
| `npm run check` | Biome 포맷·린트 검사 후 자동 수정 |
| `npm run check:ci` | 파일을 고치지 않고 검사만 실행 |
| `npm run generate-names` | 한국어·영어 포켓몬 이름 목록 생성 |
| `npm run generate-data` | 속성 상성, 성격, 대전 사용률 등 데이터 생성 |
| `npm run check-data` | 생성한 데이터가 올바른지 검사 |

배포 환경은 Edge Runtime이라 개발 서버와 다르게 동작할 수 있습니다. 배포 전에는 `npm run preview`로 확인합니다.

## 주소 구성

| 주소 | 화면 |
| --- | --- |
| `/{lang}` | 포켓몬 목록과 검색 |
| `/{lang}/pokemon/{id}` | 포켓몬 상세 |
| `/{lang}/pokemon/type/{type}` | 속성별 포켓몬 목록 |
| `/{lang}/types` | 속성 도감 |
| `/{lang}/types/{type}` | 속성 상세 |
| `/{lang}/team` | 팀 만들기 |

## 폴더 구조

```
src/
├── app/          # 라우트 (page, layout, 메타데이터)
├── components/
│   ├── layout/     # 헤더, 푸터, 테마 전환
│   ├── pokemon/    # 포켓몬 목록·카드·상세
│   ├── providers/  # 번역, React Query
│   ├── team/       # 팀 만들기
│   ├── type/       # 속성 도감
│   └── ui/         # 버튼, 검색창 등 공통 요소
├── constants/    # 상수와 생성된 데이터
├── hooks/        # 커스텀 훅 (조회 훅은 useQueries.ts)
├── lib/          # API, 타입, 순수 함수, 번역
├── styles/       # 테마 색과 카드 효과
└── middleware.ts # 언어가 없는 주소를 /ko, /en으로 이동
scripts/          # 데이터 생성·검사
```

## 앞으로 할 일

- 팀에 맞는 보완 포켓몬 추천
- 링크로 팀 공유

## 출처와 저작권

- 포켓몬 데이터와 이미지: [PokeAPI](https://pokeapi.co)
- 대전 사용률: [Smogon](https://www.smogon.com/stats/)
- 홀로그램 카드는 [Pokémon Cards CSS](https://poke-holo.simey.me/)에서 아이디어를 얻어 직접 구현했습니다.

상업적 목적이 아닌 개인 포트폴리오용 프로젝트이며, 공식 사이트가 아닙니다. 포켓몬 관련 이미지와 명칭의 권리는 Nintendo, Creatures Inc., GAME FREAK inc.에 있습니다.
