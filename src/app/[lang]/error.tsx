'use client';

import { useRouter } from 'next/navigation';
import { startTransition } from 'react';
import LoadError from '@/components/ui/LoadError';

export default function ErrorPage({ reset }: { reset: () => void }) {
  const router = useRouter();

  // reset만 부르면 서버에서 난 오류는 이전 결과로 다시 그려져 그대로 남는다
  const handleRetry = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };

  return <LoadError onRetry={handleRetry} />;
}
