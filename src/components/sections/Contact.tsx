"use client";

import React, { useState } from "react";
import SectionPill from "../ui/SectionPill";
import { motion } from "framer-motion";

export default function Contact() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert(`Success! We will contact you at ${email}`);
      setEmail("");
    }
  };

  return (
    <section className="contact-section" id="contact">
      {/* Background glow */}
      <div className="contact-container">
        {/* Section Pill */}
        <div className="pill-wrapper">
          <SectionPill icon="✉">Contact Us</SectionPill>
        </div>

        {/* Input Bar */}
        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <input
            type="email"
            placeholder="Email"
            className="contact-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="contact-submit-btn">
            Submit
          </button>
        </motion.form>
      </div>

      <style jsx global>{`
        .contact-section {
          position: relative;
          padding: 80px 0 120px 0;
          background-color: transparent;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
        }

        .contact-glow {
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 150px;
          height: 150px;
          opacity: 0.15;
        }

        .contact-container {
          width: 90%;
          max-width: 800px;
          display: flex;
          flex-direction: column;
          align-items: center;
          z-index: 10;
        }

        .pill-wrapper {
          margin-bottom: 40px;
        }

        .contact-form {
          width: 100%;
          max-width: 500px;
          height: 60px;
          background: #111111;
          border: 1px solid rgba(62, 158, 240, 0.6);
          box-shadow: 0 0 24px rgba(62, 158, 240, 0.25);
          border-radius: 50px;
          display: flex;
          align-items: center;
          padding: 6px 6px 6px 24px;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: all 0.3s ease;
          gap: 8px;
        }

        .contact-form:focus-within {
          box-shadow:
            0 0 30px 4px rgba(62, 158, 240, 0.35),
            0 0 0 1px rgba(9, 79, 255, 0.3);
          border-color: var(--brand-blue);
        }

        .contact-input {
          flex-grow: 1;
          background: none;
          border: none;
          color: var(--text-primary);
          font-family: var(--font-inter), sans-serif;
          font-size: 14px;
          outline: none;
        }

        .contact-input::placeholder {
          color: var(--brand-blue);
        }

        .contact-submit-btn {
          background: var(--brand-blue);
          color: #ffffff;
          border: none;
          border-radius: 50px;
          height: 46px;
          min-width: 100px;
          padding: 0 24px;
          font-family: var(--font-inter), sans-serif;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          flex-shrink: 0;
          letter-spacing: 0.01em;
        }

        .contact-submit-btn:hover {
          background: #5aabf5;
          box-shadow: 0 0 18px rgba(62, 158, 240, 0.5);
          transform: translateY(-1px);
        }

        .contact-submit-btn:active {
          transform: translateY(0);
        }

        @media (max-width: 576px) {
          .contact-form {
            height: auto;
            border-radius: 20px;
            flex-direction: column;
            padding: 16px;
            gap: 16px;
          }

          .contact-input {
            width: 100%;
            padding: 8px 0;
            text-align: center;
          }

          .contact-submit-btn {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
