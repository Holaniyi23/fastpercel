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
  href?: undefined;
}

interface ButtonAsLink extends CommonProps {
  to?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { children, variant = 'primary', block, small, className } = props;
  const cls = [variantClass(variant, small), className].filter(Boolean).join(' ');

  const allProps = props as unknown as Record<string, unknown>;
  const to = allProps.to;
  const href = allProps.href;
  const onClick = allProps.onClick;

  if (href) {
    return (
      <a
        href={href as string}
        className={cls}
        style={resolveStyle(variant, block, small)}
        onClick={onClick as (e: React.MouseEvent<HTMLAnchorElement>) => void}
      >
        {children}
      </a>
    );
  }

  if (to) {
    return (
      <Link
        to={to as string}
        className={cls}
        style={resolveStyle(variant, block, small)}
        onClick={onClick as () => void}
      >
        {children}
      </Link>
    );
  }

  const rest = { ...allProps };
  delete rest.to;
  delete rest.href;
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
        ...((rest.disabled as boolean | undefined) ? buttonStyles.disabled : {}),
      }}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}