import iconTrust from "../assets/trust.png";
import iconExcellence from "../assets/gold-medal.png";
import iconTime from "../assets/time_icon.png";
import iconPro from "../assets/iconPro.png";
import "../CSS/about.css"; 
import AboutUs from "../components/AboutUs";
import Testimonials from "../components/Testimonials";
import ContactForm from "../components/ContactForm";
import AppNavbar from "../components/AppNavbar";
import { testimonialsData } from '../assets/data/testimonialsData.js';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import Header from "../components/Header.jsx";

export default function About() {
  const features = [
    { image: iconTrust, title: "אמינות", description: "שירות אמין ושקוף – מההזמנה ועד היעד." },
    { image: iconExcellence, title: "מצוינות", description: "חוויית משלוח ברמה הגבוהה ביותר." },
    { image: iconTime, title: "עמידה בזמנים", description: "משלוחים מדויקים ותמיד בזמן." },
    { image: iconPro, title: "מקצועיות", description: "צוות מסור ומיומן שמטפל בכל משלוח כאילו היה שלו." }
  ];

  return (
    <div id="home">
    <Header ></Header>
    <AboutUs></AboutUs>
    <section className="icons-section">
      <div className="icons-container">
        {features.map((feature, index) => (
          <div key={index} className="icon-box">
            <img src={feature.image} alt={feature.title} className="icon" />
            <h2>{feature.title}</h2>
          </div>
        ))}
      </div>
    </section>
     
     <Testimonials data={testimonialsData}></Testimonials>
     <ContactForm variant="light-modern"></ContactForm>
     <WhatsAppButton></WhatsAppButton>
     <AppNavbar ></AppNavbar>
    </div>

  );
}
