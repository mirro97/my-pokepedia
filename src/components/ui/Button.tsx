import type { ButtonHTMLAttributes } from 'react';

type ButtonVariant = 'primary' | 'outline' | 'ghost';

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-foreground text-background hover:opacity-85',
  outline: 'border border-input hover:bg-accent',
  ghost: 'hover:bg-accent',
};

// 링크를 버튼 모양으로 보여줄 때도 쓴다
export const getButtonClassName = (variant: ButtonVariant): string =>
  `inline-flex h-9 w-fit items-center justify-center whitespace-nowrap rounded-md px-4 text-sm font-medium ${BUTTON_VARIANTS[variant]}`;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export default function Button({ variant = 'primary', ...props }: ButtonProps) {
  return <button type="button" className={getButtonClassName(variant)} {...props} />;
}
