import React, { useEffect, useState } from 'react';

interface ReviewEntry {
  id: string;
  category: 'nails' | 'lashes' | 'hair' | 'combo';
  categoryLabel: string;
  author: string;
  rating: number;
  serviceTag: string;
  text: string;
  protocol: string;
  photo: string;
  photoAlt: string;
  brandReply?: string;
  verifyMarker?: string;
}

interface Props {
  assets: {
    hero: string;
    lashes: string;
    hair: string;
    park: string;
  };
}

export default function TestReviewsAndLightbox({ assets }: Props) {
  const entries: ReviewEntry[] = [
    {
      id: 'rev-1',
      category: 'nails',
      categoryLabel: 'Ногти',
      author: 'Кейс 01 · Тонкий миндаль',
      rating: 5,
      serviceTag: 'Верхние формы · Жёсткий гель · 100 мин',
      text: 'Исправление клюющих ногтей на верхние формы с выпиливанием изнанки до 0,9 мм. Носка 4 недели без отслоек и толстого торца.',
      protocol: 'Верхние формы · Жёсткий молочный гель · ГП-10 при клиенте',
      photo: assets.hero,
      photoAlt: 'Результат наращивания ногтей и образа в кабинете Краснодара',
    },
    {
      id: 'rev-2',
      category: 'lashes',
      categoryLabel: 'Ресницы',
      author: 'Кейс 02 · Мокрый эффект LED',
      rating: 5,
      serviceTag: 'LED-полимеризация · Изгиб M · 110 мин',
      text: 'Чувствительные глаза, вылет к морю на следующее утро. Контакт с водой через 2 часа, покраснений нет, носка 4,5–5 недель.',
      protocol: 'LED 365–410 нм · Карта 8–10–11–12–10 мм · Чёрные защитные патчи',
      photo: assets.lashes,
      photoAlt: 'Макро-снимок наращённых ресниц с LED-полимеризацией',
    },
    {
      id: 'rev-3',
      category: 'hair',
      categoryLabel: 'Волосы',
      author: 'Кейс 04 · Гибрид на тонкие волосы',
      rating: 4,
      serviceTag: '95 нанокапсул + 20 биолент · 115 г · 2 ч 50 мин',
      text: 'Смета по срезу и работе совпала до рубля. Единственный нюанс — на первую коррекцию лучше записываться заранее за 2 недели, вечерние окна быстро разбирают.',
      protocol: 'Славянский срез Double Drawn 50 см · Холодный бежевый блонд без окрашивания',
      photo: assets.hair,
      photoAlt: 'Славянский срез Double Drawn перед капсуляцией',
      brandReply:
        'Ответ кабинета: спасибо за замечание! Мы закрепили резерв вечерних окон на коррекцию сразу при выходе из кабинета — администратор фиксирует дату на 2 месяца вперёд.',
      verifyMarker: '[VERIFY: заменить текст отзыва на реальный отзыв с Яндекс Карт / 2ГИС]',
    },
    {
      id: 'rev-4',
      category: 'combo',
      categoryLabel: 'Комбо 4 руки',
      author: 'Кейс 06 · Подготовка к событию',
      rating: 5,
      serviceTag: 'Ресницы 1D + Биоленты · 2 ч 10 мин',
      text: 'Синхронная работа двух мастеров в одном кресле: экономия 2 часов перед мероприятием в центре Краснодара.',
      protocol: 'Тихая классика 1D (горький шоколад) + биоленты 55 см (120 г)',
      photo: assets.park,
      photoAlt: 'Образ к прогулке и событию в Краснодаре',
    },
  ];

  const [filter, setFilter] = useState<'all' | 'nails' | 'lashes' | 'hair' | 'combo'>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visible = filter === 'all' ? entries : entries.filter((e) => e.category === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % entries.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + entries.length) % entries.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, entries.length]);

  const activePhoto = lightboxIdx !== null ? entries[lightboxIdx] : null;

  return (
    <div className="t-stack-lg">
      {/* Rating distribution & honest verification note */}
      <div className="t-reviews-summary">
        <div className="t-stack-sm">
          <div className="t-eyebrow" style={{ marginBottom: 0 }}>Проверенные кейсы и обратная связь</div>
          <div className="t-tabular" style={{ fontSize: '2.25rem', fontWeight: 700, lineHeight: 1 }}>
            5.0 <span className="t-meta t-muted">/ 5</span>
          </div>
          <p className="t-meta t-muted">
            Распределение оценок и протоколы процедур. <span className="t-verify-tag">[VERIFY: подключить выгрузку Яндекс Карт / 2ГИС]</span>
          </p>
        </div>

        <div className="t-rating-bars" aria-label="Распределение оценок">
          {[
            { stars: '5 ★', pct: 88 },
            { stars: '4 ★', pct: 10 },
            { stars: '3 ★', pct: 2 },
            { stars: '2 ★', pct: 0 },
            { stars: '1 ★', pct: 0 },
          ].map((row) => (
            <div key={row.stars} className="t-rating-row">
              <span>{row.stars}</span>
              <div className="t-bar-track">
                <div className="t-bar-fill" style={{ width: `${row.pct}%` }} />
              </div>
              <span className="t-muted">{row.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Cross-Review Customer Photo Gallery Strip */}
      <div className="t-stack-sm">
        <div className="t-meta" style={{ fontWeight: 600 }}>
          Фотогалерея работ (нажмите на снимок для сквозного просмотра с протоколом)
        </div>
        <div className="t-photo-strip">
          {entries.map((entry, idx) => (
            <button
              key={entry.id}
              type="button"
              className="t-photo-tile"
              onClick={() => setLightboxIdx(idx)}
            >
              <img src={entry.photo} alt={entry.photoAlt} width="400" height="300" />
              <span>{entry.categoryLabel} · {entry.rating} ★</span>
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="t-variant-group" role="group" aria-label="Фильтр кейсов по направлению">
        {[
          { id: 'all', label: 'Все направления' },
          { id: 'nails', label: 'Ногти' },
          { id: 'lashes', label: 'Ресницы' },
          { id: 'hair', label: 'Волосы' },
          { id: 'combo', label: 'Комбо 4 руки' },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            className="t-variant-tile"
            aria-pressed={filter === btn.id}
            onClick={() => setFilter(btn.id as typeof filter)}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Review Cards with Brand Response */}
      <div className="t-reviews-grid">
        {visible.map((entry) => {
          const globalIdx = entries.findIndex((x) => x.id === entry.id);
          return (
            <article key={entry.id} className="t-review-card">
              <div className="t-line-row">
                <strong>{entry.author}</strong>
                <span className="t-tabular t-meta">{'★'.repeat(entry.rating)}</span>
              </div>
              <div className="t-micro t-muted">{entry.serviceTag}</div>
              <p className="t-meta">{entry.text}</p>
              <div className="t-micro t-muted">Протокол: {entry.protocol}</div>
              {entry.brandReply && <div className="t-brand-reply">{entry.brandReply}</div>}
              {entry.verifyMarker && <span className="t-verify-tag">{entry.verifyMarker}</span>}
              <div>
                <button
                  type="button"
                  className="t-link-quiet"
                  style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                  onClick={() => setLightboxIdx(globalIdx)}
                >
                  Открыть фото в галерее
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Cross-Review Photo Lightbox */}
      {activePhoto && lightboxIdx !== null && (
        <div
          className="t-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Просмотр работы: ${activePhoto.author}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <div className="t-lightbox">
            <div className="t-lightbox-media">
              <img src={activePhoto.photo} alt={activePhoto.photoAlt} width="800" height="600" />
            </div>
            <div className="t-lightbox-body">
              <div className="t-stack-sm">
                <div className="t-line-row">
                  <span className="t-micro t-muted t-tabular">
                    Фото {lightboxIdx + 1} из {entries.length}
                  </span>
                  <button type="button" className="t-btn t-btn-ghost" onClick={() => setLightboxIdx(null)}>
                    Закрыть
                  </button>
                </div>
                <h3>{activePhoto.author}</h3>
                <div className="t-micro t-muted">{activePhoto.serviceTag}</div>
                <p className="t-meta">{activePhoto.text}</p>
                <div className="t-micro t-muted">Протокол: {activePhoto.protocol}</div>
                {activePhoto.brandReply && <div className="t-brand-reply">{activePhoto.brandReply}</div>}
              </div>

              <div className="t-lightbox-nav">
                <button
                  type="button"
                  className="t-btn t-btn-ghost"
                  onClick={() => setLightboxIdx((lightboxIdx - 1 + entries.length) % entries.length)}
                >
                  ← Предыдущее
                </button>
                <button
                  type="button"
                  className="t-btn t-btn-primary"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % entries.length)}
                >
                  Следующее →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
