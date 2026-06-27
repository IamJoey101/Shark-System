"use client";

import React, { useRef } from "react";
import Image from "next/image";
import SectionPill from "../ui/SectionPill";
import GlowCard from "../ui/GlowCard";
import Counter from "../ui/Counter";
import iconAI from "@/../public/IconAutomation.png";
import iconGlobe from "@/../public/IconGlobe.png";
import iconConsultancy from "@/../public/IconConsultancy.png";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Animate Cards Stagger
    gsap.fromTo(
      ".feature-card-wrapper",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".features-grid",
          start: "top 80%",
          once: true,
        },
      }
    );

    // Animate Stats Row fade in
    gsap.fromTo(
      ".stats-row",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".stats-row",
          start: "top 90%",
          once: true,
        },
      }
    );
  }, { scope: sectionRef });

  const cards = [
    {
      title: "AI Automation",
      description: "Stop doing manually what machines can do better. We map your entire business process, identify every friction point, and replace it with intelligent automations — from lead capture to invoicing to client onboarding. Your team works on strategy. The system handles the rest.",
      icon: iconAI,
      comingSoon: true,
    },
    {
      title: "Web Development",
      description: "Your website is your hardest-working employee — and it never sleeps. We build high-performance, mobile-first websites on Webflow that don't just look good, they convert. Every page is engineered with SEO, speed, and your customer's journey in mind from day one.",
      icon: iconGlobe,
      comingSoon: false,
    },
    {
      title: "Tech Consultancy",
      description: "Not sure which tools you need, or where AI fits into your business? We sit down with you, audit your current stack, and build a roadmap that makes sense for where you are — and where you're going. Clear, actionable, and built for the Nigerian market and beyond.",
      icon: iconConsultancy,
      comingSoon: true,
    },
  ];

  const stats = [
    { value: 12, suffix: "+", label: "Active Projects" },
    { value: 100, suffix: "%", label: "Commitment" },
    { value: 48, suffix: "h", label: "Average First Delivery" },
    { value: 8, suffix: "", label: "Core Services" },
  ];

  return (
    <section className="features-section" id="use-cases" ref={sectionRef}>
      <div className="features-container">
        {/* Section Pill */}
        <div className="pill-wrapper">
          <SectionPill icon="✦">Features</SectionPill>
        </div>

        {/* Section Heading */}
        <h2 className="features-title">
          Experience Excellence The <span className="blue-gradient-text">Shark</span> Way
        </h2>
        <p className="features-subtitle">
          Build high-performance websites and automate core business processes, gain real-time insights.
        </p>

        {/* Features Cards Grid */}
        <div className="features-grid">
          {cards.map((card, idx) => (
            <div key={idx} className="feature-card-wrapper" style={{ opacity: 0 }}>
              <GlowCard className="feature-card">
                <div className="card-icon-container">
                  <Image
                    src={card.icon}
                    alt={card.title}
                    className="card-icon"
                  />
                </div>
                <div className="card-title-row">
                  <h3 className="card-title">{card.title}</h3>
                  {card.comingSoon && (
                    <span className="coming-soon-tag">[ coming soon ]</span>
                  )}
                </div>
                <p className="card-desc">{card.description}</p>
              </GlowCard>
            </div>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="stats-row" style={{ opacity: 0 }}>
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-item">
              <Counter value={stat.value} suffix={stat.suffix} className="stat-value gradient-text" />
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .features-section {
          position: relative;
          padding: 100px 0;
          background-color: #0b0b0b;
          overflow: hidden;
        }

        .features-container {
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

        .features-title {
          font-size: 38px;
          font-weight: 800;
          line-height: 1.2;
          color: var(--text-primary);
          margin-bottom: 16px;
        }

        .features-subtitle {
          font-size: 14px;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto 60px auto;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 80px;
        }

        .features-grid > div {
          display: flex;
          flex-direction: column;
        }

        .feature-card {
          padding: 36px 28px 36px 28px;
          display: flex;
          flex-direction: column;
          flex: 1;
          height: 100%;
          min-width: 0;
          min-height: 340px;
          text-align: left;
        }

        .card-icon-container {
          margin-bottom: 10px;
        }

        .card-icon {
          object-fit: contain;
          width: auto !important;
          height: auto !important;
          max-width: 56px !important;
          max-height: 40px !important;
        }

        .card-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          margin-bottom: 20px;
        }

        .card-title {
          font-size: 18px;
          font-weight: 700;
          color: var(--brand-blue);
        }

        .coming-soon-tag {
          font-size: 10px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.5);
          background: rgba(255, 255, 255, 0.05);
          padding: 4px 8px;
          border-radius: 4px;
          letter-spacing: 0.02em;
          text-transform: uppercase;
        }

        .card-desc {
          font-size: 14px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.82);
        }

        .stats-row {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 60px;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .stat-value {
          font-size: 40px;
          font-weight: 800;
          line-height: 1;
          margin-bottom: 8px;
        }

        .stat-label {
          font-size: 11px;
          font-weight: 500;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        @media (max-width: 992px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
            margin: 0 auto 60px auto;
            gap: 24px;
          }

          .stats-row {
            gap: 40px;
          }
        }

        @media (max-width: 768px) {
          .features-grid {
            grid-template-columns: 1fr;
            width: 100%;
          }
          
          .features-title {
            font-size: 28px;
          }
          
          .stats-row {
            gap: 30px;
            display: grid;
            grid-template-columns: repeat(2, 1fr);
          }
          
          .stat-value {
            font-size: 32px;
          }
        }
      `}</style>
    </section>
  );
}
