import React from "react";
import "../styles/NeedHelp.css";

const NeedHelp = () => {
  return (
    <div className="help-container">
      <h1 className="help-title">Need <span className="gradient-span">Help?</span></h1>
      <p className="help-subtitle">We’re here to assist you. Contact us anytime!</p>

      <div className="help-card">
        <h2>Contact Details</h2>
        <ul>
          <li><strong>Email:</strong> support@example.com</li>
          <li><strong>Phone:</strong> +91 98765 43210</li>
          <li><strong>Support Hours:</strong> Mon–Fri, 9:00 AM – 6:00 PM IST</li>
        </ul>
      </div>

      <div className="help-card">
        <h2>Quick Links</h2>
        <ul>
          <li><a>/faqFAQ</a></li>
          <li><a>/contactContact Form</a></li>
          <li><a>/guidesUser Guides</a></li>
        </ul>
      </div>
    </div>
  );
};

export default NeedHelp;
