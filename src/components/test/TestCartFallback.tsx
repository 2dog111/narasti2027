import React, { useEffect, useState } from 'react';
import type { BagItem } from './TestStorefrontApp';

const BAG_STORAGE_KEY = 'narasti_test_bag_v1';

interface Props {
  studioName: string;
  workingHours: string;
  tgHandle: string;
  legalEntity: string;
  testHomeHref: string;
}

export default function TestCartFallback({
  studioName,
  workingHours,
  tgHandle,
  legalEntity,
  testHomeHref,
}: Props) {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      if (saved) setBag(JSON.parse(saved));
    } catch {}
  }, []);

  const persist = (next: BagItem[]) => {
    setBag(next);
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const itemEffectivePrice = (i: BagItem) => (i.correctionPlan ? Math.round(i.price * 0.9) : i.price);
  const subtotal = bag.reduce((sum, i) => sum + itemEffectivePrice(i), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Введите номер телефона из 10+ цифр, чтобы подтвердить время визита.');
      return;
    }
    if (!consent) {
      setError('Отметьте согласие на обработку персональных данных (152-ФЗ).');
      return;
    }
    setError('');
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 350);
  };

  return (
    <div className="t-cart-grid">
      <div className="t-cart-card">
        <h2 style={{ fontSize: 'var(--type-h3)' }}>Выбранные процедуры ({bag.length})</h2>
        {bag.length === 0 ? (
          <div className="t-stack-sm">
            <p className="t-meta t-muted">
              Лист записи пуст. Вернитесь на витрину, чтобы выбрать процедуру и рассчитать смету.
            </p>
            <div>
              <a href={testHomeHref} className="t-btn t-btn-primary">
                Перейти к выбору процедур
              </a>
            </div>
          </div>
        ) : (
          bag.map((item) => {
            const effective = itemEffectivePrice(item);
            return (
              <div key={item.key} className="t-line-item">
                <div className="t-line-row">
                  <div>
                    <div className="t-meta" style={{ fontWeight: 600 }}>{item.skuTitle}</div>
                    <div className="t-micro t-muted">
                      {item.variantLabel} · {item.duration}
                      {item.correctionPlan ? ' · План коррекций (−10%)' : ''}
                    </div>
                  </div>
                  <strong className="t-tabular">{effective.toLocaleString('ru-RU')} ₽</strong>
                </div>
                <button
                  type="button"
                  className="t-remove-link"
                  onClick={() => persist(bag.filter((x) => x.key !== item.key))}
                >
                  Убрать
                </button>
              </div>
            );
          })
        )}
      </div>

      <div className="t-cart-card">
        <div className="t-subtotal-row">
          <span className="t-meta t-muted">Итоговая смета</span>
          <strong className="t-tabular" style={{ fontSize: '1.4rem' }}>
            {subtotal.toLocaleString('ru-RU')} ₽
          </strong>
        </div>

        {submitted ? (
          <div className="t-stack-sm">
            <p className="t-success">
              Заявка принята. Администратор {studioName} свяжется в рабочие часы ({workingHours}).
            </p>
            <a
              href={`https://t.me/${tgHandle}?text=${encodeURIComponent(`Здравствуйте! ${name || 'Гость'}, тел. ${phone}. Смета: ${subtotal.toLocaleString('ru-RU')} ₽`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="t-btn t-btn-primary t-btn-full"
            >
              Подтвердить в Telegram
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="t-stack-sm">
            <div className="t-field">
              <label htmlFor="c-name">Ваше имя</label>
              <input id="c-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Анна" />
            </div>
            <div className="t-field">
              <label htmlFor="c-phone">Телефон *</label>
              <input
                id="c-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 (918) 000-00-00"
              />
            </div>
            <label className="t-check-label">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>Согласна на обработку персональных данных ({legalEntity}, 152-ФЗ).</span>
            </label>
            {error && <p className="t-error" role="alert">{error}</p>}
            <button type="submit" className="t-btn t-btn-primary t-btn-full" disabled={loading} aria-busy={loading}>
              {loading ? (
                <>
                  <span className="t-spinner" aria-hidden="true" />
                  Оформление…
                </>
              ) : (
                'Подтвердить запись без предоплаты'
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
