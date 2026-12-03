import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '@/components/common/Button';
import {
  Honeypot,
  SelectField,
  TextArea,
  TextField,
} from '@/components/common/Fields';
import { Spinner } from '@/components/common/Spinner';
import { Icon } from '@/components/common/Icon';
import { useToast } from '@/components/common/Toast';
import { Turnstile } from '@/components/common/Turnstile';
import { formStyles } from '@/styles/components/form.styles';
import { isValidEmail, isValidPhone } from '@/utils/validation';
import { submitContact, FormServiceError } from '@/services/formService';

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY ?? '';

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message: string;
  website: string;
}

const INITIAL: FormState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  interest: '',
  message: '',
  website: '',
};

const INTERESTS = [
  { value: 'quote', label: 'Request a quote' },
  { value: 'support', label: 'Shipment support' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'careers', label: 'Careers / recruiting' },
  { value: 'other', label: 'Other' },
];

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [token, setToken] = useState('');
  const [resetSignal, setResetSignal] = useState(0);
  const { toast } = useToast();

  const update = (key: keyof FormState, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Enter your name.';
    if (!isValidEmail(form.email)) next.email = 'Enter a valid email.';
    if (form.phone && !isValidPhone(form.phone)) next.phone = 'Enter a valid phone number.';
    if (!form.interest) next.interest = 'Select an interest.';
    if (!form.message.trim()) next.message = 'Enter a message.';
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
    try {
      await submitContact({
        type: 'contact',
        turnstileToken: token,
        website: form.website,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        company: form.company.trim(),
        interest: form.interest,
        message: form.message.trim(),
      });
      setSuccess(true);
      toast('Message sent', 'success');
    } catch (err) {
      const message = err instanceof FormServiceError ? err.message : 'Something went wrong.';
      setServerError(message);
      toast(message, 'error');
      setResetSignal((s) => s + 1);
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div style={formStyles.success}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Icon name="check" size={22} /> Message sent
        </h3>
        <p style={{ marginTop: '0.5rem' }}>
          Thanks for reaching out. Our team will get back to you soon.
        </p>
        <div style={{ marginTop: '1rem' }}>
          <Button
            variant="secondary"
            onClick={() => {
              setSuccess(false);
              setForm(INITIAL);
              setToken('');
              setResetSignal((s) => s + 1);
            }}
          >
            Send another message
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
          label="Name"
          name="name"
          required
          value={form.name}
          error={errors.name}
          onChange={(e) => update('name', e.target.value)}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          required
          value={form.email}
          error={errors.email}
          onChange={(e) => update('email', e.target.value)}
        />
      </div>

      <div style={formStyles.row}>
        <TextField
          label="Phone"
          name="phone"
          type="tel"
          value={form.phone}
          error={errors.phone}
          onChange={(e) => update('phone', e.target.value)}
        />
        <TextField
          label="Company"
          name="company"
          value={form.company}
          onChange={(e) => update('company', e.target.value)}
        />
      </div>

      <SelectField
        label="I'm interested in"
        name="interest"
        required
        placeholder="Select one"
        options={INTERESTS}
        value={form.interest}
        error={errors.interest}
        onChange={(e) => update('interest', e.target.value)}
      />

      <TextArea
        label="Message"
        name="message"
        required
        value={form.message}
        error={errors.message}
        onChange={(e) => update('message', e.target.value)}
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
            'Send message'
          )}
        </Button>
      </div>
    </form>
  );
}