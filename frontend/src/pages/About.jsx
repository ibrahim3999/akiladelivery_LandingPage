import AboutUs from "../components/AboutUs";
import WhyUs from "../components/WhyUs";
import Testimonials from "../components/Testimonials";
import ContactForm from "../components/ContactForm";
import { testimonialsData } from '../assets/data/testimonialsData.js';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import Header from "../components/Header.jsx";

export default function About() {
  return (
    <div id="home">
      <AboutUs></AboutUs>
      <WhyUs></WhyUs>
      <Testimonials data={testimonialsData}></Testimonials>
      <ContactForm variant="light-modern"></ContactForm>
      <WhatsAppButton></WhatsAppButton>
    </div>
  );
}