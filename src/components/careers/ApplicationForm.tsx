import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import type { FormEvent } from 'react';
import { Button } from '@/components/common/Button';
import {
  CheckboxField,
  Field,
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
import { careersStyles } from '@/styles/pages/careers.styles';
import {
  POSITIONS,
  ROLE_QUESTIONS,
  getPositionBySlug,
  type RoleCategory,
} from '@/constants/positions';
import { US_STATES } from '@/constants/usStates';
import { COVER_LETTER_LIMIT, isValidEmail, isValidPhone, isValidResumeFile, isValidUrl } from '@/utils/validation';
import {
  formatPayRange,
  getAvailableArrangements,
  getPayFor,
} from '@/utils/pay';
import { type WorkArrangement } from '@/types/pay';
import {
  submitApplication,
  buildResumePayload,
  FormServiceError,
  type ApplicationPayload,
} from '@/services/formService';
import { useSessionDraft } from '@/hooks/useSessionDraft';

const DRAFT_KEY = 'fp_application_draft';
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY ?? '';

const EXPERIENCE_OPTIONS = ['0-1', '2-3', '4-6', '7-10', '10+'].map((v) => ({
  value: v,
  label: `${v} years`,
}));
const AVAILABILITY_OPTIONS = ['Immediately', '2 weeks', '1 month', 'More than 1 month'].map(
  (v) => ({ value: v, label: v }),
);
const SOURCE_OPTIONS = ['Job board', 'Company website', 'Referral', 'Social media', 'Other'].map(
  (v) => ({ value: v, label: v }),
);

interface FormState {
  positionSlug: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  country: string;
  authorized: string;
  workArrangement: string;
  experience: string;
  coverLetter: string;
  portfolioUrl: string;
  availability: string;
  source: string;
  roleQuestion: string;
  consent: boolean;
  website: string;
}

const INITIAL: FormState = {
  positionSlug: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  city: '',
  state: '',
  country: 'United States',
  authorized: '',
  workArrangement: '',
  experience: '',
  coverLetter: '',
  portfolioUrl: '',
  availability: '',
  source: '',
  roleQuestion: '',
  consent: false,
  website: '',
};

const STEPS = ['Role', 'About you', 'Experience & documents', 'Review & submit'];

export function ApplicationForm() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [step, setStep] = useState(0);
  const [form, setForm, clearDraft] = useSessionDraft<FormState>(DRAFT_KEY, INITIAL);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [resume, setResume] = useState<File | null>(null);
  const [coverLetterFile, setCoverLetterFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [token, setToken] = useState('');
  const [resetSignal, setResetSignal] = useState(0);
  const { toast } = useToast();

  // Show a transient "Draft saved" indicator whenever the draft changes.
  useEffect(() => {
    setSaved(true);
    const timer = window.setTimeout(() => setSaved(false), 1600);
    return () => window.clearTimeout(timer);
  }, [form]);

  // Prefill role from ?role=slug on first load.
  useEffect(() => {
    const role = params.get('role');
    if (role && getPositionBySlug(role) && !form.positionSlug) {
      setForm((f) => ({ ...f, positionSlug: role }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const position = useMemo(() => getPositionBySlug(form.positionSlug), [form.positionSlug]);

  const availableArrangements: WorkArrangement[] = useMemo(
    () => (position ? getAvailableArrangements(position) : []),
    [position],
  );

  const arrangementOptions = useMemo(
    () =>
      availableArrangements.map((a) => ({ value: a, label: a.charAt(0).toUpperCase() + a.slice(1) })),
    [availableArrangements],
  );

  const selectedPayRange = useMemo(
    () =>
      position && form.workArrangement && availableArrangements.includes(form.workArrangement as WorkArrangement)
        ? getPayFor(position, form.workArrangement as WorkArrangement)
        : null,
    [position, form.workArrangement, availableArrangements],
  );

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => {
      const next = { ...f, [key]: value };
      // Reset role-specific question when the role changes.
      if (key === 'positionSlug') next.roleQuestion = '';
      // Reset arrangement when the position changes.
      if (key === 'positionSlug') next.workArrangement = '';
      return next;
    });
    setErrors((e) => ({ ...e, [key]: '' }));
  };

  const roleCategory: RoleCategory = useMemo(() => {
    const pos = getPositionBySlug(form.positionSlug);
    return pos ? pos.roleCategory : 'general';
  }, [form.positionSlug]);

  const validateStep = (index: number): boolean => {
    const next: Record<string, string> = {};
    if (index === 0) {
      if (!form.positionSlug) next.positionSlug = 'Select a position.';
    }
    if (index === 1) {
      if (!form.firstName.trim()) next.firstName = 'Enter your first name.';
      if (!form.lastName.trim()) next.lastName = 'Enter your last name.';
      if (!isValidEmail(form.email)) next.email = 'Enter a valid email.';
      if (!isValidPhone(form.phone)) next.phone = 'Enter a valid phone number.';
      if (!form.city.trim()) next.city = 'Enter your city.';
      if (!form.state) next.state = 'Select your state.';
      if (!form.authorized) next.authorized = 'Select yes or no.';
      // Work arrangement is required and must be one the role offers.
      if (!form.workArrangement) {
        next.workArrangement = 'Select a work arrangement.';
      } else if (
        position &&
        !getAvailableArrangements(position).includes(
          form.workArrangement as WorkArrangement,
        )
      ) {
        next.workArrangement = 'That arrangement is not offered for this role.';
      }
    }
    if (index === 2) {
      if (!form.experience) next.experience = 'Select your experience.';
      if (!resume) next.resume = 'Upload your resume.';
      if (form.portfolioUrl && !isValidUrl(form.portfolioUrl))
        next.portfolioUrl = 'Enter a valid URL.';
    }
    if (index === 3) {
      if (!form.consent) next.consent = 'You must agree to continue.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const goBack = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  };

  const onResumeChange = (file: File | null) => {
    if (!file) {
      setResume(null);
      setErrors((e) => ({ ...e, resume: '' }));
      return;
    }
    const err = isValidResumeFile(file);
    if (err) {
      setErrors((e) => ({ ...e, resume: err }));
      setResume(null);
    } else {
      setResume(file);
      setErrors((e) => ({ ...e, resume: '' }));
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validateStep(3)) return;
    // Final guard: ensure required earlier data is present.
    if (!resume) {
      setStep(2);
      setErrors({ resume: 'Upload your resume.' });
      return;
    }
    if (!token) {
      setServerError('Please complete the human verification.');
      return;
    }
    setSubmitting(true);
    try {
      const resumePayload = await buildResumePayload(resume);
      const coverLetterPayload = coverLetterFile
        ? await buildResumePayload(coverLetterFile)
        : null;
      const payload: ApplicationPayload = {
        type: 'application',
        turnstileToken: token,
        website: form.website,
        positionSlug: form.positionSlug,
        positionTitle: position?.title ?? form.positionSlug,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        city: form.city.trim(),
        state: form.state,
        country: form.country.trim(),
        authorized: form.authorized,
        workArrangement: form.workArrangement,
        payRangeShown: selectedPayRange ? formatPayRange(selectedPayRange, position?.payUnit ?? 'hour') : '',
        experience: form.experience,
        availability: form.availability,
        source: form.source,
        roleQuestion: form.roleQuestion.trim(),
        portfolioUrl: form.portfolioUrl.trim(),
        coverLetter: form.coverLetter.trim(),
        consent: form.consent,
        resume: resumePayload,
        coverLetterFile: coverLetterPayload,
      };
      const res = await submitApplication(payload);
      clearDraft();
      toast('Application submitted', 'success');
      navigate(`/careers/apply/success?ref=${res.referenceId}&arrangement=${encodeURIComponent(form.workArrangement)}&pay=${encodeURIComponent(selectedPayRange ? formatPayRange(selectedPayRange, position?.payUnit ?? 'hour') : '')}`, { replace: true });
    } catch (err) {
      const message = err instanceof FormServiceError ? err.message : 'Something went wrong.';
      setServerError(message);
      toast(message, 'error');
      setResetSignal((s) => s + 1);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form style={formStyles.form} onSubmit={onSubmit} noValidate>
      <Honeypot value={form.website} onChange={(v) => update('website', v)} />

      <ol style={careersStyles.progress}>
        {STEPS.map((label, i) => (
          <li
            key={label}
            style={{
              ...careersStyles.progressStep,
              ...(i === step
                ? careersStyles.progressActive
                : i < step
                  ? careersStyles.progressDone
                  : {}),
            }}
            aria-current={i === step ? 'step' : undefined}
          >
            {i + 1}. {label}
          </li>
        ))}
      </ol>

      <div
        style={{
          marginTop: '-1rem',
          marginBottom: '0.5rem',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: '0.3rem',
          color: '#6b7891',
          fontSize: '0.8125rem',
          minHeight: '1.25rem',
        }}
        aria-live="polite"
      >
        {saved && (
          <>
            <Icon name="check" size={14} /> Draft saved
          </>
        )}
      </div>

      {step === 0 && (
        <SelectField
          label="Position applying for"
          name="positionSlug"
          required
          placeholder="Select a position"
          options={POSITIONS.map((p) => ({ value: p.slug, label: p.title }))}
          value={form.positionSlug}
          error={errors.positionSlug}
          onChange={(e) => update('positionSlug', e.target.value)}
        />
      )}

      {step === 1 && (
        <>
          <div style={formStyles.row}>
            <TextField
              label="First name"
              name="firstName"
              required
              value={form.firstName}
              error={errors.firstName}
              onChange={(e) => update('firstName', e.target.value)}
            />
            <TextField
              label="Last name"
              name="lastName"
              required
              value={form.lastName}
              error={errors.lastName}
              onChange={(e) => update('lastName', e.target.value)}
            />
          </div>
          <div style={formStyles.row}>
            <TextField
              label="Email"
              name="email"
              type="email"
              required
              value={form.email}
              error={errors.email}
              onChange={(e) => update('email', e.target.value)}
            />
            <TextField
              label="Phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              error={errors.phone}
              onChange={(e) => update('phone', e.target.value)}
            />
          </div>
          <div style={formStyles.row}>
            <TextField
              label="City"
              name="city"
              required
              value={form.city}
              error={errors.city}
              onChange={(e) => update('city', e.target.value)}
            />
            <SelectField
              label="State"
              name="state"
              required
              placeholder="Select state"
              options={US_STATES.map((s) => ({ value: s.code, label: s.name }))}
              value={form.state}
              error={errors.state}
              onChange={(e) => update('state', e.target.value)}
            />
          </div>
          <TextField
            label="Country"
            name="country"
            value={form.country}
            onChange={(e) => update('country', e.target.value)}
          />
          <div style={formStyles.row}>
            <SelectField
              label="Are you legally authorized to work in the United States?"
              name="authorized"
              required
              placeholder="Select one"
              options={[
                { value: 'yes', label: 'Yes' },
                { value: 'no', label: 'No' },
              ]}
              value={form.authorized}
              error={errors.authorized}
              onChange={(e) => update('authorized', e.target.value)}
            />
            <SelectField
              label="Work arrangement preference"
              name="workArrangement"
              required
              placeholder="Select arrangement"
              options={arrangementOptions}
              value={form.workArrangement}
              error={errors.workArrangement}
              onChange={(e) => update('workArrangement', e.target.value)}
            />
          </div>
          {position && selectedPayRange && (
            <p style={{ ...formStyles.hint, marginTop: '0.25rem' }}>
              Pay range for {position.title} ({form.workArrangement.charAt(0).toUpperCase() + form.workArrangement.slice(1)}):{' '}
              {formatPayRange(selectedPayRange, position.payUnit)}
            </p>
          )}
        </>
      )}

      {step === 2 && (
        <>
          <SelectField
            label="Years of relevant experience"
            name="experience"
            required
            placeholder="Select range"
            options={EXPERIENCE_OPTIONS}
            value={form.experience}
            error={errors.experience}
            onChange={(e) => update('experience', e.target.value)}
          />

          <Field
            label="Resume"
            name="resume"
            required
            error={errors.resume}
            hint="PDF, DOC or DOCX, max 5 MB."
          >
            <input
              id="resume"
              name="resume"
              type="file"
              accept=".pdf,.doc,.docx"
              required
              aria-invalid={errors.resume ? true : undefined}
              style={{ ...formStyles.input, ...formStyles.file }}
              onChange={(e) => onResumeChange(e.target.files?.[0] ?? null)}
            />
            {resume && (
              <span style={formStyles.hint}>
                Selected: {resume.name} ({(resume.size / 1024 / 1024).toFixed(2)} MB)
              </span>
            )}
          </Field>

          <TextArea
            label="Cover letter"
            name="coverLetter"
            maxLength={COVER_LETTER_LIMIT}
            value={form.coverLetter}
            hint="Optional"
            onChange={(e) => update('coverLetter', e.target.value)}
          />
          <span style={careersStyles.count}>
            {form.coverLetter.length}/{COVER_LETTER_LIMIT}
          </span>

          <Field label="Cover letter (optional upload)" name="coverLetterFile" hint="PDF, DOC or DOCX.">
            <input
              id="coverLetterFile"
              name="coverLetterFile"
              type="file"
              accept=".pdf,.doc,.docx"
              style={{ ...formStyles.input, ...formStyles.file }}
              onChange={(e) => setCoverLetterFile(e.target.files?.[0] ?? null)}
            />
          </Field>

          <TextField
            label="LinkedIn or portfolio URL"
            name="portfolioUrl"
            type="url"
            value={form.portfolioUrl}
            error={errors.portfolioUrl}
            hint="Optional"
            onChange={(e) => update('portfolioUrl', e.target.value)}
          />

          <div style={formStyles.row}>
            <SelectField
              label="Availability to start"
              name="availability"
              placeholder="Optional"
              options={AVAILABILITY_OPTIONS}
              value={form.availability}
              onChange={(e) => update('availability', e.target.value)}
            />
            <SelectField
              label="How did you hear about us?"
              name="source"
              placeholder="Optional"
              options={SOURCE_OPTIONS}
              value={form.source}
              onChange={(e) => update('source', e.target.value)}
            />
          </div>

          <TextArea
            label={ROLE_QUESTIONS[roleCategory]}
            name="roleQuestion"
            rows={2}
            value={form.roleQuestion}
            onChange={(e) => update('roleQuestion', e.target.value)}
          />
        </>
      )}

      {step === 3 && (
        <>
          <div>
            <h3 style={{ color: '#0a1f44', marginBottom: '0.75rem' }}>Review your application</h3>
            <div style={careersStyles.reviewRow}>
              <span style={careersStyles.reviewLabel}>Position</span>
              <span>{position?.title ?? '—'}</span>
            </div>
            <div style={careersStyles.reviewRow}>
              <span style={careersStyles.reviewLabel}>Work arrangement</span>
              <span>
                {form.workArrangement.charAt(0).toUpperCase() + form.workArrangement.slice(1)}
              </span>
            </div>
            {selectedPayRange && position && (
              <div style={careersStyles.reviewRow}>
                <span style={careersStyles.reviewLabel}>Pay range</span>
                <span>{formatPayRange(selectedPayRange, position.payUnit)}</span>
              </div>
            )}
            <div style={careersStyles.reviewRow}>
              <span style={careersStyles.reviewLabel}>Name</span>
              <span>
                {form.firstName} {form.lastName}
              </span>
            </div>
            <div style={careersStyles.reviewRow}>
              <span style={careersStyles.reviewLabel}>Email</span>
              <span>{form.email}</span>
            </div>
            <div style={careersStyles.reviewRow}>
              <span style={careersStyles.reviewLabel}>Phone</span>
              <span>{form.phone}</span>
            </div>
            <div style={careersStyles.reviewRow}>
              <span style={careersStyles.reviewLabel}>Location</span>
              <span>
                {form.city}, {form.state}
              </span>
            </div>
            <div style={careersStyles.reviewRow}>
              <span style={careersStyles.reviewLabel}>Experience</span>
              <span>{form.experience} years</span>
            </div>
            <div style={careersStyles.reviewRow}>
              <span style={careersStyles.reviewLabel}>Resume</span>
              <span>{resume?.name ?? '—'}</span>
            </div>
          </div>

          <CheckboxField
            name="consent"
            checked={form.consent}
            onChange={(e) => update('consent', e.target.checked)}
            error={errors.consent}
          >
            I agree to the Privacy Policy and consent to FastPercel storing my
            application for recruiting purposes.
          </CheckboxField>

          <Turnstile siteKey={TURNSTILE_SITE_KEY} onToken={setToken} resetSignal={resetSignal} />

          {serverError && (
            <div style={formStyles.failure} role="alert">
              {serverError}
            </div>
          )}
        </>
      )}

      <div style={formStyles.actions}>
        {step > 0 && (
          <Button type="button" variant="ghost" onClick={goBack} disabled={submitting}>
            Back
          </Button>
        )}
        {step < STEPS.length - 1 ? (
          <Button type="button" variant="primary" onClick={goNext}>
            Continue
          </Button>
        ) : (
          <Button type="submit" variant="primary" disabled={submitting || !token}>
            {submitting ? (
              <>
                <Spinner size={18} /> Submitting
              </>
            ) : (
              'Submit application'
            )}
          </Button>
        )}
      </div>
    </form>
  );
}
