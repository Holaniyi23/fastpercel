import type { ReactNode } from 'react';
import { containerStyles } from '@/styles/components/container.styles';

interface ContainerProps {
  children: ReactNode;
  narrow?: boolean;
  as?: 'div' | 'section' | 'header' | 'footer' | 'main';
  className?: string;
  id?: string;
}

export function Container({
  children,
  narrow = false,
  as: Tag = 'div',
  className,
  id,
}: ContainerProps) {
  return (
    <Tag
      id={id}
      className={className}
      style={narrow ? containerStyles.narrow : containerStyles.container}
    >
      {children}
    </Tag>
  );
}