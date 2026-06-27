"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import avatar3 from "@/../public/avatars/avatar3.png";
import avatar4 from "@/../public/avatars/avatar4.png";
import avatar5 from "@/../public/avatars/avatar5.png";

const testimonials = [
  {
    quote: "Shark Systems completely overhauled our lead generation process. The automation they built saves us 15 hours a week — I genuinely wish we'd found them sooner.",
    name: "Chukwudi N.",
    role: "Real Estate Founder",
    avatar: avatar3,
    rating: 5,
  },
  {
    quote: "Our e-commerce store was struggling with slow load times and poor conversions. Since they rebuilt it, our online sales have been growing month on month.",
    name: "Aisha F.",
    role: "Retail Director",
    avatar: avatar4,
    rating: 5,
  },
  {
    quote: "Finally a tech team that understands business goals. They didn't just build a website, they built a system that actively brings us clients. ROI was visible in month one.",
    name: "Tunde O.",
    role: "Consulting Partner",
    avatar: avatar5,
    rating: 5,
  },
];

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="#00f5d4">
    <path d="M7 1l1.8 3.6L13 5.1l-3 2.9.7 4.1L7 10.3l-3.7 1.8.7-4.1-3-2.9 4.2-.5L7 1z" />
  </svg>
);

export default function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-glow" />

      <div className="testimonials-container">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <span className="section-pill-premium">👤 &nbsp;Testimonials</span>
        </motion.div>

        <motion.h2 className="testimonials-heading font-display" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
          Trusted by Teams<br />
          <span className="gradient-teal-purple">Who Move Fast</span>
        </motion.h2>

        <motion.p className="testimonials-sub" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
          See what our early partners are saying about the systems we've built for them.
        </motion.p>

        <div className="testimonials-grid">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              className="testi-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
            >
              {/* Large quote mark */}
              <div className="quote-mark">&ldquo;</div>

              {/* Stars */}
              <div className="stars-row">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>

              <p className="testi-quote">{t.quote}</p>

              <div className="testi-author">
                <Image src={t.avatar} alt={t.name} className="testi-avatar" width={44} height={44} />
                <div>
                  <p className="author-name">{t.name}</p>
                  <p className="author-role">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .testimonials-section {
          position: relative;
          padding: 120px 0;
          background: #05050f;
          overflow: hidden;
        }

        .testimonials-glow {
          position: absolute; width: 600px; height: 300px; border-radius: 50%;
          background: rgba(0,245,212,0.05); filter: blur(100px);
          top: 50%; left: 50%; transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .testimonials-container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
          position: relative;
          z-index: 10;
        }

        .testimonials-heading {
          font-size: clamp(30px, 4.5vw, 50px);
          font-weight: 900;
          line-height: 1.15;
          color: #f1f5f9;
          margin: 24px 0 16px;
          text-transform: uppercase;
          letter-spacing: -0.01em;
        }

        .testimonials-sub {
          font-size: 15px;
          color: #94a3b8;
          max-width: 480px;
          margin: 0 auto 64px;
          line-height: 1.7;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .testi-card {
          background: #0e0e20;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 18px;
          padding: 32px 28px;
          text-align: left;
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
        }

        .testi-card:hover {
          border-color: rgba(0,245,212,0.25);
          transform: translateY(-5px);
          box-shadow: 0 0 30px rgba(0,245,212,0.07);
        }

        .quote-mark {
          font-family: Georgia, serif;
          font-size: 80px;
          line-height: 0.6;
          color: rgba(0, 245, 212, 0.15);
          margin-bottom: 16px;
          user-select: none;
        }

        .stars-row {
          display: flex;
          gap: 3px;
          margin-bottom: 16px;
        }

        .testi-quote {
          font-size: 13.5px;
          line-height: 1.75;
          color: #cbd5e1;
          margin-bottom: 28px;
          flex-grow: 1;
          font-style: italic;
        }

        .testi-author {
          display: flex;
          align-items: center;
          gap: 12px;
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 20px;
        }

        .testi-avatar {
          width: 44px !important;
          height: 44px !important;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid rgba(0,245,212,0.2);
        }

        .author-name {
          font-size: 14px;
          font-weight: 700;
          color: #f1f5f9;
        }

        .author-role {
          font-size: 11.5px;
          color: #00f5d4;
          font-weight: 500;
          margin-top: 2px;
        }

        @media (max-width: 992px) {
          .testimonials-grid { grid-template-columns: 1fr 1fr; }
        }

        @media (max-width: 768px) {
          .testimonials-section { padding: 80px 0; }
          .testimonials-heading { font-size: 30px; }
          .testimonials-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
