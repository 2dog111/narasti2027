import React, { useEffect, useState } from 'react';

interface Variant {
  id: string;
  label: string;
  price: number;
  unitNote: string;
  duration: string;
  soldOut?: boolean;
}

interface GallerySlide {
  slot: string;
  src: string;
  alt: string;
}

interface SkuItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  warranty: string;
  replenishable: boolean;
  slides: GallerySlide[];
  variants: Variant[];
}

export interface BagItem {
  key: string;
  skuTitle: string;
  variantLabel: string;
  price: number;
  duration: string;
  replenishable: boolean;
  correctionPlan: boolean;
}

interface Props {
  studioName: string;
  workingHours: string;
  tgHandle: string;
  legalEntity: string;
  cartHref: string;
  assets: {
    hero: string;
    lashes: string;
    hair: string;
    park: string;
  };
}

const BAG_STORAGE_KEY = 'narasti_test_bag_v1';
const WISH_STORAGE_KEY = 'narasti_test_wish_v1';

export default function TestStorefrontApp({
  studioName,
  workingHours,
  tgHandle,
  legalEntity,
  cartHref,
  assets,
}: Props) {
  const skus: SkuItem[] = [
    {
      id: 'nails',
      category: 'Ногти · Верхние формы',
      title: 'Тонкое наращивание ногтей на жёсткий гель',
      summary: 'Чёткая архитектура без толстого торца и отслоек. Носка 3–4 недели.',
      warranty: 'Гарантия 7 дней · Сухожар ГП-10 при вас',
      replenishable: true,
      slides: [
        { slot: 'Результат', src: assets.hero, alt: 'Тонкое наращивание ногтей и ухоженный образ' },
        { slot: 'Вблизи', src: assets.lashes, alt: 'Детализация работы и чистоты линии' },
        { slot: 'Ритуал', src: assets.park, alt: 'Образ для прогулки и событий Краснодара' },
      ],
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
      warranty: 'Гарантия 7 дней · Без испарений (LED-опция)',
      replenishable: true,
      slides: [
        { slot: 'Вблизи', src: assets.lashes, alt: 'Макро-результат архитектурного наращивания ресниц' },
        { slot: 'Результат', src: assets.hero, alt: 'Общий масштаб и посадка взгляда' },
        { slot: 'Ритуал', src: assets.park, alt: 'Готовность к морю и прогулкам через 2 часа (LED)' },
      ],
      variants: [
        { id: 'lash-1d', label: 'Тихая классика 1D', price: 3200, unitNote: '640 ₽ / нед носки', duration: '1,5 ч' },
        { id: 'lash-2d', label: 'Объём 2D / Мокрый', price: 3600, unitNote: '720 ₽ / нед носки', duration: '2 ч' },
        { id: 'lash-led', label: 'LED-наращивание', price: 4100, unitNote: '820 ₽ / нед носки', duration: '1,5 ч' },
        { id: 'lash-today', label: 'Окно сегодня (занято)', price: 4100, unitNote: 'лист ожидания', duration: '1,5 ч', soldOut: true },
      ],
    },
    {
      id: 'hair',
      category: 'Волосы · Double Drawn',
      title: 'Наращивание славянских волос с раздельной сметой',
      summary: 'Цена разделена: донорский срез (служит 1,5–3 года) и фиксированная работа мастера.',
      warranty: 'Бесплатный подбор среза · Без скрытых доплат за граммы',
      replenishable: true,
      slides: [
        { slot: 'Срез вблизи', src: assets.hair, alt: 'Славянские волосы Double Drawn в руках мастера' },
        { slot: 'Результат', src: assets.hero, alt: 'Естественная длина и переход славянских волос' },
        { slot: 'Ритуал', src: assets.park, alt: 'Свобода укладки в любую погоду Краснодара' },
      ],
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
      warranty: 'Гарантия 7 дней на обе зоны · Фиксация цены до старта',
      replenishable: true,
      slides: [
        { slot: 'Результат', src: assets.hero, alt: 'Синхронная процедура в 4 руки в тихом кабинете' },
        { slot: 'Ресницы', src: assets.lashes, alt: 'Точность проработки ресниц в комбо' },
        { slot: 'Ритуал', src: assets.park, alt: 'Полный образ к мероприятию за 2 часа' },
      ],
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
  const [activeSlide, setActiveSlide] = useState<Record<string, number>>({});
  const [waitlistSku, setWaitlistSku] = useState<string | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [hydrated, setHydrated] = useState(false);

  // Hydrate synchronized state from localStorage
  useEffect(() => {
    try {
      const savedBag = localStorage.getItem(BAG_STORAGE_KEY);
      if (savedBag) setBag(JSON.parse(savedBag));
      const savedWish = localStorage.getItem(WISH_STORAGE_KEY);
      if (savedWish) setWishlist(JSON.parse(savedWish));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      try {
        localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
      } catch {}
    }
    const badge = document.getElementById('test-drawer-count');
    if (badge) badge.textContent = bag.length > 0 ? ` (${bag.length})` : '';
  }, [bag, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, hydrated]);

  useEffect(() => {
    const onOpen = () => setDrawerOpen(true);
    window.addEventListener('open-test-drawer', onOpen);
    return () => window.removeEventListener('open-test-drawer', onOpen);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  const toggleWishlist = (skuId: string) => {
    setWishlist((prev) => (prev.includes(skuId) ? prev.filter((id) => id !== skuId) : [...prev, skuId]));
  };

  const addToBag = (sku: SkuItem) => {
    const vId = selectedVariants[sku.id] || sku.variants[0].id;
    const v = sku.variants.find((item) => item.id === vId && !item.soldOut) || sku.variants[0];
    const key = `${sku.id}:${v.id}`;
    setBag((prev) => {
      if (prev.some((i) => i.key === key)) return prev;
      return [
        ...prev,
        {
          key,
          skuTitle: sku.title,
          variantLabel: v.label,
          price: v.price,
          duration: v.duration,
          replenishable: sku.replenishable,
          correctionPlan: false,
        },
      ];
    });
    setSubmitted(false);
    setError('');
    setDrawerOpen(true);
  };

  const removeFromBag = (key: string) => {
    setBag((prev) => prev.filter((i) => i.key !== key));
  };

  const toggleCorrectionPlan = (key: string) => {
    setBag((prev) =>
      prev.map((item) => (item.key === key ? { ...item, correctionPlan: !item.correctionPlan } : item))
    );
  };

  const addUpsellCare = () => {
    const key = 'upsell:care-kit';
    setBag((prev) =>
      prev.some((i) => i.key === key)
        ? prev
        : [
            ...prev,
            {
              key,
              skuTitle: 'Домашний набор ухода (щёточка + памятка)',
              variantLabel: 'К визиту',
              price: 0,
              duration: 'в подарок',
              replenishable: false,
              correctionPlan: false,
            },
          ]
    );
  };

  const itemEffectivePrice = (i: BagItem) => (i.correctionPlan ? Math.round(i.price * 0.9) : i.price);
  const subtotal = bag.reduce((sum, i) => sum + itemEffectivePrice(i), 0);
  const totalSavings = bag.reduce((sum, i) => sum + (i.price - itemEffectivePrice(i)), 0);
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
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 350);
  };

  const summaryText = bag
    .map(
      (i) =>
        `${i.skuTitle} (${i.variantLabel}${i.correctionPlan ? ', план коррекций −10%' : ''} — ${itemEffectivePrice(i).toLocaleString('ru-RU')} ₽)`
    )
    .join('; ');

  return (
    <>
      <div className="t-sku-grid">
        {skus.map((sku) => {
          const activeId = selectedVariants[sku.id] || sku.variants[0].id;
          const activeVariant = sku.variants.find((v) => v.id === activeId) || sku.variants[0];
          const slideIdx = activeSlide[sku.id] || 0;
          const currentSlide = sku.slides[slideIdx] || sku.slides[0];
          const isSaved = wishlist.includes(sku.id);

          return (
            <article key={sku.id} className="t-sku-card">
              <div className="t-stack-md">
                <div className="t-stack-sm">
                  <figure className="t-sku-media">
                    <img src={currentSlide.src} alt={currentSlide.alt} width="800" height="500" loading="lazy" />
                    <span className="t-sku-slot-tag">{currentSlide.slot}</span>
                  </figure>
                  <div className="t-sku-thumbs" role="group" aria-label={`Ракурсы: ${sku.title}`}>
                    {sku.slides.map((sl, idx) => (
                      <button
                        key={sl.slot}
                        type="button"
                        className="t-thumb-btn"
                        aria-pressed={slideIdx === idx}
                        onClick={() => setActiveSlide((prev) => ({ ...prev, [sku.id]: idx }))}
                      >
                        {sl.slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="t-sku-top-row">
                  <div>
                    <p className="t-eyebrow" style={{ marginBottom: '6px' }}>{sku.category}</p>
                    <h3>{sku.title}</h3>
                  </div>
                  <button
                    type="button"
                    className="t-save-btn"
                    aria-pressed={isSaved}
                    aria-label={isSaved ? 'Убрать из сохранённых' : 'Сохранить процедуру'}
                    onClick={() => toggleWishlist(sku.id)}
                  >
                    {isSaved ? '★ Сохранено' : '☆ Сохранить'}
                  </button>
                </div>

                <p className="t-meta t-muted">{sku.summary}</p>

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
                      aria-pressed={!v.soldOut && activeVariant.id === v.id}
                      aria-disabled={v.soldOut ? 'true' : undefined}
                      onClick={() => {
                        if (v.soldOut) {
                          setWaitlistSku(sku.id);
                          return;
                        }
                        setWaitlistSku(null);
                        setSelectedVariants((prev) => ({ ...prev, [sku.id]: v.id }));
                      }}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>

                {waitlistSku === sku.id && (
                  <div className="t-waitlist-note" role="status">
                    Все окна на сегодня заняты. Оставьте заявку в листе записи с пометкой «Лист ожидания» — сообщим в
                    Telegram, если освободится время.
                  </div>
                )}
              </div>

              <div className="t-stack-sm">
                <button
                  type="button"
                  className="t-btn t-btn-primary t-btn-full"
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

      {/* Slim Sticky Mobile Bottom Bar (< 768px) */}
      <div className="t-mobile-bar">
        <div>
          <div className="t-micro t-muted">Лист записи ({bag.length})</div>
          <div className="t-tabular" style={{ fontWeight: 700 }}>
            {subtotal.toLocaleString('ru-RU')} ₽
          </div>
        </div>
        <button type="button" className="t-btn t-btn-primary" onClick={() => setDrawerOpen(true)}>
          Открыть запись
        </button>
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
            <span className="t-success">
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

        {/* Zone 2, 3 & 4: Line Items, Inline Correction-Plan Upgrade, Subordinate Upsell */}
        <div className="t-drawer-body">
          {bag.length === 0 ? (
            <div className="t-stack-sm">
              <p className="t-meta t-muted">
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
            bag.map((item) => {
              const effective = itemEffectivePrice(item);
              const saving = Math.round(item.price * 0.1);
              return (
                <div key={item.key} className="t-line-item">
                  <div className="t-line-row">
                    <div>
                      <div className="t-meta" style={{ fontWeight: 600 }}>{item.skuTitle}</div>
                      <div className="t-micro t-muted">
                        {item.variantLabel} · {item.duration}
                      </div>
                    </div>
                    <div className="t-tabular" style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                      {effective === 0 ? '0 ₽' : `${effective.toLocaleString('ru-RU')} ₽`}
                    </div>
                  </div>

                  {/* Zone 3: Inline One-Click Correction Plan Upgrade */}
                  {item.replenishable && item.price > 0 && (
                    <button
                      type="button"
                      className="t-sub-toggle t-tabular"
                      aria-pressed={item.correctionPlan}
                      onClick={() => toggleCorrectionPlan(item.key)}
                    >
                      <span>
                        {item.correctionPlan
                          ? '✓ План коррекций (раз в 3–4 нед · −10%)'
                          : `План коррекций раз в 3–4 нед (−${saving.toLocaleString('ru-RU')} ₽)`}
                      </span>
                      <span>{item.correctionPlan ? `−${saving.toLocaleString('ru-RU')} ₽` : 'Включить'}</span>
                    </button>
                  )}

                  <button type="button" className="t-remove-link" onClick={() => removeFromBag(item.key)}>
                    Убрать
                  </button>
                </div>
              );
            })
          )}

          {/* Zone 4: Subordinate Cross-Sell */}
          <div className="t-upsell-zone">
            <div className="t-meta" style={{ fontWeight: 600 }}>Дополнить визит</div>
            <div className="t-upsell-row">
              <span className="t-micro t-muted">Набор домашнего ухода после процедуры (0 ₽)</span>
              <button type="button" className="t-btn t-btn-ghost" onClick={addUpsellCare}>
                + Добавить
              </button>
            </div>
          </div>
        </div>

        {/* Zone 5: Sticky Bottom Checkout Footer */}
        <div className="t-drawer-footer">
          <div className="t-subtotal-row">
            <span className="t-meta t-muted">
              Итоговая смета{totalSavings > 0 ? ` (выгода ${totalSavings.toLocaleString('ru-RU')} ₽)` : ''}
            </span>
            <strong className="t-tabular" style={{ fontSize: '1.2rem' }}>
              {subtotal.toLocaleString('ru-RU')} ₽
            </strong>
          </div>

          <div className="t-subtotal-row">
            <button
              type="button"
              className="t-remove-link"
              onClick={() => setNoteOpen((v) => !v)}
            >
              {noteOpen ? 'Скрыть комментарий / подарочную пометку' : '+ Комментарий к визиту или сертификату'}
            </button>
            <a href={cartHref} className="t-micro t-muted" style={{ textDecoration: 'underline' }}>
              Открыть полный лист
            </a>
          </div>

          {noteOpen && (
            <div className="t-field">
              <label htmlFor="t-gift-note">Пожелание по времени или подарочная подпись</label>
              <textarea
                id="t-gift-note"
                rows={2}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Например: удобнее после 18:00 или оформить подарочный сертификат"
              />
            </div>
          )}

          {submitted ? (
            <div className="t-stack-sm">
              <p className="t-success">
                Заявка сформирована. Администратор {studioName} свяжется в рабочие часы ({workingHours}).
              </p>
              <a
                href={`https://t.me/${tgHandle}?text=${encodeURIComponent(`Здравствуйте! ${name || 'Гость'}, тел. ${phone}. Выбрано: ${summaryText || 'Консультация'}.${giftNote ? ` Комментарий: ${giftNote}` : ''}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="t-btn t-btn-primary t-btn-full"
              >
                Подтвердить время в Telegram
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="t-stack-sm">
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
              <label className="t-check-label">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>Согласна на обработку персональных данных ({legalEntity}, 152-ФЗ).</span>
              </label>
              {error && <p className="t-error" role="alert">{error}</p>}
              <button
                type="submit"
                className="t-btn t-btn-primary t-btn-full"
                disabled={loading}
                aria-busy={loading}
              >
                {loading ? (
                  <>
                    <span className="t-spinner" aria-hidden="true" />
                    Оформление…
                  </>
                ) : (
                  'Записаться без предоплаты'
                )}
              </button>
            </form>
          )}
        </div>
      </aside>
    </>
  );
}
