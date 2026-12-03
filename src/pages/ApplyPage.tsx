import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { ApplicationForm } from '@/components/careers/ApplicationForm';

export default function ApplyPage() {
  return (
    <>
      <Seo path="/careers/apply" />
      <PageHero
        badge="Apply"
        title="Apply to FastPercel."
        subtitle="Complete the four short steps below. Your draft is saved as you go."
      />
      <Section background="gray">
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div
            style={{
              background: '#fff',
              border: '1px solid #dde4ee',
              borderRadius: '1rem',
              padding: '1.5rem',
            }}
          >
            <ApplicationForm />
          </div>
        </div>
      </Section>
    </>
  );
}