import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export default function EmptyState({ title, description, children }: EmptyStateProps) {
  return (
    <div className="flex w-full flex-col items-center py-20 text-center">
      <p className="text-base font-semibold">{title}</p>
      <p className="mb-5 mt-1 text-muted-foreground">{description}</p>
      {children}
    </div>
  );
}
