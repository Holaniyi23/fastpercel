import { useState } from 'react';
import { Icon } from '@/components/common/Icon';
import { COLORS } from '@/theme/tokens';

export interface FaqItem {
  q: string;
  a: string;
}

/** Accessible accordion with smooth expand/collapse. */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            style={{ borderBottom: `1px solid ${COLORS.gray200}` }}
          >
            <h2>
              <button
                type="button"
                className="fp-accordion__trigger"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-trigger-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <span className="fp-accordion__chevron">
                  <Icon name="chevron-down" size={20} />
                </span>
              </button>
            </h2>
            <div
              className="fp-accordion__panel"
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-trigger-${i}`}
              style={{
                maxHeight: isOpen ? '500px' : '0px',
                opacity: isOpen ? 1 : 0,
              }}
            >
              <p style={{ color: COLORS.gray700, paddingBottom: '1.25rem' }}>
                {item.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}