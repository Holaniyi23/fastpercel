import { Link } from 'react-router-dom';
import type { Position } from '@/constants/positions';
import { careersStyles } from '@/styles/pages/careers.styles';
import { Button } from '@/components/common/Button';
import { Icon } from '@/components/common/Icon';
import {
  ARRANGEMENT_LABELS,
  type WorkArrangement,
} from '@/types/pay';
import { formatOverallPay } from '@/utils/pay';
import { SITE_CONFIG } from '@/constants/siteConfig';

interface ArrangementBadgeProps {
  arrangement: WorkArrangement;
}

function ArrangementBadge({ arrangement }: ArrangementBadgeProps) {
  return (
    <span
      style={{
        display: 'inline-block',
        background: '#eef2f7',
        color: '#3a465c',
        fontWeight: 700,
        fontSize: '0.75rem',
        padding: '0.2rem 0.6rem',
        borderRadius: '999px',
      }}
    >
      {ARRANGEMENT_LABELS[arrangement]}
    </span>
  );
}

export function PositionCard({ position }: { position: Position }) {
  const overallPay = formatOverallPay(position);
  const arrangements = [
    'onsite',
    'hybrid',
    'remote',
  ].filter((a): a is WorkArrangement => Boolean(position.pay?.[a as WorkArrangement]));

  const showPay = Boolean(SITE_CONFIG.showPay);

  return (
    <div style={careersStyles.card}>
      <div style={careersStyles.cardHead}>
        <h3 style={careersStyles.title}>{position.title}</h3>
        <span style={{ ...careersStyles.meta }}>
          <Icon name="users" size={16} /> {position.department}
        </span>
      </div>
      <div style={careersStyles.meta}>
        <span>{position.employmentType}</span>
        <span aria-hidden="true">·</span>
        <span>{position.location}</span>
      </div>
      {showPay && overallPay && (
        <div style={careersStyles.meta}>
          <strong style={{ color: '#0a1f44' }}>{overallPay}</strong>
        </div>
      )}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
        {arrangements.map((a) => (
          <ArrangementBadge key={a} arrangement={a} />
        ))}
      </div>
      <p style={careersStyles.summary}>{position.summary}</p>
      <div style={careersStyles.actions}>
        <Button to={`/careers/${position.slug}`} variant="secondary" small>
          View Role
        </Button>
        <Button
          to={`/careers/apply?role=${position.slug}`}
          variant="small"
        >
          Apply
        </Button>
      </div>
      <Link to={`/careers/${position.slug}`} className="visually-hidden">
        View {position.title}
      </Link>
    </div>
  );
}
