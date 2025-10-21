import React, { useState } from "react";
import '../CSS/Testimonials.css';

export default function Testimonials({ data }) {
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 4;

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
      <h2 className="testimonials-title">המלצות מלקוחות מרוצים</h2>
      <div className="testimonials-wrapper">
        <button className="scroll-btn left" onClick={handlePrev}></button>
        <div className="testimonials-container">
          {circularTestimonials.map((t, index) => (
            <div key={index} className="testimonial-card">
              <img src={t.avatar} alt={t.name} />
              <h3>{t.name}</h3>
              <p className="role">{t.role}</p>
              <p className="message">{t.message}</p>
            </div>
          ))}
        </div>
        <button className="scroll-btn right" onClick={handleNext}></button>
      </div>
    </div>
  );
}
