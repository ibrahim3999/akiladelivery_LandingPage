import Header from "../components/Header";
import { testimonialsData } from "../assets/data/testimonialsData.js";
import '../CSS/Reviews.css';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

export default function Reviews() {
  return (
    <div className="reviews-page" dir="rtl">
      <Header />

      <div className="reviews-head">
        <h2><span className="accent">המלצות</span> מלקוחות</h2>
        <p>ככה הלקוחות שלנו מדברים עלינו, במילים שלהם.</p>
      </div>

      <div className="reviews-container">
        {testimonialsData.slice(0, 9).map((t, index) => (
          <div key={index} className="review-card">
            <p className="review-message">{t.message}</p>

            {t.rating ? (
              <div className="review-stars" aria-label={`${t.rating} כוכבים`}>
                {'★'.repeat(t.rating)}
              </div>
            ) : null}

            <h3 className="review-name">{t.name}</h3>
            <p className="review-role">{t.role}</p>
          </div>
        ))}
      </div>

      <WhatsAppButton />
    </div>
  );
}