import "../CSS/Services.css";

const icons = {
  truck: (
    <>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </>
  ),
  scale: (
    <>
      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
      <path d="M7 21h10" />
      <path d="M12 3v18" />
      <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  zap: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  shield: (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
};

const services = [
  {
    icon: "truck",
    title: "משלוחים מדלת לדלת",
    text: "אנחנו מביאים את החבילה שלך ישירות מהדלת שלך ועד ליעד. פתרון מקצועי לעסקים ולפרטיים כאחד.",
  },
  {
    icon: "scale",
    title: "שליחויות משפטיות",
    text: "שירות שליחויות מדויק ומהיר לעורכי דין ומשרדים משפטיים. כל מסמך מגיע בזמן ובצורה בטוחה.",
  },
  {
    icon: "pin",
    title: "משלוחים בכל הארץ",
    text: "בין אם מדובר בחבילה אישית או עסקית, אנחנו דואגים למשלוחים מהירים ואמינים בכל רחבי ישראל.",
  },
  {
    icon: "zap",
    title: "זמני אספקה קצרים",
    text: "צוות שליחים מקצועי ומסור שדואג שהמשלוח יגיע ליעד במהירות.",
  },
  {
    icon: "users",
    title: "שירות אישי",
    text: "כל משלוח מקבל יחס אישי, מההזמנה ועד שהחבילה מגיעה.",
  },
  {
    icon: "shield",
    title: "אמינות ובטחה",
    text: "אנחנו מלווים כל משלוח מההזמנה ועד היעד, כדי שיגיע בבטחה.",
  },
];

export default function Services() {
  return (
    <section className="services-section" dir="rtl">
      <div className="services-head">
        <h2>
          <span className="accent">השירותים</span> שלנו
        </h2>
        <p>משלוחים מהירים ואמינים לעסקים ולפרטיים, בכל רחבי הארץ.</p>
      </div>

      <div className="services-grid">
        {services.map(({ icon, title, text }) => (
          <article className="service-card" key={title}>
            <div className="service-icon">
              <svg
                viewBox="0 0 24 24"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {icons[icon]}
              </svg>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}