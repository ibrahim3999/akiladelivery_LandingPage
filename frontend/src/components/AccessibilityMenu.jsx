import React, { useEffect, useRef, useState } from 'react';
import '../CSS/AccessibilityMenu.css';

const STORAGE_KEY = 'akila-a11y';
const DEFAULTS = { text: 'normal', gray: false, contrast: false };

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

function save(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* אין גישה לאחסון, ממשיכים בלי לשמור */
  }
}

const TEXT_OPTIONS = [
  { id: 'normal', label: 'רגיל' },
  { id: 'large', label: 'גדול' },
  { id: 'xl', label: 'ענק' },
];

export default function AccessibilityMenu() {
  const [open, setOpen] = useState(false);
  const [s, setS] = useState(load);
  const closeRef = useRef(null);
  const btnRef = useRef(null);

  // מחיל את ההגדרות על כל האתר
  useEffect(() => {
    const el = document.documentElement;
    el.classList.remove('a11y-text-large', 'a11y-text-xl', 'a11y-gray', 'a11y-contrast');
    if (s.text === 'large') el.classList.add('a11y-text-large');
    if (s.text === 'xl') el.classList.add('a11y-text-xl');
    if (s.gray) el.classList.add('a11y-gray');
    if (s.contrast) el.classList.add('a11y-contrast');
    save(s);
  }, [s]);

  // פוקוס לכפתור הסגירה בפתיחה, ו-Escape לסגירה
  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className="a11y-fab"
        onClick={() => setOpen((v) => !v)}
        aria-label="תפריט נגישות"
        aria-expanded={open}
        aria-controls="a11y-panel"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="4.5" r="1.9" />
          <path d="M5 8.5l7 1.5 7-1.5" />
          <path d="M12 10v4.5" />
          <path d="M9 21l3-6.5 3 6.5" />
        </svg>
      </button>

      {open && (
        <div id="a11y-panel" className="a11y-panel" role="dialog" aria-label="תפריט נגישות" dir="rtl">
          <div className="a11y-head">
            <h2>תפריט נגישות</h2>
        <button ref={closeRef} type="button" className="a11y-close" onClick={() => setOpen(false)} aria-label="סגור">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
        </svg>
        </button>
          </div>

          <div className="a11y-group">
            <h3>גודל טקסט</h3>
            <div className="a11y-row">
              {TEXT_OPTIONS.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  className={`a11y-opt ${s.text === o.id ? 'active' : ''}`}
                  aria-pressed={s.text === o.id}
                  onClick={() => setS({ ...s, text: o.id })}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="a11y-group">
            <h3>מצב צבעים</h3>
            <button
              type="button"
              className={`a11y-opt a11y-wide ${s.gray ? 'active' : ''}`}
              aria-pressed={s.gray}
              onClick={() => setS({ ...s, gray: !s.gray })}
            >
              מצב גווני אפור
            </button>
          </div>

          <div className="a11y-group">
            <h3>ניגודיות</h3>
            <button
              type="button"
              className={`a11y-opt a11y-wide ${s.contrast ? 'active' : ''}`}
              aria-pressed={s.contrast}
              onClick={() => setS({ ...s, contrast: !s.contrast })}
            >
              ניגודיות גבוהה
            </button>
          </div>

          <button type="button" className="a11y-reset" onClick={() => setS(DEFAULTS)}>
            ↺ אפס הגדרות
          </button>

          <div className="a11y-about">
            <h3>על הנגישות באתר</h3>
            <p>
              אנחנו פועלים להנגשת האתר לכלל המשתמשים. נתקלתם בקושי? נשמח לעזור:
              {' '}<a href="tel:0502334565">050-2334565</a>
            </p>
          </div>
        </div>
      )}
    </>
  );
}