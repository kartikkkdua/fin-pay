import React, { useState } from "react";
import "./HelpSupport.css";

const HelpSupport = () => {
  const [search, setSearch] = useState("");
  const faqs = [
    { question: "How do I reset my password?", answer: "Go to settings and click 'Change Password'." },
    { question: "How do I enable 2FA?", answer: "Go to Profile & Settings and toggle 'Enable 2FA'." },
  ];

  return (
    <div className="help-container">
      <h2>Help & Support</h2>
      <input
        type="text"
        placeholder="Search FAQs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="faq-section">
        {faqs
          .filter((faq) => faq.question.toLowerCase().includes(search.toLowerCase()))
          .map((faq, index) => (
            <div key={index} className="faq-item">
              <h4>{faq.question}</h4>
              <p>{faq.answer}</p>
            </div>
          ))}
      </div>
      <button className="live-chat">Chat with Support</button>
    </div>
  );
};

export default HelpSupport;
