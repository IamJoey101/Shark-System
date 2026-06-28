"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Company() {
  return (
    <section className="company-section" id="company">
      <div className="company-glow" />

      <div className="company-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="company-wide-card"
        >
          {/* Background gradient overlay */}
          <div className="card-bg-gradient" />

          {/* Left Content */}
          <div className="card-content">
            <h2 className="card-title font-display">
              Meet <span className="gradient-brand">Shark Systems</span>
            </h2>
            <p className="card-desc">
              Shark Systems takes on the work of building, testing, and maintaining the digital infrastructure modern Nigerian businesses need to grow. We deliver high-performance websites, e-commerce platforms, and intelligent systems grounded in the context of your unique goals.
            </p>
            <a href="#contact" className="btn-brand">
              Get Started with Us
            </a>
          </div>

          {/* Right SVG Icon (Mimicking the reference geometric glowing icon) */}
          <div className="card-visual">
            <svg width="220" height="220" viewBox="0 0 200 200" fill="none" className="geometric-icon">
              <defs>
                <linearGradient id="grad-outer" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#101281" />
                  <stop offset="50%" stopColor="#8217AC" />
                  <stop offset="100%" stopColor="#4C0887" />
                </linearGradient>
                <linearGradient id="grad-inner" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a222d4" />
                  <stop offset="100%" stopColor="#DEDFEB" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="15" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Left bracket */}
              <path
                d="M 60 40 L 20 100 L 60 160 L 80 145 L 45 100 L 80 55 Z"
                fill="url(#grad-outer)"
              />
              {/* Right bracket */}
              <path
                d="M 140 40 L 180 100 L 140 160 L 120 145 L 155 100 L 120 55 Z"
                fill="url(#grad-outer)"
              />
              
              {/* Center 4-point star */}
              <path
                d="M 100 40 Q 100 100 160 100 Q 100 100 100 160 Q 100 100 40 100 Q 100 100 100 40 Z"
                fill="url(#grad-inner)"
                filter="url(#glow)"
              />
            </svg>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        .company-section {
          position: relative;
          padding: 120px 0;
          background: #05050f;
          overflow: hidden;
          display: flex;
          justify-content: center;
        }

        .company-glow {
          position: absolute;
          width: 600px; height: 600px;
          border-radius: 50%;
          background: rgba(130, 23, 172, 0.08); /* brand purple */
          filter: blur(120px);
          top: -100px; right: -100px;
          pointer-events: none;
        }

        .company-container {
          width: 90%;
          max-width: 1200px;
          position: relative;
          z-index: 10;
        }

        /* ── Wide Card ── */
        .company-wide-card {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #0b0c1b;
          border: 1px solid rgba(130, 23, 172, 0.15);
          border-radius: 24px;
          padding: 60px 80px;
          overflow: hidden;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4);
        }

        .card-bg-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(16, 18, 129, 0.05), rgba(130, 23, 172, 0.08));
          z-index: 0;
          pointer-events: none;
        }

        /* Left Content */
        .card-content {
          position: relative;
          z-index: 2;
          max-width: 55%;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 24px;
        }

        .card-title {
          font-size: clamp(32px, 4vw, 44px);
          font-weight: 800;
          color: #f1f5f9;
          margin: 0;
          line-height: 1.1;
          letter-spacing: -0.01em;
        }

        .gradient-brand {
          background: linear-gradient(135deg, #8217AC 0%, #DEDFEB 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .card-desc {
          font-size: 16px;
          line-height: 1.7;
          color: #94a3b8;
          margin: 0;
        }

        /* Right Visual */
        .card-visual {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40%;
        }

        .geometric-icon {
          animation: float-icon 6s ease-in-out infinite;
        }

        @keyframes float-icon {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        /* Responsive */
        @media (max-width: 992px) {
          .company-wide-card {
            flex-direction: column;
            padding: 50px 40px;
            text-align: center;
            gap: 50px;
          }
          .card-content {
            max-width: 100%;
            align-items: center;
          }
          .card-visual {
            width: 100%;
            max-width: 250px;
          }
        }

        @media (max-width: 600px) {
          .company-wide-card {
            padding: 40px 24px;
          }
          .geometric-icon {
            width: 150px;
            height: 150px;
          }
        }
      `}</style>
    </section>
  );
}
