import React, { useState } from 'react';
import { portfolioCases } from '@/data/portfolio-cases';

const filters = [
  { id: 'all', label: 'Все работы (8)' },
  { id: 'nails', label: 'Ногти' },
  { id: 'lashes', label: 'Ресницы' },
  { id: 'hair', label: 'Волосы' },
  { id: 'hooded', label: 'Нависшее веко' },
  { id: 'fine_hair', label: 'Тонкие волосы' },
  { id: 'combo', label: 'В 4 руки' },
];

export default function PortfolioFilter() {
  const [active, setActive] = useState('all');
  const visible = portfolioCases.filter((c) => c.tags.includes(active));

  const bookCase = (note: string) => {
    window.dispatchEvent(new CustomEvent('open-booking', { detail: { note } }));
  };

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }} role="group" aria-label="Фильтр портфолио">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className="chip"
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid-3">
        {visible.map((c) => (
          <article key={c.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
            <div>
              <p className="overline" style={{ marginBottom: '8px' }}>{c.badge}</p>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '10px' }}>{c.title}</h3>
              <p style={{ margin: '0 0 8px', fontSize: '0.94rem' }}>
                <strong>Запрос:</strong> {c.request}
              </p>
              <p style={{ margin: '0 0 8px', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                <strong>Протокол:</strong> {c.protocol}
              </p>
              <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent-status-open)' }}>
                {c.result}
              </p>
            </div>
            <button type="button" className="btn btn-secondary" onClick={() => bookCase(c.ctaNote)}>
              {c.ctaLabel}
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
