import React, { useState } from 'react';
import {
  computeHairPlan,
  type BaseLength,
  type HairDensity,
  type HairGoal,
  type TargetLengthCm,
  type LifestylePref,
} from '@/data/hair-calculator-rules';

interface Props {
  tgHandle: string;
  cityPrep: string;
}

export default function HairPrecisionCalc({ tgHandle, cityPrep }: Props) {
  const [baseLength, setBaseLength] = useState<BaseLength>('shoulders');
  const [bluntCut, setBluntCut] = useState(false);
  const [density, setDensity] = useState<HairDensity>('medium');
  const [goal, setGoal] = useState<HairGoal>('length_and_volume');
  const [targetLength, setTargetLength] = useState<TargetLengthCm>(60);
  const [lifestyle, setLifestyle] = useState<LifestylePref>('high_ponytail_sport');

  const res = computeHairPlan(baseLength, bluntCut, density, goal, targetLength, lifestyle);
  const summaryText = `Расчёт наращивания волос (${cityPrep}): ${res.methodRu} | ${res.strandsRange} (${res.gramsRange}) | Длина ${targetLength} см | Срез: ${res.hairCostRange}, работа: ${res.laborCostRange}. Присылаю фото при дневном свете для подбора оттенка.`;
  const telegramHref = `https://t.me/${tgHandle}?text=${encodeURIComponent(summaryText)}`;

  const openBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking', { detail: { note: summaryText } }));
  };

  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div>
          <p className="overline">01 · Текущая длина и срез</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
            {([
              ['short_bob', 'Короткая 5–10 см / каре'],
              ['shoulders', 'До плеч'],
              ['shoulder_blades', 'До лопаток'],
              ['below_blades', 'Ниже лопаток'],
            ] as [BaseLength, string][]).map(([id, label]) => (
              <button key={id} type="button" className="chip" aria-pressed={baseLength === id} onClick={() => setBaseLength(id)}>
                {label}
              </button>
            ))}
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '44px', cursor: 'pointer' }}>
            <input type="checkbox" checked={bluntCut} onChange={(e) => setBluntCut(e.target.checked)} style={{ width: '20px', height: '20px', accentColor: 'var(--accent-bronze)' }} />
            <span>У меня плотный прямой срез (нужна дополнительная адаптация перехода)</span>
          </label>
        </div>

        <div>
          <p className="overline">02 · Густота своих волос</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {([['fine', 'Тонкие'], ['medium', 'Средние'], ['thick', 'Густые']] as [HairDensity, string][]).map(([id, label]) => (
              <button key={id} type="button" className="chip" aria-pressed={density === id} onClick={() => setDensity(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="overline">03 · Цель преображения</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {([
              ['temples_face', 'Загущение висков / зоны лица'],
              ['volume_only', 'Объём на свою длину'],
              ['length_and_volume', 'Длина + объём'],
              ['max_hollywood', 'Максимальная густота'],
            ] as [HairGoal, string][]).map(([id, label]) => (
              <button key={id} type="button" className="chip" aria-pressed={goal === id} onClick={() => setGoal(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="overline">04 · Желаемая длина (см)</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {([40, 50, 60, 70, 80] as TargetLengthCm[]).map((cm) => (
              <button key={cm} type="button" className="chip tabular" aria-pressed={targetLength === cm} onClick={() => setTargetLength(cm)}>
                {cm} см
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="overline">05 · Образ жизни и приоритет</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {([
              ['high_ponytail_sport', 'Высокие хвосты и спорт'],
              ['fast_no_heat', 'За 45–60 мин без нагрева'],
              ['sauna_scalp_masks', 'Баня/сауна и маски на корни'],
              ['master_choice', 'Положусь на диагностику мастера'],
            ] as [LifestylePref, string][]).map(([id, label]) => (
              <button key={id} type="button" className="chip" aria-pressed={lifestyle === id} onClick={() => setLifestyle(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card" aria-live="polite" style={{ position: 'sticky', top: '96px' }}>
        <p className="overline">Раздельная смета без скрытых доплат</p>
        <h3>{res.methodRu}</h3>
        <p style={{ color: 'var(--ink-secondary)', marginTop: 0 }}>{res.methodNoteRu}</p>

        <dl style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', padding: '16px', background: 'var(--bg-stone)', borderRadius: '8px', margin: '16px 0' }}>
          <div>
            <dt style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>Ориентир прядей</dt>
            <dd className="tabular" style={{ margin: 0, fontWeight: 700, fontSize: '1.1rem' }}>{res.strandsRange}</dd>
          </div>
          <div>
            <dt style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>Вес среза</dt>
            <dd className="tabular" style={{ margin: 0, fontWeight: 700, fontSize: '1.1rem' }}>{res.gramsRange}</dd>
          </div>
          <div>
            <dt style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>Донорский срез (на 1,5–3 года)</dt>
            <dd className="tabular" style={{ margin: 0, fontWeight: 700, color: 'var(--accent-bronze)' }}>{res.hairCostRange}</dd>
          </div>
          <div>
            <dt style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>Работа мастера</dt>
            <dd className="tabular" style={{ margin: 0, fontWeight: 700 }}>{res.laborCostRange}</dd>
          </div>
          <div>
            <dt style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>Время в кресле</dt>
            <dd style={{ margin: 0, fontWeight: 600 }}>{res.durationRu}</dd>
          </div>
          <div>
            <dt style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>Коррекция</dt>
            <dd style={{ margin: 0, fontWeight: 600 }}>{res.correctionIntervalRu}</dd>
          </div>
        </dl>

        {res.fineHairNotice && (
          <p style={{ fontSize: '0.88rem', color: 'var(--accent-status-open)', background: 'rgba(46,90,68,0.08)', padding: '10px 12px', borderRadius: '6px' }}>
            {res.fineHairNotice}
          </p>
        )}

        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '14px', marginTop: '14px', fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
          <strong>Онлайн-подбор оттенка при дневном свете:</strong> встаньте лицом к окну, сделайте 2 фото (корни и кончики со спины) и отправьте в Telegram — колорист пришлёт видео 2–3 подходящих славянских срезов из наличия за 2 часа.
        </div>

        <div className="btn-group" style={{ marginTop: '18px' }}>
          <a href={telegramHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Отправить фото колористу в Telegram
          </a>
          <button type="button" className="btn btn-secondary" onClick={openBooking}>
            Бесплатный очный подбор (20 мин)
          </button>
        </div>
      </div>
    </div>
  );
}
