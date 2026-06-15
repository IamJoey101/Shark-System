"use client";

import React from "react";
import SectionPill from "../ui/SectionPill";
import GlowCard from "../ui/GlowCard";
import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      num: "01.",
      title: "Business Website Design",
      desc: "A professional, mobile-responsive website that positions your business as the credible, trustworthy operation it is. We design, develop, and hand it over with a full Loom walkthrough so you're never dependent on us to make edits.",
    },
    {
      num: "02.",
      title: "Landing Page Design",
      desc: "One page. One goal. Maximum conversion. Whether you're launching a product, generating leads, or filling event seats — we design high-converting landing pages that are fast, mobile-first, and optimised to turn visitors into customers.",
    },
    {
      num: "03.",
      title: "AI Chatbot Integration",
      desc: "A custom AI assistant trained on your products, services, and FAQs — deployed on your website or WhatsApp. It handles the first 80% of customer conversations automatically, qualifying leads and booking meetings while you focus on closing.",
    },
    {
      num: "04.",
      title: "E-Commerce Platform",
      desc: "Ready to sell at scale? We build full e-commerce experiences on Shopify or WooCommerce — complete with payment gateway integration, product uploads, mobile optimisation, and 30-day post-launch support.",
    },
    {
      num: "05.",
      title: "Business Automation Systems",
      desc: "We map your manual workflows, identify every repetitive task, and eliminate them with custom automations built on Zapier and Make.com.",
    },
    {
      num: "06.",
      title: "AI-Powered CRM & Lead System",
      desc: "Integrate custom CRM pipelines, automate lead capture, and trigger intelligent email/SMS sequences that cultivate leads on autopilot, turning raw interest into closed deals without manual tracking.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <section className="services-section" id="services">
      {/* Background glow */}
      <div className="glow-bg services-glow" />

      <div className="services-container">
        {/* Section Pill */}
        <div className="pill-wrapper">
          <SectionPill icon="💼">Services</SectionPill>
        </div>

        {/* Section Heading */}
        <h2 className="services-title">
          Everything Your Business <br />
          <span className="blue-gradient-text">Needs to Scale</span>
        </h2>
        <p className="services-subtitle">
          Build high-performance websites and automate core business processes, gain real-time insights.
        </p>

        {/* Services 6-Grid */}
        <motion.div
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, idx) => (
            <motion.div key={idx} variants={cardVariants}>
              <GlowCard className="service-card">
                <span className="service-num gradient-text">{service.num}</span>
                <h3 className="service-title-text">{service.title}</h3>
                <p className="service-desc">{service.desc}</p>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style jsx global>{`
        .services-section {
          position: relative;
          padding: 100px 0;
          background-color: #0b0b0b;
          overflow: hidden;
        }

        .services-glow {
          top: 20%;
          left: 10%;
        }

        .services-container {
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

        .services-title {
          font-size: 38px;
          font-weight: 800;
          line-height: 1.2;
          color: var(--text-primary);
          margin-bottom: 16px;
        }

        .services-subtitle {
          font-size: 14px;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto 60px auto;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          text-align: left;
        }

        .service-card {
          padding: 40px 30px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          min-height: 250px;
        }

        .service-num {
          font-size: 14px;
          font-weight: 700;
          color: var(--brand-blue);
          margin-bottom: 16px;
          letter-spacing: 0.05em;
        }

        .service-title-text {
          font-size: 18px;
          font-weight: 700;
          color: var(--brand-blue);
          margin-bottom: 16px;
        }

        .service-desc {
          font-size: 12px;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        @media (max-width: 992px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .services-section {
            padding: 60px 0;
          }

          .services-grid {
            grid-template-columns: 1fr;
            max-width: 480px;
            margin: 0 auto;
          }

          .services-title {
            font-size: 28px;
          }

          .service-card {
            padding: 30px 24px;
            min-height: auto;
          }
        }
      `}</style>
    </section>
  );
}
