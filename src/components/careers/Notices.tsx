import { careersStyles } from '@/styles/pages/careers.styles';

export function EeoNotice() {
  return (
    <div style={{ ...careersStyles.notice, ...careersStyles.eeo }}>
      <strong>Equal opportunity employer.</strong> FastPercel is an equal
      opportunity employer.
    </div>
  );
}