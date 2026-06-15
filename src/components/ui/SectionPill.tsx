"use client";

import React from "react";

interface SectionPillProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: "header" | "category";
  className?: string;
}

export default function SectionPill({
  children,
  icon,
  variant = "header",
  className = "",
}: SectionPillProps) {
  return (
    <div
      className={`section-pill-premium ${
        variant === "category" ? "category" : ""
      } ${className}`}
    >
      {icon && <span className="pill-icon">{icon}</span>}
      <span className="pill-text">{children}</span>
    </div>
  );
}
