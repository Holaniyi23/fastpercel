import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { buttonStyles } from '@/styles/components/button.styles';

type Variant = 'primary' | 'secondary' | 'ghost' | 'small';

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  block?: boolean;
  small?: boolean;
  className?: string;
}

function resolveStyle(variant: Variant, block?: boolean, small?: boolean) {
  const base = small
    ? {
        ...buttonStyles[variant === 'small' ? 'small' : variant],
        padding: buttonStyles.small.padding,
        fontSize: buttonStyles.small.fontSize,
      }
    : buttonStyles[variant];
  return { ...base, ...(block ? buttonStyles.block : {}) };
}

function variantClass(variant: Variant, small?: boolean): string {
  const key = small ? 'small' : variant;
  return `fp-btn fp-btn--${key}`;
}

interface ButtonAsButton
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  to?: undefined;
}

interface ButtonAsLink extends CommonProps {
  to: string;
  href?: undefined;
  onClick?: () => void;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { children, variant = 'primary', block, small, className } = props;
  const cls = [variantClass(variant, small), className].filter(Boolean).join(' ');

  if ('to' in props && props.to) {
    return (
      <Link
        to={props.to}
        className={cls}
        style={resolveStyle(variant, block, small)}
        onClick={props.onClick}
      >
        {children}
      </Link>
    );
  }

  const rest = { ...(props as ButtonAsButton) } as Record<string, unknown>;
  delete rest.to;
  delete rest.variant;
  delete rest.block;
  delete rest.small;
  delete rest.className;
  delete rest.children;

  return (
    <button
      className={cls}
      style={{
        ...resolveStyle(variant, block, small),
        ...(rest.disabled ? buttonStyles.disabled : {}),
      }}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}