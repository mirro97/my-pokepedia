import { getTypeColorStyle, getTypeIconUrl } from '@/lib/utils';

interface TypeIconProps {
  type: string;
  className?: string;
}

export default function TypeIcon({ type, className = 'size-5 text-type' }: TypeIconProps) {
  const mask = `url(${getTypeIconUrl(type)}) center / contain no-repeat`;

  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{ ...getTypeColorStyle(type), mask, WebkitMask: mask }}
    />
  );
}
