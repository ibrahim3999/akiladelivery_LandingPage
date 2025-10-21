import React from "react";
import whatsappIcon from "../assets/whatsappicon.png";
import  "../CSS/WhatsAppButton.css"
export default function WhatsAppButton() {
  const message = encodeURIComponent("הי אקילה, מעוניין בשירותכם. ✨📦💼");

  return (
    <a
      href={`https://wa.me/+9720502334565?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-button"
    >
      <img src={whatsappIcon} alt="WhatsApp" className="whatsapp-icon" />
    </a>
  );
}
