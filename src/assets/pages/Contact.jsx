
import React, { useState } from "react";
import "./Contact.css";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    event.target.reset();
  };

  return (
    <main className="royal-contact page-enter">
      <Navbar />

      {/* ROYAL HERO */}
      <section className="contact-hero">
        <div className="contact-hero-shade"></div>

        <div className="contact-ornament top-ornament">✥</div>
        <div className="contact-ornament bottom-ornament">✥</div>

        <div className="contact-hero-content">
          <span className="contact-overline">
            ॥ पधारो म्हारे देश ॥
          </span>

          <div className="hero-divider">
            <span></span> ✦ <span></span>
          </div>

          <h1>
            We Welcome You
            <br />
            <em>With Open Hearts</em>
          </h1>

          <p>
            Every beautiful relationship begins with a conversation.
            We would be delighted to hear from you.
          </p>

          <a href="#royal-contact-form" className="contact-gold-button">
            WRITE TO US <span>↗</span>
          </a>
        </div>

        <div className="hero-bottom-caption">
          A LITTLE TRADITION · A LOT OF LOVE
        </div>
      </section>

      {/* WELCOME INTRO */}
      <section className="contact-intro">
        <div className="intro-ornament">❧</div>
        <span className="contact-section-label">
          A ROYAL INVITATION
        </span>

        <h2>
          Some Bonds Begin
          <br />
          With <em>Sweetness.</em>
        </h2>

        <p>
          Whether you are planning a celebration, looking for a
          thoughtful gift or simply wish to know more about our
          traditional mithai, our doors are always open.
        </p>

        <div className="intro-ornament">❧</div>
      </section>

      {/* CONTACT BODY */}
      <section className="contact-main">

        <div className="contact-information">
          <div className="contact-info-frame">
            <span className="contact-section-label">
              THE ROYAL COURTYARD
            </span>

            <h2>
              Let Us Make
              <br />
              Your Moments <em>Sweeter.</em>
            </h2>

            <p className="contact-description">
              We believe that every interaction deserves warmth,
              care and a personal touch. Reach out to our family
              and let us help you find something special.
            </p>

            <div className="royal-info-item">
              <span className="info-symbol">✧</span>
              <div>
                <small>PAY US A VISIT</small>
                <h3>Our Royal Address</h3>
                <p>Enter your shop address here, Rajasthan, India.</p>
              </div>
            </div>

            <div className="royal-info-item">
              <span className="info-symbol">✧</span>
              <div>
                <small>GIVE US A CALL</small>
                <h3>Phone & Enquiries</h3>
                <p>+91 XXXXX XXXXX</p>
              </div>
            </div>

            <div className="royal-info-item">
              <span className="info-symbol">✧</span>
              <div>
                <small>WRITE A LETTER</small>
                <h3>Email Us</h3>
                <p>hello@yourbrand.com</p>
              </div>
            </div>

            <div className="contact-social">
              <span>FOLLOW OUR JOURNEY</span>
              <a href="https://instagram.com/" target="_blank" rel="noreferrer">
                INSTAGRAM ↗
              </a>
            </div>
          </div>
        </div>

        {/* FORM */}
        <div className="royal-form-panel" id="royal-contact-form">
          <div className="form-top-ornament">✥</div>

          <span className="contact-section-label">
            YOUR MESSAGE AWAITS
          </span>

          <h2>
            Send Us A <em>Letter</em>
          </h2>

          <p className="form-intro">
            Share your thoughts with us. We would love to hear your story.
          </p>

          {submitted ? (
            <div className="form-success">
              <span>✧</span>
              <h3>Thank You!</h3>
              <p>
                Your message has been received in this demo.
                Connect a backend or email service to deliver enquiries.
              </p>
              <button onClick={() => setSubmitted(false)}>
                SEND ANOTHER MESSAGE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="royal-contact-form">

              <label htmlFor="contact-name">YOUR NAME</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Enter your full name"
                required
              />

              <div className="form-row">
                <div>
                  <label htmlFor="contact-email">EMAIL ADDRESS</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="Your email"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone">PHONE NUMBER</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="+91"
                  />
                </div>
              </div>

              <label htmlFor="contact-subject">WHAT IS IT ABOUT?</label>
              <select id="contact-subject" defaultValue="" required>
                <option value="" disabled>Select an enquiry</option>
                <option value="sweets">Mithai Enquiry</option>
                <option value="gifting">Royal Gifting</option>
                <option value="bulk">Bulk Orders</option>
                <option value="celebration">Wedding & Celebrations</option>
                <option value="other">Something Else</option>
              </select>

              <label htmlFor="contact-message">YOUR MESSAGE</label>
              <textarea
                id="contact-message"
                rows="5"
                placeholder="Tell us what is on your mind..."
                required
              ></textarea>

              <button type="submit" className="royal-submit-button">
                SEND YOUR MESSAGE <span>↗</span>
              </button>
            </form>
          )}

          <div className="form-bottom-note">
            WITH WARMTH & TRADITION
          </div>
        </div>
      </section>

      {/* ROYAL CLOSING */}
      <section className="contact-closing">
        <span>॥ शुभम् भवतु ॥</span>
        <h2>
          Your Visit Is Our
          <br />
          <em>Greatest Honour.</em>
        </h2>
        <p>THANK YOU FOR BEING A PART OF OUR STORY</p>
        <div className="closing-flower">✥</div>
      </section>
      <Footer />

    </main>
  );
}

export default Contact;
