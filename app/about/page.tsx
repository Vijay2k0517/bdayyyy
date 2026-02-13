"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import "./about.css";

/* ═══════════════════════════════════════════════
   HERO SECTION
   ═══════════════════════════════════════════════ */
function HeroSection() {
  return (
    <section className="hero-section">
      {/* Big red glow circle */}
      <div className="hero-red-circle" />

      {/* About / B'day boy labels */}
      <div className="hero-labels">
        <motion.span
          className="hero-label"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          About
        </motion.span>
        <motion.span
          className="hero-label"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          B&apos;day boy
        </motion.span>
      </div>

      {/* Person photo */}
      <motion.div
        className="hero-photo-wrapper"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <img src="/hero-vignesh.jpg" alt="Vigneshwaran" />
      </motion.div>

      {/* Large name */}
      <motion.h1
        className="hero-name"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.6 }}
      >
        VIGNESHWARAN
      </motion.h1>

      {/* Sub-info row */}
      <motion.div
        className="hero-info"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        <div className="hero-info-left">
          <h4>About Dude..</h4>
          <p>
            A celebration of life, dreams, and the incredible journey of turning
            21. Join us in honoring this special milestone that marks the
            beginning of an extraordinary chapter.
          </p>
        </div>
        <div className="hero-info-right">
          <p className="happy-text">Happy Birthday</p>
          <p className="celebration-text">CELEBRATION</p>
        </div>
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   PRODUCTION + BIRTHDATE ROW
   ═══════════════════════════════════════════════ */
function ProdDateRow() {
  return (
    <motion.div
      className="prod-date-row"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Stars */}
      <div className="production-label">
        <span>PRODUCTION</span>
        <div className="star-rating">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={18} fill="#ff0000" color="#ff0000" />
          ))}
        </div>
      </div>

      {/* Date circles */}
      <div className="date-circles">
        <motion.div
          className="date-circle"
          whileHover={{ scale: 1.12 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <span>17</span>
        </motion.div>
        <motion.div
          className="date-circle"
          whileHover={{ scale: 1.12 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <span className="date-month">FEB</span>
        </motion.div>
        <motion.div
          className="date-circle"
          whileHover={{ scale: 1.12 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <span>2005</span>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════
   IMAGE GALLERY SECTION
   ═══════════════════════════════════════════════ */
function GallerySection() {
  const photos = ["/gallery1.jpg", "/gallery2.jpg", "/gallery3.jpg"];

  return (
    <section className="gallery-section">
      <div className="gallery-inner">
        <div className="gallery-photos">
          {photos.map((src, i) => (
            <motion.div
              key={i}
              className="gallery-photo"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
            >
              <img src={src} alt={`Gallery ${i + 1}`} />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="gallery-text"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p>
            Even in difficult times, he never a complaint. He always had a calm
            sleep beside. His radically vibrated voice is hard enough but so what
            comfort.
          </p>
          <br />
          <p>
            Through the years, Vigneshwaran has grown into an incredible
            individual, touching lives with his kindness, humor, and unwavering
            spirit. These moments capture just a glimpse of the amazing journey.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   CELEBRATION ANNOUNCEMENT
   ═══════════════════════════════════════════════ */
function CelebrationSection() {
  return (
    <section className="celebration-section">
      <motion.h2
        className="celebration-text-main"
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2 }}
      >
        CELEBRATION{" "}
        <span className="of-text">of</span>{" "}
        <span className="turning-text">TURNING 21!</span>
      </motion.h2>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   TIMELINE SECTION
   ═══════════════════════════════════════════════ */
function TimelineSection() {
  const items = [
    { number: "01", active: true },
    { number: "02", active: true },
    { number: "03", active: true },
    { number: "04", active: false },
  ];

  return (
    <div className="timeline-section">
      <motion.div
        className="timeline-visual"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="timeline-line" />
        <div className="timeline-markers">
          {items.map((item, idx) => (
            <motion.div
              key={item.number}
              className="timeline-marker"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
            >
              <span className="marker-number">{item.number}</span>
              {item.active && <div className="marker-dot" />}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   CELEBRATE YOUR DAY
   ═══════════════════════════════════════════════ */
function CelebrateDay() {
  return (
    <section className="celebrate-section">
      <motion.h2
        className="celebrate-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        CELEBRATE YOUR DAY
      </motion.h2>

      <div className="celebrate-cards">
        <motion.div
          className="celebrate-card"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          whileHover={{ scale: 1.03 }}
        >
          <p>
            Every best day goes in an instant now. All of us friends gathered and
            threw a small surprise. Along that time, this was one of the
            important events I remember clearly. And this event played a role in
            my friendship even 10 years later.
          </p>
        </motion.div>

        <motion.div
          className="celebrate-card"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          whileHover={{ scale: 1.03 }}
        >
          <p>
            He skipped alone to Home far beyond expectations but on a small
            corner walked his Kind Nilla. And through it all she made everyone&apos;s
            day better because her kindness reached places that
            everyone&apos;s wished it would feel.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   HAPPY BIRTHDAY SECTION
   ═══════════════════════════════════════════════ */
function HappyBirthdaySection() {
  return (
    <section className="hbd-section">
      <div className="hbd-content">
        <motion.h2
          className="hbd-heading"
          initial={{ scale: 0.85 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          HAPPY BIRTHDAY
          <br />
          <span className="name-hl">VIGNESHWARAN</span>
        </motion.h2>

        <div className="hbd-grid">
          <motion.div
            className="hbd-img-large"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <img src="/hero-vignesh.jpg" alt="Vigneshwaran birthday" />
          </motion.div>

          <div className="hbd-messages">
            <motion.div
              className="msg-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <p>
                &ldquo;Wishing you a fantastic 21st birthday filled with love,
                laughter, and unforgettable memories. May this year bring you
                closer to all your dreams!&rdquo;
              </p>
            </motion.div>

            <motion.div
              className="msg-card"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <p>
                &ldquo;Happy 21st! You&apos;ve grown into such an amazing
                person. Here&apos;s to new adventures, endless possibilities,
                and a year full of joy!&rdquo;
              </p>
            </motion.div>

            <motion.div
              className="hbd-img-small"
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <img src="/gallery2.jpg" alt="Birthday celebration" />
            </motion.div>
          </div>
        </div>

        <motion.div
          className="hbd-final"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 1 }}
        >
          <p>
            Cheers to 21 years of being extraordinary! May your special day be
            as wonderful as you are, and may the year ahead be filled with
            success, happiness, and all the things that make life beautiful.
            Happy Birthday, Vigneshwaran! 🎉
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   ABOUT PAGE — MAIN EXPORT
   ═══════════════════════════════════════════════ */
export default function AboutPage() {
  return (
    <div className="about-page">
      <HeroSection />
      <ProdDateRow />
      <GallerySection />
      <CelebrationSection />
      <TimelineSection />
      <CelebrateDay />
      <HappyBirthdaySection />
    </div>
  );
}
