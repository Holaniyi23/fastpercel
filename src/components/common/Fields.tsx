import type {
  ChangeEvent,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react';
import { formStyles } from '@/styles/components/form.styles';
import { Icon } from './Icon';

interface BaseFieldProps {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}

export function Field({
  label,
  name,
  error,
  hint,
  required,
  children,
}: BaseFieldProps) {
  return (
    <div style={formStyles.field}>
      <label htmlFor={name} style={formStyles.label}>
        {label}
        {required && (
          <span style={formStyles.required} aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <span style={formStyles.hint}>{hint}</span>}
      {error && (
        <span style={formStyles.error} id={`${name}-error`} role="alert">
          <Icon name="alert" size={15} /> {error}
        </span>
      )}
    </div>
  );
}

interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'name'> {
  label: string;
  name: string;
  error?: string;
  hint?: string;
}

export function TextField({
  label,
  name,
  error,
  hint,
  required,
  ...rest
}: TextFieldProps) {
  return (
    <Field label={label} name={name} error={error} hint={hint} required={required}>
      <input
        id={name}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        style={{
          ...formStyles.input,
          ...(error ? formStyles.inputError : {}),
        }}
        {...rest}
      />
    </Field>
  );
}

interface TextAreaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'name'> {
  label: string;
  name: string;
  error?: string;
  hint?: string;
}

export function TextArea({
  label,
  name,
  error,
  hint,
  required,
  ...rest
}: TextAreaProps) {
  return (
    <Field label={label} name={name} error={error} hint={hint} required={required}>
      <textarea
        id={name}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        style={{
          ...formStyles.input,
          ...formStyles.textarea,
          ...(error ? formStyles.inputError : {}),
        }}
        {...rest}
      />
    </Field>
  );
}

interface SelectFieldProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'name'> {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export function SelectField({
  label,
  name,
  error,
  hint,
  required,
  options,
  placeholder,
  ...rest
}: SelectFieldProps) {
  return (
    <Field label={label} name={name} error={error} hint={hint} required={required}>
      <select
        id={name}
        name={name}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        style={{
          ...formStyles.input,
          ...(error ? formStyles.inputError : {}),
        }}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

interface CheckboxFieldProps {
  name: string;
  checked: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  children: ReactNode;
  error?: string;
}

export function CheckboxField({
  name,
  checked,
  onChange,
  children,
  error,
}: CheckboxFieldProps) {
  return (
    <div style={formStyles.field}>
      <label htmlFor={name} style={formStyles.checkbox}>
        <input
          id={name}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          aria-invalid={error ? true : undefined}
          style={{ marginTop: '0.2rem', width: 18, height: 18 }}
        />
        <span>{children}</span>
      </label>
      {error && (
        <span style={formStyles.error} role="alert">
          <Icon name="alert" size={15} /> {error}
        </span>
      )}
    </div>
  );
}

export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div style={formStyles.honeypot} aria-hidden="true">
      <label htmlFor="website">Leave this field empty</label>
      <input
        id="website"
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}