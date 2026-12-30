import React, { useEffect, useState } from 'react';

interface Props {
  studioName: string;
  legalEntity: string;
  workingHours: string;
  tgHandle: string;
  waNumber: string;
  privacyHref: string;
  consentHref: string;
}

export default function BookingAndModals({
  studioName,
  legalEntity,
  workingHours,
  tgHandle,
  waNumber,
  privacyHref,
  consentHref,
}: Props) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consentPd, setConsentPd] = useState(false);
  const [consentAds, setConsentAds] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [cookieDone, setCookieDone] = useState(true);

  useEffect(() => {
    try {
      if (!localStorage.getItem('narasti_cookie_v1')) setCookieDone(false);
    } catch {
      setCookieDone(false);
    }
    const handler = (e: Event) => {
      const ce = e as CustomEvent<{ note?: string }>;
      setNote(ce.detail?.note || '');
      setSubmitted(false);
      setError('');
      setOpen(true);
    };
    window.addEventListener('open-booking', handler);
    return () => window.removeEventListener('open-booking', handler);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Пожалуйста, проверьте формат номера телефона — мы используем его только для подтверждения записи.');
      return;
    }
    if (!consentPd) {
      setError('Чтобы отправить заявку, отметьте согласие на обработку персональных данных.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const acceptCookies = (mode: 'all' | 'necessary') => {
    try {
      localStorage.setItem('narasti_cookie_v1', mode);
    } catch {}
    setCookieDone(true);
  };

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-drawer-title"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 90,
            background: 'rgba(22, 20, 18, 0.56)',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            style={{
              width: 'min(480px, 100%)',
              height: '100%',
              background: 'var(--bg-canvas)',
              padding: '28px 24px',
              overflowY: 'auto',
              boxShadow: 'var(--shadow-drawer)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h3 id="booking-drawer-title" style={{ margin: 0 }}>Онлайн-запись · {studioName}</h3>
              <button
                type="button"
                aria-label="Закрыть окно записи"
                onClick={() => setOpen(false)}
                className="btn btn-secondary"
                style={{ padding: '0 14px', minHeight: '44px' }}
              >
                ×
              </button>
            </div>

            {submitted ? (
              <div className="card">
                <p className="status-pill"><span className="status-dot" /> Заявка принята</p>
                <p>
                  Консьерж {studioName} свяжется с вами в течение 15 минут в рабочие часы ({workingHours}).
                  Если вопрос срочный — напишите напрямую в Telegram.
                </p>
                <div className="btn-group">
                  <a
                    href={`https://t.me/${tgHandle}?text=${encodeURIComponent(`Здравствуйте! Меня зовут ${name || 'гость'}, телефон ${phone}. ${note}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Открыть чат в Telegram
                  </a>
                  <button type="button" className="btn btn-secondary" onClick={() => setOpen(false)}>
                    Закрыть
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                  Запись без регистрации и предоплаты на стандартные услуги.
                </p>

                <div>
                  <label htmlFor="bk-name" style={{ display: 'block', fontWeight: 600, marginBottom: '6px' }}>Ваше имя</label>
                  <input
                    id="bk-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Например, Анна"
                    style={{ width: '100%', minHeight: '44px', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-strong)', background: '#fff', fontSize: '1rem' }}
                  />
                </div>

                <div>
                  <label htmlFor="bk-phone" style={{ display: 'block', fontWeight: 600, marginBottom: '6px' }}>Телефон для подтверждения *</label>
                  <input
                    id="bk-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+7 (918) 000-00-00"
                    style={{ width: '100%', minHeight: '44px', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-strong)', background: '#fff', fontSize: '1rem' }}
                  />
                </div>

                <div>
                  <label htmlFor="bk-note" style={{ display: 'block', fontWeight: 600, marginBottom: '6px' }}>Услуга / заметка из калькулятора</label>
                  <textarea
                    id="bk-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Например: Тихая классика 1D или бесплатный подбор славянского среза"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-strong)', background: '#fff', fontSize: '0.95rem', fontFamily: 'inherit' }}
                  />
                </div>

                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.84rem', color: 'var(--ink-secondary)', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={consentPd}
                    onChange={(e) => setConsentPd(e.target.checked)}
                    style={{ width: '18px', height: '18px', marginTop: '2px', flexShrink: 0, accentColor: 'var(--accent-bronze)' }}
                  />
                  <span>
                    (Обязательно) Я даю отдельное согласие оператору {legalEntity} на обработку моих персональных данных в целях записи и консультации в соответствии с ФЗ № 152-ФЗ (<a href={consentHref}>Согласие</a> и <a href={privacyHref}>Политика</a>).
                  </span>
                </label>

                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.84rem', color: 'var(--ink-secondary)', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={consentAds}
                    onChange={(e) => setConsentAds(e.target.checked)}
                    style={{ width: '18px', height: '18px', marginTop: '2px', flexShrink: 0, accentColor: 'var(--accent-bronze)' }}
                  />
                  <span>
                    (По желанию) Я согласна получать напоминания о коррекции и уведомления о свободных окнах в Telegram/WhatsApp (ст. 18 ФЗ «О рекламе»).
                  </span>
                </label>

                {error && (
                  <p role="alert" style={{ color: 'var(--accent-alert)', fontWeight: 600, fontSize: '0.88rem', margin: 0 }}>
                    ⚠ {error}
                  </p>
                )}

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Отправить заявку на запись
                </button>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '8px', borderTop: '1px solid var(--border-subtle)' }}>
                  <a href={`https://t.me/${tgHandle}`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ flex: 1 }}>
                    Telegram
                  </a>
                  <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ flex: 1 }}>
                    WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {!cookieDone && (
        <aside
          aria-label="Уведомление о cookie"
          style={{
            position: 'fixed',
            left: '16px',
            right: '16px',
            bottom: '16px',
            zIndex: 95,
            maxWidth: '720px',
            marginInline: 'auto',
            background: 'var(--bg-obsidian)',
            color: 'var(--ink-on-dark)',
            padding: '16px 20px',
            borderRadius: '10px',
            boxShadow: 'var(--shadow-drawer)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <p style={{ margin: 0, fontSize: '0.88rem', flex: '1 1 280px', color: 'var(--ink-on-dark-muted)' }}>
            Мы используем файлы cookie и обезличенную аналитику, чтобы сайт работал быстро, а подбор услуг оставался удобным.
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={() => acceptCookies('all')}>
              Принять все
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ color: 'var(--ink-on-dark)', borderColor: 'var(--border-on-dark)' }}
              onClick={() => acceptCookies('necessary')}
            >
              Только необходимые
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
