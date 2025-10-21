import "../CSS/WhyUs.css";
import iconTrust from "../assets/trust.png";
import iconExcellence from "../assets/gold-medal.png";
import iconTime from "../assets/time_icon.png";
import iconPro from "../assets/iconPro.png";

export default function WhyUs() {
  const features = [
    { 
      title: "אמינות", 
      description: "שירות אמין ושקוף – מההזמנה ועד היעד.",
      image: iconTrust
    },
    { 
      title: "מצוינות", 
      description: "שואפים להעניק לך חוויית משלוח ברמה הגבוהה ביותר.",
      image: iconExcellence
    },
    { 
      title: "עמידה בזמנים", 
      description: "משלוחים מדויקים ותמיד בזמן.",
      image: iconTime
    },
    { 
      title: "מקצועיות", 
      description: "צוות מסור ומיומן שמטפל בכל משלוח כאילו היה שלו.",
      image: iconPro
    },
  ];

  return (
    <section className="why-section">
      <h2>למה לבחור באקילה דליברי?</h2>
      <p className="why-text">
        החל מהצוות המסור והשירות האדיב ועד להגעת המשלוח ליעד הנבחר,
        אקילה דליברי מציעה חוויית משלוח מצוינת מתחילתה ועד לסופה בכל התחומים.
      </p>

      <div className="why-container">
        {features.map((feature, index) => (
          <div key={index} className="why-box">
            <img src={feature.image} alt={feature.title} className="why-icon" />
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
