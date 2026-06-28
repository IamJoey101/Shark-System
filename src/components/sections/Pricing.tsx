"use client";

import React from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const tiers = [
  {
    name: "Starter",
    description: "For solo businesses and SMEs getting their digital foundation right.",
    price: "₦250k",
    priceSuffix: "/ project",
    note: "Starting from. Final scope quoted per project.",
    bullets: [
      "Landing Page or 5-page Business Website",
      "Mobile-responsive & SEO-optimised",
      "Contact form with email notification",
      "Loom walkthrough on delivery",
      "1 round of revisions included",
      "Milestone billing (50% upfront)",
    ],
    cta: "Select Plan",
    highlighted: false,
    accentColor: "#00f5d4",
  },
  {
    name: "Growth",
    description: "For growing companies that need automation, CRM, and systems—not just a website.",
    price: "₦500k",
    priceSuffix: "/ project",
    note: "Starting from. Final scope quoted per project.",
    bullets: [
      "Everything in Starter, plus:",
      "Custom Workflow Automations",
      "CRM Integration (HubSpot / ActiveCampaign)",
      "Automated Lead Capture",
      "3 rounds of revisions included",
      "Priority Email Support",
    ],
    cta: "Select Plan",
    highlighted: true,
    accentColor: "#00f5d4",
  },
  {
    name: "Enterprise",
    description: "For corporates, large businesses, and diaspora brands with complex digital requirements.",
    price: "Custom",
    priceSuffix: "/ quote",
    note: "Scoped individually. Let's talk.",
    bullets: [
      "Everything in Growth, plus:",
      "Full-Stack Web App Development",
      "Advanced AI Chatbot Integration",
      "Complex API & ERP Integrations",
      "Dedicated Technical Account Manager",
      "24/7 SLA Support & Maintenance",
    ],
    cta: "Contact Us",
    highlighted: false,
    accentColor: "#a855f7",
  },
];

export default function Pricing() {
  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-glow-brand" />
      <div className="pricing-glow-purple" />

      <div className="pricing-container">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <span className="section-pill-premium">✦ &nbsp;Pricing</span>
        </motion.div>

        <motion.h2 className="pricing-heading font-display" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
          Transparent Pricing.<br />
          <span className="gradient-teal-purple">Zero Guesswork.</span>
        </motion.h2>

        <motion.p className="pricing-sub" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
          We bill in milestones — 50% upfront, 50% on delivery. No surprises. Every tier is
          a starting point; complex scopes are quoted individually.
        </motion.p>

        <div className="pricing-grid">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              className={`pricing-card ${tier.highlighted ? "pricing-card--featured" : ""}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
            >
              {tier.highlighted && (
                <div className="popular-badge">
                  <span className="popular-dot" />
                  POPULAR
                </div>
              )}

              {/* Top accent line */}
              <div
                className="tier-accent-line"
                style={{ background: `linear-gradient(90deg, transparent, ${tier.accentColor}, transparent)` }}
              />

              <div className="tier-header">
                <h3 className="tier-name">{tier.name}</h3>
                <p className="tier-desc">{tier.description}</p>
              </div>

              <div className="price-block">
                <span
                  className="price-amount font-display"
                  style={{
                    background: `linear-gradient(135deg, ${tier.accentColor} 0%, ${idx === 2 ? "#c026d3" : "#a855f7"} 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {tier.price}
                </span>
                <span className="price-suffix">{tier.priceSuffix}</span>
              </div>
              <p className="price-note">{tier.note}</p>

              <ul className="bullet-list">
                {tier.bullets.map((b, bi) => (
                  <li key={bi} className="bullet-item">
                    <span
                      className="bullet-check"
                      style={{ borderColor: `${tier.accentColor}40`, background: `${tier.accentColor}10` }}
                    >
                      <Check size={11} strokeWidth={3} color={tier.accentColor} />
                    </span>
                    <span className="bullet-text">{b}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={tier.highlighted ? "btn-brand" : "btn-outline"}
                style={{ width: "100%", justifyContent: "center", marginTop: "auto" }}
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .pricing-section {
          position: relative;
          padding: 120px 0;
          background: #05050f;
          overflow: hidden;
        }

        .pricing-glow-brand {
          position: absolute; width: 600px; height: 600px; border-radius: 50%;
          background: rgba(130, 23, 172, 0.08); filter: blur(100px);
          top: -100px; left: -100px; pointer-events: none;
        }
        .pricing-glow-purple {
          position: absolute; width: 500px; height: 500px; border-radius: 50%;
          background: rgba(76, 8, 135, 0.12); filter: blur(100px);
          bottom: 100px; right: -100px; pointer-events: none;
        }

        .pricing-container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          position: relative;
          z-index: 10;
        }

        .pricing-heading {
          font-size: clamp(30px, 4.5vw, 50px);
          font-weight: 900;
          line-height: 1.15;
          color: #f1f5f9;
          margin: 24px 0 16px;
          text-transform: uppercase;
          letter-spacing: -0.01em;
        }

        .pricing-sub {
          font-size: 14px;
          color: #94a3b8;
          max-width: 640px;
          margin: 0 auto 64px;
          line-height: 1.7;
        }

        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          align-items: stretch;
        }

        .pricing-card {
          background: #0e0e20;
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px;
          padding: 40px 28px;
          text-align: left;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .pricing-card:hover { transform: translateY(-6px); }

        .pricing-card--featured {
          background: linear-gradient(160deg, rgba(0,245,212,0.09) 0%, #0e0e20 40%, rgba(168,85,247,0.06) 100%);
          border-color: rgba(0,245,212,0.35);
          box-shadow: 0 0 60px rgba(0,245,212,0.1), 0 8px 40px rgba(0,0,0,0.4);
        }

        .popular-badge {
          position: absolute;
          top: -1px; left: 50%;
          transform: translateX(-50%);
          background: #00f5d4;
          color: #000;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.12em;
          padding: 4px 14px 4px 10px;
          border-radius: 0 0 8px 8px;
          display: flex;
          align-items: center;
          gap: 6px;
          z-index: 5;
        }

        .popular-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: #000;
          animation: pulse-teal 1.5s infinite;
        }

        .tier-accent-line {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          pointer-events: none;
        }

        .tier-header {
          margin-bottom: 28px;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }

        .tier-name {
          font-family: 'Orbitron', sans-serif;
          font-size: 20px;
          font-weight: 800;
          color: #f1f5f9;
          margin-bottom: 8px;
          letter-spacing: 0.02em;
        }

        .tier-desc {
          font-size: 12px;
          color: #64748b;
          line-height: 1.6;
        }

        .price-block {
          display: flex;
          align-items: flex-end;
          gap: 8px;
          margin-bottom: 4px;
        }

        .price-amount {
          font-size: 38px;
          font-weight: 900;
          line-height: 1;
        }

        .price-suffix {
          font-size: 13px;
          color: #475569;
          margin-bottom: 4px;
        }

        .price-note {
          font-size: 10px;
          color: #475569;
          margin-bottom: 28px;
        }

        .bullet-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 32px;
          flex-grow: 1;
        }

        .bullet-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }

        .bullet-check {
          width: 18px; height: 18px; min-width: 18px;
          border-radius: 50%;
          border: 1px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 1px;
        }

        .bullet-text {
          font-size: 12.5px;
          color: #94a3b8;
          line-height: 1.45;
        }

        @media (max-width: 992px) {
          .pricing-grid {
            grid-template-columns: 1fr;
            max-width: 460px;
            margin: 0 auto;
            gap: 32px;
          }
        }

        @media (max-width: 768px) {
          .pricing-section { padding: 80px 0; }
          .pricing-heading { font-size: 30px; }
          .pricing-card { padding: 30px 22px; }
          .price-amount { font-size: 32px; }
        }
      `}</style>
    </section>
  );
}
