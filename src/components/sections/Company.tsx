"use client";

import React from "react";
import SectionPill from "../ui/SectionPill";
import GlowCard from "../ui/GlowCard";
import { motion } from "framer-motion";

export default function Company() {
  const values = [
    {
      title: "Our Mission",
      desc: "To empower modern enterprises by eliminating tedious, repetitive tasks, enabling human talents to focus entirely on creative and high-leverage growth actions.",
    },
    {
      title: "Our Philosophy",
      desc: "We believe the web should work for you, not the other way around. Systems must run flawlessly 24/7/365 to unlock complete commercial freedom.",
    },
    {
      title: "Our Expertise",
      desc: "Specialized in state-of-the-art AI chatbot systems, custom API integrations, high-performance web engineering, and bulletproof workflow automations.",
    },
  ];

  return (
    <section className="company-section" id="company">
      <div className="glow-bg company-glow" />

      <div className="company-container">
        <div className="pill-wrapper">
          <SectionPill icon="🏢">Company</SectionPill>
        </div>

        <h2 className="company-title">
          We Built the Engine to <br />
          <span className="blue-gradient-text">Set Your Business Free</span>
        </h2>
        
        <p className="company-subtitle">
          Shark Systems was founded on a simple premise: human intelligence should not be wasted on robotic tasks.
        </p>

        <div className="company-grid">
          {values.map((val, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <GlowCard className="company-card">
                <h3 className="card-title">{val.title}</h3>
                <p className="card-desc">{val.desc}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .company-section {
          position: relative;
          padding: 100px 0;
          background-color: #0b0b0b;
          overflow: hidden;
        }

        .company-glow {
          top: 15%;
          right: 20%;
        }

        .company-container {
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

        .company-title {
          font-size: 38px;
          font-weight: 800;
          line-height: 1.2;
          color: var(--text-primary);
          margin-bottom: 16px;
        }

        .company-subtitle {
          font-size: 14px;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto 60px auto;
        }

        .company-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .company-card {
          padding: 40px 30px;
          text-align: left;
          display: flex;
          flex-direction: column;
          height: 178px;
        }

        .card-title {
          font-size: 18px;
          font-weight: 700;
          color: var(--brand-blue);
          margin-bottom: 16px;
        }

        .card-desc {
          font-size: 12px;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        @media (max-width: 992px) {
          .company-grid {
            grid-template-columns: 1fr;
            max-width: 500px;
            margin: 0 auto;
            gap: 32px;
          }
        }

        @media (max-width: 768px) {
          .company-section {
            padding: 60px 0;
          }

          .company-title {
            font-size: 28px;
          }

          .company-card {
            padding: 30px 24px;
          }
        }
      `}</style>
    </section>
  );
}
