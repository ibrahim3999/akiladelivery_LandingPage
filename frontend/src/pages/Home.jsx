import { useEffect } from "react";
import AboutCompany from "../components/AboutCompany.jsx";
import AboutUs from "../components/AboutUs.jsx";
import ContactForm from "../components/ContactForm.jsx";
import Services from "../components/Services.jsx";
import Testimonials from "../components/Testimonials.jsx";
import WhyUs from "../components/WhyUs.jsx";
import { testimonialsData } from "../assets/data/testimonialsData.js";
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import InstagramButton from "../components/InstagramButton.jsx";
import '../CSS/Home.css';

export default function Home() {

  // פונקציה לזיהוי סוג מכשיר
  useEffect(() => {
    const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) {
      document.body.classList.add("mobile");
    } else {
      document.body.classList.add("desktop");
    }
  }, []);

  return (
    <div id="home">
      <AboutCompany />
      <ContactForm variant="minimal-white" />
      <Services />
      <AboutUs />
      <WhyUs />
      <ContactForm variant="light-modern" />
      <Testimonials data={testimonialsData} />

      {/* כפתורי רשתות חברתיות */}
      <WhatsAppButton />
    </div>
  );
}