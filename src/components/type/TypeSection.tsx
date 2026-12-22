import type { ReactNode } from 'react';

interface TypeSectionProps {
  title: string;
  children: ReactNode;
}

export default function TypeSection({ title, children }: TypeSectionProps) {
  return (
    <section className="p-5 bg-white rounded-2xl shadow-md">
      <h2 className="text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}
