"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import sharkLogo from "@/../public/sharkLogo.png";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const topBarRef = useRef<HTMLSpanElement>(null);
  const midBarRef = useRef<HTMLSpanElement>(null);
  const bottomBarRef = useRef<HTMLSpanElement>(null);

  const { contextSafe } = useGSAP({ scope: containerRef });

  const navLinks = [
    { name: "Company", href: "#company" },
    { name: "Features", href: "#features" },
    { name: "Services", href: "#services" },
    { name: "Pricing", href: "#pricing" },
  ];

  const toggleMenu = contextSafe(() => {
    if (!isOpen) {
      setIsOpen(true);
      gsap.to(topBarRef.current, { width: "12px", duration: 0.4, ease: "power2.inOut" });
      gsap.to(midBarRef.current, { width: "20px", duration: 0.4, ease: "power2.inOut" });
      gsap.to(bottomBarRef.current, { width: "28px", duration: 0.4, ease: "power2.inOut" });
      gsap.to(menuRef.current, { autoAlpha: 1, duration: 0.5, ease: "power3.out" });
      gsap.fromTo(".mobile-nav-item", { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.15 });
    } else {
      gsap.to(topBarRef.current, { width: "28px", duration: 0.4, ease: "power2.inOut" });
      gsap.to(midBarRef.current, { width: "20px", duration: 0.4, ease: "power2.inOut" });
      gsap.to(bottomBarRef.current, { width: "14px", duration: 0.4, ease: "power2.inOut" });
      gsap.to(".mobile-nav-item", { y: 30, opacity: 0, duration: 0.3, stagger: 0.04, ease: "power2.in" });
      gsap.to(menuRef.current, { autoAlpha: 0, duration: 0.4, ease: "power2.in", delay: 0.25, onComplete: () => setIsOpen(false) });
    }
  });

  const handleLinkClick = contextSafe(() => {
    gsap.to(topBarRef.current, { width: "28px", duration: 0.3 });
    gsap.to(midBarRef.current, { width: "20px", duration: 0.3 });
    gsap.to(bottomBarRef.current, { width: "14px", duration: 0.3 });
    gsap.to(".mobile-nav-item", { y: 30, opacity: 0, duration: 0.25, stagger: 0.03, ease: "power2.in" });
    gsap.to(menuRef.current, { autoAlpha: 0, duration: 0.35, ease: "power2.in", delay: 0.15, onComplete: () => setIsOpen(false) });
  });

  return (
    <div ref={containerRef}>
      <nav className="navbar">
        {/* === LOGO — far left === */}
        <a href="#" className="logo-link">
          <Image
            src={sharkLogo}
            alt="Shark Systems Logo"
            width={200}
            height={56}
            priority
            className="logo-img"
          />
        </a>

        {/* === CENTER NAV LINKS === */}
        <div className="desktop-nav">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
              <svg
                className="nav-chevron"
                width="10"
                height="10"
                viewBox="0 0 10 10"
                fill="none"
              >
                <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          ))}
        </div>

        {/* === CTA — far right === */}
        <div className="cta-wrapper">
          <a href="#contact" className="navbar-cta-btn">
            Get a Quote
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        {/* === HAMBURGER (mobile) === */}
        <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle menu">
          <div className="hamburger-icon">
            <span ref={topBarRef} className="hamburger-bar bar-top" />
            <span ref={midBarRef} className="hamburger-bar bar-mid" />
            <span ref={bottomBarRef} className="hamburger-bar bar-bottom" />
          </div>
        </button>
      </nav>

      {/* Mobile fullscreen menu */}
      <div className="mobile-menu" ref={menuRef} style={{ visibility: "hidden", opacity: 0 }}>
        <div className="mobile-menu-content">
          {navLinks.map((link) => (
            <div key={link.name} className="mobile-nav-item">
              <a href={link.href} className="mobile-nav-link" onClick={handleLinkClick}>{link.name}</a>
            </div>
          ))}
          <div className="mobile-nav-item" style={{ marginTop: "32px" }}>
            <a href="#contact" className="btn-teal" onClick={handleLinkClick} style={{ minWidth: "200px", justifyContent: "center" }}>
              Get a Quote
            </a>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 68px;
          background: rgba(5, 5, 15, 0.9);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          z-index: 1000;

          /* Three-column layout: logo | nav | cta */
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          padding: 0 48px;
          max-width: 100%;
        }

        /* Logo */
        .logo-link {
          display: flex;
          align-items: center;
          justify-self: start;
        }
        .logo-img {
          object-fit: contain;
          width: auto !important;
          height: auto !important;
          max-height: 52px;
        }

        /* Center nav */
        .desktop-nav {
          display: flex;
          gap: 4px;
          align-items: center;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 13.5px;
          font-weight: 500;
          color: rgba(241, 245, 249, 0.65);
          text-decoration: none;
          letter-spacing: 0.01em;
          padding: 8px 14px;
          border-radius: 8px;
          transition: color 0.2s ease, background 0.2s ease;
          white-space: nowrap;
        }
        .nav-link:hover {
          color: #f1f5f9;
          background: rgba(255, 255, 255, 0.05);
        }

        .nav-chevron {
          color: currentColor;
          opacity: 0.5;
          flex-shrink: 0;
          transition: transform 0.2s ease;
        }
        .nav-link:hover .nav-chevron { transform: rotate(180deg); opacity: 0.8; }

        /* CTA */
        .cta-wrapper {
          display: flex;
          justify-content: flex-end;
          align-items: center;
        }

        .navbar-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 20px;
          font-size: 13px;
          font-weight: 700;
          color: #000;
          background: #00f5d4;
          border-radius: 8px;
          text-decoration: none;
          letter-spacing: 0.01em;
          transition: all 0.25s ease;
          white-space: nowrap;
        }
        .navbar-cta-btn:hover {
          background: #fff;
          transform: translateY(-1px);
          box-shadow: 0 4px 20px rgba(0, 245, 212, 0.3);
        }

        /* Hamburger */
        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          z-index: 1001;
          padding: 8px;
          -webkit-tap-highlight-color: transparent;
        }

        .hamburger-icon {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 5px;
          width: 28px;
        }

        .hamburger-bar {
          display: block;
          height: 2px;
          background: #f1f5f9;
          border-radius: 2px;
        }
        .bar-top { width: 28px; }
        .bar-mid { width: 20px; }
        .bar-bottom { width: 14px; }

        /* Fullscreen mobile */
        .mobile-menu {
          position: fixed;
          inset: 0;
          background: rgba(5, 5, 15, 0.98);
          z-index: 999;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mobile-menu-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 32px;
        }

        .mobile-nav-link {
          font-family: 'Orbitron', sans-serif;
          font-size: 24px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #f1f5f9;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        .mobile-nav-link:hover { color: #00f5d4; }

        @media (max-width: 900px) {
          .navbar { grid-template-columns: 1fr auto; padding: 0 24px; }
          .desktop-nav, .cta-wrapper { display: none; }
          .mobile-toggle { display: block; }
        }

        @media (max-width: 480px) {
          .navbar { height: 60px; }
        }
      `}</style>
    </div>
  );
}
