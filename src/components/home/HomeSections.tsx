import { homeStyles } from '@/styles/pages/home.styles';
import { SITE_CONFIG } from '@/constants/siteConfig';
import { Button } from '@/components/common/Button';
import { Icon, type IconName } from '@/components/common/Icon';
import { Section } from '@/components/common/Section';
import { Reveal } from '@/components/common/Reveal';
import { AnimatedCounter } from '@/components/common/AnimatedCounter';
import { IMAGES } from '@/constants/images';

const SERVICES: { icon: IconName; title: string; text: string }[] = [
  {
    icon: 'box',
    title: 'Parcel',
    text: 'Door-to-door parcel shipping with real-time tracking and on-time delivery.',
  },
  {
    icon: 'truck',
    title: 'Freight',
    text: 'LTL and full truckload freight that moves your business forward.',
  },
  {
    icon: 'route',
    title: 'Last-Mile',
    text: 'Reliable final-mile delivery that keeps your customers happy.',
  },
  {
    icon: 'shield',
    title: 'Fulfillment',
    text: 'Warehousing, pick-and-pack and fulfillment that scales with you.',
  },
];

export function ServicesPreview() {
  return (
    <Section background="gray">
      <div style={homeStyles.sectionHead}>
        <h2 style={homeStyles.sectionTitle}>Services built for speed</h2>
        <p style={homeStyles.sectionSub}>
          One partner for every leg of your supply chain.
        </p>
      </div>
      <div style={homeStyles.grid3}>
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delayMs={i * 90}>
            <div style={homeStyles.card}>
              <div style={homeStyles.cardIcon}>
                <Icon name={s.icon} size={26} />
              </div>
              <h3 style={homeStyles.cardTitle}>{s.title}</h3>
              <p style={homeStyles.cardText}>{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function StatsBar() {
  return (
    <Section background="white">
      <div style={homeStyles.stats}>
        {SITE_CONFIG.stats.map((stat) => (
          <div key={stat.label}>
            <AnimatedCounter
              value={stat.value}
              style={homeStyles.statValue}
            />
            <div style={homeStyles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

const STEPS = [
  { title: 'Request a quote', text: 'Tell us what you are shipping and get an instant estimate.' },
  { title: 'We pick up', text: 'Choose a pickup window that works for you.' },
  { title: 'We ship', text: 'Follow every package with live tracking updates.' },
  { title: 'Delivered', text: 'Proof of delivery, right to your customer’s door.' },
];

export function StepsPreview() {
  return (
    <Section background="gray">
      <div style={homeStyles.sectionHead}>
        <h2 style={homeStyles.sectionTitle}>How it works</h2>
        <p style={homeStyles.sectionSub}>Four simple steps from click to doorstep.</p>
      </div>
      <div style={homeStyles.steps}>
        {STEPS.map((step, i) => (
          <div key={step.title} style={homeStyles.step}>
            <div style={homeStyles.stepNum}>{i + 1}</div>
            <h3 style={homeStyles.cardTitle}>{step.title}</h3>
            <p style={homeStyles.cardText}>{step.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Testimonials() {
  const items = SITE_CONFIG.testimonials;

  return (
    <Section background="white">
      <div style={homeStyles.sectionHead}>
        <h2 style={homeStyles.sectionTitle}>What customers say</h2>
        <p style={homeStyles.sectionSub}>Customer feedback from generated examples.</p>
      </div>
      <Reveal>
        <div style={homeStyles.testimonialGrid}>
          {items.map((item, i) => (
            <article key={item.author} style={homeStyles.testimonialCard}>
              <div aria-label="5 out of 5 stars" style={homeStyles.testimonialStars}>★★★★★</div>
              <p style={homeStyles.quoteText}>“{item.quote}”</p>
              <div style={homeStyles.quoteAuthorRow}>
                <img
                  src={IMAGES.avatars[i % IMAGES.avatars.length]}
                  alt=""
                  style={homeStyles.avatar}
                  width={44}
                  height={44}
                  loading="lazy"
                />
                <p style={homeStyles.quoteAuthor}>{item.author}</p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

export function CtaBand() {
  return (
    <Section background="white">
      <div style={homeStyles.cta}>
        <h2 style={homeStyles.ctaTitle}>Ready to ship with FastPercel?</h2>
        <p>Get an illustrative quote in minutes — no commitment required.</p>
        <Button to="/pricing" variant="secondary">
          Get a Quote
        </Button>
      </div>
    </Section>
  );
}