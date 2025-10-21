import React from "react";
import instagramIcon from "../assets/instagramicon.png"; // תמונת אייקון אינסטגרם
import "../CSS/InstgramButton.css"; // אפשר להשתמש באותו CSS או ליצור CSS חדש

export default function InstagramButton() {
  // כאן אפשר לשים קישור לפרופיל האינסטגרם שלך
  const instagramUrl = "https://www.instagram.com/akila_delivery?igsh=MWFha3p2cjR0MGJkcg%3D%3D&utm_source=qr";

  return (
    <a
      href={instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="instagram-button" // אפשר לשמור את אותו סגנון
    >
      <img src={instagramIcon} alt="Instagram" className="whatsapp-icon" />
    </a>
  );
}
