import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'outline' | 'ghost';

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  outline: 'border border-input hover:bg-accent',
  ghost: 'hover:bg-accent',
};

type ButtonSize = 'md' | 'sm';

const BUTTON_SIZES: Record<ButtonSize, string> = {
  md: 'h-9 px-4 text-sm',
  sm: 'h-8 px-3 text-[13px]',
};

// 링크를 버튼 모양으로 보여줄 때도 쓴다
export const getButtonClassName = (variant: ButtonVariant, size: ButtonSize = 'md'): string =>
  `inline-flex w-fit items-center justify-center whitespace-nowrap rounded-md font-medium disabled:pointer-events-none disabled:opacity-40 ${BUTTON_SIZES[size]} ${BUTTON_VARIANTS[variant]}`;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: ButtonVariant;
  size?: ButtonSize;
}

export default function Button({ variant, size, ...props }: ButtonProps) {
  return <button type="button" className={getButtonClassName(variant, size)} {...props} />;
}
