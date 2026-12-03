import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { Button } from '@/components/common/Button';
import { Icon, type IconName } from '@/components/common/Icon';
import { contentStyles } from '@/styles/pages/content.styles';
import { IMAGES } from '@/constants/images';

const SERVICES: { icon: IconName; title: string; text: string; points: string[] }[] = [
  {
    icon: 'box',
    title: 'Parcel',
    text: 'Flexible parcel shipping for businesses of every size.',
    points: ['Nationwide coverage', 'Live tracking', 'Signature options'],
  },
  {
    icon: 'truck',
    title: 'Freight',
    text: 'LTL and full truckload freight with dependable transit times.',
    points: ['LTL & FTL', 'Liftgate available', 'Freight class support'],
  },
  {
    icon: 'route',
    title: 'Last-Mile',
    text: 'Final-mile delivery built around your customers.',
    points: ['Residential & commercial', 'Delivery notifications', 'Proof of delivery'],
  },
  {
    icon: 'shield',
    title: 'Fulfillment',
    text: 'Warehousing and fulfillment that grows with your orders.',
    points: ['Pick & pack', 'Inventory management', 'Returns handling'],
  },
];

export default function ServicesPage() {
  return (
    <>
      <Seo path="/services" />
      <PageHero
        badge="Services"
        title="Everything you ship, handled."
        subtitle="Parcel, freight, last-mile and fulfillment — one logistics partner with full visibility."
      />
      <Section background="gray">
        <img
          src={IMAGES.shipment}
          alt="Warehouse shelves stocked with parcels ready to ship"
          style={contentStyles.mediaImg}
          width={900}
          height={600}
          loading="lazy"
        />
        <div style={contentStyles.grid2}>
          {SERVICES.map((s) => (
            <div key={s.title} style={contentStyles.card}>
              <Icon name={s.icon} size={30} />
              <h2 style={contentStyles.cardTitle}>{s.title}</h2>
              <p style={contentStyles.text}>{s.text}</p>
              <ul style={contentStyles.list}>
                {s.points.map((p) => (
                  <li key={p} style={contentStyles.text}>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      <Section background="white">
        <div style={{ textAlign: 'center' }}>
          <h2 style={contentStyles.cardTitle}>Not sure which service fits?</h2>
          <p style={{ ...contentStyles.text, margin: '1rem auto 1.5rem', maxWidth: '520px' }}>
            Tell us about your shipment and we will point you to the right option.
          </p>
          <Button to="/contact" variant="primary">
            Talk to our team
          </Button>
        </div>
      </Section>
    </>
  );
}