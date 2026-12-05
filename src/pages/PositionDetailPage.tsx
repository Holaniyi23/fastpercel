import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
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
import {
  ARRANGEMENT_LABELS,
  type WorkArrangement,
} from '@/types/pay';
import {
  getAvailableArrangements,
  getPayFor,
  getOverallPayRange,
  formatPayRange,
} from '@/utils/pay';

export default function PositionDetailPage() {
  const { slug = '' } = useParams();
  const [params] = useSearchParams();
  const position = getPositionBySlug(slug);
  const [selectedArrangement, setSelectedArrangement] = useState<WorkArrangement | ''>('');

  const availableArrangements = useMemo(
    () => (position ? getAvailableArrangements(position) : []),
    [position],
  );

  useEffect(() => {
    if (!position) return;
    const fromUrl = (params.get('arrangement') as WorkArrangement | '') ?? '';
    if (fromUrl && availableArrangements.includes(fromUrl as WorkArrangement)) {
      setSelectedArrangement(fromUrl as WorkArrangement);
    } else if (!selectedArrangement && availableArrangements.length > 0) {
      setSelectedArrangement(availableArrangements[0]);
    }
  }, [position, params, availableArrangements, selectedArrangement]);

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

  const selectedRange = selectedArrangement
    ? getPayFor(position, selectedArrangement)
    : null;
  const overallRange = getOverallPayRange(position);
  const showSingleLabel = availableArrangements.length === 1;

  const jobLocationType =
    availableArrangements.length === 1 &&
    availableArrangements[0] === 'remote'
      ? 'TELECOMMUTE'
      : undefined;

  const jobPosting = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: position.title,
    description: `${position.summary} Responsibilities: ${position.responsibilities.join(' ')}`,
    datePosted: new Date().toISOString().slice(0, 10),
    employmentType:
      position.employmentType === 'Contract' ? 'CONTRACT' : 'FULL_TIME',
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
    ...(jobLocationType ? { jobLocationType } : {}),
    ...(overallRange
      ? {
          baseSalary: {
            '@type': 'MonetaryAmount',
            currency: 'USD',
            value: {
              '@type': 'QuantitativeValue',
              minValue: overallRange.min,
              maxValue: overallRange.max,
              unitText: position.payUnit === 'hour' ? 'HOUR' : 'YEAR',
            },
          },
        }
      : {}),
    ...(jobLocationType === 'TELECOMMUTE'
      ? {
          applicantLocationRequirements: {
            '@type': 'Country',
            name: 'United States',
          },
        }
      : {}),
  };

  const applyUrl = selectedArrangement
    ? `/careers/apply?role=${position.slug}&arrangement=${selectedArrangement}`
    : `/careers/apply?role=${position.slug}`;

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

            <h2 style={contentStyles.proseH2}>Pay &amp; Work Arrangement</h2>
            {showSingleLabel && availableArrangements.length === 1 ? (
              <div style={contentStyles.notice}>
                <strong>{ARRANGEMENT_LABELS[availableArrangements[0]]}</strong>{' '}
                — This role is available {availableArrangements[0]} only.
              </div>
            ) : (
              <div>
                <p style={contentStyles.proseP}>
                  Select your preferred work arrangement to see the pay range.
                </p>
                <div
                  role="radiogroup"
                  aria-label="Work arrangement"
                  style={{
                    display: 'flex',
                    gap: '0.5rem',
                    marginBottom: '1rem',
                    flexWrap: 'wrap',
                  }}
                >
                  {availableArrangements.map((a) => {
                    const isSelected = selectedArrangement === a;
                    return (
                      <button
                        key={a}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        aria-label={ARRANGEMENT_LABELS[a]}
                        onClick={() => setSelectedArrangement(a)}
                        style={{
                          padding: '0.5rem 1rem',
                          borderRadius: '999px',
                          border: `1.5px solid ${
                            isSelected ? '#0a1f44' : '#dde4ee'
                          }`,
                          background: isSelected ? '#0a1f44' : '#fff',
                          color: isSelected ? '#fff' : '#3a465c',
                          fontWeight: 700,
                          fontSize: '0.9375rem',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        {ARRANGEMENT_LABELS[a]}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            <div
              style={{ marginTop: '1rem', padding: '1rem', background: '#f6f8fb', borderRadius: '0.625rem' }}
              aria-live="polite"
            >
              <p style={{ margin: 0, fontSize: '0.9375rem', color: '#3a465c', fontWeight: 700 }}>
                {selectedRange
                  ? formatPayRange(selectedRange, position.payUnit)
                  : 'No pay range published for this arrangement.'}
              </p>
              <p style={{ margin: '0.5rem 0 0', fontSize: '0.875rem', color: '#6b7891' }}>
                Pay shown is the expected range for this arrangement. Final offer
                depends on experience, skills, certifications and location.
                {/* [Legal to review] — confirm wording before publishing. */}
              </p>
            </div>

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

            <div style={{ display: 'grid', gap: '1rem', marginTop: '2rem' }}>
              <EeoNotice />
            </div>
          </div>

          <aside style={careersStyles.stickyApply}>
            <h3 style={{ color: '#0a1f44' }}>Interested?</h3>
            <p style={{ color: '#6b7891', fontSize: '0.9375rem' }}>
              Submit your application in a few guided steps.
            </p>
            <Button to={applyUrl} variant="primary" block>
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
