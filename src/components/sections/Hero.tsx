"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import webDesignImg from "@/../public/hero_web_design.png";
import ecommerceImg from "@/../public/hero_ecommerce.png";
import landingImg from "@/../public/hero_landing_page.png";
import aiImg from "@/../public/hero_ai.png";
import consultancyImg from "@/../public/hero_consultancy.png";
import automationImg from "@/../public/hero_automation.png";

const serviceImages = [
  {
    src: aiImg,
    alt: "AI & Machine Learning",
    label: "AI Solutions",
    color: "#3b82f6",
  },
  {
    src: webDesignImg,
    alt: "Website Design & Development",
    label: "Web Design",
    color: "#3b82f6",
  },
  {
    src: ecommerceImg,
    alt: "E-Commerce Platform Development",
    label: "E-Commerce",
    color: "#a855f7",
  },
  {
    src: landingImg,
    alt: "Landing Page Design",
    label: "Landing Pages",
    color: "#3b82f6",
  },
  {
    src: consultancyImg,
    alt: "IT Consultancy & Strategy",
    label: "IT Consultancy",
    color: "#a855f7",
  },
  {
    src: automationImg,
    alt: "Business Workflow Automation",
    label: "Automation",
    color: "#3b82f6",
  },
];

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* Animated grid background */}
      <div className="hero-grid" />
      <div className="hero-glow hero-glow-blue" />
      <div className="hero-glow hero-glow-purple" />

      <div className="hero-container">
        {/* Headline */}
        <motion.h1
          className="hero-headline font-display"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          THE WEB<br />
          DOESN&apos;T SLEEP.
          <br />
          <span className="gradient-blue-purple">NEITHER DO WE.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          We build high-performance websites, e-commerce platforms, and intelligent systems
          that run your business 24/7.
        </motion.p>

        {/* CTA row */}
        <motion.div
          className="hero-cta-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
        >
          <a href="#contact" className="btn-blue">
            Start a Project
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#services" className="btn-outline">View Services</a>
        </motion.div>

        {/* ── Infinite Marquee Gallery strip ── */}
        <motion.div
          className="hero-gallery-wrapper"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="marquee-track">
            {/* First Set */}
            <div className="marquee-content">
              {serviceImages.map((img, idx) => (
                <div key={`set1-${idx}`} className={`gallery-card ${idx % 2 === 0 ? "stagger-down" : "stagger-up"}`}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 80vw, 33vw"
                    className="gallery-img"
                    priority={idx < 2}
                  />
                  <div className="gallery-label" style={{ borderColor: img.color }}>
                    <span className="gallery-dot" style={{ background: img.color }} />
                    <span style={{ color: img.color }}>{img.label}</span>
                  </div>
                </div>
              ))}
            </div>
            {/* Duplicated Set for infinite scroll */}
            <div className="marquee-content" aria-hidden="true">
              {serviceImages.map((img, idx) => (
                <div key={`set2-${idx}`} className={`gallery-card ${idx % 2 === 0 ? "stagger-down" : "stagger-up"}`}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 768px) 80vw, 33vw"
                    className="gallery-img"
                    priority={false}
                  />
                  <div className="gallery-label" style={{ borderColor: img.color }}>
                    <span className="gallery-dot" style={{ background: img.color }} />
                    <span style={{ color: img.color }}>{img.label}</span>
                  </div>
                </div>
              ))}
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
          padding: 120px 0 0;
        }

        .hero-grid {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px);
          background-size: 40px 40px;
          animation: grid-fade 6s ease-in-out infinite;
          z-index: 0;
        }

        .hero-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          z-index: 0;
          pointer-events: none;
        }
        .hero-glow-blue {
          width: 600px; height: 600px;
          background: rgba(59, 130, 246, 0.12);
          top: -120px; left: -120px;
        }
        .hero-glow-purple {
          width: 500px; height: 500px;
          background: rgba(168, 85, 247, 0.09);
          bottom: 80px; right: -80px;
        }

        .hero-container {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
        }

        /* Headline */
        .hero-headline {
          font-size: clamp(32px, 6vw, 68px);
          font-weight: 900;
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: #f1f5f9;
          margin-top: 70px;
          text-transform: uppercase;
        }

        .gradient-blue-purple {
          background: linear-gradient(135deg, #3b82f6 0%, #a855f7 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Subtitle */
        .hero-subtitle {
          font-size: 16px;
          line-height: 1.75;
          color: #94a3b8;
          max-width: 650px;
          font-weight: 400;
        }

        /* CTA row */
        .hero-cta-row {
          display: flex;
          gap: 14px;
          align-items: center;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 20px;
        }

        .btn-blue {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px 32px;
          background: #3b82f6;
          color: #fff;
          font-family: var(--font-body);
          font-size: 14px;
          font-weight: 700;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.25s ease;
          box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
          white-space: nowrap;
        }

        .btn-blue:hover {
          background: #60a5fa;
          transform: translateY(-2px);
          box-shadow: 0 0 35px rgba(59, 130, 246, 0.6);
        }

        .btn-blue:active { transform: translateY(0); }

        /* ── Infinite Marquee Gallery ── */
        .hero-gallery-wrapper {
          width: 100vw;
          max-width: 100%;
          overflow: hidden;
          margin-top: 40px;
          padding: 40px 0 20px;
          position: relative;
          left: 50%;
          transform: translateX(-50%);
        }

        /* Fading edges for marquee */
        .hero-gallery-wrapper::before,
        .hero-gallery-wrapper::after {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          width: 15%;
          z-index: 10;
          pointer-events: none;
        }
        .hero-gallery-wrapper::before {
          left: 0;
          background: linear-gradient(to right, #05050f, transparent);
        }
        .hero-gallery-wrapper::after {
          right: 0;
          background: linear-gradient(to left, #05050f, transparent);
        }

        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 30s linear infinite;
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }

        .marquee-content {
          display: flex;
          gap: 24px;
          padding-right: 24px; /* Matches gap */
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* Each card is a positioned image frame */
        .gallery-card {
          position: relative;
          width: 280px;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.09);
          background: #0e0e20;
          aspect-ratio: 3 / 4;
          transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.3s ease;
          flex-shrink: 0;
        }

        /* Stagger effect exclusively for desktop */
        @media (min-width: 769px) {
          .stagger-down { margin-top: 40px; }
          .stagger-up { margin-top: -20px; }
        }

        .gallery-card:hover {
          transform: translateY(-10px) scale(1.03) !important;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
          border-color: rgba(59, 130, 246, 0.4);
          z-index: 20;
        }

        .gallery-img {
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .gallery-card:hover .gallery-img { transform: scale(1.08); }

        /* Dark gradient scrim at bottom */
        .gallery-card::after {
          content: "";
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 50%;
          background: linear-gradient(to top, rgba(5, 5, 15, 0.95), transparent);
          pointer-events: none;
        }

        /* Label badge */
        .gallery-label {
          position: absolute;
          bottom: 16px;
          left: 16px;
          z-index: 5;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          background: rgba(5, 5, 15, 0.85);
          backdrop-filter: blur(12px);
          border-radius: 20px;
          border: 1px solid;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .gallery-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
          box-shadow: 0 0 8px currentColor;
        }

        @media (max-width: 768px) {
          .hero { padding: 100px 0 0; }
          .hero-headline { font-size: clamp(34px, 10vw, 52px); margin-top: 40px; }
          .hero-gallery-wrapper { margin-top: 20px; padding: 20px 0; }
          
          /* No stagger on mobile, regular sized cards */
          .gallery-card { width: 240px; aspect-ratio: 4 / 5; margin-top: 0 !important; }
          
          .hero-cta-row { flex-direction: column; width: 100%; padding: 0 5%; }
          .hero-cta-row a { width: 100%; justify-content: center; }
        }
      `}</style>
    </section>
  );
}
