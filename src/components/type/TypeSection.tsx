import type { ReactNode } from 'react';

interface TypeSectionProps {
  title: string;
  children: ReactNode;
}

export default function TypeSection({ title, children }: TypeSectionProps) {
  return (
    <section className="p-5 sm:p-8">
      <h2 className="text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}
