"use client";

import { useState } from "react";
import "./contact.css";

/* ── SVG Icons ── */
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M22 4L12 13 2 4" />
  </svg>
);
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const photos = [
    "/contact1.jpg",
    "/contact2.jpg",
    "/contact3.jpg",
    "/contact4.jpg",
    "/contact5.jpg",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks ${form.name}! Message sent.`);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-page">
      {/* ─── PHOTO FAN SECTION ─── */}
      <section className="photo-fan-section">
        <div className="fan-wrapper">
          {photos.map((src, i) => (
            <div key={i} className={`fan-card fan-card-${i + 1}`}>
              <img src={src} alt={`Photo ${i + 1}`} />
            </div>
          ))}
        </div>
      </section>

      {/* ─── CONTACT FORM SECTION ─── */}
      <section className="contact-form-section">
        <h2>Get in Touch with me</h2>

        <div className="contact-inner">
          {/* Left — photo + socials */}
          <div className="contact-left">
            <div className="contact-photo">
              <img src="/hero-vignesh.jpg" alt="Vigneshwaran" />
            </div>
            <div className="social-icons">
              <a href="#" className="social-icon" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href="#" className="social-icon" aria-label="Email">
                <MailIcon />
              </a>
              <a href="#" className="social-icon" aria-label="Phone">
                <PhoneIcon />
              </a>
            </div>
          </div>

          {/* Right — form */}
          <form className="contact-right" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name :</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>
            <div className="form-group">
              <label>E-mail :</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your email"
                required
              />
            </div>
            <div className="form-group">
              <label>Message :</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your message"
                required
              />
            </div>
            <button type="submit" className="submit-btn">
              submit
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
