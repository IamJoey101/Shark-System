"use client";

import React from "react";
import { motion } from "framer-motion";

const resources = [
  {
    tag: "GUIDE",
    tagColor: "teal",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M8 4h12l8 8v16H8V4z" stroke="#00f5d4" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M20 4v8h8" stroke="#00f5d4" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M12 14h8M12 18h8M12 22h5" stroke="#00f5d4" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Business Automation Starter Guide",
    desc: "A practical breakdown of how Nigerian businesses can start automating repetitive tasks with zero technical experience.",
  },
  {
    tag: "TEMPLATE",
    tagColor: "purple",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="3" y="3" width="12" height="12" rx="2" stroke="#a855f7" strokeWidth="1.5"/>
        <rect x="17" y="3" width="12" height="12" rx="2" stroke="#a855f7" strokeWidth="1.5"/>
        <rect x="3" y="17" width="12" height="12" rx="2" stroke="#a855f7" strokeWidth="1.5"/>
        <rect x="17" y="17" width="12" height="12" rx="2" fill="rgba(168,85,247,0.15)" stroke="#a855f7" strokeWidth="1.5"/>
        <path d="M23 21v6M20 24h6" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Notion Business OS Template",
    desc: "A complete operating system template for small business owners to manage projects, clients, and revenue in one place.",
  },
  {
    tag: "FRAMEWORK",
    tagColor: "blue",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M4 28V10l12-7 12 7v18" stroke="#3b82f6" strokeWidth="1.5" strokeLinejoin="round"/>
        <rect x="12" y="18" width="8" height="10" rx="1" stroke="#3b82f6" strokeWidth="1.5"/>
        <rect x="8" y="14" width="5" height="5" rx="1" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth="1"/>
        <rect x="19" y="14" width="5" height="5" rx="1" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth="1"/>
        <path d="M16 3v5" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "90-Day Digital Growth Framework",
    desc: "The exact roadmap Shark Systems uses to take a business from zero online presence to a converting digital machine in 90 days.",
  },
];

export default function Resources() {
  return (
    <section className="resources-section" id="resources">
      <div className="resources-glow" />

      <div className="resources-container">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <span className="section-pill-premium">📚 &nbsp;Resources</span>
        </motion.div>

        <motion.h2 className="resources-heading font-display" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
          Free Tools &amp; Guides<br />
          <span className="gradient-teal-purple">For Nigerian Businesses</span>
        </motion.h2>

        <motion.p className="resources-sub" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
          Actionable resources to help you understand automation, systems, and digital growth — before you even hire us.
        </motion.p>

        <div className="resources-grid">
          {resources.map((res, idx) => (
            <motion.div
              key={idx}
              className="resource-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
            >
              {/* Tag + Download icon */}
              <div className="resource-top">
                <span className={`resource-tag resource-tag--${res.tagColor}`}>{res.tag}</span>
                <a href="#contact" className="resource-download" aria-label="Request Access">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 3v7M5 7l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M3 12h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </a>
              </div>

              {/* Icon */}
              <div className={`resource-icon resource-icon--${res.tagColor}`}>
                {res.icon}
              </div>

              <h3 className="resource-title">{res.title}</h3>
              <p className="resource-desc">{res.desc}</p>

              <a href="#contact" className="resource-cta">
                Request Access
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .resources-section {
          position: relative;
          padding: 120px 0;
          background: #05050f;
          overflow: hidden;
        }

        .resources-glow {
          position: absolute; width: 500px; height: 300px; border-radius: 50%;
          background: rgba(0,245,212,0.05); filter: blur(100px);
          bottom: 0; right: 0; pointer-events: none;
        }

        .resources-container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          position: relative;
          z-index: 10;
        }

        .resources-heading {
          font-size: clamp(30px, 4.5vw, 50px);
          font-weight: 900;
          line-height: 1.15;
          color: #f1f5f9;
          margin: 24px 0 16px;
          text-transform: uppercase;
          letter-spacing: -0.01em;
        }

        .resources-sub {
          font-size: 15px;
          color: #94a3b8;
          max-width: 560px;
          margin: 0 auto 64px;
          line-height: 1.7;
        }

        .resources-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          text-align: left;
        }

        .resource-card {
          background: #0e0e20;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 18px;
          padding: 28px 24px;
          display: flex;
          flex-direction: column;
          transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
        }

        .resource-card:hover {
          border-color: rgba(0,245,212,0.25);
          transform: translateY(-5px);
          box-shadow: 0 0 30px rgba(0,245,212,0.07);
        }

        .resource-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .resource-tag {
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.12em;
          padding: 4px 10px;
          border-radius: 4px;
          text-transform: uppercase;
        }

        .resource-tag--teal { color: #00f5d4; background: rgba(0,245,212,0.1); border: 1px solid rgba(0,245,212,0.2); }
        .resource-tag--purple { color: #a855f7; background: rgba(168,85,247,0.1); border: 1px solid rgba(168,85,247,0.2); }
        .resource-tag--blue { color: #3b82f6; background: rgba(59,130,246,0.1); border: 1px solid rgba(59,130,246,0.2); }

        .resource-download {
          width: 32px; height: 32px;
          border-radius: 8px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94a3b8;
          text-decoration: none;
          transition: all 0.25s ease;
        }
        .resource-download:hover {
          background: rgba(0,245,212,0.1);
          border-color: rgba(0,245,212,0.3);
          color: #00f5d4;
        }

        .resource-icon {
          width: 60px; height: 60px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }

        .resource-icon--teal { background: rgba(0,245,212,0.07); border: 1px solid rgba(0,245,212,0.15); }
        .resource-icon--purple { background: rgba(168,85,247,0.07); border: 1px solid rgba(168,85,247,0.15); }
        .resource-icon--blue { background: rgba(59,130,246,0.07); border: 1px solid rgba(59,130,246,0.15); }

        .resource-title {
          font-size: 16px;
          font-weight: 700;
          color: #f1f5f9;
          margin-bottom: 10px;
          line-height: 1.3;
          letter-spacing: -0.01em;
        }

        .resource-desc {
          font-size: 12.5px;
          line-height: 1.7;
          color: #94a3b8;
          margin-bottom: 24px;
          flex-grow: 1;
        }

        .resource-cta {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 700;
          color: #00f5d4;
          text-decoration: none;
          transition: gap 0.2s ease;
        }
        .resource-cta:hover { gap: 10px; }

        @media (max-width: 992px) {
          .resources-grid { grid-template-columns: 1fr 1fr; }
        }

        @media (max-width: 768px) {
          .resources-section { padding: 80px 0; }
          .resources-heading { font-size: 30px; }
          .resources-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
