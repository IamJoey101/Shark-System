"use client";

import React from "react";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  highlighted?: boolean;
  style?: React.CSSProperties;
}

export default function GlowCard({
  children,
  className = "",
  highlighted = false,
  style,
}: GlowCardProps) {
  return (
    <div
      className={`glow-card ${highlighted ? "glow-card--highlighted" : ""} ${className}`}
      style={style}
    >
      {children}

      <style jsx>{`
        .glow-card {
          background: rgba(13, 14, 20, 0.85);
          min-height: 314px;
          max-width: 349px;
          border-radius: 20px;
          border: 1px solid rgba(62, 158, 240, 0.25);
          box-shadow:
            0 0 0 1px rgba(9, 79, 255, 0.15),
            0 0 18px 0px rgba(62, 158, 240, 0.1),
            inset 0 0 30px rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          overflow: hidden;
          padding: 24px 18px;
        }

        .glow-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 20px;
          padding: 1px;
          background: linear-gradient(
            135deg,
            rgba(62, 158, 240, 0.35) 0%,
            rgba(9, 79, 255, 0.15) 50%,
            rgba(62, 158, 240, 0.25) 100%
          );
          -webkit-mask: linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }

        .glow-card:hover {
          border-color: rgba(62, 158, 240, 0.5);
          box-shadow:
            0 0 0 1px rgba(9, 79, 255, 0.25),
            0 0 30px 2px rgba(62, 158, 240, 0.2),
            inset 0 0 30px rgba(0, 0, 0, 0.3);
        }

        .glow-card--highlighted {
          border-color: rgba(62, 158, 240, 0.5);
          box-shadow:
            0 0 0 1px rgba(9, 79, 255, 0.3),
            0 0 35px 4px rgba(62, 158, 240, 0.2),
            inset 0 0 30px rgba(0, 0, 0, 0.3);
        }

        .glow-card--highlighted::before {
          background: linear-gradient(
            135deg,
            rgba(62, 158, 240, 0.6) 0%,
            rgba(9, 79, 255, 0.3) 50%,
            rgba(62, 158, 240, 0.5) 100%
          );
        }
      `}</style>
    </div>
  );
}
