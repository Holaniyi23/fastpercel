import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { contentStyles } from '@/styles/pages/content.styles';

const INDUSTRIES = [
  {
    title: 'Ecommerce & Retail',
    text: 'Fast, reliable parcel and last-mile delivery with tracking that keeps customers informed and coming back.',
  },
  {
    title: 'Healthcare',
    text: 'Compliant, careful handling for medical supplies and time-sensitive shipments.',
  },
  {
    title: 'Manufacturing',
    text: 'LTL and full truckload freight that keeps production lines and inventory moving.',
  },
  {
    title: 'Professional Services',
    text: 'Dependable document and equipment shipping with proof of delivery.',
  },
  {
    title: 'Food & Beverage',
    text: 'Temperature-aware last-mile and fulfillment for perishable goods.',
  },
  {
    title: 'Technology',
    text: 'Secure, trackable shipping for electronics and high-value hardware.',
  },
];

export default function IndustriesPage() {
  return (
    <>
      <Seo path="/industries" />
      <PageHero
        badge="Industries"
        title="Logistics that fits your industry."
        subtitle="Specialized handling and delivery for the sectors that keep America moving."
      />
      <Section background="gray">
        <div style={contentStyles.grid2}>
          {INDUSTRIES.map((item) => (
            <div key={item.title} style={contentStyles.card}>
              <h2 style={contentStyles.cardTitle}>{item.title}</h2>
              <p style={contentStyles.text}>{item.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}