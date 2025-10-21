import { useEffect, useState } from "react";
import Header from "../components/Header";
import { testimonialsData } from "../assets/data/testimonialsData.js";
import '../CSS/Reviews.css';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

export default function Reviews() {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

  // קובע class לפי סוג מכשיר + עדכון בזמן שינוי גודל חלון
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 768);
    handleResize(); // בדיקה ראשונית
    window.addEventListener("resize", handleResize);

    if (isDesktop) {
      document.body.classList.add("desktop");
      document.body.classList.remove("mobile");
    } else {
      document.body.classList.add("mobile");
      document.body.classList.remove("desktop");
    }

    return () => window.removeEventListener("resize", handleResize);
  }, [isDesktop]);

  return (
    <div className="reviews-page">
      <Header />
      <h2>המלצות מלקוחות</h2> 

      <div
        className="reviews-container"
        style={{
          display: "grid",
          gap: "2rem",
          gridTemplateColumns: isDesktop
            ? "repeat(auto-fit, minmax(250px, 1fr))" // דסקטופ: כמה שורות בהתאם לרוחב
            : "1fr", // מובייל: כרטיס אחד בשורה
          justifyItems: "center",
          margin: isDesktop ? "100px auto 5rem auto" : "60px auto 3rem auto",
          maxWidth: isDesktop ? "1200px" : "100%",
          padding: "0 1rem",
        }}
      >
        {testimonialsData.slice(0, 9).map((t, index) => (
          <div key={index} className="review-card">
            <img src={t.avatar} alt={t.name} className="review-avatar" />
            <h3 className="review-name">{t.name}</h3>
            <p className="review-role">{t.role}</p>
            <p className="review-message">{t.message}</p>
          </div>
        ))}
      </div>

      <WhatsAppButton />
    </div>
  );
}
