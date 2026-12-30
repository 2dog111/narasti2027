import React, { useState } from 'react';

const lashOptions = [
  { id: 'classic', label: 'Тихая классика 1D / Old Money', mins: 90, price: 3200 },
  { id: '2d', label: 'Воздушный баланс 1.5D–2D', mins: 110, price: 3800 },
  { id: 'wet', label: 'Мокрый эффект / Лучи Кайли', mins: 120, price: 4300 },
];

const hairOptions = [
  { id: 'diag', label: 'Бесплатная диагностика и подбор славянского среза', mins: 20, savedMins: 20, priceLabel: '0 ₽' },
  { id: 'biotapes', label: 'Королевские / ультратонкие биоленты', mins: 60, savedMins: 60, priceLabel: 'от 10 000 ₽' },
  { id: 'removal', label: 'Снятие / подготовка волос и уходовый ритуал', mins: 60, savedMins: 60, priceLabel: 'от 3 500 ₽' },
  { id: 'capsules', label: 'Итальянские микрокапсулы (параллельный старт)', mins: 180, savedMins: 120, priceLabel: 'от 12 000 ₽' },
];

export default function Combo4HandsBuilder() {
  const [lashId, setLashId] = useState(lashOptions[1].id);
  const [hairId, setHairId] = useState(hairOptions[1].id);

  const lash = lashOptions.find((o) => o.id === lashId) ?? lashOptions[0];
  const hair = hairOptions.find((o) => o.id === hairId) ?? hairOptions[0];

  const totalMins = Math.max(lash.mins, hair.mins) + (hair.id === 'capsules' ? 30 : 0);
  const hours = Math.floor(totalMins / 60);
  const remMins = totalMins % 60;

  const note = `Комбо «Образ в 4 руки»: ${lash.label} + ${hair.label} (экономия ~${hair.savedMins} мин, доплата за 4 руки 0 ₽)`;

  const openBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking', { detail: { note } }));
  };

  return (
    <div className="card">
      <div className="grid-2">
        <div>
          <p className="overline">Шаг 1 · Ритуал для ресниц</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {lashOptions.map((o) => (
              <button
                key={o.id}
                type="button"
                className="chip"
                style={{ justifyContent: 'space-between', width: '100%', borderRadius: '8px' }}
                aria-pressed={lashId === o.id}
                onClick={() => setLashId(o.id)}
              >
                <span>{o.label}</span>
                <span className="tabular">{o.mins} мин · {o.price.toLocaleString('ru-RU')} ₽</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="overline">Шаг 2 · Параллельная услуга для волос</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {hairOptions.map((o) => (
              <button
                key={o.id}
                type="button"
                className="chip"
                style={{ justifyContent: 'space-between', width: '100%', borderRadius: '8px' }}
                aria-pressed={hairId === o.id}
                onClick={() => setHairId(o.id)}
              >
                <span>{o.label}</span>
                <span className="tabular">{o.priceLabel}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        aria-live="polite"
        style={{
          marginTop: '24px',
          padding: '20px',
          background: 'var(--bg-stone)',
          borderRadius: '8px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div className="tabular">
          <strong>Итого в кресле:</strong> {hours} ч {remMins > 0 ? `${remMins} мин` : ''} ·{' '}
          <strong>Вы экономите:</strong> до {hair.savedMins} мин ·{' '}
          <strong>Доплата за 4 руки:</strong> 0 ₽
        </div>
        <button type="button" className="btn btn-primary" onClick={openBooking}>
          Забронировать визит в 4 руки
        </button>
      </div>
    </div>
  );
}
