import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { buttonStyles } from '@/styles/components/button.styles';

type Variant = 'primary' | 'secondary' | 'ghost' | 'small';

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  block?: boolean;
  className?: string;
}

function resolveStyle(variant: Variant, block?: boolean) {
  return {
    ...buttonStyles[variant],
    ...(block ? buttonStyles.block : {}),
  };
}

interface ButtonAsButton extends CommonProps, ButtonHTMLAttributes<HTMLButtonElement> {
  to?: undefined;
}

interface ButtonAsLink extends CommonProps {
  to: string;
  href?: undefined;
  onClick?: () => void;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { children, variant = 'primary', block, className } = props;

  if ('to' in props && props.to) {
    return (
      <Link
        to={props.to}
        className={className}
        style={resolveStyle(variant, block)}
        onClick={props.onClick}
      >
        {children}
      </Link>
    );
  }

  const { variant: _v, block: _b, children: _c, className: _cn, ...rest } =
    props as ButtonAsButton;
  return (
    <button
      className={className}
      style={{
        ...resolveStyle(variant, block),
        ...(rest.disabled ? buttonStyles.disabled : {}),
      }}
      {...rest}
    >
      {children}
    </button>
  );
}