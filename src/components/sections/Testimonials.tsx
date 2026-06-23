"use client";

import React from "react";
import Image from "next/image";
import SectionPill from "../ui/SectionPill";
import GlowCard from "../ui/GlowCard";
import { motion } from "framer-motion";

import avatar3 from "@/../public/avatars/avatar3.png";
import avatar4 from "@/../public/avatars/avatar4.png";
import avatar5 from "@/../public/avatars/avatar5.png";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Shark Systems completely overhauled our lead generation process. The automation they built saves us 15 hours a week.",
      name: "Chukwudi N.",
      company: "Real Estate Founder",
      avatar: avatar3,
    },
    {
      quote: "Our e-commerce store was struggling with slow load times. Since they rebuilt it, our sales have been growing steadily.",
      name: "Aisha F.",
      company: "Retail Director",
      avatar: avatar4,
    },
    {
      quote: "Finally a tech team that understands business goals. They didn't just build a website, they built a machine that brings us clients.",
      name: "Tunde O.",
      company: "Consulting Partner",
      avatar: avatar5,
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
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-container">
        {/* Section Pill */}
        <div className="pill-wrapper">
          <SectionPill icon="👤">Testimonials</SectionPill>
        </div>

        {/* Section Heading */}
        <h2 className="testimonials-title">
          Trusted by Teams <br />
          <span className="blue-gradient-text">Who moves fast</span>
        </h2>
        <p className="testimonials-subtitle">
          See what our early partners are saying about the systems we've built for them.
        </p>

        {/* Testimonials Grid */}
        <motion.div
          className="testimonials-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {testimonials.map((test, idx) => (
            <motion.div key={idx} variants={cardVariants}>
              <GlowCard className="testimonial-card">
                <p className="testimonial-quote">{test.quote}</p>
                <div className="testimonial-author">
                  <Image src={test.avatar} alt={test.name} className="author-avatar" />
                  <div className="author-info">
                    <span className="author-name">{test.name}</span>
                    <span className="author-company">{test.company}</span>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style jsx global>{`
        .testimonials-section {
          position: relative;
          padding: 100px 0;
          background-color: transparent;
          overflow: hidden;
        }

        .testimonials-container {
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

        .testimonials-title {
          font-size: 38px;
          font-weight: 800;
          line-height: 1.2;
          color: var(--text-primary);
          margin-bottom: 16px;
        }

        .testimonials-subtitle {
          font-size: 14px;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto 60px auto;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 80px;
        }

        .testimonials-grid > div {
          display: flex;
          flex-direction: column;
        }

        .testimonial-card {
          padding: 36px 28px;
          display: flex;
          flex-direction: column;
          flex: 1;
          min-width: 0;
          text-align: left;
        }

        .testimonial-quote {
          font-size: 14px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.82);
          margin-bottom: 32px;
          flex-grow: 1;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .author-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          object-fit: cover;
          background-color: #d1d5db;
        }

        .author-info {
          display: flex;
          flex-direction: column;
        }

        .author-name {
          font-size: 15px;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.2;
        }

        .author-company {
          font-size: 12px;
          color: var(--brand-blue);
          font-weight: 500;
          margin-top: 4px;
        }

        @media (max-width: 992px) {
          .testimonials-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
        }

        @media (max-width: 768px) {
          .testimonials-section {
            padding: 60px 0;
          }

          .testimonials-grid {
            grid-template-columns: 1fr;
            width: 100%;
          }

          .testimonials-title {
            font-size: 28px;
          }

          .testimonial-card {
            padding: 30px 24px;
          }
        }
      `}</style>
    </section>
  );
}
