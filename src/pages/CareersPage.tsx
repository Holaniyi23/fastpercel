import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { Button } from '@/components/common/Button';
import { TextField, SelectField } from '@/components/common/Fields';
import { Icon } from '@/components/common/Icon';
import { PositionCard } from '@/components/careers/PositionCard';
import { BenefitsGrid } from '@/components/careers/BenefitsGrid';
import { HiringProcess } from '@/components/careers/HiringProcess';
import { EeoNotice } from '@/components/careers/Notices';
import { DEPARTMENTS, POSITIONS } from '@/constants/positions';
import { type WorkArrangement } from '@/types/pay';
import { careersStyles } from '@/styles/pages/careers.styles';
import { contentStyles } from '@/styles/pages/content.styles';
import { IMAGES } from '@/constants/images';

const ARRANGEMENT_FILTERS: { value: '' | WorkArrangement; label: string }[] = [
  { value: '', label: 'All arrangements' },
  { value: 'onsite', label: 'Onsite' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'remote', label: 'Remote' },
];

export default function CareersPage() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [department, setDepartment] = useState(params.get('department') ?? '');
  const [arrangement, setArrangement] = useState(
    (params.get('arrangement') as WorkArrangement | '') ?? '',
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POSITIONS.filter((p) => {
      const matchesDept = !department || p.department === department;
      const matchesArr =
        !arrangement || Boolean(p.pay?.[arrangement as WorkArrangement]);
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.keywords.some((k) => k.toLowerCase().includes(q));
      return matchesDept && matchesArr && matchesQuery;
    });
  }, [query, department, arrangement]);

  const updateUrl = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setParams(next);
  };

  return (
    <>
      <Seo path="/careers" />
      <PageHero
        badge="Careers"
        title="Build your career in logistics."
        subtitle="Join a fast-growing, USA-based logistics company where reliability and transparency matter."
      >
        <div style={{ marginTop: '1.5rem' }}>
          <Button href="#open-roles" variant="primary">
            See open roles
          </Button>
        </div>
      </PageHero>

      <Section background="white">
        <div style={{ marginBottom: '2.5rem' }}>
          <img
            src={IMAGES.careers}
            alt="FastPercel team members collaborating"
            style={careersStyles.bannerImg}
            width={1000}
            height={560}
            loading="lazy"
          />
          <h2 style={{ ...contentStyles.cardTitle, marginBottom: '1.5rem' }}>
            Why work with us
          </h2>
          <BenefitsGrid />
        </div>

        <div id="open-roles">
          <h2 style={{ ...contentStyles.cardTitle, marginBottom: '1.5rem' }}>
            Open positions
          </h2>

          <div style={careersStyles.searchBar}>
            <div style={careersStyles.searchInput}>
              <TextField
                label="Search roles"
                name="roleSearch"
                placeholder="Title or keyword"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  updateUrl('q', e.target.value);
                }}
              />
            </div>
            <div style={{ minWidth: '220px' }}>
              <SelectField
                label="Department"
                name="departmentFilter"
                placeholder="All departments"
                options={DEPARTMENTS.map((d) => ({ value: d, label: d }))}
                value={department}
                onChange={(e) => {
                  setDepartment(e.target.value);
                  updateUrl('department', e.target.value);
                }}
              />
            </div>
            <div style={{ minWidth: '220px' }}>
              <SelectField
                label="Work arrangement"
                name="arrangementFilter"
                placeholder="All arrangements"
                options={ARRANGEMENT_FILTERS.map((a) => ({
                  value: a.value,
                  label: a.label,
                }))}
                value={arrangement}
                onChange={(e) => {
                  setArrangement(e.target.value as WorkArrangement | '');
                  updateUrl('arrangement', e.target.value);
                }}
              />
            </div>
          </div>

          <p style={careersStyles.count} role="status" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'position' : 'positions'} found
          </p>

          {filtered.length === 0 ? (
            <div style={careersStyles.empty}>
              <Icon name="search" size={32} />
              <p>No positions match your search.</p>
              <p>Try a different keyword, department, or arrangement.</p>
            </div>
          ) : (
            <div style={careersStyles.list}>
              {filtered.map((p) => (
                <PositionCard key={p.slug} position={p} />
              ))}
            </div>
          )}
        </div>
      </Section>

      <Section background="gray">
        <h2 style={{ ...contentStyles.cardTitle, marginBottom: '1.5rem', textAlign: 'center' }}>
          Hiring process
        </h2>
        <HiringProcess />
        <div style={{ display: 'grid', gap: '1rem', marginTop: '2.5rem' }}>
          <EeoNotice />
        </div>
      </Section>

      <Section background="white">
        <div style={contentStyles.card}>
          <p style={{ fontSize: '0.875rem', color: '#6b7891', textAlign: 'center' }}>
            Pay ranges are shown for planning purposes and are good-faith
            estimates.
          </p>
        </div>
      </Section>
    </>
  );
}
