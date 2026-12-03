import type { ReactNode } from 'react';
import { pageHeroStyles } from '@/styles/components/page-hero.styles';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  badge?: string;
  children?: ReactNode;
}

export function PageHero({ title, subtitle, badge, children }: PageHeroProps) {
  return (
    <section style={pageHeroStyles.hero}>
      <div style={pageHeroStyles.inner}>
        {badge && <span style={pageHeroStyles.badge}>{badge}</span>}
        <h1 style={pageHeroStyles.title}>{title}</h1>
        {subtitle && <p style={pageHeroStyles.subtitle}>{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}