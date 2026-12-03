import { Link } from 'react-router-dom';
import type { Position } from '@/constants/positions';
import { careersStyles } from '@/styles/pages/careers.styles';
import { Button } from '@/components/common/Button';
import { Icon } from '@/components/common/Icon';

export function PositionCard({ position }: { position: Position }) {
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
      <p style={careersStyles.summary}>{position.summary}</p>
      <div style={careersStyles.actions}>
        <Button to={`/careers/${position.slug}`} variant="secondary" small>
          View Role
        </Button>
        <Button to={`/careers/apply?role=${position.slug}`} variant="small">
          Apply
        </Button>
      </div>
      <Link to={`/careers/${position.slug}`} className="visually-hidden">
        View {position.title}
      </Link>
    </div>
  );
}