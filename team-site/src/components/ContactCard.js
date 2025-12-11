import React from "react";
import "./ContactCard.css";
import { Button } from "./Button";

function ContactCard() {
  return (
    <div className="contact-card">
      <div className="contact-card-content">
        <div className="contact-card-header">
          <h2 className="contact-card-title">Get Involved</h2>
          <p className="contact-card-subtitle">
            Ready to get involved? Fill out our Google Form and we'll be in
            touch.
          </p>
        </div>
        <Button
          link="https://forms.gle/N9xeWS7eBrRYzWuo9"
          buttonStyle="btn--primary"
          buttonSize="btn--large"
        >
          Open the Google Form
        </Button>
      </div>
    </div>
  );
}

export default ContactCard;
