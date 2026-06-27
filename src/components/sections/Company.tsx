"use client";

import React from "react";
import { motion } from "framer-motion";

const services = [
  {
    color: "teal",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="2" y="4" width="32" height="24" rx="3" stroke="#00f5d4" strokeWidth="1.5"/>
        <path d="M2 10h32" stroke="#00f5d4" strokeWidth="1.5"/>
        <circle cx="7" cy="7" r="1.3" fill="#00f5d4"/>
        <circle cx="11.5" cy="7" r="1.3" fill="#00f5d4"/>
        <circle cx="16" cy="7" r="1.3" fill="#00f5d4"/>
        <rect x="7" y="15" width="11" height="8" rx="1.5" fill="rgba(0,245,212,0.12)" stroke="#00f5d4" strokeWidth="1"/>
        <path d="M21 15h7M21 18h5M21 21h7" stroke="#00f5d4" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M14 30v2M22 30v2M10 32h16" stroke="#00f5d4" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
    title: "Website Design",
    desc: "High-performance, mobile-first websites that convert. Every page built for speed, SEO, and your customer's journey — delivered in under 14 days.",
    tag: "Available Now",
  },
  {
    color: "purple",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M4 6l5 16h18M10 28a2 2 0 1 0 4 0 2 2 0 0 0-4 0zM22 28a2 2 0 1 0 4 0 2 2 0 0 0-4 0z" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 22h18l2.5-10H7.5" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15 14l2 2 4-4" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "E-Commerce Platform",
    desc: "Full e-commerce stores on Shopify or WooCommerce — product uploads, Paystack/Flutterwave payments, and mobile optimisation included.",
    tag: "Available Now",
  },
  {
    color: "blue",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="4" y="6" width="28" height="22" rx="3" stroke="#3b82f6" strokeWidth="1.5"/>
        <path d="M4 12h28" stroke="#3b82f6" strokeWidth="1.5"/>
        <path d="M10 19l4 4 10-6" stroke="#3b82f6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="8" cy="9" r="1.2" fill="#3b82f6"/>
        <circle cx="12" cy="9" r="1.2" fill="#3b82f6"/>
        <path d="M10 32v-4M26 32v-4M7 32h22" stroke="#3b82f6" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
    title: "Landing Pages",
    desc: "One page. One goal. Maximum conversions. Fast, mobile-first landing pages that capture leads and fill your pipeline around the clock.",
    tag: "Available Now",
  },
];

export default function Company() {
  return (
    <section className="company-section" id="company">
      <div className="company-glow" />

      <div className="company-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-pill-premium">🏢 &nbsp;Company</span>
        </motion.div>

        <motion.h2
          className="company-heading font-display"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Built to Set Your<br />
          <span className="gradient-teal-purple">Business Free</span>
        </motion.h2>

        <motion.p
          className="company-sub"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Shark Systems builds the digital infrastructure modern Nigerian businesses need to grow —
          starting with two high-impact services, with more on the way.
        </motion.p>

        {/* Service cards */}
        <div className="company-grid">
          {services.map((svc, idx) => (
            <motion.div
              key={idx}
              className={`company-svc-card company-svc-card--${svc.color}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.13 }}
            >
              {/* Glowing top accent */}
              <div className={`svc-accent svc-accent--${svc.color}`} />

              <div className={`svc-icon-wrap svc-icon-wrap--${svc.color}`}>
                {svc.icon}
              </div>

              <div className={`svc-tag svc-tag--${svc.color}`}>
                <span className={`svc-tag-dot svc-tag-dot--${svc.color}`} />
                {svc.tag}
              </div>

              <h3 className="svc-title">{svc.title}</h3>
              <p className="svc-desc">{svc.desc}</p>

              <a href="#services" className={`svc-link svc-link--${svc.color}`}>
                Learn more
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M2 6.5h9M7.5 3l3.5 3.5-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .company-section {
          position: relative;
          padding: 120px 0;
          background: #05050f;
          overflow: hidden;
        }

        .company-glow {
          position: absolute;
          width: 500px; height: 500px;
          border-radius: 50%;
          background: rgba(0, 245, 212, 0.05);
          filter: blur(100px);
          top: 0; right: 0;
          pointer-events: none;
        }

        .company-container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          position: relative;
          z-index: 10;
        }

        .company-heading {
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 900;
          line-height: 1.15;
          color: #f1f5f9;
          margin: 24px 0 16px;
          text-transform: uppercase;
          letter-spacing: -0.01em;
        }

        .company-sub {
          font-size: 14px;
          color: #94a3b8;
          max-width: 560px;
          margin: 0 auto 64px;
          line-height: 1.75;
        }

        /* ─── Service card grid ─── */
        .company-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          text-align: left;
        }

        .company-svc-card {
          background: #0e0e20;
          border-radius: 18px;
          padding: 32px 26px;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          gap: 14px;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .company-svc-card--teal  { border: 1px solid rgba(0,   245, 212, 0.16); }
        .company-svc-card--purple{ border: 1px solid rgba(168,  85, 247, 0.16); }
        .company-svc-card--blue  { border: 1px solid rgba( 59, 130, 246, 0.16); }

        .company-svc-card--teal:hover  { transform: translateY(-7px); box-shadow: 0 20px 50px rgba(0,  245, 212, 0.1); border-color: rgba(0,  245, 212, 0.35); }
        .company-svc-card--purple:hover{ transform: translateY(-7px); box-shadow: 0 20px 50px rgba(168, 85, 247, 0.1); border-color: rgba(168, 85, 247, 0.35); }
        .company-svc-card--blue:hover  { transform: translateY(-7px); box-shadow: 0 20px 50px rgba( 59,130, 246, 0.1); border-color: rgba( 59,130, 246, 0.35); }

        /* Top glowing accent line */
        .svc-accent {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1.5px;
          border-radius: 18px 18px 0 0;
          opacity: 0.7;
        }
        .svc-accent--teal   { background: linear-gradient(90deg, transparent, #00f5d4 50%, transparent); }
        .svc-accent--purple { background: linear-gradient(90deg, transparent, #a855f7 50%, transparent); }
        .svc-accent--blue   { background: linear-gradient(90deg, transparent, #3b82f6 50%, transparent); }

        /* Icon */
        .svc-icon-wrap {
          width: 64px; height: 64px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .svc-icon-wrap--teal   { background: rgba(0,  245, 212, 0.08); border: 1px solid rgba(0,  245, 212, 0.18); }
        .svc-icon-wrap--purple { background: rgba(168, 85, 247, 0.08); border: 1px solid rgba(168, 85, 247, 0.18); }
        .svc-icon-wrap--blue   { background: rgba( 59,130, 246, 0.08); border: 1px solid rgba( 59,130, 246, 0.18); }

        /* Tag */
        .svc-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 20px;
          width: fit-content;
        }
        .svc-tag--teal   { color: #00f5d4; background: rgba(0,  245, 212, 0.1); border: 1px solid rgba(0,  245, 212, 0.22); }
        .svc-tag--purple { color: #a855f7; background: rgba(168, 85, 247, 0.1); border: 1px solid rgba(168, 85, 247, 0.22); }
        .svc-tag--blue   { color: #3b82f6; background: rgba( 59,130, 246, 0.1); border: 1px solid rgba( 59,130, 246, 0.22); }

        .svc-tag-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          animation: pulse-teal 2s ease-in-out infinite;
        }
        .svc-tag-dot--teal   { background: #00f5d4; }
        .svc-tag-dot--purple { background: #a855f7; animation: none; }
        .svc-tag-dot--blue   { background: #3b82f6; animation: none; }

        .svc-title {
          font-size: 20px;
          font-weight: 700;
          color: #f1f5f9;
          letter-spacing: -0.01em;
          margin: 0;
        }

        .svc-desc {
          font-size: 13px;
          line-height: 1.72;
          color: #94a3b8;
          flex-grow: 1;
          margin: 0;
        }

        .svc-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 12.5px;
          font-weight: 700;
          text-decoration: none;
          margin-top: 4px;
          transition: gap 0.2s ease;
        }
        .svc-link--teal   { color: #00f5d4; }
        .svc-link--purple { color: #a855f7; }
        .svc-link--blue   { color: #3b82f6; }
        .svc-link:hover   { gap: 9px; }

        @media (max-width: 992px) {
          .company-grid { grid-template-columns: 1fr; max-width: 480px; margin: 0 auto; }
        }

        @media (max-width: 768px) {
          .company-section { padding: 80px 0; }
          .company-heading { font-size: 32px; }
        }
      `}</style>
    </section>
  );
}
