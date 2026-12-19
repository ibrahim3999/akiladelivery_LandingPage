import React from "react";
import "../CSS/WhatsAppButton.css";

const PHONE = "972502334565";

export default function WhatsAppButton() {
  const message = encodeURIComponent("הי אקילה, מעוניין בשירותכם. ✨📦💼");

  return (
    <a
      href={`https://wa.me/${PHONE}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-button"
      aria-label="דברו איתנו בוואטסאפ"
    >
      <span className="whatsapp-label">דברו איתנו</span>
      <span className="whatsapp-circle">
        <svg
          className="whatsapp-icon"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2a10 10 0 0 0-8.6 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm5.200 14c-.2.600-1.200 1.200-1.700 1.200-.4.100-1 .1-1.600-.1-.4-.1-.9-.3-1.500-.6-2.700-1.100-4.400-3.800-4.500-4-.1-.2-1.100-1.400-1.100-2.700s.7-1.900.9-2.200c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.500.2.500.8 1.900.9 2 .1.100.1.300 0 .5-.1.200-.1.300-.3.500l-.4.500c-.1.100-.3.300-.1.600.2.300.7 1.100 1.500 1.800 1 .9 1.900 1.200 2.200 1.300.3.100.4.100.6-.1.200-.2.700-.8.900-1.100.2-.3.400-.2.600-.1.300.1 1.600.8 1.900.9.300.1.400.2.500.3.100.200.100.700-.100 1.300z" />
        </svg>
      </span>
    </a>
  );
}