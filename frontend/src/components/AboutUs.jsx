import "../CSS/AboutUs.css";
import aboutImage from "../assets/AboutUsPicture.jpeg"; // תמונה רלוונטית לחברת משלוחים

export default function AboutUs() {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* תמונה */}
        <div className="about-image">
          <img src={aboutImage} alt="אקילה דליברי" />
        </div>

        {/* טקסט */}
        <div className="about-text">
          <h2>מי אנחנו?</h2>
          <p>
            אקילה דליברי ביססה את מעמדה כשחקנית בולטת בענף המשלוחים בישראל, עם שנים של ניסיון ומחויבות לשביעות רצון הלקוחות.
          </p>
          <p>
            הצוות המסור שלנו דואג שהמשלוחים יגיעו באופן **בטוח, מהיר ומדויק**, מהדלת שלך ועד ליעד.
          </p>
          <p>
            כשבוחרים באקילה דליברי, ניתן לסמוך על כך שהחבילות והפריטים שלך נמצאים בידיים מקצועיות ואמינות.
          </p>
        </div>
      </div>
    </section>
  );
}
