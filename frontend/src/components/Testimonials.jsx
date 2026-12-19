import React, { useState } from "react";
import '../CSS/Testimonials.css';

export default function Testimonials({ data }) {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = Math.min(3, data.length);
  const canScroll = data.length > visibleCount;

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % data.length);
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + data.length) % data.length);
  };

  const circularTestimonials = [];
  for (let i = 0; i < visibleCount; i++) {
    circularTestimonials.push(data[(startIndex + i) % data.length]);
  }

  return (
    <div className="testimonials-wrapper-container">
      <h2 className="testimonials-title">
        <span className="accent">המלצות</span> מלקוחות מרוצים
      </h2>
      <p className="testimonials-subtitle">
        ככה הלקוחות שלנו מדברים עלינו, במילים שלהם.
      </p>

      <div className="testimonials-wrapper">
        {canScroll && (
          <button className="scroll-btn left" onClick={handlePrev} aria-label="הקודם"></button>
        )}
        <div className="testimonials-container" style={{ '--count': visibleCount }}>
          {circularTestimonials.map((t, index) => (
            <div key={index} className="testimonial-card">
              <p className="message">{t.message}</p>

              {t.rating ? (
                <div className="stars" aria-label={`${t.rating} כוכבים`}>
                  {'★'.repeat(t.rating)}
                </div>
              ) : null}

              <h3>{t.name}</h3>
              <p className="role">{t.role}</p>
            </div>
          ))}
        </div>
        {canScroll && (
          <button className="scroll-btn right" onClick={handleNext} aria-label="הבא"></button>
        )}
      </div>
    </div>
  );
}