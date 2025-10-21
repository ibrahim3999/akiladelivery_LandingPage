import "../CSS/Services.css";
import courierImage from "../assets/courier_akila.jpg";

export default function Services() {
  const services = [
    {
      title: "שירותי משלוחים בארץ",
      description:
        "בין אם מדובר בחבילה אישית או עסקה עסקית – אנחנו דואגים למשלוחים מהירים ואמינים בכל רחבי ישראל. חוויית משלוח מקצועית, בזמן ובבטחה.",
      
    },
    {
      title: "שליחויות משפטיות",
      description:
        "שירותי שליחויות מדויקים ומהירים המיועדים לעורכי דין ומשרדים משפטיים. כל מסמך או חומר משפטי מגיע בזמן ובצורה בטוחה.",
      
    },
    {
      title: "משלוחים מדלת לדלת",
      description:
        "נוחות ומהירות במשלוחים – אנחנו מביאים את החבילה שלך ישירות מהדלת שלך ועד ליעד. פתרון מקצועי לעסקים ולפרטים כאחד.",
     
    },
  ];

  return (
    <section className="services-section">
      {/* תמונה כללית */}
      <div className="services-image">
        <img src={courierImage} alt="שירותי משלוחים" />
      </div>

      <h2>השירותים שלנו</h2>

      <div className="services-container">
        {services.map((service, index) => (
          <div key={index} className="service-box">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
        
          </div>
        ))}
      </div>
    </section>
  );
}
