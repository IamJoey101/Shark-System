"use client";

import React from "react";
import { motion } from "framer-motion";

const values = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4L4 10v12l12 6 12-6V10L16 4z" stroke="#00f5d4" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M4 10l12 6m0 0l12-6M16 16v12" stroke="#00f5d4" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="16" r="3" fill="rgba(0,245,212,0.2)" stroke="#00f5d4" strokeWidth="1"/>
      </svg>
    ),
    title: "Our Mission",
    desc: "To empower modern Nigerian businesses by eliminating repetitive tasks and building digital systems that generate revenue while you sleep — so your team can focus on growth.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="12" stroke="#a855f7" strokeWidth="1.5"/>
        <path d="M10 16l4 4 8-8" stroke="#a855f7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="16" cy="16" r="4" fill="rgba(168,85,247,0.15)"/>
        <path d="M16 4v3M16 25v3M4 16h3M25 16h3" stroke="#a855f7" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Our Philosophy",
    desc: "We believe the web should work for you, not the other way around. Every system we build is designed to run flawlessly 24/7/365, unlocking true commercial freedom.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="8" width="24" height="18" rx="3" stroke="#3b82f6" strokeWidth="1.5"/>
        <path d="M10 6V4M16 6V4M22 6V4" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M9 16h14M9 20h8" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="20" y="18" width="5" height="5" rx="1" fill="rgba(59,130,246,0.3)" stroke="#3b82f6" strokeWidth="1"/>
      </svg>
    ),
    title: "Our Expertise",
    desc: "Specialized in high-performance web engineering, e-commerce platforms, AI chatbots, and custom workflow automations — purpose-built for the Nigerian market and beyond.",
  },
];

export default function Company() {
  return (
    <section className="company-section" id="company">
      {/* Glow */}
      <div className="company-glow" />

      <div className="company-container">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-pill-premium">🏢 &nbsp;Company</span>
        </motion.div>

        {/* Heading */}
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
          Shark Systems was founded on a simple belief: human intelligence should never
          be wasted on robotic, repetitive tasks.
        </motion.p>

        {/* Cards grid */}
        <div className="company-grid">
          {values.map((val, idx) => (
            <motion.div
              key={idx}
              className="company-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
            >
              {/* Top accent line */}
              <div className={`card-accent card-accent--${idx === 0 ? "teal" : idx === 1 ? "purple" : "blue"}`} />

              <div className="card-icon-wrap">{val.icon}</div>
              <h3 className="card-title">{val.title}</h3>
              <p className="card-desc">{val.desc}</p>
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
          background: rgba(0, 245, 212, 0.06);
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
          font-size: 15px;
          color: #94a3b8;
          max-width: 560px;
          margin: 0 auto 64px;
          line-height: 1.7;
        }

        .company-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .company-card {
          background: #0e0e20;
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 16px;
          padding: 32px 28px;
          text-align: left;
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
        }

        .company-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 40px rgba(0,0,0,0.4);
        }

        .company-card:hover .card-accent { opacity: 1; }

        .card-accent {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          opacity: 0.6;
          transition: opacity 0.3s ease;
          border-radius: 16px 16px 0 0;
        }
        .card-accent--teal { background: linear-gradient(90deg, transparent, #00f5d4, transparent); }
        .card-accent--purple { background: linear-gradient(90deg, transparent, #a855f7, transparent); }
        .card-accent--blue { background: linear-gradient(90deg, transparent, #3b82f6, transparent); }

        .card-icon-wrap {
          width: 56px; height: 56px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }

        .card-title {
          font-size: 17px;
          font-weight: 700;
          color: #f1f5f9;
          margin-bottom: 12px;
          letter-spacing: -0.01em;
        }

        .card-desc {
          font-size: 13px;
          line-height: 1.7;
          color: #94a3b8;
        }

        @media (max-width: 992px) {
          .company-grid {
            grid-template-columns: 1fr;
            max-width: 520px;
            margin: 0 auto;
          }
        }

        @media (max-width: 768px) {
          .company-section { padding: 80px 0; }
          .company-heading { font-size: 32px; }
        }
      `}</style>
    </section>
  );
}
