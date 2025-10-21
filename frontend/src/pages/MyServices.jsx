import AboutCompany from "../components/AboutCompany.jsx";
import AboutUs from "../components/AboutUs.jsx";
import AppNavbar from "../components/AppNavbar.jsx";
import ContactForm from "../components/ContactForm.jsx";
import Header from "../components/Header.jsx"
import Services from "../components/Services.jsx";
import WhyUs from "../components/WhyUs.jsx";
import WhatsAppButton from '../components/WhatsAppButton.jsx';

function MyServices() {

  return (
    <div id = "home">
        <Header></Header>
        <AboutCompany></AboutCompany>
        <ContactForm variant="minimal-white"></ContactForm>
        <Services></Services>
        <AboutUs></AboutUs>
        <WhyUs></WhyUs>
        <WhatsAppButton></WhatsAppButton>
        <AppNavbar></AppNavbar>

    </div>
  )
}

export default MyServices;
