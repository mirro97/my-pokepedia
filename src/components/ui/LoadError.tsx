'use client';

import { useRouter } from 'next/navigation';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';

interface LoadErrorProps {
  // 없으면 서버에서 화면을 다시 받아온다
  onRetry?: () => void;
}

export default function LoadError({ onRetry }: LoadErrorProps) {
  const router = useRouter();
  const translate = useDictionary();

  return (
    <EmptyState title={translate('loadFailed')} description={translate('loadFailedHint')}>
      <Button variant="outline" onClick={() => (onRetry ? onRetry() : router.refresh())}>
        {translate('retry')}
      </Button>
    </EmptyState>
  );
}
