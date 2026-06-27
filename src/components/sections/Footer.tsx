"use client";

import React from "react";
import Image from "next/image";
import sharkLogo from "@/../public/sharkLogoFooter.png";

const footerLinks = {
  Services: [
    { label: "Website Design", href: "#services" },
    { label: "E-Commerce", href: "#services" },
    { label: "Landing Pages", href: "#services" },
    { label: "AI Chatbots", href: "#services" },
  ],
  Company: [
    { label: "Our Mission", href: "#company" },
    { label: "Features", href: "#features" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Pricing", href: "#pricing" },
  ],
  Resources: [
    { label: "Automation Guide", href: "#resources" },
    { label: "Notion Template", href: "#resources" },
    { label: "Growth Framework", href: "#resources" },
    { label: "Get in Touch", href: "#contact" },
  ],
};

const socials = [
  {
    label: "Twitter / X",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M14.5 2h2.5l-5.5 6.3L18 16h-5l-3.9-5.1L4.3 16H2l5.8-6.7L1.5 2H7l3.5 4.6L14.5 2z" fill="currentColor"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M4 6H1V17H4V6zM2.5 4.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17 11c0-2.8-2.2-5-5-5a5 5 0 0 0-4 2V6H5v11h3v-5.5a2 2 0 0 1 4 0V17h3v-6z" fill="currentColor"/>
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1" y="1" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="9" cy="9" r="4" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="13.5" cy="4.5" r="1" fill="currentColor"/>
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" />

      {/* Top CTA bar */}
      <div className="footer-cta-bar">
        <div className="footer-cta-content">
          <div>
            <h3 className="footer-cta-heading font-display">
              Ready to start building?
            </h3>
            <p className="footer-cta-sub">
              Let&apos;s turn your vision into a system that works 24/7.
            </p>
          </div>
          <a href="#contact" className="btn-teal">Get a Quote</a>
        </div>
      </div>

      {/* Main footer body */}
      <div className="footer-body">
        <div className="footer-inner">
          {/* Brand col */}
          <div className="footer-brand">
            <Image src={sharkLogo} alt="Shark Systems" width={140} height={40} className="footer-logo" />
            <p className="footer-brand-desc">
              Building high-performance websites and e-commerce platforms for Nigerian businesses that are ready to scale.
            </p>
            <div className="footer-socials">
              {socials.map((s) => (
                <a key={s.label} href={s.href} className="social-link" aria-label={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links cols */}
          {Object.entries(footerLinks).map(([col, links]) => (
            <div key={col} className="footer-col">
              <h4 className="footer-col-heading">{col}</h4>
              <ul className="footer-col-list">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} Shark Systems. All rights reserved.
          </p>
          <p className="footer-tagline text-teal">
            Engineered for the Nigerian market.
          </p>
        </div>
      </div>

      <style jsx global>{`
        .footer {
          position: relative;
          background: #05050f;
          border-top: 1px solid rgba(255,255,255,0.05);
          overflow: hidden;
        }

        .footer-glow {
          position: absolute; width: 500px; height: 200px; border-radius: 50%;
          background: rgba(0,245,212,0.05); filter: blur(80px);
          top: 0; left: 50%; transform: translateX(-50%);
          pointer-events: none;
        }

        /* CTA bar */
        .footer-cta-bar {
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding: 48px 0;
          position: relative;
          z-index: 10;
        }

        .footer-cta-content {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          flex-wrap: wrap;
        }

        .footer-cta-heading {
          font-size: 24px;
          font-weight: 800;
          color: #f1f5f9;
          letter-spacing: -0.01em;
          text-transform: uppercase;
          margin-bottom: 6px;
        }

        .footer-cta-sub {
          font-size: 13px;
          color: #64748b;
        }

        /* Main body */
        .footer-body { position: relative; z-index: 10; }

        .footer-inner {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 64px 0 40px;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 48px;
        }

        .footer-logo {
          object-fit: contain;
          width: auto !important;
          height: auto !important;
          max-height: 36px;
          margin-bottom: 16px;
        }

        .footer-brand-desc {
          font-size: 13px;
          color: #475569;
          line-height: 1.7;
          margin-bottom: 24px;
          max-width: 280px;
        }

        .footer-socials {
          display: flex;
          gap: 10px;
        }

        .social-link {
          width: 36px; height: 36px;
          border-radius: 9px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
          text-decoration: none;
          transition: all 0.25s ease;
        }
        .social-link:hover {
          color: #00f5d4;
          background: rgba(0,245,212,0.08);
          border-color: rgba(0,245,212,0.25);
        }

        .footer-col-heading {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #f1f5f9;
          margin-bottom: 20px;
        }

        .footer-col-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-link {
          font-size: 13px;
          color: #475569;
          text-decoration: none;
          transition: color 0.25s ease;
        }
        .footer-link:hover { color: #00f5d4; }

        .footer-bottom {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 24px 0;
          border-top: 1px solid rgba(255,255,255,0.05);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .footer-copy {
          font-size: 12px;
          color: #334155;
        }

        .footer-tagline {
          font-size: 12px;
          font-weight: 600;
          font-style: italic;
        }

        @media (max-width: 992px) {
          .footer-inner { grid-template-columns: 1fr 1fr; }
          .footer-brand { grid-column: 1 / -1; }
        }

        @media (max-width: 768px) {
          .footer-cta-content { flex-direction: column; align-items: flex-start; }
          .footer-inner { grid-template-columns: 1fr 1fr; gap: 32px; padding: 48px 0 32px; }
          .footer-brand { grid-column: 1 / -1; }
          .footer-bottom { flex-direction: column; align-items: flex-start; }
        }

        @media (max-width: 480px) {
          .footer-inner { grid-template-columns: 1fr; }
        }
      `}</style>
    </footer>
  );
}
