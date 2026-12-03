import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { QuoteForm } from '@/components/forms/QuoteForm';
import { pricingStyles } from '@/styles/pages/pricing.styles';
import { contentStyles } from '@/styles/pages/content.styles';

export default function PricingPage() {
  return (
    <>
      <Seo path="/pricing" />
      <PageHero
        badge="Pricing & Quotes"
        title="Get a quote in minutes."
        subtitle="Enter your shipment details for an instant illustrative estimate. Our team confirms the final rate."
      />
      <Section background="gray">
        <div style={pricingStyles.layout} className="pricing-layout">
          <div style={pricingStyles.panel}>
            <QuoteForm />
          </div>
          <aside style={pricingStyles.estimate}>
            <div style={pricingStyles.estimateLabel}>Good to know</div>
            <ul style={{ ...contentStyles.list, marginTop: '0.75rem', color: '#c9d4e8' }}>
              <li>Estimates are illustrative and not a binding offer.</li>
              <li>Final pricing is confirmed by our team by email.</li>
              <li>Add-ons and speed affect the total.</li>
            </ul>
          </aside>
        </div>
        <style>{`
          @media (max-width: 900px) {
            .pricing-layout { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </Section>
    </>
  );
}