import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { contentStyles } from '@/styles/pages/content.styles';

interface Faq {
  q: string;
  a: string;
}

const FAQS: Faq[] = [
  {
    q: 'What services does FastPercel offer?',
    a: 'FastPercel provides parcel, freight, last-mile and fulfillment services across the USA.',
  },
  {
    q: 'How do I get a quote?',
    a: 'Visit our pricing page, enter your shipment details, and get an instant illustrative estimate. Our team follows up with a real quote.',
  },
  {
    q: 'How do I track a package?',
    a: 'Enter up to 10 tracking numbers on the Track page to see status and a delivery timeline.',
  },
  {
    q: 'Is the tracking data live?',
    a: 'The tracking page currently shows clearly-labeled demo data until a real carrier API is connected.',
  },
  {
    q: 'How do I apply for a job?',
    a: 'Browse open roles on the Careers page and submit an application through the guided application form.',
  },
  {
    q: 'Does FastPercel ask for payment to apply?',
    a: 'No. FastPercel never asks applicants for payment, bank details, Social Security numbers or check deposits during the application process.',
  },
];

export default function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <Seo path="/faq" jsonLd={faqJsonLd} />
      <PageHero
        badge="FAQ"
        title="Frequently asked questions."
        subtitle="Quick answers about shipping, tracking, quotes and careers."
      />
      <Section background="white">
        <div style={{ maxWidth: '760px' }}>
          {FAQS.map((item) => (
            <div key={item.q} style={contentStyles.faqItem}>
              <h2 style={contentStyles.faqQ}>{item.q}</h2>
              <p style={contentStyles.text}>{item.a}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}