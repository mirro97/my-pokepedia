import { notFound } from 'next/navigation';

export const runtime = 'edge';

// 맞는 화면이 없는 주소는 여기로 와야 [lang]/not-found가 나온다. 없으면 Next.js 기본 영문 화면이 나온다
export default function UnknownPage() {
  notFound();
}
