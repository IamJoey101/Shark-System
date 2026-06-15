"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import ButtonWhite from "../ui/ButtonWhite";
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
    { name: "Services", href: "#services" },
    { name: "Use Cases", href: "#use-cases" },
    { name: "Pricing", href: "#pricing" },
    { name: "Company", href: "#company" },
    { name: "Resources", href: "#resources" },
  ];

  const toggleMenu = contextSafe(() => {
    if (!isOpen) {
      setIsOpen(true);

      // Animate hamburger bars: top shrinks, bottom grows
      gsap.to(topBarRef.current, {
        width: "12px",
        duration: 0.4,
        ease: "power2.inOut",
      });
      gsap.to(midBarRef.current, {
        width: "20px",
        duration: 0.4,
        ease: "power2.inOut",
      });
      gsap.to(bottomBarRef.current, {
        width: "28px",
        duration: 0.4,
        ease: "power2.inOut",
      });

      // Animate menu in
      gsap.to(menuRef.current, {
        autoAlpha: 1,
        duration: 0.5,
        ease: "power3.out",
      });
      gsap.fromTo(
        ".mobile-nav-item",
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out", delay: 0.15 }
      );
    } else {
      // Animate hamburger bars back: restore original widths
      gsap.to(topBarRef.current, {
        width: "28px",
        duration: 0.4,
        ease: "power2.inOut",
      });
      gsap.to(midBarRef.current, {
        width: "20px",
        duration: 0.4,
        ease: "power2.inOut",
      });
      gsap.to(bottomBarRef.current, {
        width: "12px",
        duration: 0.4,
        ease: "power2.inOut",
      });

      // Animate menu out
      gsap.to(".mobile-nav-item", {
        y: 30,
        opacity: 0,
        duration: 0.3,
        stagger: 0.04,
        ease: "power2.in",
      });
      gsap.to(menuRef.current, {
        autoAlpha: 0,
        duration: 0.4,
        ease: "power2.in",
        delay: 0.25,
        onComplete: () => setIsOpen(false),
      });
    }
  });

  const handleLinkClick = contextSafe(() => {
    // Reset hamburger bars
    gsap.to(topBarRef.current, { width: "28px", duration: 0.3, ease: "power2.inOut" });
    gsap.to(midBarRef.current, { width: "20px", duration: 0.3, ease: "power2.inOut" });
    gsap.to(bottomBarRef.current, { width: "12px", duration: 0.3, ease: "power2.inOut" });

    gsap.to(".mobile-nav-item", {
      y: 30,
      opacity: 0,
      duration: 0.25,
      stagger: 0.03,
      ease: "power2.in",
    });
    gsap.to(menuRef.current, {
      autoAlpha: 0,
      duration: 0.35,
      ease: "power2.in",
      delay: 0.15,
      onComplete: () => setIsOpen(false),
    });
  });

  return (
    <div ref={containerRef}>
      <nav className="navbar-container">
        <div className="navbar-content">
          {/* Logo */}
          <a href="#" className="logo-link">
            <Image
              src={sharkLogo}
              alt="Shark Systems Logo"
              width={176}
              height={49}
              priority
              className="logo-img"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="desktop-nav">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="nav-link">
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="cta-container">
            <a href="#contact">
              <ButtonWhite>Get Started</ButtonWhite>
            </a>
          </div>

          {/* Custom Hamburger Icon */}
          <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            <div className="hamburger-icon">
              <span ref={topBarRef} className="hamburger-bar bar-top" />
              <span ref={midBarRef} className="hamburger-bar bar-mid" />
              <span ref={bottomBarRef} className="hamburger-bar bar-bottom" />
            </div>
          </button>
        </div>
      </nav>

      {/* Full Screen Mobile Navigation */}
      <div
        className="mobile-nav-fullscreen"
        ref={menuRef}
        style={{ visibility: "hidden", opacity: 0 }}
      >
        <div className="mobile-nav-content">
          {navLinks.map((link) => (
            <div key={link.name} className="mobile-nav-item">
              <a
                href={link.href}
                className="mobile-nav-link"
                onClick={handleLinkClick}
              >
                {link.name}
              </a>
            </div>
          ))}
          <div className="mobile-nav-item" style={{ marginTop: "24px" }}>
            <a href="#contact" onClick={handleLinkClick}>
              <ButtonWhite className="mobile-cta-btn">Get Started</ButtonWhite>
            </a>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .navbar-container {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 80px;
          background: transparent;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          z-index: 1000;
          display: flex;
          align-items: center;
          padding: 8px 5% 0;
        }

        .navbar-content {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
        }

        .logo-link {
          display: flex;
          align-items: center;
        }

        .logo-img {
          object-fit: contain;
          width: auto !important;
          height: auto !important;
        }

        .desktop-nav {
          display: flex;
          gap: 32px;
          align-items: center;
          justify-self: center;
        }

        .nav-link {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          transition: color 0.3s ease;
          text-decoration: none;
        }

        .nav-link:hover {
          color: var(--brand-blue);
        }

        .cta-container {
          display: flex;
          align-items: center;
          justify-self: end;
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          position: relative;
          z-index: 1001;
          padding: 8px;
          -webkit-tap-highlight-color: transparent;
        }

        /* Custom Hamburger Icon */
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
          background-color: #ffffff;
          border-radius: 2px;
          transition: background-color 0.3s ease;
        }

        .bar-top {
          width: 28px;
        }

        .bar-mid {
          width: 20px;
        }

        .bar-bottom {
          width: 14px;
        }

        /* Fullscreen Mobile Nav */
        .mobile-nav-fullscreen {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          height: 100dvh;
          background: rgba(11, 11, 11, 0.98);
          z-index: 999;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .mobile-nav-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 28px;
        }

        .mobile-nav-link {
          font-size: 28px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #ffffff;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .mobile-nav-link:hover {
          color: var(--brand-blue);
        }

        .mobile-cta-btn {
          min-width: 200px;
          height: 48px;
          font-size: 14px;
          padding: 0 32px;
        }

        @media (max-width: 768px) {
          .navbar-content {
            display: flex;
            justify-content: space-between;
          }

          .desktop-nav,
          .cta-container {
            display: none;
          }

          .mobile-toggle {
            display: block;
          }

          .navbar-container {
            height: 70px;
            padding: 0 4%;
          }

          .logo-img {
            max-width: 150px;
          }
        }

        @media (max-width: 480px) {
          .navbar-container {
            height: 64px;
          }

          .logo-img {
            max-width: 140px;
          }

          .mobile-nav-link {
            font-size: 22px;
          }

          .mobile-cta-btn {
            min-width: 180px;
            height: 44px;
            font-size: 13px;
          }
        }
      `}</style>
    </div>
  );
}
