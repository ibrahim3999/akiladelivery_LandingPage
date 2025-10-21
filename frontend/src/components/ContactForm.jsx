import { useState } from "react";
import axios from "axios";
import '../CSS/ContactForm.css';

export default function ContactForm({ variant = "light" }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    shipments: "",
  });

  const [successMessage, setSuccessMessage] = useState(""); // סטייט להודעה

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://arika-delivery.onrender.com/contact", formData);

      // הצגת הודעת הצלחה
      setSuccessMessage("תודה! הנתונים שלך נשלחו ל-AKILA בהצלחה.");

      // איפוס הטופס
      setFormData({ name: "", email: "", phone: "", shipments: "" });

      // הסרת ההודעה אחרי 5 שניות
      setTimeout(() => setSuccessMessage(""), 5000);
    } catch (error) {
      console.error("שגיאה בשליחת הנתונים:", error);
      alert("אירעה שגיאה. נסה שוב מאוחר יותר.");
    }
  };

  const headers = {
    light: "נשמח ליצור איתך קשר",
    dark: "השאר פרטים וקבל הצעה אישית",
    "light-modern": "השאר פרטים וקבל הצעה אישית",
    "dark-elegant": "השאר פרטים עכשיו",
    "minimal-white": "השאר פרטים וקבל הצעה אישית",
    "gradient-sunset": "הצטרף עכשיו",
    "dark-neon": "לקבלת הצעת מחיר השאירו פרטים כאן",
    pastel: "שלח פרטים בקלות",
  };

  return (
    <div className={`contact-section ${variant}`}>
      <form onSubmit={handleSubmit} className="contact-form">
        <h2>{headers[variant]}</h2>

        {successMessage && (
          <div className="success-message">
            {successMessage}
          </div>
        )}

        <div className="form-row">
          <input
            type="text"
            name="name"
            placeholder="שם פרטי"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="אימייל"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <input
            type="tel"
            name="phone"
            placeholder="טלפון"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <select
            name="shipments"
            value={formData.shipments}
            onChange={handleChange}
            required
          >
            <option value="">בחר כמות משלוחים</option>
            <option value="0-50">0-50</option>
            <option value="50-100">50-100</option>
            <option value="100-200">100-200</option>
            <option value="200+">200+</option>
          </select>
        </div>

        <button type="submit">שלח עכשיו</button>
      </form>
    </div>
  );
}
