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
      className={`neon-card ${highlighted ? "neon-card--highlighted" : ""} ${className}`}
      style={style}
    >
      {children}

      <style jsx>{`
        .neon-card {
          background: #0e0e20;
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
        }

        .neon-card::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 16px;
          background: linear-gradient(
            135deg,
            rgba(0, 245, 212, 0.04) 0%,
            transparent 60%
          );
          pointer-events: none;
        }

        .neon-card:hover {
          border-color: rgba(0, 245, 212, 0.3);
          box-shadow: 0 0 30px rgba(0, 245, 212, 0.08), 0 8px 40px rgba(0, 0, 0, 0.5);
          transform: translateY(-4px);
        }

        .neon-card--highlighted {
          background: linear-gradient(
            160deg,
            rgba(0, 245, 212, 0.1) 0%,
            #0e0e20 40%,
            rgba(168, 85, 247, 0.08) 100%
          );
          border-color: rgba(0, 245, 212, 0.35);
          box-shadow: 0 0 50px rgba(0, 245, 212, 0.12), 0 8px 40px rgba(0, 0, 0, 0.5);
        }

        .neon-card--highlighted::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #00f5d4, transparent);
          border-radius: 16px 16px 0 0;
        }
      `}</style>
    </div>
  );
}
