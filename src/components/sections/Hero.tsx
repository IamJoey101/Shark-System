"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* Animated grid background */}
      <div className="hero-grid" />

      {/* Radial glows */}
      <div className="hero-glow hero-glow-teal" />
      <div className="hero-glow hero-glow-purple" />

      <div className="hero-container">
        {/* Eyebrow label */}
        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow-dot" />
          THE FUTURE OF NIGERIAN BUSINESS
        </motion.div>

        {/* Main headline */}
        <motion.h1
          className="hero-headline font-display"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          THE WEB<br />
          DOESN&apos;T SLEEP.
          <br />
          <span className="gradient-teal-purple">NEITHER DO WE.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          We build high-performance websites, e-commerce platforms, and intelligent systems
          that run your business 24/7 — engineered for the Nigerian market and built to scale.
        </motion.p>

        {/* CTA row */}
        <motion.div
          className="hero-cta-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
        >
          <a href="#contact" className="btn-teal">
            Start a Project
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#services" className="btn-outline">View Services</a>
        </motion.div>

        {/* Feature mini-cards */}
        <motion.div
          className="hero-cards"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* Website Design */}
          <div className="hero-card">
            <div className="hero-card-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect x="2" y="4" width="24" height="20" rx="3" stroke="#00f5d4" strokeWidth="1.5"/>
                <path d="M2 9h24" stroke="#00f5d4" strokeWidth="1.5"/>
                <circle cx="6" cy="6.5" r="1" fill="#00f5d4"/>
                <circle cx="10" cy="6.5" r="1" fill="#00f5d4"/>
                <circle cx="14" cy="6.5" r="1" fill="#00f5d4"/>
                <rect x="6" y="13" width="8" height="1.5" rx="0.75" fill="#94a3b8"/>
                <rect x="6" y="16.5" width="12" height="1.5" rx="0.75" fill="#94a3b8"/>
                <rect x="6" y="20" width="6" height="1.5" rx="0.75" fill="#94a3b8"/>
              </svg>
            </div>
            <div>
              <p className="hero-card-title">Website Design</p>
              <p className="hero-card-desc">High-performance, mobile-first web experiences</p>
            </div>
          </div>

          {/* E-Commerce */}
          <div className="hero-card hero-card--active">
            <div className="hero-card-icon hero-card-icon--purple">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M3 3h3l2.5 12h13L24 8H8" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="11" cy="23" r="1.5" fill="#a855f7"/>
                <circle cx="19" cy="23" r="1.5" fill="#a855f7"/>
                <path d="M12 12l2 2 4-4" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <p className="hero-card-title hero-card-title--purple">E-Commerce</p>
              <p className="hero-card-desc">Full-stack stores with payment integration</p>
            </div>
          </div>

          {/* AI & Automation (coming soon) */}
          <div className="hero-card hero-card--dim">
            <div className="hero-card-icon hero-card-icon--dim">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M14 4v4M14 20v4M4 14H0M28 14h-4" stroke="#475569" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="14" cy="14" r="5" stroke="#475569" strokeWidth="1.5"/>
                <circle cx="14" cy="14" r="2" fill="#475569"/>
                <path d="M6.34 6.34l2.83 2.83M18.83 18.83l2.83 2.83M21.66 6.34l-2.83 2.83M9.17 18.83l-2.83 2.83" stroke="#475569" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <p className="hero-card-title hero-card-title--dim">AI & Automation</p>
              <p className="hero-card-desc hero-card-tag">Coming Soon</p>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #05050f;
          overflow: hidden;
          padding: 120px 0 60px;
        }

        /* Animated dot grid */
        .hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px);
          background-size: 40px 40px;
          animation: grid-fade 6s ease-in-out infinite;
          z-index: 0;
        }

        /* Glows */
        .hero-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          z-index: 0;
          pointer-events: none;
        }
        .hero-glow-teal {
          width: 600px; height: 600px;
          background: rgba(0, 245, 212, 0.12);
          top: -100px; left: -100px;
        }
        .hero-glow-purple {
          width: 500px; height: 500px;
          background: rgba(168, 85, 247, 0.1);
          bottom: -50px; right: -50px;
        }

        .hero-container {
          position: relative;
          z-index: 10;
          width: 90%;
          max-width: 900px;
          margin: 0 auto;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 28px;
        }

        /* Eyebrow */
        .hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: #00f5d4;
          text-transform: uppercase;
        }
        .eyebrow-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #00f5d4;
          box-shadow: 0 0 8px #00f5d4;
          animation: pulse-teal 2s ease-in-out infinite;
        }

        /* Headline */
        .hero-headline {
          font-size: clamp(42px, 8vw, 80px);
          font-weight: 900;
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: #f1f5f9;
          margin: 0;
          text-transform: uppercase;
        }

        /* Subtitle */
        .hero-subtitle {
          font-size: 16px;
          line-height: 1.7;
          color: #94a3b8;
          max-width: 620px;
          font-weight: 400;
        }

        /* CTA row */
        .hero-cta-row {
          display: flex;
          gap: 16px;
          align-items: center;
          flex-wrap: wrap;
          justify-content: center;
        }

        /* Feature mini-cards */
        .hero-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          width: 100%;
          margin-top: 20px;
        }

        .hero-card {
          background: rgba(14, 14, 32, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 14px;
          padding: 20px 18px;
          display: flex;
          align-items: flex-start;
          gap: 14px;
          text-align: left;
          backdrop-filter: blur(8px);
          transition: border-color 0.3s ease, transform 0.3s ease;
        }

        .hero-card:hover {
          border-color: rgba(0, 245, 212, 0.25);
          transform: translateY(-3px);
        }

        .hero-card--active {
          border-color: rgba(168, 85, 247, 0.25);
          background: rgba(14, 14, 32, 0.9);
        }

        .hero-card--dim { opacity: 0.6; cursor: default; }
        .hero-card--dim:hover { transform: none; border-color: rgba(255,255,255,0.07); }

        .hero-card-icon {
          width: 48px;
          height: 48px;
          min-width: 48px;
          background: rgba(0, 245, 212, 0.08);
          border: 1px solid rgba(0, 245, 212, 0.15);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-card-icon--purple {
          background: rgba(168, 85, 247, 0.08);
          border-color: rgba(168, 85, 247, 0.15);
        }

        .hero-card-icon--dim {
          background: rgba(71, 85, 105, 0.1);
          border-color: rgba(71, 85, 105, 0.2);
        }

        .hero-card-title {
          font-size: 14px;
          font-weight: 700;
          color: #00f5d4;
          margin-bottom: 4px;
        }

        .hero-card-title--purple { color: #a855f7; }
        .hero-card-title--dim { color: #475569; }

        .hero-card-desc {
          font-size: 11px;
          color: #94a3b8;
          line-height: 1.4;
        }

        .hero-card-tag {
          display: inline-block;
          background: rgba(71, 85, 105, 0.3);
          color: #64748b;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 2px 8px;
          border-radius: 4px;
        }

        @media (max-width: 768px) {
          .hero-headline { font-size: clamp(36px, 10vw, 56px); }
          .hero-subtitle { font-size: 14px; }
          .hero-cards { grid-template-columns: 1fr; }
          .hero-card--dim { display: none; }
        }

        @media (max-width: 480px) {
          .hero-cta-row { flex-direction: column; width: 100%; }
          .hero-cta-row a { width: 100%; justify-content: center; }
        }
      `}</style>
    </section>
  );
}
