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
        <div className="navbar-inner">
          {/* Logo */}
          <a href="#" className="logo-link">
            <Image src={sharkLogo} alt="Shark Systems Logo" width={160} height={44} priority className="logo-img" />
          </a>

          {/* Desktop nav */}
          <div className="desktop-nav">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="nav-link">{link.name}</a>
            ))}
          </div>

          {/* CTA */}
          <div className="cta-wrapper">
            <a href="#contact" className="btn-teal navbar-cta">Get a Quote</a>
          </div>

          {/* Hamburger */}
          <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            <div className="hamburger-icon">
              <span ref={topBarRef} className="hamburger-bar bar-top" />
              <span ref={midBarRef} className="hamburger-bar bar-mid" />
              <span ref={bottomBarRef} className="hamburger-bar bar-bottom" />
            </div>
          </button>
        </div>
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
          height: 72px;
          background: rgba(5, 5, 15, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          z-index: 1000;
          display: flex;
          align-items: center;
          padding: 0 5%;
        }

        .navbar-inner {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
        }

        .logo-link { display: flex; align-items: center; }
        .logo-img {
          object-fit: contain;
          width: auto !important;
          height: auto !important;
          max-height: 40px;
        }

        .desktop-nav {
          display: flex;
          gap: 40px;
          align-items: center;
          justify-self: center;
        }

        .nav-link {
          font-size: 13px;
          font-weight: 500;
          color: rgba(241, 245, 249, 0.7);
          text-decoration: none;
          letter-spacing: 0.03em;
          transition: color 0.25s ease;
          position: relative;
        }
        .nav-link::after {
          content: "";
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 1px;
          background: #00f5d4;
          transition: width 0.3s ease;
        }
        .nav-link:hover { color: #00f5d4; }
        .nav-link:hover::after { width: 100%; }

        .cta-wrapper {
          display: flex;
          justify-content: flex-end;
          align-items: center;
        }

        .navbar-cta {
          padding: 10px 24px;
          font-size: 13px;
        }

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
          transition: background 0.3s ease;
        }
        .bar-top { width: 28px; }
        .bar-mid { width: 20px; }
        .bar-bottom { width: 14px; }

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

        @media (max-width: 768px) {
          .navbar-inner { display: flex; justify-content: space-between; }
          .desktop-nav, .cta-wrapper { display: none; }
          .mobile-toggle { display: block; }
          .navbar { height: 64px; padding: 0 4%; }
        }
      `}</style>
    </div>
  );
}
