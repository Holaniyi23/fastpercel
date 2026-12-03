import { careersStyles } from '@/styles/pages/careers.styles';
import { Icon } from '@/components/common/Icon';

const BENEFITS = [
  { icon: 'clock' as const, title: 'Flexible schedules', text: '[PLACEHOLDER — confirm real benefit]' },
  { icon: 'shield' as const, title: 'Health coverage', text: '[PLACEHOLDER — confirm real benefit]' },
  { icon: 'route' as const, title: 'Career growth', text: '[PLACEHOLDER — confirm real benefit]' },
  { icon: 'users' as const, title: 'Team culture', text: '[PLACEHOLDER — confirm real benefit]' },
];

export function BenefitsGrid() {
  return (
    <div style={careersStyles.benefits}>
      {BENEFITS.map((b) => (
        <div key={b.title} style={careersStyles.benefit}>
          <Icon name={b.icon} size={26} />
          <h3 style={{ color: '#0a1f44', fontSize: '1.0625rem' }}>{b.title}</h3>
          <p style={{ color: '#6b7891', fontSize: '0.9375rem' }}>{b.text}</p>
        </div>
      ))}
    </div>
  );
}