import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { Button } from '@/components/common/Button';
import { contentStyles } from '@/styles/pages/content.styles';
import { IMAGES } from '@/constants/images';

const STEPS = [
  {
    title: 'Request a quote',
    text: 'Enter your pickup and delivery ZIP, package details and speed. Get an instant illustrative estimate and a real quote from our team.',
  },
  {
    title: 'Schedule a pickup',
    text: 'Choose a pickup window. We collect your packages from your door or dock with clear labels and documentation.',
  },
  {
    title: 'Track in real time',
    text: 'Follow every package through our tracking timeline — from label created to out for delivery and delivered.',
  },
  {
    title: 'Delivered with proof',
    text: 'Your customer receives the package with proof of delivery and a clear delivery timestamp.',
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Seo path="/how-it-works" />
      <PageHero
        badge="How It Works"
        title="From pickup to doorstep in four steps."
        subtitle="A simple, transparent process with full visibility at every stage."
      />
      <Section background="gray">
        <div className="hiw-grid" style={{ display: 'grid', gap: '2rem', alignItems: 'start' }}>
          <img
            src={IMAGES.delivery}
            alt="FastPercel delivery driver handing a package to a customer at the door"
            style={{
              width: '100%',
              height: '100%',
              minHeight: '420px',
              objectFit: 'cover',
              borderRadius: '1rem',
              boxShadow: '0 18px 40px rgba(10, 31, 68, 0.16)',
              display: 'block',
            }}
            width={900}
            height={1100}
            loading="lazy"
          />
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {STEPS.map((step, i) => (
              <div
                key={step.title}
                style={{
                  ...contentStyles.card,
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                  gap: '1.25rem',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 999,
                    background: '#0a1f44',
                    color: '#fff',
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </div>
                <div>
                  <h2 style={contentStyles.cardTitle}>{step.title}</h2>
                  <p style={contentStyles.text}>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media (min-width: 901px) {
            .hiw-grid { grid-template-columns: 0.85fr 1.15fr; }
          }
        `}</style>
      </Section>
      <Section background="white">
        <div style={{ textAlign: 'center' }}>
          <Button to="/pricing" variant="primary">
            Get a Quote
          </Button>
        </div>
      </Section>
    </>
  );
}