import { useState } from 'react';
import type { FormEvent } from 'react';
import { Seo } from '@/components/common/Seo';
import { PageHero } from '@/components/common/PageHero';
import { Section } from '@/components/common/Section';
import { Button } from '@/components/common/Button';
import { Spinner } from '@/components/common/Spinner';
import { Icon } from '@/components/common/Icon';
import { TextArea } from '@/components/common/Fields';
import { TrackingTimeline } from '@/components/track/TrackingTimeline';
import { trackingService } from '@/services/trackingService';
import { formStyles } from '@/styles/components/form.styles';
import { trackStyles } from '@/styles/pages/track.styles';
import { contentStyles } from '@/styles/pages/content.styles';
import type { TrackingResult } from '@/types';

const MAX_TRACKING = 10;

function parseNumbers(raw: string): string[] {
  return raw
    .split(/[\s,]+/)
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean)
    .slice(0, MAX_TRACKING);
}

export default function TrackPage() {
  const [raw, setRaw] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<TrackingResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const numbers = parseNumbers(raw);
    if (numbers.length === 0) {
      setError('Enter at least one tracking number.');
      return;
    }
    setLoading(true);
    setSearched(true);
    try {
      const settled = await Promise.all(
        numbers.map((n) => trackingService.track(n)),
      );
      setResults(settled);
    } catch {
      setError('Could not load tracking results. Please try again.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Seo path="/track" />
      <PageHero
        badge="Track"
        title="Track your package."
        subtitle="Enter up to 10 tracking numbers to see status and a delivery timeline."
      />
      <Section background="gray">
        <div style={trackStyles.banner}>
          <strong>Demo data:</strong> tracking results are placeholders until a
          real carrier API is connected.
        </div>

        <form style={{ ...formStyles.form, maxWidth: '720px' }} onSubmit={onSubmit} noValidate>
          <TextArea
            label="Tracking numbers"
            name="trackingNumbers"
            required
            rows={3}
            placeholder="e.g. 1Z999AA10123456784, 9400111899223847291234"
            value={raw}
            hint={`One per line or separated by commas. Up to ${MAX_TRACKING}.`}
            onChange={(e) => setRaw(e.target.value)}
          />
          {error && (
            <div style={formStyles.failure} role="alert">
              {error}
            </div>
          )}
          <div style={formStyles.actions}>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? (
                <>
                  <Spinner size={18} /> Tracking
                </>
              ) : (
                'Track packages'
              )}
            </Button>
          </div>
        </form>

        <div style={trackStyles.results}>
          {loading && (
            <div style={trackStyles.empty}>
              <Spinner size={28} />
            </div>
          )}

          {!loading && searched && results.length === 0 && !error && (
            <div style={trackStyles.empty}>
              <Icon name="box" size={32} />
              <p>No tracking numbers entered.</p>
            </div>
          )}

          {!loading &&
            results.map((r) => <TrackingTimeline key={r.trackingNumber} result={r} />)}
        </div>

        <div style={{ ...contentStyles.notice, marginTop: '2rem', maxWidth: '720px' }}>
          FastPercel never asks for payment or sensitive personal information by
          text or email. Official updates come from our verified domain.
        </div>
      </Section>
    </>
  );
}