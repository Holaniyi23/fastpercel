import { useEffect, useRef } from 'react';

interface TurnstileRenderOptions {
  sitekey: string;
  callback: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
}

interface TurnstileApi {
  render: (el: HTMLElement, opts: TurnstileRenderOptions) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const SCRIPT_FLAG = 'data-fp-turnstile';

interface TurnstileProps {
  siteKey: string;
  onToken: (token: string) => void;
  /** Bump this number to reset the widget (e.g. after a failed submit). */
  resetSignal?: number;
}

/**
 * Cloudflare Turnstile widget. Calls onToken with a fresh token on success and
 * with '' on expire/error. Submit is blocked by the parent until a token exists.
 */
export function Turnstile({ siteKey, onToken, resetSignal = 0 }: TurnstileProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetId = useRef<string | null>(null);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  useEffect(() => {
    if (!siteKey) return;
    let cancelled = false;

    const render = () => {
      if (cancelled || !containerRef.current || !window.turnstile) return;
      if (widgetId.current) return;
      widgetId.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        callback: (token: string) => onTokenRef.current(token),
        'expired-callback': () => onTokenRef.current(''),
        'error-callback': () => onTokenRef.current(''),
      });
    };

    if (window.turnstile) {
      render();
    } else {
      const existing = document.querySelector<HTMLScriptElement>(`script[${SCRIPT_FLAG}]`);
      if (existing) {
        existing.addEventListener('load', render);
      } else {
        const script = document.createElement('script');
        script.src = SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        script.setAttribute(SCRIPT_FLAG, '1');
        script.addEventListener('load', render);
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, [siteKey]);

  useEffect(() => {
    if (resetSignal > 0 && window.turnstile && widgetId.current) {
      window.turnstile.reset(widgetId.current);
      onTokenRef.current('');
    }
  }, [resetSignal]);

  if (!siteKey) {
    return (
      <p style={{ color: '#b7791f', fontSize: '0.875rem' }}>
        Verification is not configured. Set VITE_TURNSTILE_SITE_KEY to enable form
        submissions.
      </p>
    );
  }

  return <div ref={containerRef} aria-label="Human verification" />;
}