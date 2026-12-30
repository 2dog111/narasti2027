import React, { useState } from 'react';
import {
  computeLashMap,
  type EyeShape,
  type LidType,
  type LashDensity,
  type StyleMood,
} from '@/data/lash-mapper-rules';

interface Props {
  tgHandle: string;
}

const eyeShapes: { id: EyeShape; label: string }[] = [
  { id: 'almond', label: 'Миндалевидные' },
  { id: 'round', label: 'Округлые' },
  { id: 'narrow', label: 'Узкие / удлинённые' },
  { id: 'downturned', label: 'С опущенным внешним уголком' },
  { id: 'close_set', label: 'Близко посаженные' },
  { id: 'wide_set', label: 'Широко посаженные' },
];

const lidTypes: { id: LidType; label: string }[] = [
  { id: 'open', label: 'Открытое веко' },
  { id: 'hooded', label: 'Нависшее веко' },
  { id: 'asian_monolid', label: 'Азиатское веко / эпикантус' },
  { id: 'deep_set', label: 'Глубоко посаженные глаза' },
  { id: 'downward_lashes', label: 'Ресницы растут прямо или вниз' },
];

const densities: { id: LashDensity; label: string }[] = [
  { id: 'fine', label: 'Тонкие и деликатные' },
  { id: 'medium', label: 'Средние' },
  { id: 'dense', label: 'Плотные' },
];

const moods: { id: StyleMood; label: string }[] = [
  { id: 'old_money', label: 'Тихий Old Money' },
  { id: 'wet_look', label: 'Мокрый глянец (Wet Look)' },
  { id: 'kylie_wispy', label: 'Текстурные лучи Кайли' },
  { id: 'fox_arrow', label: 'Лиса / Стрелка' },
  { id: 'bitter_chocolate', label: 'Горький шоколад' },
];

export default function LashMapper5Zone({ tgHandle }: Props) {
  const [eyeShape, setEyeShape] = useState<EyeShape>('almond');
  const [lidType, setLidType] = useState<LidType>('open');
  const [density, setDensity] = useState<LashDensity>('medium');
  const [mood, setMood] = useState<StyleMood>('old_money');
  const [wantsLed, setWantsLed] = useState(false);

  const res = computeLashMap(eyeShape, lidType, density, mood, wantsLed);
  const zonesStr = res.zonesMm.join(' · ') + ' мм';
  const summaryText = `Моя 5-зонная карта взгляда: ${res.archetypeRu} | Силуэт: ${res.silhouetteRu} | Зоны: ${zonesStr} | Изгиб: ${res.curl} | Волокно: ${res.fiberDiameter} | LED: ${res.recommendLed ? 'Да' : 'Нет'}`;
  const telegramHref = `https://t.me/${tgHandle}?text=${encodeURIComponent(summaryText)}`;

  const openBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking', { detail: { note: summaryText } }));
  };

  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          Без регистрации · Мгновенный расчёт в браузере · Фото не загружаются
        </div>

        <div>
          <p className="overline">01 / 04 · Форма глаз</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {eyeShapes.map((item) => (
              <button
                key={item.id}
                type="button"
                className="chip"
                aria-pressed={eyeShape === item.id}
                onClick={() => setEyeShape(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="overline">02 / 04 · Особенность верхнего века и роста ресниц</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {lidTypes.map((item) => (
              <button
                key={item.id}
                type="button"
                className="chip"
                aria-pressed={lidType === item.id}
                onClick={() => setLidType(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="overline">03 / 04 · Плотность родных ресниц и желаемый образ</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
            {densities.map((item) => (
              <button
                key={item.id}
                type="button"
                className="chip"
                aria-pressed={density === item.id}
                onClick={() => setDensity(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {moods.map((item) => (
              <button
                key={item.id}
                type="button"
                className="chip"
                aria-pressed={mood === item.id}
                onClick={() => setMood(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="overline">04 / 04 · Чувствительность и планы после визита</p>
          <label style={{ display: 'flex', alignItems: 'center', gap: '12px', minHeight: '44px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={wantsLed}
              onChange={(e) => setWantsLed(e.target.checked)}
              style={{ width: '20px', height: '20px', accentColor: 'var(--accent-bronze)' }}
            />
            <span>Чувствительные глаза или нужен контакт с водой / перелёт через 2 часа (оценить LED)</span>
          </label>
        </div>
      </div>

      <div className="card" aria-live="polite" style={{ position: 'sticky', top: '96px', background: 'var(--bg-obsidian)', color: 'var(--ink-on-dark)' }}>
        <p className="overline" style={{ color: 'var(--accent-champagne)' }}>Персональная 5-зонная карта взгляда</p>
        <h3 style={{ color: 'var(--ink-on-dark)', marginBottom: '6px' }}>{res.archetypeRu}</h3>
        <p style={{ color: 'var(--ink-on-dark-muted)', marginTop: 0 }}>{res.silhouetteRu}</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', margin: '20px 0' }}>
          {['Внутр.', 'Радуж. 1', 'Зрачок', 'Радуж. 2', 'Внешн.'].map((label, idx) => (
            <div key={label} style={{ border: '1px solid var(--border-on-dark)', borderRadius: '6px', padding: '10px 6px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--ink-on-dark-muted)' }}>{label}</div>
              <div className="tabular" style={{ fontSize: '1.15rem', fontWeight: 600 }}>{res.zonesMm[idx]} мм</div>
            </div>
          ))}
        </div>

        <dl style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '0.92rem', margin: '0 0 16px' }}>
          <div>
            <dt style={{ color: 'var(--ink-on-dark-muted)' }}>Изгиб</dt>
            <dd style={{ margin: 0, fontWeight: 600 }}>{res.curl}</dd>
          </div>
          <div>
            <dt style={{ color: 'var(--ink-on-dark-muted)' }}>Волокно</dt>
            <dd style={{ margin: 0, fontWeight: 600 }}>{res.fiberDiameter}</dd>
          </div>
          <div>
            <dt style={{ color: 'var(--ink-on-dark-muted)' }}>Оттенок</dt>
            <dd style={{ margin: 0, fontWeight: 600 }}>{res.colorTone}</dd>
          </div>
          <div>
            <dt style={{ color: 'var(--ink-on-dark-muted)' }}>LED-полимеризация</dt>
            <dd style={{ margin: 0, fontWeight: 600 }}>{res.recommendLed ? 'Рекомендована (+700 ₽)' : 'Классический клей'}</dd>
          </div>
        </dl>

        <p style={{ fontSize: '0.92rem', color: 'var(--ink-on-dark-muted)', borderTop: '1px solid var(--border-on-dark)', paddingTop: '12px' }}>
          {res.architectNoteRu}
        </p>

        {res.ledSafetyNotice && (
          <p style={{ fontSize: '0.86rem', color: 'var(--accent-champagne)', background: 'rgba(201,174,140,0.1)', padding: '10px 12px', borderRadius: '6px' }}>
            {res.ledSafetyNotice}
          </p>
        )}

        <div className="btn-group" style={{ marginTop: '20px' }}>
          <button type="button" className="btn btn-primary" onClick={openBooking}>
            Закрепить карту в онлайн-записи
          </button>
          <a href={telegramHref} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ color: 'var(--ink-on-dark)', borderColor: 'var(--border-on-dark)' }}>
            Отправить в Telegram
          </a>
        </div>
      </div>
    </div>
  );
}
