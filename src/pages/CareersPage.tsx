import { useMemo, useState } from 'react';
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
import { careersStyles } from '@/styles/pages/careers.styles';
import { contentStyles } from '@/styles/pages/content.styles';
import { IMAGES } from '@/constants/images';

export default function CareersPage() {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POSITIONS.filter((p) => {
      const matchesDept = !department || p.department === department;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.keywords.some((k) => k.toLowerCase().includes(q));
      return matchesDept && matchesQuery;
    });
  }, [query, department]);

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
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div style={{ minWidth: '220px' }}>
              <SelectField
                label="Department"
                name="departmentFilter"
                placeholder="All departments"
                options={DEPARTMENTS.map((d) => ({ value: d, label: d }))}
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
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
              <p>Try a different keyword or department.</p>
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
    </>
  );
}