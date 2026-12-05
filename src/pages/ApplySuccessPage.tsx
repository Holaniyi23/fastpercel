import { Link, useSearchParams } from 'react-router-dom';
import { Seo } from '@/components/common/Seo';
import { Section } from '@/components/common/Section';
import { Button } from '@/components/common/Button';
import { Icon } from '@/components/common/Icon';
import { CopyButton } from '@/components/common/CopyButton';
import { contentStyles } from '@/styles/pages/content.styles';

export default function ApplySuccessPage() {
  const [params] = useSearchParams();
  const ref = params.get('ref');
  const arrangement = params.get('arrangement');
  const pay = params.get('pay');

  return (
    <>
      <Seo
        path="/careers/apply/success"
        title="Application Received | FastPercel"
        description="Your FastPercel application has been received."
      />
      <Section background="gray">
        <div style={{ maxWidth: '620px', margin: '0 auto', textAlign: 'center' }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              background: '#e8f6ee',
              color: '#1f9d55',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem',
            }}
          >
            <Icon name="check" size={34} />
          </div>
          <h1 style={contentStyles.cardTitle}>Application received.</h1>
          <p style={{ ...contentStyles.text, margin: '1rem 0' }}>
            Thanks for applying to FastPercel. Our recruiting team will review
            your application and contact you about next steps.
          </p>

          {ref && (
            <div
              style={{
                ...contentStyles.card,
                alignItems: 'center',
                marginBottom: '1.5rem',
              }}
            >
              <span style={contentStyles.badge}>Your reference</span>
              <strong style={{ fontSize: '1.375rem', color: '#0a1f44', fontFamily: 'monospace' }}>
                {ref}
              </strong>
              <CopyButton value={ref ?? ''} label="Copy reference" />
            </div>
          )}

          {(arrangement || pay) && (
            <div
              style={{
                ...contentStyles.card,
                alignItems: 'center',
                textAlign: 'center',
                marginBottom: '1.5rem',
              }}
            >
              <span style={contentStyles.badge}>Role details</span>
              <p style={{ margin: '0.5rem 0 0', color: '#3a465c' }}>
                {arrangement ? arrangement.charAt(0).toUpperCase() + arrangement.slice(1) + ' arrangement' : ''}
                {arrangement && pay ? ' · ' : ''}
                {pay}
              </p>
            </div>
          )}

          <div style={{ ...contentStyles.card, textAlign: 'left', marginBottom: '1.5rem' }}>
            <h3 style={{ color: '#0a1f44' }}>What happens next</h3>
            <ul style={contentStyles.list}>
              <li>We confirm receipt by email.</li>
              <li>Our team reviews your application.</li>
              <li>If it is a fit, we invite you to interview.</li>
            </ul>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Button to="/careers" variant="primary">
              Back to careers
            </Button>
            <Link to="/" style={{ alignSelf: 'center', fontSize: '0.9375rem' }}>
              Go to home
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}