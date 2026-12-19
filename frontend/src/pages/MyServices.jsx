import AboutUs from "../components/AboutUs.jsx";
import ContactForm from "../components/ContactForm.jsx";
import Header from "../components/Header.jsx";
import Services from "../components/Services.jsx";
import WhyUs from "../components/WhyUs.jsx";
import WhatsAppButton from '../components/WhatsAppButton.jsx';

function MyServices() {

  return (
    <div id="home" className="services-page">
      <Services></Services>
      <AboutUs></AboutUs>
      <WhyUs></WhyUs>
      <ContactForm variant="light-modern"></ContactForm>
      <WhatsAppButton></WhatsAppButton>
    </div>
  )
}

export default MyServices;