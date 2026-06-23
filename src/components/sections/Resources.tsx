"use client";

import React from "react";
import SectionPill from "../ui/SectionPill";
import GlowCard from "../ui/GlowCard";
import { Download } from "lucide-react";
import { motion } from "framer-motion";

export default function Resources() {
  const resources = [
    {
      title: "Notion Workspace OS",
      desc: "A master operational dashboard tailored specifically for product managers and scaling agencies to align team velocity.",
      tag: "Notion Template",
    },
    {
      title: "AI Automation Blueprint",
      desc: "A comprehensive guide details exact structures, API parameters, and integration flows to automate customer outreach.",
      tag: "Free PDF Guide",
    },
    {
      title: "90-Day Scaling Framework",
      desc: "Get access to the operational framework we use to audits manual bottlenecks and implement CRM automations.",
      tag: "Interactive PDF",
    },
  ];

  return (
    <section className="resources-section" id="resources">

      <div className="resources-container">
        <div className="pill-wrapper">
          <SectionPill icon="💎">Resources</SectionPill>
        </div>

        <h2 className="resources-title">
          Unlocking High-Yield <br />
          <span className="blue-gradient-text">Growth Tools</span>
        </h2>
        
        <p className="resources-subtitle">
          Free operational templates, workflow blueprints, and digital systems compiled by our engineering team to fast-track your setup.
        </p>

        <div className="resources-grid">
          {resources.map((res, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <GlowCard className="resource-card">
                <div className="card-top">
                  <span className="resource-tag">{res.tag}</span>
                  <a href="#contact" className="download-btn" aria-label="Request Access">
                    <Download size={14} color="#e0f1ff" />
                  </a>
                </div>
                <h3 className="card-title">{res.title}</h3>
                <p className="card-desc">{res.desc}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .resources-section {
          position: relative;
          padding: 100px 0;
          background-color: #0b0b0b;
          overflow: hidden;
        }

        .resources-glow {
          bottom: 10%;
          left: 15%;
        }

        .resources-container {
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

        .resources-title {
          font-size: 38px;
          font-weight: 800;
          line-height: 1.2;
          color: var(--text-primary);
          margin-bottom: 16px;
        }

        .resources-subtitle {
          font-size: 14px;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto 60px auto;
        }

        .resources-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .resource-card {
          padding: 40px 30px;
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          min-height: 220px;
        }

        .card-top {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .resource-tag {
          font-size: 10px;
          font-weight: 700;
          color: var(--brand-blue);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          background: rgba(62, 158, 240, 0.1);
          padding: 4px 10px;
          border-radius: 12px;
          border: 1px solid rgba(62, 158, 240, 0.2);
        }

        .download-btn {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .download-btn:hover {
          background: var(--brand-blue);
          border-color: var(--brand-blue);
          box-shadow: 0 0 10px rgba(62, 158, 240, 0.4);
          transform: scale(1.05);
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
          .resources-grid {
            grid-template-columns: 1fr;
            max-width: 500px;
            margin: 0 auto;
            gap: 32px;
          }
        }

        @media (max-width: 768px) {
          .resources-section {
            padding: 60px 0;
          }

          .resources-title {
            font-size: 28px;
          }

          .resource-card {
            padding: 30px 24px;
            min-height: auto;
          }
        }
      `}</style>
    </section>
  );
}
