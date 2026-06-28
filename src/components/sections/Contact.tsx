"use client";

import React, { useState } from "react";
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
        setName(""); setEmail(""); setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-glow-brand" />
      <div className="contact-glow-purple" />

      <div className="contact-container">
        {/* Left: info */}
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-pill-premium" style={{ marginBottom: "28px", display: "inline-flex" }}>✉ &nbsp;Contact Us</span>

          <h2 className="contact-heading font-display">
            Ready to<br />
            <span className="gradient-teal-purple">Launch?</span>
          </h2>

          <p className="contact-body">
            Tell us about your project. Start building the future together.
          </p>

          <div className="contact-email-block">
            <div className="email-icon">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="4" width="16" height="12" rx="2" stroke="#00f5d4" strokeWidth="1.3"/>
                <path d="M2 7l8 5 8-5" stroke="#00f5d4" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <p className="email-label">Email us directly</p>
              <a href="mailto:hello@sharksystems.io" className="email-link">hello@sharksystems.io</a>
            </div>
          </div>

          <div className="contact-detail-block">
            <div className="detail-item">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6" stroke="#94a3b8" strokeWidth="1.2"/>
                <path d="M8 5v3l2 2" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
              <span>Response within 24 hours</span>
            </div>
            <div className="detail-item">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M13 11.5c0 .83-.25 1.62-.75 2.18C11.75 14.25 10 15 8 15s-3.75-.75-4.25-1.32C3.25 13.12 3 12.33 3 11.5c0-2.5 2.24-4.5 5-4.5s5 2 5 4.5z" stroke="#94a3b8" strokeWidth="1.2"/>
                <circle cx="8" cy="5" r="2.5" stroke="#94a3b8" strokeWidth="1.2"/>
              </svg>
              <span>Free initial consultation</span>
            </div>
            <div className="detail-item">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 2L2 5v6l6 3 6-3V5L8 2z" stroke="#94a3b8" strokeWidth="1.2" strokeLinejoin="round"/>
                <path d="M2 5l6 3m0 0l6-3M8 8v6" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
              <span>Milestone-based billing</span>
            </div>
          </div>
        </motion.div>

        {/* Right: form */}
        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="cnt-name" className="form-label">Full Name</label>
              <input
                id="cnt-name"
                type="text"
                placeholder="e.g. John Doe"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="cnt-email" className="form-label">Email Address</label>
              <input
                id="cnt-email"
                type="email"
                placeholder="john@company.com"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="cnt-msg" className="form-label">Project Details</label>
            <textarea
              id="cnt-msg"
              placeholder="Tell us about your goals, timeline, and budget..."
              className="form-input form-textarea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={5}
            />
          </div>

          <button type="submit" className="form-submit" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner" />
                Sending...
              </>
            ) : (
              <>
                Send Message
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 8h12M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </>
            )}
          </button>

          {status === "success" && (
            <p className="form-feedback success">✓ Message sent! We&apos;ll be in touch within 24 hours.</p>
          )}
          {status === "error" && (
            <p className="form-feedback error">✕ Something went wrong. Email us directly at hello@sharksystems.io</p>
          )}
        </motion.form>
      </div>

      <style jsx global>{`
        .contact-section {
          position: relative;
          padding: 120px 0;
          background: #05050f;
          overflow: hidden;
        }

        .contact-glow-teal {
          position: absolute; width: 500px; height: 500px; border-radius: 50%;
          background: rgba(0,245,212,0.06); filter: blur(100px);
          top: -100px; left: -100px; pointer-events: none;
        }
        .contact-glow-purple {
          position: absolute; width: 400px; height: 400px; border-radius: 50%;
          background: rgba(168,85,247,0.06); filter: blur(100px);
          bottom: -50px; right: -50px; pointer-events: none;
        }

        .contact-container {
          width: 90%;
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 80px;
          align-items: center;
          position: relative;
          z-index: 10;
        }

        /* Info side */
        .contact-info { display: flex; flex-direction: column; }

        .contact-heading {
          font-size: clamp(36px, 5vw, 60px);
          font-weight: 900;
          line-height: 1.1;
          color: #f1f5f9;
          text-transform: uppercase;
          letter-spacing: -0.01em;
          margin-bottom: 16px;
        }

        .contact-body {
          font-size: 15px;
          color: #94a3b8;
          line-height: 1.7;
          margin-bottom: 36px;
        }

        .contact-email-block {
          display: flex;
          align-items: center;
          gap: 14px;
          background: rgba(0,245,212,0.05);
          border: 1px solid rgba(0,245,212,0.12);
          border-radius: 12px;
          padding: 16px 20px;
          margin-bottom: 28px;
        }

        .email-icon {
          width: 40px; height: 40px;
          background: rgba(0,245,212,0.08);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .email-label {
          font-size: 11px;
          color: #64748b;
          font-weight: 500;
          margin-bottom: 3px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .email-link {
          font-size: 14px;
          font-weight: 700;
          color: #00f5d4;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .email-link:hover { color: #fff; }

        .contact-detail-block {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          color: #64748b;
        }

        /* Form side */
        .contact-form {
          background: #0e0e20;
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px;
          padding: 40px 36px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .form-label {
          font-size: 11.5px;
          font-weight: 600;
          color: #94a3b8;
          letter-spacing: 0.03em;
        }

        .form-input {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 10px;
          padding: 14px 16px;
          color: #f1f5f9;
          font-family: var(--font-body);
          font-size: 14px;
          outline: none;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
          width: 100%;
        }

        .form-input:focus {
          border-color: rgba(0,245,212,0.5);
          box-shadow: 0 0 0 3px rgba(0,245,212,0.08);
          background: rgba(0,245,212,0.03);
        }

        .form-input::placeholder { color: #334155; }

        .form-textarea {
          resize: vertical;
          min-height: 130px;
          line-height: 1.6;
        }

        .form-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          padding: 16px 24px;
          background: linear-gradient(135deg, #00f5d4 0%, #a855f7 100%);
          color: #000;
          font-family: var(--font-body);
          font-size: 15px;
          font-weight: 800;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          letter-spacing: 0.01em;
        }

        .form-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(0,245,212,0.25);
          filter: brightness(1.1);
        }

        .form-submit:disabled { opacity: 0.65; cursor: not-allowed; }

        .spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(0,0,0,0.2);
          border-top-color: #000;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        .form-feedback {
          font-size: 13px;
          font-weight: 500;
          text-align: center;
          padding: 12px;
          border-radius: 8px;
        }

        .form-feedback.success {
          color: #00f5d4;
          background: rgba(0,245,212,0.08);
          border: 1px solid rgba(0,245,212,0.2);
        }

        .form-feedback.error {
          color: #f87171;
          background: rgba(248,113,113,0.08);
          border: 1px solid rgba(248,113,113,0.2);
        }

        @media (max-width: 992px) {
          .contact-container { grid-template-columns: 1fr; gap: 48px; }
        }

        @media (max-width: 768px) {
          .contact-section { padding: 80px 0; }
          .contact-heading { font-size: 36px; }
          .contact-form { padding: 28px 22px; }
          .form-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
