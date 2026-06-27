"use client";

import React from "react";
import { motion } from "framer-motion";

const services = [
  {
    num: "01",
    color: "teal",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="3" y="5" width="26" height="20" rx="3" stroke="#00f5d4" strokeWidth="1.5"/>
        <path d="M3 11h26" stroke="#00f5d4" strokeWidth="1.5"/>
        <circle cx="7.5" cy="8" r="1.2" fill="#00f5d4"/>
        <circle cx="11.5" cy="8" r="1.2" fill="#00f5d4"/>
        <path d="M9 17h8M9 20.5h14" stroke="#00f5d4" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M22 15l3 3-3 3" stroke="#00f5d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Business Website Design",
    desc: "A professional, mobile-responsive website that positions your business as the credible, trustworthy operation it is. We design, develop, and hand it over with a full walkthrough.",
    comingSoon: false,
  },
  {
    num: "02",
    color: "purple",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M3 5l4 14h18M8 25.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0zM20 25.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0z" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 19h16l2-8H6" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 12v4M18 12v4" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "E-Commerce Platform",
    desc: "We build full e-commerce experiences on Shopify or WooCommerce — complete with payment gateway integration, product uploads, mobile optimisation, and 30-day post-launch support.",
    comingSoon: false,
  },
  {
    num: "03",
    color: "blue",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 3l-5 5 5 5M24 3l5 5-5 5" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 8v6M13 14h6M10 19h12M10 23h8" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="6" y="17" width="20" height="12" rx="2" stroke="#3b82f6" strokeWidth="1.5"/>
      </svg>
    ),
    title: "Landing Page Design",
    desc: "One page. One goal. Maximum conversion. Whether you're launching a product, generating leads, or filling event seats — we design high-converting landing pages that are fast and mobile-first.",
    comingSoon: false,
  },
  {
    num: "04",
    color: "dim",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="6" stroke="#475569" strokeWidth="1.5"/>
        <path d="M16 4v4M16 24v4M4 16h4M24 16h4" stroke="#475569" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7.76 7.76l2.83 2.83M21.41 21.41l2.83 2.83M21.41 10.59l2.83-2.83M7.76 24.24l2.83-2.83" stroke="#475569" strokeWidth="1.2" strokeLinecap="round"/>
        <circle cx="16" cy="16" r="2" fill="#475569"/>
      </svg>
    ),
    title: "AI Chatbot Integration",
    desc: "A custom AI assistant trained on your products and FAQs — deployed on your website or WhatsApp. Handles the first 80% of customer conversations automatically, qualifying leads 24/7.",
    comingSoon: true,
  },
  {
    num: "05",
    color: "dim",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M6 8h20M6 14h14M6 20h10M6 26h16" stroke="#475569" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="24" cy="20" r="5" stroke="#475569" strokeWidth="1.5"/>
        <path d="M22 20l1.5 1.5L26 18" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Business Automation",
    desc: "We map your manual workflows, identify every repetitive task, and eliminate them with intelligent automations built on Zapier and Make.com — saving you hours every week.",
    comingSoon: true,
  },
  {
    num: "06",
    color: "dim",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M4 6h24M4 6v20h24V6" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 12l4 4-4 4M16 20h6" stroke="#475569" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="24" cy="24" r="5" fill="#0e0e20" stroke="#475569" strokeWidth="1.5"/>
        <path d="M22 24h4M24 22v4" stroke="#475569" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    title: "AI-Powered CRM & Leads",
    desc: "Integrate custom CRM pipelines, automate lead capture, and trigger email/SMS sequences that cultivate leads on autopilot — turning raw interest into closed deals without manual tracking.",
    comingSoon: true,
  },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-glow" />

      <div className="services-container">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <span className="section-pill-premium">💼 &nbsp;Services</span>
        </motion.div>

        <motion.h2 className="services-heading font-display" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
          Everything Your Business<br />
          <span className="gradient-teal-purple">Needs to Scale</span>
        </motion.h2>

        <motion.p className="services-sub" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
          Two live services, more on the way. Every solution is built to perform from day one.
        </motion.p>

        <div className="services-grid">
          {services.map((svc, idx) => (
            <motion.div
              key={idx}
              className={`service-card service-card--${svc.color}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <div className="svc-top-row">
                <div className={`svc-icon svc-icon--${svc.color}`}>{svc.icon}</div>
                <div className="svc-num-wrap">
                  <span className="svc-num">{svc.num}</span>
                  {svc.comingSoon && <span className="svc-soon">[ coming soon ]</span>}
                </div>
              </div>
              <h3 className="svc-title">{svc.title}</h3>
              <p className="svc-desc">{svc.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .services-section {
          position: relative;
          padding: 120px 0;
          background: #05050f;
          overflow: hidden;
        }

        .services-glow {
          position: absolute; width: 500px; height: 500px; border-radius: 50%;
          background: rgba(168,85,247,0.06); filter: blur(100px);
          top: 50%; left: 50%; transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .services-container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          position: relative;
          z-index: 10;
        }

        .services-heading {
          font-size: clamp(30px, 4.5vw, 50px);
          font-weight: 900;
          line-height: 1.15;
          color: #f1f5f9;
          margin: 24px 0 16px;
          text-transform: uppercase;
          letter-spacing: -0.01em;
        }

        .services-sub {
          font-size: 15px;
          color: #94a3b8;
          max-width: 480px;
          margin: 0 auto 64px;
          line-height: 1.7;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          text-align: left;
        }

        .service-card {
          background: #0e0e20;
          border-radius: 16px;
          padding: 28px 24px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .service-card--teal {
          border: 1px solid rgba(0,245,212,0.2);
        }
        .service-card--teal:hover {
          transform: translateY(-5px);
          border-color: rgba(0,245,212,0.4);
          box-shadow: 0 0 30px rgba(0,245,212,0.08);
        }

        .service-card--purple {
          border: 1px solid rgba(168,85,247,0.2);
        }
        .service-card--purple:hover {
          transform: translateY(-5px);
          border-color: rgba(168,85,247,0.4);
          box-shadow: 0 0 30px rgba(168,85,247,0.08);
        }

        .service-card--blue {
          border: 1px solid rgba(59,130,246,0.2);
        }
        .service-card--blue:hover {
          transform: translateY(-5px);
          border-color: rgba(59,130,246,0.4);
          box-shadow: 0 0 30px rgba(59,130,246,0.08);
        }

        .service-card--dim {
          border: 1px solid rgba(255,255,255,0.05);
          opacity: 0.65;
        }

        .svc-top-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 18px;
        }

        .svc-icon {
          width: 52px; height: 52px;
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .svc-icon--teal { background: rgba(0,245,212,0.08); border: 1px solid rgba(0,245,212,0.18); }
        .svc-icon--purple { background: rgba(168,85,247,0.08); border: 1px solid rgba(168,85,247,0.18); }
        .svc-icon--blue { background: rgba(59,130,246,0.08); border: 1px solid rgba(59,130,246,0.18); }
        .svc-icon--dim { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06); }

        .svc-num-wrap {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 6px;
        }

        .svc-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 11px;
          font-weight: 700;
          color: #334155;
          letter-spacing: 0.05em;
        }

        .svc-soon {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          background: rgba(255,255,255,0.04);
          padding: 2px 6px;
          border-radius: 3px;
        }

        .svc-title {
          font-size: 16px;
          font-weight: 700;
          color: #f1f5f9;
          margin-bottom: 10px;
          letter-spacing: -0.01em;
        }

        .svc-desc {
          font-size: 12.5px;
          line-height: 1.7;
          color: #94a3b8;
        }

        @media (max-width: 992px) {
          .services-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 768px) {
          .services-section { padding: 80px 0; }
          .services-heading { font-size: 30px; }
          .services-grid { grid-template-columns: 1fr; max-width: 480px; margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}
