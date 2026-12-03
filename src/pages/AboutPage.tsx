import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { Button } from '@/components/common/Button';
import { SITE_CONFIG } from '@/constants/siteConfig';
import { contentStyles } from '@/styles/pages/content.styles';
import { IMAGES } from '@/constants/images';

export default function AboutPage() {
  return (
    <>
      <Seo path="/about" />
      <PageHero
        badge="About"
        title="American logistics, built on trust."
        subtitle="FastPercel is a USA-based logistics company focused on fast, reliable and transparent delivery."
      />
      <Section background="white">
        <div style={contentStyles.prose}>
          <img
            src={IMAGES.team}
            alt="The FastPercel operations team at work"
            style={contentStyles.mediaImg}
            width={1000}
            height={620}
            loading="lazy"
          />
          <p style={contentStyles.proseP}>
            FastPercel delivers parcel, freight, last-mile and fulfillment services
            for businesses that need to move goods with confidence. We pair a
            modern, technology-forward operation with a straightforward,
            transparent approach to shipping.
          </p>
          <h2 style={contentStyles.proseH2}>What we believe</h2>
          <p style={contentStyles.proseP}>
            We believe logistics should be simple to understand and easy to track.
            That is why we focus on clear communication, dependable transit times
            and real-time visibility from pickup to delivery.
          </p>
          <h2 style={contentStyles.proseH2}>Our credentials</h2>
          <ul style={contentStyles.list}>
            <li style={contentStyles.proseP}>USDOT: {SITE_CONFIG.credentials.usdot}</li>
            <li style={contentStyles.proseP}>MC: {SITE_CONFIG.credentials.mc}</li>
          </ul>
          <h2 style={contentStyles.proseH2}>Join us</h2>
          <p style={contentStyles.proseP}>
            We are growing fast and hiring across operations, sales, marketing,
            finance and more. See open roles on our careers page.
          </p>
          <Button to="/careers" variant="primary">
            View open roles
          </Button>
        </div>
      </Section>
    </>
  );
}