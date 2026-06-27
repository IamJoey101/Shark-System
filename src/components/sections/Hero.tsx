"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import webDesignImg from "@/../public/hero_web_design.png";
import ecommerceImg from "@/../public/hero_ecommerce.png";
import landingImg from "@/../public/hero_landing_page.png";

const serviceImages = [
  {
    src: webDesignImg,
    alt: "Website Design & Development",
    label: "Web Design",
    color: "#00f5d4",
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
];

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* Animated grid background */}
      <div className="hero-grid" />
      <div className="hero-glow hero-glow-teal" />
      <div className="hero-glow hero-glow-purple" />

      <div className="hero-container">
        {/* Eyebrow */}
        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow-dot" />
          THE FUTURE OF NIGERIAN BUSINESS
        </motion.div>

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
          <span className="gradient-teal-purple">NEITHER DO WE.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          We build high-performance websites, e-commerce platforms, and intelligent systems
          that run your business 24/7 — engineered for the Nigerian market and built to scale.
        </motion.p>

        {/* CTA row */}
        <motion.div
          className="hero-cta-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
        >
          <a href="#contact" className="btn-teal">
            Start a Project
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#services" className="btn-outline">View Services</a>
        </motion.div>

        {/* ── Image gallery strip (Exotica-style) ── */}
        <motion.div
          className="hero-gallery"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          {serviceImages.map((img, idx) => (
            <div
              key={idx}
              className={`gallery-card gallery-card--${idx}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 80vw, 33vw"
                className="gallery-img"
                priority={idx === 0}
              />
              {/* Label overlay */}
              <div className="gallery-label" style={{ borderColor: img.color }}>
                <span className="gallery-dot" style={{ background: img.color }} />
                <span style={{ color: img.color }}>{img.label}</span>
              </div>
            </div>
          ))}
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
        .hero-glow-teal {
          width: 600px; height: 600px;
          background: rgba(0, 245, 212, 0.10);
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
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 5%;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
        }

        /* Eyebrow */
        .hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: #00f5d4;
          text-transform: uppercase;
        }
        .eyebrow-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #00f5d4;
          box-shadow: 0 0 8px #00f5d4;
          animation: pulse-teal 2s ease-in-out infinite;
        }

        /* Headline */
        .hero-headline {
          font-size: clamp(40px, 8vw, 78px);
          font-weight: 900;
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: #f1f5f9;
          margin: 0;
          text-transform: uppercase;
        }

        /* Subtitle */
        .hero-subtitle {
          font-size: 15px;
          line-height: 1.75;
          color: #94a3b8;
          max-width: 600px;
          font-weight: 400;
        }

        /* CTA row */
        .hero-cta-row {
          display: flex;
          gap: 14px;
          align-items: center;
          flex-wrap: wrap;
          justify-content: center;
        }

        /* ── Gallery strip ── */
        .hero-gallery {
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 14px;
          margin-top: 16px;
          padding-bottom: 0;
          /* slight perspective tilt — middle card taller */
        }

        /* Each card is a positioned image frame */
        .gallery-card {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.09);
          background: #0e0e20;
          /* staggered heights like Exotica */
          aspect-ratio: 3 / 4;
          transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.3s ease;
        }

        /* Middle card stands taller */
        .gallery-card--0 { margin-top: 40px; }
        .gallery-card--1 { margin-top: 0; }
        .gallery-card--2 { margin-top: 40px; }

        .gallery-card:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
          border-color: rgba(0, 245, 212, 0.3);
          z-index: 2;
        }

        .gallery-img {
          object-fit: cover;
          transition: transform 0.6s ease;
        }
        .gallery-card:hover .gallery-img { transform: scale(1.06); }

        /* Dark gradient scrim at bottom */
        .gallery-card::after {
          content: "";
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 45%;
          background: linear-gradient(to top, rgba(5, 5, 15, 0.85), transparent);
          pointer-events: none;
        }

        /* Label badge */
        .gallery-label {
          position: absolute;
          bottom: 14px;
          left: 14px;
          z-index: 5;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          background: rgba(5, 5, 15, 0.75);
          backdrop-filter: blur(8px);
          border-radius: 20px;
          border: 1px solid;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .gallery-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        @media (max-width: 768px) {
          .hero { padding: 100px 0 0; }
          .hero-headline { font-size: clamp(34px, 10vw, 52px); }
          .hero-gallery {
            grid-template-columns: 1fr;
            gap: 10px;
            max-width: 320px;
          }
          .gallery-card { aspect-ratio: 16 / 9; margin-top: 0 !important; }
          .hero-cta-row { flex-direction: column; width: 100%; }
          .hero-cta-row a { width: 100%; justify-content: center; }
        }
      `}</style>
    </section>
  );
}
