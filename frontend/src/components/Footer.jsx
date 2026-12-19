import React from 'react';
import { Link } from 'react-router-dom';
import '../CSS/Footer.css';
import logo from '../assets/logo_new.png';

const TRACKING_URL = 'https://www.lionwheel.com/tracking?key=3jbiuxejXtHwGrZC5JyCMkXp';
const CLIENTS_URL = 'https://members.lionwheel.com/';
const INSTAGRAM_URL = 'https://www.instagram.com/akila_delivery?igsh=MWFha3p2cjR0MGJkcg%3D%3D&utm_source=qr';
const TICKER = ['מכל מקום, לכל יעד', 'מהיר', 'אמין', 'שירות אישי', 'לכל רחבי הארץ', 'AKILA DELIVERY'];

const Icon = ({ children }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const Van = () => (
  <svg className="road-van" width="84" height="44" viewBox="0 0 84 44" aria-hidden="true">
    {/* גוף הארגז */}
    <rect x="26" y="4" width="56" height="28" rx="4" fill="#FF7A00" />
    <rect x="32" y="12" width="28" height="4" rx="2" fill="#000" opacity="0.85" />
    {/* תא נהג (הוואן נוסע שמאלה) */}
    <path d="M26 12H14c-3 0-5 1.5-6.500 4L2 26v6h24z" fill="#FFB52E" />
    <path d="M22 14h-8c-1.500 0-2.500.8-3.300 2L7 24h15z" fill="#0a0a0a" opacity="0.9" />
    <rect x="2" y="30" width="80" height="4" rx="2" fill="#c85f00" />
    {/* גלגלים */}
    <g className="road-wheel"><circle cx="18" cy="35" r="7" fill="#111" /><circle cx="18" cy="35" r="2.500" fill="#FF7A00" /></g>
    <g className="road-wheel"><circle cx="66" cy="35" r="7" fill="#111" /><circle cx="66" cy="35" r="2.500" fill="#FF7A00" /></g>
  </svg>
);

const Footer = () => (
  <footer className="site-footer" dir="rtl">
    {/* פס רץ */}
    <div className="footer-ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((n) => (
          <div className="ticker-group" key={n}>
            {TICKER.map((t) => (
              <span className="ticker-item" key={t + n}>{t}<i>✦</i></span>
            ))}
            {TICKER.map((t) => (
              <span className="ticker-item" key={t + n + 'b'}>{t}<i>✦</i></span>
            ))}
          </div>
        ))}
      </div>
    </div>

    <div className="footer-wrap">
      {/* פס קריאה לפעולה */}
      <div className="footer-cta-band">
        <div className="cta-text">
          <h3>מוכנים לשלוח?</h3>
          <p>השאירו פרטים ונחזור אליכם עם הצעת מחיר, מהר.</p>
        </div>
        <div className="cta-actions">
          <Link to="/contact" className="cta-btn cta-dark">קבל הצעת מחיר</Link>
          <a href="https://wa.me/972502334565" target="_blank" rel="noopener noreferrer"
             className="cta-btn cta-outline">וואטסאפ</a>
        </div>
      </div>

      <div className="footer-inner">
        <div className="footer-col footer-brand">
          <img src={logo} alt="AKILA DELIVERY" />
          <p>
            שירות משלוחים מקצועי, מהיר ואמין לכל רחבי הארץ.
            שירות אישי לכל לקוח, מהאיסוף ועד המסירה.
          </p>
        </div>

        <div className="footer-col">
          <h4>ניווט</h4>
          <ul>
            <li><Link to="/">עמוד הבית</Link></li>
            <li><Link to="/about">אודות</Link></li>
            <li><Link to="/services">השירותים שלנו</Link></li>
            <li><Link to="/feq">שאלות ותשובות</Link></li>
            <li><Link to="/reviews">המלצות</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>אזור לקוחות</h4>
          <ul>
            <li><a href={TRACKING_URL} target="_blank" rel="noopener noreferrer">מעקב משלוח</a></li>
            <li><a href={CLIENTS_URL} target="_blank" rel="noopener noreferrer">כניסת לקוחות</a></li>
            <li><Link to="/contact">צור קשר</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>דברו איתנו</h4>
          <ul className="footer-contact">
            <li>
              <a href="tel:0502334565">
                <span className="ico"><Icon><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.3 1.800.6 2.800.7a2 2 0 0 1 1.700 2z"/></Icon></span>
                050-2334565
              </a>
            </li>
            <li>
              <a href="mailto:Office@akiladelivery.net">
                <span className="ico"><Icon><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></Icon></span>
                Office@akiladelivery.net
              </a>
            </li>
          </ul>

          <h4 className="footer-follow">עקבו אחרינו</h4>
          <div className="footer-social">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="אינסטגרם של אקילה דליברי"
            >
              <Icon>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" />
              </Icon>
            </a>
            <a
              href="https://wa.me/972502334565"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="וואטסאפ של אקילה דליברי"
            >
              <Icon>
                <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.500l1.700-5.200A8.500 8.500 0 1 1 21 11.500z" />
              </Icon>
            </a>
          </div>
        </div>
      </div>

      {/* כביש עם וואן נוסע */}
      <div className="footer-road" aria-hidden="true">
        <Van />
        <div className="road-line" />
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} AKILA DELIVERY משלוחים. כל הזכויות שמורות.</span>
      </div>
    </div>
  </footer>
);

export default Footer;