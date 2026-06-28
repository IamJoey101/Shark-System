"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import Counter from "../ui/Counter";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const cards = [
  {
    color: "teal",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M6 8h24M6 12h16M6 24h24M6 28h18" stroke="#00f5d4" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="6" y="15" width="14" height="8" rx="2" fill="rgba(0,245,212,0.12)" stroke="#00f5d4" strokeWidth="1.2"/>
        <circle cx="28" cy="19" r="5" fill="rgba(0,245,212,0.1)" stroke="#00f5d4" strokeWidth="1.5"/>
        <path d="M26 19l1.5 1.5L30 17" stroke="#00f5d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Web Development",
    description: "Your website is your hardest-working employee — and it never sleeps. We build high-performance, mobile-first websites that don't just look exceptional, they convert. Every page is engineered with speed, SEO, and your customer's journey in mind.",
    comingSoon: false,
  },
  {
    color: "purple",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M7 7l5 5M24 24l5 5M7 29l5-5M24 12l5-5" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="18" cy="18" r="7" fill="rgba(168,85,247,0.12)" stroke="#a855f7" strokeWidth="1.5"/>
        <circle cx="18" cy="18" r="3" fill="#a855f7" opacity="0.6"/>
        <path d="M18 4v4M18 28v4M4 18h4M28 18h4" stroke="#a855f7" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    title: "AI Automation",
    description: "Stop doing manually what machines can do better. We map your entire business process, identify every friction point, and replace it with intelligent automations — from lead capture to invoicing to client onboarding.",
    comingSoon: true,
  },
  {
    color: "blue",
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <path d="M8 26L4 32h28l-4-6" stroke="#3b82f6" strokeWidth="1.5" strokeLinejoin="round"/>
        <rect x="10" y="8" width="16" height="18" rx="2" fill="rgba(59,130,246,0.1)" stroke="#3b82f6" strokeWidth="1.5"/>
        <path d="M14 14h8M14 18h5" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M18 4L14 8h8L18 4z" fill="rgba(59,130,246,0.3)" stroke="#3b82f6" strokeWidth="1"/>
      </svg>
    ),
    title: "Tech Consultancy",
    description: "Not sure which tools you need, or where AI fits into your business? We audit your current stack and build a clear roadmap that makes sense for where you are — and where you're going. Built for the Nigerian market and beyond.",
    comingSoon: true,
  },
];

const stats = [
  { value: 12, suffix: "+", label: "Active Projects" },
  { value: 100, suffix: "%", label: "Commitment" },
  { value: 48, suffix: "h", label: "Avg First Delivery" },
  { value: 3, suffix: "", label: "Core Services" },
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(".feat-card-wrap", { opacity: 0, y: 50 }, {
      opacity: 1, y: 0, duration: 0.8, stagger: 0.18, ease: "power3.out",
      scrollTrigger: { trigger: ".feat-grid", start: "top 80%", once: true },
    });
    gsap.fromTo(".feat-stats", { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 1, ease: "power2.out",
      scrollTrigger: { trigger: ".feat-stats", start: "top 90%", once: true },
    });
  }, { scope: sectionRef });

  return (
    <section className="features-section" id="features" ref={sectionRef}>
      <div className="features-glow-brand" />
      <div className="features-glow-purple" />

      <div className="features-container">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <span className="section-pill-premium">✦ &nbsp;Features</span>
        </motion.div>

        <motion.h2 className="features-heading font-display" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
          Experience Excellence<br />
          <span className="gradient-teal-purple">The Shark Way</span>
        </motion.h2>

        <motion.p className="features-sub" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
          Build high-performance websites and e-commerce platforms — systems engineered to convert visitors into loyal customers.
        </motion.p>

        {/* Cards */}
        <div className="feat-grid">
          {cards.map((card, idx) => (
            <div key={idx} className="feat-card-wrap" style={{ opacity: 0 }}>
              <div className={`feat-card feat-card--${card.color}`}>
                {/* Coming soon ribbon */}
                {card.comingSoon && (
                  <div className="feat-coming-soon">[ coming soon ]</div>
                )}

                {/* Icon */}
                <div className={`feat-icon feat-icon--${card.color}`}>
                  {card.icon}
                </div>

                <h3 className="feat-title">{card.title}</h3>
                <p className="feat-desc">{card.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="feat-stats" style={{ opacity: 0 }}>
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-block">
              <Counter value={stat.value} suffix={stat.suffix} className="stat-num gradient-teal" />
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .features-section {
          position: relative;
          padding: 120px 0;
          background: #05050f;
          overflow: hidden;
        }

        .features-glow-brand {
          position: absolute; width: 600px; height: 600px; border-radius: 50%;
          background: rgba(130, 23, 172, 0.08); filter: blur(100px);
          top: -150px; right: -150px; pointer-events: none;
        }
        .features-glow-purple {
          position: absolute; width: 500px; height: 500px; border-radius: 50%;
          background: rgba(76, 8, 135, 0.12); filter: blur(100px);
          bottom: 100px; left: -100px; pointer-events: none;
        }

        .features-container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          position: relative;
          z-index: 10;
        }

        .features-heading {
          font-size: clamp(30px, 4.5vw, 50px);
          font-weight: 900;
          line-height: 1.15;
          color: #f1f5f9;
          margin: 24px 0 16px;
          text-transform: uppercase;
          letter-spacing: -0.01em;
        }

        .features-sub {
          font-size: 15px;
          color: #94a3b8;
          max-width: 560px;
          margin: 0 auto 64px;
          line-height: 1.7;
        }

        .feat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 80px;
        }

        .feat-card-wrap { display: flex; flex-direction: column; }

        .feat-card {
          background: #0e0e20;
          border-radius: 18px;
          padding: 36px 28px;
          text-align: left;
          flex: 1;
          position: relative;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          overflow: hidden;
        }

        .feat-card:hover { transform: translateY(-6px); }

        .feat-card--teal {
          border: 1px solid rgba(0,245,212,0.15);
        }
        .feat-card--teal:hover {
          border-color: rgba(0,245,212,0.4);
          box-shadow: 0 0 40px rgba(0,245,212,0.1);
        }

        .feat-card--purple {
          border: 1px solid rgba(168,85,247,0.15);
        }
        .feat-card--purple:hover {
          border-color: rgba(168,85,247,0.4);
          box-shadow: 0 0 40px rgba(168,85,247,0.1);
        }

        .feat-card--blue {
          border: 1px solid rgba(59,130,246,0.15);
        }
        .feat-card--blue:hover {
          border-color: rgba(59,130,246,0.4);
          box-shadow: 0 0 40px rgba(59,130,246,0.1);
        }

        .feat-coming-soon {
          position: absolute;
          top: 16px; right: 16px;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          background: rgba(255,255,255,0.05);
          padding: 3px 8px;
          border-radius: 4px;
          border: 1px solid rgba(255,255,255,0.08);
        }

        .feat-icon {
          width: 64px; height: 64px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
        }

        .feat-icon--teal { background: rgba(0,245,212,0.08); border: 1px solid rgba(0,245,212,0.2); }
        .feat-icon--purple { background: rgba(168,85,247,0.08); border: 1px solid rgba(168,85,247,0.2); }
        .feat-icon--blue { background: rgba(59,130,246,0.08); border: 1px solid rgba(59,130,246,0.2); }

        .feat-title {
          font-size: 19px;
          font-weight: 700;
          color: #f1f5f9;
          margin-bottom: 14px;
          letter-spacing: -0.01em;
        }

        .feat-desc {
          font-size: 13.5px;
          line-height: 1.7;
          color: #94a3b8;
        }

        /* Stats */
        .feat-stats {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          border-top: 1px solid rgba(255,255,255,0.06);
          padding-top: 60px;
        }

        .stat-block {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 40px;
          border-right: 1px solid rgba(255,255,255,0.06);
        }
        .stat-block:last-child { border-right: none; }

        .stat-num {
          font-family: 'Orbitron', sans-serif;
          font-size: 40px;
          font-weight: 800;
          line-height: 1;
          margin-bottom: 6px;
        }

        .stat-label {
          font-size: 11px;
          font-weight: 500;
          color: #475569;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        @media (max-width: 992px) {
          .feat-grid { grid-template-columns: 1fr 1fr; }
          .stat-block { padding: 0 24px; }
        }

        @media (max-width: 768px) {
          .features-section { padding: 80px 0; }
          .features-heading { font-size: 30px; }
          .feat-grid { grid-template-columns: 1fr; }
          .feat-stats { flex-direction: grid; display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px; }
          .stat-block { border-right: none; }
          .stat-num { font-size: 32px; }
        }
      `}</style>
    </section>
  );
}
