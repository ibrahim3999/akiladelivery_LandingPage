import React from 'react';
import '../CSS/AboutCompany.css';
import deliveryImage from '../assets/AboutCom.png';

const AboutCompany = () => {
  return (
    <section className="about-company">
      <div className="content">
        <h1>אקילה דיליברי</h1>
        <p>
          אקילה דליברי – המשלוחים שלך, במהירות ובאמינות
מחפשים פתרון שילוח מהיר, מקצועי ואמין? אקילה דליברי כאן כדי לספק חוויית משלוח מלאה – מההזמנה ועד שהחבילה מגיעה ליעד בבטחה ובמהירות. עם צוות מסור ומקצועי, זמני אספקה קצרצרים וכיסוי רחב בכל רחבי הארץ, אנחנו הופכים כל משלוח לחוויה קלה, מהירה ונוחה.
אקילה דליברי – הבחירה החכמה למשלוחים שלך.
        </p>
      </div>
      <div className="image-container">
        <img src={deliveryImage} alt="רכב משלוחים וחבילות" />
      </div>
    </section>
  );
};

export default AboutCompany;
