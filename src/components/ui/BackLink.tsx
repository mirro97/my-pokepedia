import Link from 'next/link';
import type { ReactNode } from 'react';

interface BackLinkProps {
  href: string;
  children: ReactNode;
}

export default function BackLink({ href, children }: BackLinkProps) {
  return (
    <Link
      href={href}
      className="inline-flex h-9 items-center font-semibold text-muted-foreground hover:text-foreground"
    >
      {children}
    </Link>
  );
}
