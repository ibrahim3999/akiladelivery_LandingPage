import React from "react";
import ContactForm from "../components/ContactForm";
import Cover from "../assets/courier_akila.jpg";
import '../CSS/Contact.css';
import AppNavbar from "../components/AppNavbar";
import WhatsAppButton from '../components/WhatsAppButton.jsx';

function Contact() {
  return (
    <div id="home">
    <div className="contact-page">
      <div className="contact-container">
        <div className="contact-image">
          <img src={Cover} alt="משלוחים AKILA" />
          <div className="overlay">
            <h2>צור קשר עם אקילה</h2>
            <p>השאר לנו הודעה ונחזור אליך בהקדם</p>
          </div>
        </div>
        <div className="contact-form">
          <ContactForm variant="dark-neon" />
        </div>
        
      </div>
      <WhatsAppButton></WhatsAppButton>
    </div>
    </div>
  );
}
//<AppNvbar>
export default Contact;
