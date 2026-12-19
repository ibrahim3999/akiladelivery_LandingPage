import React from "react";
import ContactForm from "../components/ContactForm";
import Cover from "../assets/akila_network_israel.png";
import '../CSS/Contact.css';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

function Contact() {
  return (
    <div id="home">
      <div className="contact-page" dir="rtl">

        <div className="contact-head">
          <h2>צור קשר עם <span className="accent">אקילה</span></h2>
         
        </div>

        <div className="contact-container">
          <div className="contact-image">
            <img src={Cover} alt="רשת ההפצה של אקילה דליברי בכל רחבי ישראל" />
          </div>

          <div className="contact-form-wrap">
            <ContactForm  />
          </div>
        </div>

        <WhatsAppButton></WhatsAppButton>
      </div>
    </div>
  );
}

export default Contact;