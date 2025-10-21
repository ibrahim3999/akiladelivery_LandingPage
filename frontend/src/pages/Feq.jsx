import React, { useState, useEffect } from "react";
import "../CSS/Feq.css";
import ContactForm from "../components/ContactForm";
import AppNavbar from "../components/AppNavbar";
import sideImage from "../assets/akila_delivery.jpeg";
import WhatsAppButton from "../components/WhatsAppButton.jsx";

export default function Feq() {
  const faqData = [
    { question: "האם יש מינימום למשלוח?", answer: "לא. ניתן לבצע משלוח למשלוח אחד." },
    { question: "האם מחיר המשלוח משתנה מיעד ליעד?", answer: "כן, המחיר משתנה בהתאם ליעד כמו אילת והערבה." },
    { question: "האם יש אחריות על המוצרים?", answer: "כן, אנו נותנים אחריות בהתאם למדיניות החברה." },
    { question: "מהי הגבלת הגודל והמשקל לחבילה יחידה?", answer: "הגבלת הגודל והמשקל מפורטת בתקנון החברה." },
    { question: "האם זמני ההפצה משתנים לפי אזורים בארץ?", answer: "כן. זמני ההפצה משתנים לפי האזורים. יש להתעדכן בתקנון החברה." },
    { question: "איך אפשר לעקוב אחרי החבילה שלי?", answer: " ניתן לעקוב אחרי החבילה באמצעות קישור המעקב שנשלח בהודעת המשלוח גם אתר הלוקחות." },
    { question: "מהי מדיניות הביטול וההחזרה?", answer: "ניתן לבטל או להחזיר מוצרים בהתאם למדיניות החברה, תוך 14 ימים ממועד ההזמנה." },
  ];

  const [openIndex, setOpenIndex] = useState(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // עדכון רספונסיבי לפי רוחב חלון
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // בדיקה אם desktop או mobile
  const isDesktop = windowWidth > 768;

  return (
    <div id="home">
      <section className={`faq-wrapper ${isDesktop ? "desktop" : "mobile"}`}>
        {isDesktop ? (
          <>
            {/* תמונה משמאל */}
            <div className="faq-image">
              <img src={sideImage} alt="תמונה צד" />
            </div>
            {/* שאלות מימין */}
            <div className="faq-section">
              <h2>שאלות ותשובות</h2>
              <div className="faq-list">
                {faqData.map((item, index) => (
                  <div className={`faq-item ${openIndex === index ? "open" : ""}`} key={index}>
                    <div className="faq-question" onClick={() => toggleQuestion(index)}>
                      <span>{item.question}</span>
                      <span className="arrow">{openIndex === index ? "▲" : "▼"}</span>
                    </div>
                    {openIndex === index && (
                      <div className="faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* מובייל – שאלות למעלה, תמונה למטה */}
            <div className="faq-section">
              <br></br>
              <br></br>
              <br></br>
              <br></br>
              <br></br>
              <br></br>
              <h2>שאלות ותשובות</h2>
              <div className="faq-list">
                {faqData.map((item, index) => (
                  <div className={`faq-item ${openIndex === index ? "open" : ""}`} key={index}>
                    <div className="faq-question" onClick={() => toggleQuestion(index)}>
                      <span>{item.question}</span>
                      <span className="arrow">{openIndex === index ? "▲" : "▼"}</span>
                    </div>
                    {openIndex === index && (
                      <div className="faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="faq-image">
              <img src={sideImage} alt="תמונה צד" />
            </div>
          </>
        )}
      </section>

      <ContactForm variant="dark-neon" />
      <WhatsAppButton />
      <AppNavbar />
    </div>
  );
}
