"use client";

import React from "react";
import SectionPill from "../ui/SectionPill";
import ButtonWhite from "../ui/ButtonWhite";
import GlowCard from "../ui/GlowCard";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function Pricing() {
  const tiers = [
    {
      name: "Starter",
      description: "For solo businesses and SMEs getting their digital foundation right.",
      price: "₦150k",
      bullets: [
        "Landing Page or 5-page Business Website",
        "Mobile-responsive & SEO-optimised",
        "Contact form with email notification",
        "Loom walkthrough on delivery",
        "1 round of revisions included",
        "Milestone billing (50% upfront)",
      ],
      highlighted: false,
    },
    {
      name: "Growth",
      description: "For growing companies that need automation, CRM, and systems—not just a website.",
      price: "₦150k",
      bullets: [
        "Landing Page or 5-page Business Website",
        "Mobile-responsive & SEO-optimised",
        "Contact form with email notification",
        "Loom walkthrough on delivery",
        "1 round of revisions included",
        "Milestone billing (50% upfront)",
      ],
      highlighted: true,
    },
    {
      name: "Enterprise",
      description: "For corporates, large businesses, and diaspora brands with complex digital requirements.",
      price: "₦150k",
      bullets: [
        "Landing Page or 5-page Business Website",
        "Mobile-responsive & SEO-optimised",
        "Contact form with email notification",
        "Loom walkthrough on delivery",
        "1 round of revisions included",
        "Milestone billing (50% upfront)",
      ],
      highlighted: false,
    },
  ];

  return (
    <section className="pricing-section" id="pricing">
      {/* Background Glow */}
      <div className="glow-bg pricing-glow" />

      <div className="pricing-container">
        {/* Section Pill */}
        <div className="pill-wrapper">
          <SectionPill icon="✦">Pricing</SectionPill>
        </div>

        {/* Headings */}
        <h2 className="pricing-title">
          Transparent Pricing. <br />
          <span className="blue-gradient-text">Zero Guesswork.</span>
        </h2>
        
        <p className="pricing-subtitle">
          We bill in milestones — 50% upfront, 50% on delivery. No project starts without a confirmed deposit,
          and no invoice surprises. Every tier below is a starting point; complex scopes are quoted individually.
        </p>

        {/* Pricing Cards Grid */}
        <div className="pricing-grid">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <GlowCard className="pricing-card" highlighted={tier.highlighted}>
                {tier.highlighted && <div className="popular-badge">MOST POPULAR</div>}
                
                <div className="card-header">
                  <h3 className="tier-name">{tier.name}</h3>
                  <p className="tier-desc">{tier.description}</p>
                </div>

                <div className="price-section">
                  <span className="price-amount gradient-text">{tier.price}</span>
                  <span className="price-suffix">/ project</span>
                  <p className="price-note">Starting from. Final price scoped per project.</p>
                </div>

                {/* Bullet Points */}
                <ul className="bullet-list">
                  {tier.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="bullet-item">
                      <span className="bullet-icon-wrapper">
                        <Check size={12} color="#3e9ef0" strokeWidth={3} />
                      </span>
                      <span className="bullet-text">{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <div className="card-cta">
                  <a href="#contact" style={{ width: "100%" }}>
                    <ButtonWhite style={{ width: "100%" }}>
                      Choose {tier.name}
                    </ButtonWhite>
                  </a>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .pricing-section {
          position: relative;
          padding: 100px 0;
          background-color: #0b0b0b;
          overflow: hidden;
        }

        .pricing-glow {
          bottom: 10%;
          left: 5%;
        }

        .pricing-container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          position: relative;
          z-index: 10;
        }

        .pill-wrapper {
          display: flex;
          justify-content: center;
          margin-bottom: 24px;
        }

        .pricing-title {
          font-size: 38px;
          font-weight: 800;
          line-height: 1.2;
          color: var(--text-primary);
          margin-bottom: 20px;
        }

        .pricing-subtitle {
          font-size: 13px;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 780px;
          margin: 0 auto 60px auto;
        }

        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          align-items: stretch;
        }

        /* motion.div wrapper must also stretch */
        .pricing-grid > div {
          display: flex;
          flex-direction: column;
        }

        .pricing-card {
          padding: 40px 30px;
          text-align: left;
          display: flex;
          flex-direction: column;
          position: relative;
          flex: 1;
        }

        .popular-badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--brand-blue);
          color: #000000;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.05em;
          padding: 4px 12px;
          border-radius: 12px;
          box-shadow: 0 0 10px rgba(62, 158, 240, 0.4);
          z-index: 10;
        }

        .card-header {
          margin-bottom: 24px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 20px;
        }

        .tier-name {
          font-size: 22px;
          font-weight: 800;
          color: var(--brand-blue);
          margin-bottom: 8px;
        }

        .tier-desc {
          font-size: 12px;
          line-height: 1.5;
          color: var(--text-secondary);
          min-height: 36px;
        }

        .price-section {
          margin-bottom: 30px;
        }

        .price-amount {
          font-size: 36px;
          font-weight: 800;
          line-height: 1;
        }

        .price-suffix {
          font-size: 14px;
          color: var(--text-secondary);
          margin-left: 4px;
          font-weight: 500;
        }

        .price-note {
          font-size: 10px;
          color: var(--text-secondary);
          margin-top: 6px;
          opacity: 0.8;
        }

        .bullet-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 40px;
          flex-grow: 1;
        }

        .bullet-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }

        .bullet-icon-wrapper {
          background: rgba(62, 158, 240, 0.1);
          border-radius: 50%;
          width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 1px;
          flex-shrink: 0;
        }

        .bullet-text {
          font-size: 12px;
          line-height: 1.4;
          color: var(--text-secondary);
        }

        .card-cta {
          margin-top: auto;
          width: 100%;
        }

        @media (max-width: 992px) {
          .pricing-grid {
            grid-template-columns: 1fr;
            max-width: 480px;
            margin: 0 auto;
            gap: 40px;
          }
        }

        @media (max-width: 576px) {
          .pricing-section {
            padding: 60px 0;
          }

          .pricing-title {
            font-size: 28px;
          }

          .pricing-card {
            padding: 30px 24px;
          }

          .price-amount {
            font-size: 30px;
          }
        }
      `}</style>
    </section>
  );
}
