import { careersStyles } from '@/styles/pages/careers.styles';
import { Icon } from '@/components/common/Icon';

const BENEFITS = [
  {
    icon: 'clock' as const,
    title: 'Flexible schedules',
    text: 'Work with a schedule that fits your life. Remote and hybrid options are available for many roles.',
  },
  {
    icon: 'shield' as const,
    title: 'Health coverage',
    text: 'Eligible full-time team members have access to health benefits. Details are shared during the hiring process.',
  },
  {
    icon: 'route' as const,
    title: 'Career growth',
    text: 'Grow with us. We invest in training and promote from within as FastPercel expands.',
  },
  {
    icon: 'users' as const,
    title: 'Team culture',
    text: 'A supportive, collaborative team where your contribution is seen and valued.',
  },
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