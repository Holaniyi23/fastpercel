import { Seo } from '@/components/common/Seo';
import { Section } from '@/components/common/Section';
import { Button } from '@/components/common/Button';
import { contentStyles } from '@/styles/pages/content.styles';

export default function NotFoundPage() {
  return (
    <>
      <Seo path="/404" title="Page Not Found | FastPercel" />
      <Section background="gray">
        <div style={{ textAlign: 'center', maxWidth: '560px', margin: '0 auto' }}>
          <p style={{ ...contentStyles.badge, marginBottom: '1rem' }}>404</p>
          <h1 style={{ ...contentStyles.cardTitle, fontSize: '2.25rem' }}>
            This route went off the map.
          </h1>
          <p style={{ ...contentStyles.text, margin: '1rem 0 1.5rem' }}>
            The page you are looking for could not be found. Let’s get you back on
            track.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Button to="/" variant="primary">
              Back to home
            </Button>
            <Button to="/track" variant="secondary">
              Track a package
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}