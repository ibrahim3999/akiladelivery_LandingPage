import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../CSS/Feq.css";
import ContactForm from "../components/ContactForm";
import WhatsAppButton from "../components/WhatsAppButton.jsx";

const faqGroups = [
  {
    title: "מחירים ומשלוחים",
    items: [
      { question: "האם יש מינימום למשלוח?", answer: "לא. ניתן לבצע משלוח למשלוח אחד." },
      { question: "האם מחיר המשלוח משתנה מיעד ליעד?", answer: "כן, המחיר משתנה בהתאם ליעד כמו אילת והערבה." },
      { question: "מהי הגבלת הגודל והמשקל לחבילה יחידה?", answer: "הגבלת הגודל והמשקל מפורטת בתקנון החברה." },
    ],
  },
  {
    title: "זמנים ומעקב",
    items: [
      { question: "האם זמני ההפצה משתנים לפי אזורים בארץ?", answer: "כן. זמני ההפצה משתנים לפי האזורים. יש להתעדכן בתקנון החברה." },
      { question: "איך אפשר לעקוב אחרי החבילה שלי?", answer: "ניתן לעקוב אחרי החבילה באמצעות קישור המעקב שנשלח בהודעת המשלוח, וגם באזור הלקוחות באתר." },
    ],
  },
  {
    title: "אחריות וביטולים",
    items: [
      { question: "האם יש אחריות על המוצרים?", answer: "כן, אנו נותנים אחריות בהתאם למדיניות החברה." },
      { question: "מהי מדיניות הביטול וההחזרה?", answer: "ניתן לבטל או להחזיר מוצרים בהתאם למדיניות החברה, תוך 14 ימים ממועד ההזמנה." },
    ],
  },
];

export default function Feq() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId(openId === id ? null : id);

  return (
    <div id="home">
      <section className="faq-page" dir="rtl">
        <div className="faq-head">
          <h2>שאלות <span className="accent">ותשובות</span></h2>
          <p>תשובות מהירות לשאלות הנפוצות ביותר.</p>
        </div>

        {faqGroups.map((group, gi) => (
          <div className="faq-group" key={group.title}>
            <h3 className="faq-group-title">{group.title}</h3>

            <div className="faq-list">
              {group.items.map((item, ii) => {
                const id = `${gi}-${ii}`;
                const open = openId === id;
                return (
                  <div className={`faq-item ${open ? "open" : ""}`} key={id}>
                    <button
                      type="button"
                      className="faq-question"
                      onClick={() => toggle(id)}
                      aria-expanded={open}
                      aria-controls={`faq-answer-${id}`}
                    >
                      <span>{item.question}</span>
                      <span className="arrow" aria-hidden="true">▼</span>
                    </button>

                    <div
                      className="faq-answer-wrap"
                      id={`faq-answer-${id}`}
                      aria-hidden={!open}
                    >
                      <div className="faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* לא מצאתם תשובה */}
        <div className="faq-help">
          <div className="faq-help-text">
            <h3>לא מצאתם תשובה?</h3>
            <p>דברו איתנו ונחזור אליכם בהקדם.</p>
          </div>
          <div className="faq-help-actions">
            <a
              href="https://wa.me/972502334565"
              target="_blank"
              rel="noopener noreferrer"
              className="faq-btn faq-btn-dark"
            >
              וואטסאפ
            </a>
            <Link to="/contact" className="faq-btn faq-btn-outline">
              קבל הצעת מחיר
            </Link>
          </div>
        </div>
      </section>

      <WhatsAppButton />
    </div>
  );
}