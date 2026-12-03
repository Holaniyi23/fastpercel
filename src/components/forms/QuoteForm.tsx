import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '@/components/common/Button';
import {
  Honeypot,
  SelectField,
  TextField,
} from '@/components/common/Fields';
import { Spinner } from '@/components/common/Spinner';
import { Icon } from '@/components/common/Icon';
import { useToast } from '@/components/common/Toast';
import { CopyButton } from '@/components/common/CopyButton';
import { Turnstile } from '@/components/common/Turnstile';
import { formStyles } from '@/styles/components/form.styles';
import { pricingStyles } from '@/styles/pages/pricing.styles';
import {
  ADDON_OPTIONS,
  computeEstimate,
  SPEED_OPTIONS,
} from '@/constants/rateTable';
import { isValidEmail, isValidZip, isPositiveNumber } from '@/utils/validation';
import { formatCurrency } from '@/utils/format';
import { submitQuote, FormServiceError, type SubmitResult } from '@/services/formService';
import { COLORS } from '@/theme/tokens';

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY ?? '';

interface FormState {
  pickupZip: string;
  deliveryZip: string;
  weight: string;
  length: string;
  width: string;
  height: string;
  speed: string;
  packages: string;
  addons: string[];
  email: string;
  website: string;
}

const INITIAL: FormState = {
  pickupZip: '',
  deliveryZip: '',
  weight: '',
  length: '',
  width: '',
  height: '',
  speed: 'ground',
  packages: '1',
  addons: [],
  email: '',
  website: '',
};

export function QuoteForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<(SubmitResult & { estimate: number }) | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [token, setToken] = useState('');
  const [resetSignal, setResetSignal] = useState(0);
  const { toast } = useToast();

  const update = (key: keyof FormState, value: string | string[]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const estimate = useMemo(() => {
    const weight = Number(form.weight);
    const packages = Number(form.packages);
    if (!isPositiveNumber(weight) || !isPositiveNumber(packages)) return null;
    return computeEstimate({
      weight,
      speed: form.speed,
      packages,
      addons: form.addons,
    });
  }, [form.weight, form.packages, form.speed, form.addons]);

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!isValidZip(form.pickupZip)) next.pickupZip = 'Enter a 5-digit ZIP.';
    if (!isValidZip(form.deliveryZip)) next.deliveryZip = 'Enter a 5-digit ZIP.';
    if (!isPositiveNumber(Number(form.weight))) next.weight = 'Enter a weight above 0.';
    if (!isPositiveNumber(Number(form.packages))) next.packages = 'Enter at least 1 package.';
    if (!isValidEmail(form.email)) next.email = 'Enter a valid email.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;
    if (!token) {
      setServerError('Please complete the human verification.');
      return;
    }
    setSubmitting(true);
    const estimateTotal = estimate?.total ?? 0;
    try {
      const res = await submitQuote({
        type: 'quote',
        turnstileToken: token,
        website: form.website,
        pickupZip: form.pickupZip,
        deliveryZip: form.deliveryZip,
        weight: Number(form.weight),
        length: Number(form.length) || 0,
        width: Number(form.width) || 0,
        height: Number(form.height) || 0,
        speed: form.speed,
        packages: Number(form.packages),
        addons: form.addons,
        estimate: estimateTotal,
        email: form.email,
      });
      setResult({ ...res, estimate: estimateTotal });
      toast('Quote request received', 'success');
    } catch (err) {
      const message = err instanceof FormServiceError ? err.message : 'Something went wrong.';
      setServerError(message);
      toast(message, 'error');
      setResetSignal((s) => s + 1);
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div style={formStyles.success}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Icon name="check" size={22} /> Request received
        </h3>
        <p style={{ marginTop: '0.5rem' }}>
          Your reference is <strong>{result.referenceId}</strong>{' '}
          <CopyButton value={result.referenceId} label="Copy" /> Our team will
          email a real quote to the address you provided.
        </p>
        <p style={{ marginTop: '0.5rem' }}>
          Illustrative estimate: <strong>{formatCurrency(result.estimate)}</strong>{' '}
          (estimate only).
        </p>
        <div style={{ marginTop: '1rem' }}>
          <Button
            variant="secondary"
            onClick={() => {
              setResult(null);
              setForm(INITIAL);
              setToken('');
              setResetSignal((s) => s + 1);
            }}
          >
            Request another quote
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form style={formStyles.form} onSubmit={onSubmit} noValidate>
      <Honeypot value={form.website} onChange={(v) => update('website', v)} />

      <div style={formStyles.row}>
        <TextField
          label="Pickup ZIP"
          name="pickupZip"
          required
          inputMode="numeric"
          maxLength={5}
          value={form.pickupZip}
          error={errors.pickupZip}
          onChange={(e) => update('pickupZip', e.target.value)}
        />
        <TextField
          label="Delivery ZIP"
          name="deliveryZip"
          required
          inputMode="numeric"
          maxLength={5}
          value={form.deliveryZip}
          error={errors.deliveryZip}
          onChange={(e) => update('deliveryZip', e.target.value)}
        />
      </div>

      <div style={formStyles.row}>
        <TextField
          label="Weight (lb)"
          name="weight"
          required
          type="number"
          min={0}
          step="0.1"
          value={form.weight}
          error={errors.weight}
          onChange={(e) => update('weight', e.target.value)}
        />
        <TextField
          label="Packages"
          name="packages"
          required
          type="number"
          min={1}
          step={1}
          value={form.packages}
          error={errors.packages}
          onChange={(e) => update('packages', e.target.value)}
        />
      </div>

      <div>
        <span style={formStyles.label}>Dimensions (in)</span>
        <div style={{ ...pricingStyles.dimensions, marginTop: '0.375rem' }}>
          <TextField
            label="Length"
            name="length"
            type="number"
            min={0}
            value={form.length}
            onChange={(e) => update('length', e.target.value)}
          />
          <TextField
            label="Width"
            name="width"
            type="number"
            min={0}
            value={form.width}
            onChange={(e) => update('width', e.target.value)}
          />
          <TextField
            label="Height"
            name="height"
            type="number"
            min={0}
            value={form.height}
            onChange={(e) => update('height', e.target.value)}
          />
        </div>
      </div>

      <SelectField
        label="Speed"
        name="speed"
        required
        value={form.speed}
        options={SPEED_OPTIONS.map((s) => ({ value: s.id, label: s.label }))}
        onChange={(e) => update('speed', e.target.value)}
      />

      <div>
        <span style={formStyles.label}>Add-ons</span>
        <div style={{ ...pricingStyles.addonGrid, marginTop: '0.5rem' }}>
          {ADDON_OPTIONS.map((a) => (
            <label key={a.id} style={pricingStyles.addonItem}>
              <input
                type="checkbox"
                checked={form.addons.includes(a.id)}
                onChange={(e) =>
                  update(
                    'addons',
                    e.target.checked
                      ? [...form.addons, a.id]
                      : form.addons.filter((id) => id !== a.id),
                  )
                }
              />
              {a.label}
            </label>
          ))}
        </div>
      </div>

      <TextField
        label="Email"
        name="email"
        type="email"
        required
        value={form.email}
        error={errors.email}
        hint="We send your quote here."
        onChange={(e) => update('email', e.target.value)}
      />

      <Turnstile siteKey={TURNSTILE_SITE_KEY} onToken={setToken} resetSignal={resetSignal} />

      {serverError && (
        <div style={formStyles.failure} role="alert">
          {serverError}
        </div>
      )}

      <div style={formStyles.actions}>
        <Button type="submit" variant="primary" disabled={submitting || !token}>
          {submitting ? (
            <>
              <Spinner size={18} /> Sending
            </>
          ) : (
            'Request my quote'
          )}
        </Button>
      </div>

      {estimate && (
        <div
          style={{
            ...pricingStyles.panel,
            background: COLORS.gray50,
            borderColor: COLORS.gray200,
          }}
        >
          <div style={pricingStyles.estimateLabel}>Illustrative estimate</div>
          <div style={{ ...pricingStyles.estimateValue, color: COLORS.navy }}>
            {formatCurrency(estimate.total)}
          </div>
          <div style={{ ...pricingStyles.estimateNote, color: COLORS.orange600 }}>
            Estimate only — final rate confirmed by our team.
          </div>
          <div style={pricingStyles.breakdown}>
            {estimate.breakdown.map((b) => (
              <div key={b.label} style={{ ...pricingStyles.breakdownRow, color: COLORS.gray700 }}>
                <span>{b.label}</span>
                <span>{formatCurrency(b.amount)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </form>
  );
}