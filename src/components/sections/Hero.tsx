"use client";

import React from "react";
import Image from "next/image";
import ButtonWhite from "../ui/ButtonWhite";
import { motion } from "framer-motion";
import earthImg from "@/../public/globe.png";
import earthMobileImg from "@/../public/EarthMobile.png";
import avatar1 from "@/../public/avatars/avatar1.png";
import avatar2 from "@/../public/avatars/avatar2.png";
import avatar3 from "@/../public/avatars/avatar3.png";

export default function Hero() {
  return (
    <section className="hero-section" id="hero">
      {/* Glowing blurred circles for premium glassmorphism background */}
      <div className="glow-bg hero-glow-1" />
      <div className="glow-bg hero-glow-2" />
      <div className="glow-bg hero-glow-3" />

      <div className="hero-container">
        <motion.div
          className="hero-text-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Main Headline */}
          <h1 className="hero-title">
            The Web Doesn&apos;t Sleep. <br />
            <span className="blue-gradient-text">Neither Do We.</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-description">
            We build the websites, automations, and AI systems that run your business — so you don&apos;t have to.
          </p>

          {/* Actions & Social Proof */}
          <div className="hero-action-row">
            <div className="hero-cta-group">
              <a href="#contact">
                <ButtonWhite className="hero-cta-btn">Get Started</ButtonWhite>
              </a>
              <a href="#services" className="hero-secondary-btn">
                View Services
              </a>
            </div>
            
            {/* Social Proof Group */}
            <div className="social-proof-container">
              <div className="avatar-group">
                <Image src={avatar1} alt="Customer" width={32} height={32} className="avatar-circle" style={{ objectFit: 'cover' }} />
                <Image src={avatar2} alt="Customer" width={32} height={32} className="avatar-circle" style={{ objectFit: 'cover' }} />
                <Image src={avatar3} alt="Customer" width={32} height={32} className="avatar-circle" style={{ objectFit: 'cover' }} />
              </div>
              <span className="social-proof-text">
                Loved by <strong style={{ color: "#3e9ef0" }}>30K+</strong> happy customers
              </span>
            </div>
          </div>
        </motion.div>

        {/* Earth Image */}
        <div className="earth-image-container">
          <div className="earth-gradient-overlay" />
          
          {/* Desktop Earth */}
          <div className="earth-desktop">
            <Image
              src={earthImg}
              alt="Planet Earth showing connectivity lines"
              priority
              className="earth-img"
            />
          </div>
          
          {/* Mobile Earth */}
          <div className="earth-mobile">
            <Image
              src={earthMobileImg}
              alt="Planet Earth Mobile View"
              priority
              className="earth-img"
            />
          </div>
        </div>
        
        {/* Scroll Indicator */}
        {/* <div className="scroll-indicator">
          <a href="#features">
            <div className="scroll-pill">
              ✦ Features
            </div>
          </a>
        </div> */}
      </div>

      <style jsx global>{`
        .hero-section {
          position: relative;
          padding-top: 160px;
          padding-bottom: 80px;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background-color: #0b0b0b;
          overflow: hidden;
        }

        .hero-glow-1 {
          top: 30%;
          left: 45%;
          opacity: 0.4;
          z-index: 0;
        }

        .hero-glow-2 {
          top: 60%;
          right: 5%;
          filter: blur(140px);
          opacity: 0.3;
          z-index: 1000;
        }

        .hero-glow-3 {
          top: 65%;
          left: 5%;
          filter: blur(180px);
          opacity: 0.25;
          z-index: 1000;
        }

        .hero-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          margn-top: 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          z-index: 10;
        }

        .hero-text-content {
          max-width: 800px;
          margin-bottom: 5px;
        }

        .hero-title {
          margin-top: 40px;
          font-size: 56px;
          font-weight: 600;
          line-height: 1;
          letter-spacing: -0.02em;
          color: var(--text-primary);
          margin-bottom: 24px;
        }

        .hero-description {
          font-size: 16px;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto 36px auto;
          font-weight: 400;
        }

        .hero-action-row {
          display: flex;
          flex-direction: column !important;
          align-items: center;
          justify-content: center;
          gap: 24px;
        }
        
        .hero-cta-group {
          display: flex;
          gap: 16px;
          align-items: center;
        }
        
        .hero-cta-btn {
          padding: 16px 36px !important;
          font-size: 16px !important;
          font-weight: 600 !important;
        }

        .hero-secondary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          max-width: 204px;
          padding: 15px 32px;
          font-size: 16px;
          font-weight: 600;
          color: white;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 100px;
          transition: all 0.2s ease;
          text-decoration: none;
        }

        .hero-secondary-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.4);
        }

        .social-proof-container {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .avatar-group {
          display: flex;
          align-items: center;
        }

        .avatar-circle {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid #0b0b0b;
          object-fit: cover;
          margin-right: -10px;
        }

        .social-proof-text {
          font-size: 11px;
          font-weight: 500;
          color: var(--text-secondary);
          letter-spacing: 0.02em;
        }

        .earth-image-container {
          width: 100%;
          display: flex;
          justify-content: center;
          margin-top: -60px;
          z-index: -1000;
          position: relative;
        }

        .earth-gradient-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            to bottom,
            rgba(217, 217, 217, 0) 0%,
            rgba(11, 11, 11, 0) 19%,
            rgba(11, 11, 11, 0.52) 57%,
            rgba(11, 11, 11, 0.84) 72%,
            rgba(11, 11, 11, 1) 84%,
            rgba(11, 11, 11, 1) 95%
          );
          pointer-events: none;
          z-index: 5;
        }

        .earth-img {
          width: 100% !important;
          height: auto !important;
          max-width: 900px;
          object-fit: cover;
        }

        .earth-desktop {
          display: block;
        }

        .earth-mobile {
          display: none;
        }
        
        .scroll-indicator {
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 20;
          animation: bounce 2s infinite;
        }
        
        .scroll-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 8px 24px;
          background: rgba(11, 11, 11, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(8px);
          border-radius: 100px;
          color: var(--text-secondary);
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.05em;
          transition: all 0.3s ease;
        }
        
        .scroll-pill:hover {
          color: white;
          border-color: rgba(255, 255, 255, 0.3);
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translate(-50%, 0);
          }
          40% {
            transform: translate(-50%, -10px);
          }
          60% {
            transform: translate(-50%, -5px);
          }
        }

        @media (min-width: 768px) {
          .hero-action-row {
            flex-direction: row;
            gap: 32px;
          }
        }

        @media (max-width: 768px) {
          .hero-section {
            padding-top: 120px;
            padding-bottom: 40px;
          }

          .hero-title {
            font-size: 36px;
          }

          .hero-description {
            font-size: 14px;
            margin-bottom: 30px;
          }

          .earth-desktop {
            display: none;
          }

          .earth-mobile {
            display: block;
            width: 90%;
          }

          .earth-image-container {
            margin-top: 20px;
          }
          
          .hero-cta-group {
            flex-direction: column;
            width: 100%;
          }
          
          .hero-cta-group a {
            width: 100%;
          }
          
          .hero-secondary-btn {
            width: 100%;
          }
          
          .scroll-indicator {
            bottom: 20px;
          }
        }
      `}</style>
    </section>
  );
}
