import React, { useEffect, useState } from 'react';

interface Variant {
  id: string;
  label: string;
  price: number;
  unitNote: string;
  duration: string;
}

interface SkuItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  warranty: string;
  variants: Variant[];
}

interface SelectedItem {
  key: string;
  skuTitle: string;
  variantLabel: string;
  price: number;
  duration: string;
}

interface Props {
  studioName: string;
  workingHours: string;
  tgHandle: string;
  legalEntity: string;
  assets: {
    hero: string;
    lashes: string;
    hair: string;
  };
}

export default function TestStorefrontApp({
  studioName,
  workingHours,
  tgHandle,
  legalEntity,
  assets,
}: Props) {
  const skus: SkuItem[] = [
    {
      id: 'nails',
      category: 'Ногти · Верхние формы',
      title: 'Тонкое наращивание ногтей на жёсткий гель',
      summary: 'Чёткая архитектура без толстого торца и отслоек. Носка 3–4 недели.',
      image: assets.hero,
      imageAlt: 'Тонкое наращивание ногтей и ухоженный образ в кабинете Краснодара',
      warranty: 'Гарантия 7 дней · Сухожар ГП-10 при вас',
      variants: [
        { id: 'nails-s', label: 'Длина S–M (до 3)', price: 2800, unitNote: '700 ₽ / нед носки', duration: '1,5 ч' },
        { id: 'nails-l', label: 'Длина L + дизайн', price: 3400, unitNote: '850 ₽ / нед носки', duration: '2 ч' },
        { id: 'nails-corr', label: 'Коррекция + укрепление', price: 2400, unitNote: '600 ₽ / нед носки', duration: '1,5 ч' },
      ],
    },
    {
      id: 'lashes',
      category: 'Ресницы · 5-зонная карта',
      title: 'Архитектурное наращивание ресниц (включая LED)',
      summary: 'Подбор изгиба под посадку глаз без тяжести и склеек. Носка 4–5 недель.',
      image: assets.lashes,
      imageAlt: 'Макро-результат архитектурного наращивания ресниц',
      warranty: 'Гарантия 7 дней · Без испарений (LED-опция)',
      variants: [
        { id: 'lash-1d', label: 'Тихая классика 1D', price: 3200, unitNote: '640 ₽ / нед носки', duration: '1,5 ч' },
        { id: 'lash-2d', label: 'Объём 2D / Мокрый', price: 3600, unitNote: '720 ₽ / нед носки', duration: '2 ч' },
        { id: 'lash-led', label: 'LED-наращивание', price: 4100, unitNote: '820 ₽ / нед носки', duration: '1,5 ч' },
      ],
    },
    {
      id: 'hair',
      category: 'Волосы · Double Drawn',
      title: 'Наращивание славянских волос с раздельной сметой',
      summary: 'Цена разделена: донорский срез (служит 1,5–3 года) и фиксированная работа мастера.',
      image: assets.hair,
      imageAlt: 'Славянские волосы Double Drawn для микрокапсульного наращивания',
      warranty: 'Бесплатный подбор среза · Без скрытых доплат за граммы',
      variants: [
        { id: 'hair-vol', label: 'Объём (80–100 г · работа)', price: 10000, unitNote: 'от 100 ₽ / капсула', duration: '2,5 ч' },
        { id: 'hair-len', label: 'Длина (110–150 г · работа)', price: 13000, unitNote: 'от 95 ₽ / капсула', duration: '3 ч' },
        { id: 'hair-bio', label: 'Биоленты (работа)', price: 11500, unitNote: 'быстрое снятие', duration: '2 ч' },
      ],
    },
    {
      id: 'combo',
      category: 'Комбо в 4 руки',
      title: 'Ногти + Ресницы за один визит',
      summary: 'Два мастера работают синхронно в ортопедическом кресле. Экономия 1,5 часа.',
      image: assets.hero,
      imageAlt: 'Синхронная процедура в 4 руки в тихом кабинете',
      warranty: 'Гарантия 7 дней на обе зоны · Фиксация цены до старта',
      variants: [
        { id: 'combo-base', label: 'Ногти S–M + Ресницы 1D', price: 5600, unitNote: 'выгода 400 ₽ + 1,5 ч', duration: '2 ч' },
        { id: 'combo-led', label: 'Ногти S–M + LED-ресницы', price: 6400, unitNote: 'выгода 500 ₽ + 1,5 ч', duration: '2 ч' },
      ],
    },
  ];

  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({
    nails: 'nails-s',
    lashes: 'lash-1d',
    hair: 'hair-vol',
    combo: 'combo-base',
  });
  const [bag, setBag] = useState<SelectedItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onOpen = () => setDrawerOpen(true);
    window.addEventListener('open-test-drawer', onOpen);
    return () => window.removeEventListener('open-test-drawer', onOpen);
  }, []);

  useEffect(() => {
    const badge = document.getElementById('test-drawer-count');
    if (badge) badge.textContent = bag.length > 0 ? ` (${bag.length})` : '';
  }, [bag]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const addToBag = (sku: SkuItem) => {
    const vId = selectedVariants[sku.id] || sku.variants[0].id;
    const v = sku.variants.find((item) => item.id === vId) || sku.variants[0];
    const key = `${sku.id}:${v.id}`;
    setBag((prev) => {
      if (prev.some((i) => i.key === key)) return prev;
      return [...prev, { key, skuTitle: sku.title, variantLabel: v.label, price: v.price, duration: v.duration }];
    });
    setSubmitted(false);
    setError('');
    setDrawerOpen(true);
  };

  const removeFromBag = (key: string) => {
    setBag((prev) => prev.filter((i) => i.key !== key));
  };

  const addUpsellCare = () => {
    const key = 'upsell:care-kit';
    setBag((prev) =>
      prev.some((i) => i.key === key)
        ? prev
        : [...prev, { key, skuTitle: 'Домашний набор ухода (щёточка + памятка)', variantLabel: 'К визиту', price: 0, duration: 'в подарок' }]
    );
  };

  const subtotal = bag.reduce((sum, i) => sum + i.price, 0);
  const comboThreshold = 5500;
  const remaining = Math.max(0, comboThreshold - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / comboThreshold) * 100));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Введите номер телефона из 10+ цифр, чтобы администратор подтвердил время визита.');
      return;
    }
    if (!consent) {
      setError('Отметьте согласие на обработку персональных данных (152-ФЗ).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const summaryText = bag.map((i) => `${i.skuTitle} (${i.variantLabel} — ${i.price.toLocaleString('ru-RU')} ₽)`).join('; ');

  return (
    <>
      <div className="t-sku-grid">
        {skus.map((sku) => {
          const activeId = selectedVariants[sku.id] || sku.variants[0].id;
          const activeVariant = sku.variants.find((v) => v.id === activeId) || sku.variants[0];

          return (
            <article key={sku.id} className="t-sku-card">
              <div style={{ display: 'grid', gap: '14px' }}>
                <figure className="t-sku-media">
                  <img src={sku.image} alt={sku.imageAlt} width="800" height="500" loading="lazy" />
                </figure>

                <div>
                  <p className="t-eyebrow" style={{ marginBottom: '6px' }}>{sku.category}</p>
                  <h3>{sku.title}</h3>
                  <p style={{ marginTop: '8px', color: 'var(--color-ink-muted)', fontSize: 'var(--type-meta)' }}>
                    {sku.summary}
                  </p>
                </div>

                <div className="t-sku-meta">
                  <span className="t-sku-price">{activeVariant.price.toLocaleString('ru-RU')} ₽</span>
                  <span className="t-sku-unit">
                    {activeVariant.unitNote} · {activeVariant.duration}
                  </span>
                </div>

                <div className="t-variant-group" role="group" aria-label={`Варианты: ${sku.title}`}>
                  {sku.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      className="t-variant-tile"
                      aria-pressed={activeVariant.id === v.id}
                      onClick={() => setSelectedVariants((prev) => ({ ...prev, [sku.id]: v.id }))}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gap: '12px' }}>
                <button
                  type="button"
                  className="t-btn t-btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => addToBag(sku)}
                >
                  Выбрать процедуру — {activeVariant.price.toLocaleString('ru-RU')} ₽
                </button>
                <div className="t-clarity-strip">
                  <span>{sku.warranty}</span>
                  <span>Без предоплаты · Отмена или перенос за 12 часов</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Pre-mounted 5-Zone Slide-Out Booking Drawer */}
      <div
        className={`t-drawer-backdrop ${drawerOpen ? 'is-open' : ''}`}
        aria-hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />

      <aside
        className={`t-drawer ${drawerOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Лист записи"
        aria-hidden={!drawerOpen}
      >
        {/* Zone 1: Header + Dynamic Progress Bar */}
        <div className="t-drawer-head">
          <h3 className="t-tabular">Лист записи ({bag.length})</h3>
          <button
            type="button"
            className="t-btn t-btn-ghost"
            aria-label="Закрыть лист записи"
            onClick={() => setDrawerOpen(false)}
          >
            Закрыть
          </button>
        </div>

        <div className="t-progress-zone">
          {remaining > 0 ? (
            <span className="t-tabular">
              До приоритетного окна в 4 руки осталось <strong>{remaining.toLocaleString('ru-RU')} ₽</strong>
            </span>
          ) : (
            <span style={{ color: 'var(--color-status-success)', fontWeight: 600 }}>
              Приоритетное окно в 4 руки и бесплатный подбор ухода открыты
            </span>
          )}
          <div className="t-progress-track">
            <div
              className={`t-progress-fill ${remaining === 0 ? 'is-done' : ''}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Zone 2 & 4: Line Items + Subordinate Upsell */}
        <div className="t-drawer-body">
          {bag.length === 0 ? (
            <div style={{ display: 'grid', gap: '12px' }}>
              <p style={{ color: 'var(--color-ink-muted)', fontSize: 'var(--type-meta)' }}>
                Пока не выбрана ни одна процедура. Добавьте базовый вариант одним нажатием:
              </p>
              <button type="button" className="t-btn t-btn-ghost" onClick={() => addToBag(skus[0])}>
                + Ногти на верхние формы — 2 800 ₽
              </button>
              <button type="button" className="t-btn t-btn-ghost" onClick={() => addToBag(skus[1])}>
                + Тихая классика 1D — 3 200 ₽
              </button>
            </div>
          ) : (
            bag.map((item) => (
              <div key={item.key} className="t-line-item">
                <div>
                  <div style={{ fontWeight: 600, fontSize: 'var(--type-meta)' }}>{item.skuTitle}</div>
                  <div style={{ fontSize: 'var(--type-micro)', color: 'var(--color-ink-muted)', marginTop: '4px' }}>
                    {item.variantLabel} · {item.duration}
                  </div>
                  <button type="button" className="t-remove-link" onClick={() => removeFromBag(item.key)}>
                    Убрать
                  </button>
                </div>
                <div className="t-tabular" style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                  {item.price === 0 ? '0 ₽' : `${item.price.toLocaleString('ru-RU')} ₽`}
                </div>
              </div>
            ))
          )}

          <div className="t-upsell-zone">
            <div style={{ fontSize: 'var(--type-meta)', fontWeight: 600 }}>Дополнить визит</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: 'var(--type-micro)', color: 'var(--color-ink-muted)' }}>
                Набор домашнего ухода после процедуры (0 ₽)
              </span>
              <button type="button" className="t-btn t-btn-ghost" onClick={addUpsellCare}>
                + Добавить
              </button>
            </div>
          </div>
        </div>

        {/* Zone 5: Sticky Bottom Checkout Footer */}
        <div className="t-drawer-footer">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: 'var(--type-meta)', color: 'var(--color-ink-muted)' }}>Итоговая смета</span>
            <strong className="t-tabular" style={{ fontSize: '1.25rem' }}>
              {subtotal.toLocaleString('ru-RU')} ₽
            </strong>
          </div>

          {submitted ? (
            <div style={{ display: 'grid', gap: '10px' }}>
              <p style={{ fontSize: 'var(--type-meta)', color: 'var(--color-status-success)', fontWeight: 600 }}>
                Заявка сформирована. Администратор {studioName} свяжется в рабочие часы ({workingHours}).
              </p>
              <a
                href={`https://t.me/${tgHandle}?text=${encodeURIComponent(`Здравствуйте! ${name || 'Гость'}, тел. ${phone}. Выбрано: ${summaryText || 'Консультация'}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="t-btn t-btn-primary"
              >
                Подтвердить время в Telegram
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px' }}>
              <div className="t-field">
                <label htmlFor="t-name">Ваше имя</label>
                <input
                  id="t-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Например, Анна"
                />
              </div>
              <div className="t-field">
                <label htmlFor="t-phone">Телефон для подтверждения *</label>
                <input
                  id="t-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (918) 000-00-00"
                />
              </div>
              <label style={{ display: 'flex', gap: '8px', fontSize: 'var(--type-micro)', color: 'var(--color-ink-muted)', cursor: 'pointer' }}>
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>Согласна на обработку персональных данных ({legalEntity}, 152-ФЗ).</span>
              </label>
              {error && <p className="t-error" role="alert">{error}</p>}
              <button type="submit" className="t-btn t-btn-primary" style={{ width: '100%' }}>
                Записаться без предоплаты
              </button>
            </form>
          )}
        </div>
      </aside>
    </>
  );
}
