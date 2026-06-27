"use client";

import React, { useState } from "react";
import SectionPill from "../ui/SectionPill";
import { motion } from "framer-motion";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    
    setLoading(true);
    setStatus("idle");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    } finally {
      setLoading(false);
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

        {/* Form Container */}
        <motion.div
          className="contact-form-wrapper"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="contact-info">
            <h3 className="contact-heading">Let's talk about your project</h3>
            <p className="contact-text">
              Ready to automate your workflows or build a high-performance website? 
              Fill out the form, or reach us directly at:
            </p>
            <a href="mailto:hello@sharksystems.com" className="contact-email-link">
              hello@sharksystems.com
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name" className="contact-label">Full Name</label>
              <input
                id="name"
                type="text"
                placeholder="e.g. John Doe"
                className="contact-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email" className="contact-label">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="e.g. john@company.com"
                className="contact-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message" className="contact-label">Project Details</label>
              <textarea
                id="message"
                placeholder="Tell us about your goals, timelines, and budget..."
                className="contact-textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={4}
              />
            </div>
            <button type="submit" className="contact-submit-btn" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
            
            {status === "success" && (
              <p className="form-status success">Message sent successfully! We'll be in touch.</p>
            )}
            {status === "error" && (
              <p className="form-status error">Something went wrong. Please try emailing us directly.</p>
            )}
          </form>
        </motion.div>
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

        .contact-form-wrapper {
          width: 100%;
          max-width: 900px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: flex-start;
          background: rgba(17, 17, 17, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 24px;
          padding: 48px;
          backdrop-filter: blur(12px);
        }

        .contact-info {
          display: flex;
          flex-direction: column;
        }

        .contact-heading {
          font-size: 32px;
          font-weight: 800;
          line-height: 1.2;
          color: var(--text-primary);
          margin-bottom: 16px;
        }

        .contact-text {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 24px;
        }

        .contact-email-link {
          font-size: 18px;
          font-weight: 600;
          color: var(--brand-blue);
          text-decoration: underline;
          text-underline-offset: 4px;
          transition: color 0.3s ease;
        }

        .contact-email-link:hover {
          color: #ffffff;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
          width: 100%;
        }

        .form-group {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .contact-label {
          font-size: 12px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.85);
          margin-left: 4px;
        }

        .contact-input,
        .contact-textarea {
          width: 100%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 16px 20px;
          color: var(--text-primary);
          font-family: var(--font-inter), sans-serif;
          font-size: 14px;
          outline: none;
          transition: all 0.3s ease;
        }

        .contact-textarea {
          resize: vertical;
          min-height: 120px;
        }

        .contact-input:focus,
        .contact-textarea:focus {
          border-color: var(--brand-blue);
          box-shadow: 0 0 0 1px var(--brand-blue);
          background: rgba(255, 255, 255, 0.05);
        }

        .contact-input::placeholder,
        .contact-textarea::placeholder {
          color: rgba(255, 255, 255, 0.3);
        }

        .contact-submit-btn {
          background: var(--brand-blue);
          color: #ffffff;
          border: none;
          border-radius: 12px;
          padding: 16px 24px;
          font-family: var(--font-inter), sans-serif;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .contact-submit-btn:hover:not(:disabled) {
          background: #5aabf5;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(62, 158, 240, 0.3);
        }

        .contact-submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .form-status {
          font-size: 13px;
          text-align: center;
          margin-top: 8px;
          font-weight: 500;
        }

        .form-status.success {
          color: #4ade80;
        }

        .form-status.error {
          color: #f87171;
        }

        @media (max-width: 992px) {
          .contact-form-wrapper {
            grid-template-columns: 1fr;
            gap: 40px;
            padding: 32px;
          }
        }

        @media (max-width: 576px) {
          .contact-form-wrapper {
            padding: 24px;
            border-radius: 16px;
          }

          .contact-heading {
            font-size: 28px;
          }
        }
      `}</style>
    </section>
  );
}
