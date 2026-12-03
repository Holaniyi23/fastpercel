import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { SITE_CONFIG } from '@/constants/siteConfig';
import { contentStyles } from '@/styles/pages/content.styles';

export type LegalKind = 'terms' | 'privacy' | 'shipping';

interface LegalPageProps {
  kind: LegalKind;
}

const CONTENT: Record<
  LegalKind,
  { badge: string; title: string; path: string; body: { h?: string; p: string }[] }
> = {
  terms: {
    badge: 'Legal',
    title: 'Terms of Service',
    path: '/terms',
    body: [
      { p: 'These Terms of Service are a draft and require review by legal counsel before publishing.' },
      { h: 'Use of the site', p: 'By accessing this website you agree to use it only for lawful purposes and in a way that does not infringe the rights of others.' },
      { h: 'Estimates', p: 'Any pricing shown on this site is an illustrative estimate only and does not constitute a binding offer. Final rates are confirmed by our team.' },
      { h: 'Limitation of liability', p: 'The site is provided “as is” without warranties of any kind. To the extent permitted by law, FastPercel is not liable for indirect or consequential damages arising from use of the site.' },
      { h: 'Contact', p: `Questions about these terms can be sent to ${SITE_CONFIG.contact.email}.` },
    ],
  },
  privacy: {
    badge: 'Legal',
    title: 'Privacy Policy',
    path: '/privacy',
    body: [
      { p: 'This Privacy Policy is a draft and require review by legal counsel before publishing.' },
      { h: 'Information we collect', p: 'We collect the information you submit through our contact, quote and application forms, such as your name, email, phone number and, for applications, your resume and cover letter.' },
      { h: 'How we process information', p: 'Applicant and form data is processed through Google Workspace services: form submissions are stored in Google Sheets, resumes are stored in a private Google Drive folder, and notifications are sent through Gmail. These providers process data on our behalf under their own terms.' },
      { h: 'How we use information', p: 'We use submitted information to respond to inquiries, provide quotes, and manage recruiting. We do not collect Social Security numbers, date of birth, photos, marital status, gender, race or other protected or sensitive data through our forms.' },
      { h: 'Data retention', p: 'Application data is retained only as long as needed for recruiting purposes and then deleted or anonymized, in line with applicable law. Contact and quote data is retained for as long as needed to serve the request. Resumes are stored in a private Drive folder and removed when no longer needed.' },
      { h: 'Cookies', p: 'We use essential cookies to keep the site working. Any analytics are privacy-friendly and optional.' },
      { h: 'Your choices', p: `You may request access to or deletion of your data by contacting ${SITE_CONFIG.contact.hrEmail}.` },
    ],
  },
  shipping: {
    badge: 'Legal',
    title: 'Shipping Policy',
    path: '/shipping-policy',
    body: [
      { p: 'This Shipping Policy is a draft and require review by legal counsel before publishing.' },
      { h: 'Coverage', p: 'FastPercel ships parcel, freight, last-mile and fulfillment within the USA. Service availability varies by location.' },
      { h: 'Transit times', p: 'Transit times are estimates and begin on the pickup date. Delays may occur due to weather, carrier issues or incorrect address information.' },
      { h: 'Claims', p: 'For lost or damaged shipments, contact our team with your tracking number so we can open a claim.' },
      { h: 'Contact', p: `For shipping questions, email ${SITE_CONFIG.contact.email}.` },
    ],
  },
};

export default function LegalPage({ kind }: LegalPageProps) {
  const data = CONTENT[kind];
  return (
    <>
      <Seo path={data.path} />
      <PageHero badge={data.badge} title={data.title} />
      <Section background="white">
        <div style={contentStyles.prose}>
          <div style={{ ...contentStyles.notice, marginBottom: '1.5rem' }}>
            Draft — flagged for legal review. Do not publish without counsel approval.
          </div>
          {data.body.map((block, i) => (
            <div key={i}>
              {block.h && <h2 style={contentStyles.proseH2}>{block.h}</h2>}
              <p style={contentStyles.proseP}>{block.p}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}