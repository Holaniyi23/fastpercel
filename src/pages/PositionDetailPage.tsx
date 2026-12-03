import { Link, useParams } from 'react-router-dom';
import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { Button } from '@/components/common/Button';
import { Icon } from '@/components/common/Icon';
import { EeoNotice } from '@/components/careers/Notices';
import { getPositionBySlug } from '@/constants/positions';
import { SITE_CONFIG } from '@/constants/siteConfig';
import { careersStyles } from '@/styles/pages/careers.styles';
import { contentStyles } from '@/styles/pages/content.styles';

export default function PositionDetailPage() {
  const { slug = '' } = useParams();
  const position = getPositionBySlug(slug);

  if (!position) {
    return (
      <>
        <Seo path="/careers" title="Role Not Found | FastPercel" />
        <Section background="gray">
          <div style={{ textAlign: 'center' }}>
            <h1 style={contentStyles.cardTitle}>This role is no longer available.</h1>
            <div style={{ marginTop: '1.5rem' }}>
              <Button to="/careers" variant="primary">
                Back to all roles
              </Button>
            </div>
          </div>
        </Section>
      </>
    );
  }

  const jobPosting = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: position.title,
    description: `${position.summary} Responsibilities: ${position.responsibilities.join(' ')}`,
    datePosted: new Date().toISOString().slice(0, 10),
    employmentType: 'FULL_TIME',
    hiringOrganization: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      sameAs: SITE_CONFIG.url,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'USA',
        addressCountry: 'US',
      },
    },
  };

  return (
    <>
      <Seo
        path={`/careers/${position.slug}`}
        title={`${position.title} | Careers at FastPercel`}
        description={position.summary}
        jsonLd={jobPosting}
      />
      <PageHero badge={position.department} title={position.title}>
        <div style={{ ...careersStyles.meta, marginTop: '1rem', color: '#c9d4e8' }}>
          <span>{position.employmentType}</span>
          <span aria-hidden="true">·</span>
          <span>{position.location}</span>
        </div>
      </PageHero>

      <Section background="white">
        <div style={careersStyles.detailLayout} className="detail-layout">
          <div style={contentStyles.prose}>
            <h2 style={contentStyles.proseH2}>About the role</h2>
            <p style={contentStyles.proseP}>{position.summary}</p>

            <h2 style={contentStyles.proseH2}>Responsibilities</h2>
            <ul style={contentStyles.list}>
              {position.responsibilities.map((r) => (
                <li key={r} style={contentStyles.proseP}>
                  {r}
                </li>
              ))}
            </ul>

            <h2 style={contentStyles.proseH2}>Requirements</h2>
            <ul style={contentStyles.list}>
              {position.requirements.map((req) => (
                <li key={req} style={contentStyles.proseP}>
                  {req}
                </li>
              ))}
            </ul>

            <h2 style={contentStyles.proseH2}>Benefits</h2>
            <ul style={contentStyles.list}>
              <li style={contentStyles.proseP}>
                <strong>Flexible schedules</strong> — Work with a schedule that fits
                your life. Remote and hybrid options are available for many roles.
              </li>
              <li style={contentStyles.proseP}>
                <strong>Health coverage</strong> — Eligible full-time team members
                have access to health benefits. Details are shared during the hiring
                process.
              </li>
              <li style={contentStyles.proseP}>
                <strong>Career growth</strong> — Grow with us. We invest in training
                and promote from within as FastPercel expands.
              </li>
              <li style={contentStyles.proseP}>
                <strong>Team culture</strong> — A supportive, collaborative team
                where your contribution is seen and valued.
              </li>
            </ul>
            <div style={contentStyles.notice}>
              Pay rate is not listed. Confirm compensation before publishing.
            </div>

            <div style={{ display: 'grid', gap: '1rem', marginTop: '2rem' }}>
              <EeoNotice />
            </div>
          </div>

          <aside style={careersStyles.stickyApply}>
            <h3 style={{ color: '#0a1f44' }}>Interested?</h3>
            <p style={{ color: '#6b7891', fontSize: '0.9375rem' }}>
              Submit your application in a few guided steps.
            </p>
            <Button to={`/careers/apply?role=${position.slug}`} variant="primary" block>
              Apply Now
            </Button>
            <Link to="/careers" style={{ fontSize: '0.9375rem' }}>
              <Icon name="arrow-right" size={16} /> Back to all roles
            </Link>
          </aside>
        </div>
        <style>{`
          @media (max-width: 900px) {
            .detail-layout { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </Section>
    </>
  );
}