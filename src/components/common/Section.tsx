import type { ReactNode } from 'react';
import { sectionStyles } from '@/styles/components/section.styles';

interface SectionProps {
  children: ReactNode;
  id?: string;
  background?: 'white' | 'gray' | 'navy';
  className?: string;
}

const BG: Record<string, string> = {
  white: '#ffffff',
  gray: '#f6f8fb',
  navy: '#0a1f44',
};

export function Section({
  children,
  id,
  background = 'white',
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={className}
      style={{ ...sectionStyles.section, background: BG[background] }}
    >
      <div style={sectionStyles.inner}>{children}</div>
    </section>
  );
}