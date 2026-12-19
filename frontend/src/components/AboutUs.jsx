import "../CSS/AboutUs.css";
import aboutImage from "../assets/AboutUsPicture.jpeg"; // תמונה רלוונטית לחברת משלוחים

const services = [
  { title: "משלוחים מדלת לדלת", text: "אוספים מכם ומוסרים ישירות ליעד." },
  { title: "שליחויות משפטיות", text: "מסמכים רגישים, בדיוק ובאחריות." },
  { title: "משלוחים בכל הארץ", text: "מכל מקום, לכל יעד." },
  { title: "זמני אספקה קצרים", text: "כי אצלכם הזמן חשוב." },
  { title: "שירות אישי", text: "מענה אנושי ויחס אישי לכל לקוח." },
];

export default function AboutUs() {
  return (
    <section className="about-section" dir="rtl">
      <div className="about-container">
        {/* תמונה */}
        <div className="about-image">
          <img src={aboutImage} alt="אקילה דליברי" />
        </div>

        {/* טקסט */}
        <div className="about-text">
          <h2>מי <span className="accent">אנחנו?</span></h2>

          <p>
            <strong className="brand">אקילה דליברי</strong> היא חברת משלוחים שהמטרה שלה
            פשוטה: שהחבילה שלכם תגיע בזמן, שלמה, בלי כאב ראש. אנחנו עובדים עם עסקים
            ועם לקוחות פרטיים, ומלווים כל משלוח מהאיסוף ועד המסירה.
          </p>

          <h3 className="about-subtitle">מה אנחנו עושים</h3>
          <ul className="about-services">
            {services.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </li>
            ))}
          </ul>

          <p className="about-closing">
            אנחנו לוקחים כל חבילה ברצינות, עונים מהר ועומדים בדברינו.{" "}
            <strong className="brand">אתם מזמינים, ואנחנו דואגים לשאר.</strong>
          </p>
        </div>
      </div>
    </section>
  );
}