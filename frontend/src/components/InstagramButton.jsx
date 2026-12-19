import React from "react";
import "../CSS/InstgramButton.css";

const INSTAGRAM_URL =
  "https://www.instagram.com/akila_delivery?igsh=MWFha3p2cjR0MGJkcg%3D%3D&utm_source=qr";

export default function InstagramButton() {
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="instagram-button"
      aria-label="האינסטגרם של אקילה דליברי"
    >
      <svg
        className="instagram-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    </a>
  );
}