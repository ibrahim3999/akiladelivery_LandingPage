import React from 'react';
import '../CSS/AboutCompany.css';
import deliveryImage from '../assets/aboutComNew.png';

const AboutCompany = () => {
  return (
    <section className="about-company" dir="rtl">
      <div className="content">
        <h1>
          מכל מקום,
          <span className="accent">לכל יעד.</span>
        </h1>
        <p>
          <strong className="brand"> akila delivery </strong> – שירות מקצועי
          וזריז, לכל רחבי הארץ. אתם מזמינים, ואנחנו דואגים לשאר.
        </p>
      </div>
      <div className="image-container">
        <img src={deliveryImage} alt="רכב משלוחים וחבילות" />
      </div>
    </section>
  );
};

export default AboutCompany;