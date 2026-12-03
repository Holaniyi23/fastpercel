import { useState } from 'react';
import { Icon } from './Icon';
import { COLORS } from '@/theme/tokens';

interface CopyButtonProps {
  value: string;
  label?: string;
}

/** Copies a value to the clipboard with inline "Copied" feedback. */
export function CopyButton({ value, label = 'Copy' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={`${label} ${value}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem',
        background: 'transparent',
        border: 'none',
        color: COLORS.orange600,
        cursor: 'pointer',
        fontWeight: 700,
        fontSize: '0.875rem',
        padding: 0,
      }}
    >
      <Icon name={copied ? 'check' : 'file'} size={16} />
      {copied ? 'Copied' : label}
    </button>
  );
}