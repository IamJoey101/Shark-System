"use client";

import React from "react";
import Image from "next/image";
import { Instagram, Facebook, Youtube, Send, Twitter } from "lucide-react";
import sharkLogoFooter from "@/../public/sharkLogoFooter.png";

export default function Footer() {
  const serviceLinks = [
    { name: "Website design", href: "#services" },
    { name: "Landing Pages", href: "#services" },
    { name: "AI Chatbots", href: "#services" },
    { name: "E-Commerce Platforms", href: "#services" },
    { name: "Business Automation", href: "#services" },
    { name: "CRM & Lead Systems", href: "#services" },
  ];

  const resourceLinks = [
    { name: "About Us", href: "#company" },
    { name: "Our Mission", href: "#company" },
    { name: "The Team", href: "#company" },
    { name: "Careers", href: "#company" },
    { name: "90-Day Roadmap", href: "#resources" },
    { name: "Client Case", href: "#resources" },
    { name: "Website design", href: "#services" },
  ];

  const companyLinks = [
    { name: "Automation Guide", href: "#resources" },
    { name: "Notion OS", href: "#resources" },
    { name: "Template", href: "#resources" },
    { name: "WhatsApp Automation", href: "#services" },
    { name: "90-Day Framework", href: "#resources" },
    { name: "Blog", href: "#resources" },
    { name: "Blog", href: "#resources" },
  ];

  return (
    <footer className="footer-section">
      {/* Blue gradient background layer */}
      <div className="footer-bg-gradient" />

      <div className="footer-inner">
        <div className="footer-container">
          {/* Left Column / Info */}
          <div className="footer-info-col">
            <div className="footer-logo">
              <Image
                src={sharkLogoFooter}
                alt="Shark Systems Footer Logo"
                className="footer-logo-img"
              />
            </div>
            <p className="footer-about-text">
              We build high-performance websites, intelligent automations, and AI-powered business
              systems for Nigerian businesses and diaspora brands ready to scale without limits.
              The web doesn&apos;t sleep — and neither do we.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-icon-link" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="#" className="social-icon-link" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="#" className="social-icon-link" aria-label="Youtube">
                <Youtube size={16} />
              </a>
              <a href="#" className="social-icon-link" aria-label="WhatsApp">
                <Send size={16} />
              </a>
              <a href="#" className="social-icon-link" aria-label="X">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="footer-links-grid">
            {/* Services */}
            <div className="footer-col">
              <h4 className="footer-col-title">Services</h4>
              <div className="footer-col-links">
                {serviceLinks.map((link, idx) => (
                  <a key={idx} href={link.href} className="footer-link">
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Resources */}
            <div className="footer-col">
              <h4 className="footer-col-title">Resources</h4>
              <div className="footer-col-links">
                {resourceLinks.map((link, idx) => (
                  <a key={idx} href={link.href} className="footer-link">
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Company */}
            <div className="footer-col">
              <h4 className="footer-col-title">Company</h4>
              <div className="footer-col-links">
                {companyLinks.map((link, idx) => (
                  <a key={idx} href={link.href} className="footer-link">
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="footer-copyright">
          <p>Copyright @2026 SharkSystems. All rights reserved</p>
        </div>
      </div>

      <style jsx>{`
        .footer-section {
          position: relative;
          font-family: var(--font-inter), sans-serif;
          overflow: hidden;
        }

        /* The solid blue-to-dark gradient background that fills the footer */
        .footer-bg-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            #0b0b0b 0%,
            #0d1a4a 35%,
            #1a3080 65%,
            #2a4ab5 100%
          );
          z-index: 0;
        }

        .footer-inner {
          position: relative;
          z-index: 2;
          padding: 72px 0 0 0;
        }

        .footer-container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          gap: 60px;
          padding-bottom: 60px;
        }

        .footer-info-col {
          max-width: 300px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          flex-shrink: 0;
        }

        .footer-logo {
          margin-bottom: 20px;
        }

        .footer-logo-img {
          object-fit: contain;
          max-width: 200px !important;
          height: auto !important;
          width: auto !important;
        }

        .footer-about-text {
          font-size: 12px;
          line-height: 1.7;
          color: rgba(233, 235, 255, 0.75);
          margin-bottom: 28px;
        }

        .footer-socials {
          display: flex;
          gap: 10px;
        }

        .social-icon-link {
          color: rgba(233, 235, 255, 0.7);
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .social-icon-link:hover {
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.12);
          transform: translateY(-2px);
        }

        .footer-links-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 48px;
          flex-grow: 1;
        }

        .footer-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .footer-col-title {
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 28px;
          letter-spacing: 0.01em;
        }

        .footer-col-links {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .footer-link {
          font-size: 12px;
          color: rgba(200, 210, 255, 0.75);
          text-decoration: underline;
          text-underline-offset: 3px;
          text-decoration-color: rgba(200, 210, 255, 0.3);
          transition: color 0.2s ease, text-decoration-color 0.2s ease;
        }

        .footer-link:hover {
          color: #ffffff;
          text-decoration-color: rgba(255, 255, 255, 0.6);
        }

        .footer-copyright {
          width: 100%;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding: 24px 0;
          text-align: center;
        }

        .footer-copyright p {
          font-size: 11px;
          color: rgba(200, 210, 255, 0.55);
        }

        @media (max-width: 992px) {
          .footer-container {
            flex-direction: column;
            gap: 40px;
          }

          .footer-info-col {
            max-width: 100%;
          }
        }

        @media (max-width: 768px) {
          .footer-links-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .footer-links-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
}
