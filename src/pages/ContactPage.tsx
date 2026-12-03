import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { ContactForm } from '@/components/forms/ContactForm';
import { Icon } from '@/components/common/Icon';
import { SITE_CONFIG } from '@/constants/siteConfig';
import { contentStyles } from '@/styles/pages/content.styles';
import { COLORS } from '@/theme/tokens';
import { IMAGES } from '@/constants/images';

export default function ContactPage() {
  return (
    <>
      <Seo path="/contact" />
      <PageHero
        badge="Contact"
        title="Talk to the FastPercel team."
        subtitle="Questions about a shipment, a quote, or a partnership? Send us a message."
      />
      <Section background="gray">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2.5rem',
            alignItems: 'start' as const,
          }}
        >
          <div style={contentStyles.card}>
            <ContactForm />
          </div>

          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <img
              src={IMAGES.contact}
              alt="Parcels ready for shipment at the FastPercel facility"
              style={{ ...contentStyles.mediaImg, height: '200px', marginBottom: 0 }}
              width={800}
              height={600}
              loading="lazy"
            />
            <div style={contentStyles.card}>
              <h2 style={{ ...contentStyles.cardTitle, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Icon name="phone" size={22} color={COLORS.orange} /> Call us
              </h2>
              <p style={contentStyles.text}>
                <a href={`tel:${SITE_CONFIG.contact.phone}`}>
                  {SITE_CONFIG.contact.phone}
                </a>
              </p>
              <p style={contentStyles.text}>Hours: {SITE_CONFIG.contact.hours}</p>
            </div>
            <div style={contentStyles.card}>
              <h2 style={{ ...contentStyles.cardTitle, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Icon name="mail" size={22} color={COLORS.orange} /> Email
              </h2>
              <p style={contentStyles.text}>{SITE_CONFIG.contact.email}</p>
            </div>
            <div style={contentStyles.card}>
              <h2 style={{ ...contentStyles.cardTitle, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Icon name="instagram" size={22} color={COLORS.orange} /> Follow us
              </h2>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...contentStyles.text, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Icon name="instagram" size={18} color={COLORS.orange} />
                @fastpercelcompany
              </a>
            </div>
            <div style={contentStyles.card}>
              <h2 style={{ ...contentStyles.cardTitle, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Icon name="pin" size={22} color={COLORS.orange} /> Visit
              </h2>
              <iframe
                title="FastPercel location in the United States"
                src="https://maps.google.com/maps?q=United%20States&t=&z=3&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="200"
                style={{
                  border: 0,
                  borderRadius: '0.625rem',
                  marginTop: '0.5rem',
                  display: 'block',
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}